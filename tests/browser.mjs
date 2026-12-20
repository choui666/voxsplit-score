import { checkNotation } from './notation.mjs'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'

mkdirSync('artifacts', { recursive: true })
const vite = await createServer({
  configFile: false,
  optimizeDeps: { include: ['react', 'react/jsx-runtime', 'react-dom', 'react-dom/client'] },
  server: { host: '127.0.0.1', port: 5190, strictPort: true },
  logLevel: 'error',
})
let browser
try {
  await vite.listen()
  browser = await chromium.launch(process.platform === 'darwin' ? { channel: 'chrome' } : {})
  const page = await browser.newPage({ viewport: { width: 1360, height: 880 } })
  const errors = []
  page.on('pageerror', (e) => {
    console.log(e.message)
    errors.push(e.message)
  })
  await page.goto('http://127.0.0.1:5190/apps/playground/?lite')
  page.setDefaultTimeout(4500)
  await page.waitForSelector('.sf')
  const result = await page.evaluate(async () => {
    const { ScoreDocument, History, scoreKinds, newScoreXml } = await import('/packages/core/dist/index.js')
    const check = (cond, msg) => {
      if (!cond) throw Error(msg)
    }
    const checks = []
    for (const kind of scoreKinds) {
      const doc = ScoreDocument.fromXML(newScoreXml(kind))
      const parts = kind === 'grand' || kind === 'guitar-song' ? 2 : kind === 'luogu-ensemble' ? 3 : 1
      check(doc.score.scoreType === kind && doc.partsList().length === parts, kind)
      check(doc.score.bpm === 70, kind + ' default tempo')
      if (kind === 'grand') {
        check(
          doc.partsList().every((p) => p.bracket === 'brace' && p.measures.length === 8),
          'grand brace',
        )
        check(
          doc
            .partsList()
            .map((p) => p.measures[0].clef?.sign)
            .join() === 'G,F',
          'grand clefs',
        )
      }
      if (doc.partsList()[0].notation === 'tab') {
        check(doc.score.guitar.showFretNumbers, kind + ' fret numbers')
        check(
          doc.score.guitar.chordBoxEveryBeat === (kind === 'guitar-song' || kind === 'ukulele'),
          kind + ' chord grid',
        )
      }
      const first = doc.measuresList()[0]
      const history = new History()
      const events = []
      const unsubscribe = history.subscribe((event) => events.push(event.action))
      const orig = first.notes.length
      const cmd = doc.insertNote(
        first.id,
        undefined,
        { step: 'C', octave: 4, alter: 0, type: 'quarter' },
        true,
        'note',
      )
      history.execute(cmd)
      history.execute(doc.toggleOrnament(cmd.resultId, 'testLegacyKey'))
      history.execute(doc.setOrnamentStyle(cmd.resultId, 0, { size: 1.2, color: '#123456' }))
      const loaded = ScoreDocument.fromXML(doc.toXML())
      const note = loaded.allNotes()[0]
      check(
        note.ornaments[0] === 'testLegacyKey' && note.ornamentStyles.testLegacyKey.color === '#123456',
        kind + ' mark',
      )
      check(
        loaded.partsList().length === parts && loaded.measuresList().length === doc.measuresList().length,
        kind + ' XML',
      )
      for (let i = 0; i < 3; i++) check(history.undo(), kind + ' undo')
      check(first.notes.length === orig, kind + ' count')
      for (let i = 0; i < 3; i++) check(history.redo(), kind + ' redo')
      check(
        first.notes.length === orig + 1 && doc.getNote(cmd.resultId)?.ornaments[0] === 'testLegacyKey',
        kind + ' redo mark',
      )
      unsubscribe()
      history.clear()
      check(events.join('/') === 'execute/execute/execute/undo/undo/undo/redo/redo/redo', kind + ' history events')
      checks.push(kind)
    }
    const doc = ScoreDocument.fromXML(newScoreXml('chord'))
    const id = doc.allNotes()[0].id
    for (const symbol of ['staccato', 'turn', 'tenuto']) doc.toggleOrnament(id, symbol).execute()
    check(doc.doc.querySelectorAll('articulations > staccato').length === 1, 'articulation placement')
    const round = ScoreDocument.fromXML(doc.toXML())
    check(round.allNotes()[0].ornaments.join(',') === 'staccato,turn,tenuto', 'mixed mark order')
    round.toggleOrnament(round.allNotes()[0].id, 'staccato').execute()
    check(!round.doc.querySelector('staccato'), 'remove standard mark')
    let rejected = 0
    for (const xml of [
      '<bad>',
      '<other><part/></other>',
      '<!DOCTYPE score-partwise [<!ENTITY a "bad">]>' + newScoreXml(),
    ]) {
      try {
        ScoreDocument.fromXML(xml)
      } catch {
        rejected++
      }
    }
    check(rejected === 3, 'invalid input')
    return checks
  })
  console.log('Core', result.length)
  assert.equal(result.length, 15)
  const screen = (name) => page.screenshot({ path: 'artifacts/' + name + '.png' })
  const click = (name) => page.getByRole('button', { name, exact: true }).click()
  await screen('editor')
  await page.locator('.sf-empty').first().click()
  await page.keyboard.press('1')
  await page.locator('.sf-note').first().click()
  await page.getByTitle('八分音符').click()
  await page.getByText('断音', { exact: false }).first().click()
  await page.keyboard.press('Escape')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('0')
  assert.equal(await page.locator('.sf-note').count(), 2)
  await page.getByTitle('撤销').click()
  assert.equal(await page.locator('.sf-note').count(), 1)
  await page.getByTitle('重做').click()
  await page.locator('.sf-note').first().click()
  await click('附点')
  await page.getByLabel('歌词', { exact: true }).fill('甲')
  await click('写入')
  await page.getByLabel('歌词行').selectOption('1')
  await page.getByLabel('歌词', { exact: true }).fill('test')
  await click('写入')
  await click('转为休止符')
  await page.keyboard.press('1')
  await click('排版')
  await click('宽松')
  await page.locator('.sf-title').click()
  await page.locator('input[name=title]').fill('输入测试')
  await click('确定')
  await click('预览')
  await click('编辑')
  const downloaded = page.waitForEvent('download')
  await click('导出')
  const file = await (await downloaded).path()
  await page.locator('input[type=file]').setInputFiles(file)
  await page.getByText('已生成 MusicXML 文件').waitFor({ state: 'hidden' })
  assert.equal(await page.locator('.sf-note').count(), 2)
  assert.equal(await page.locator('.sf-note sup').first().textContent(), '•')
  assert.deepEqual(await page.locator('.sf-lyric-cell text').allTextContents(), ['甲', 'test'])
  assert.ok((await page.locator('.sf-note span').first().textContent()).includes('·'))
  assert.equal(await page.locator('h1').textContent(), '输入测试')
  assert.equal(await page.locator('[data-duration=eighth]').count(), 2)
  await page.setViewportSize({ width: 390, height: 844 })
  await click('录入')
  await screen('mobile')
  assert.equal(await page.evaluate(() => document.body.scrollWidth <= innerWidth), true)
  await checkNotation(page)
  assert.deepEqual(errors, [])
  console.log('UI input / XML / undo / style / mobile OK')
} finally {
  await browser?.close()
  await vite.close()
}
