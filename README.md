# VoxSplit Score

[Developer documentation](https://www.voxsplit.com/developers/score) · [简体中文开发文档](https://www.voxsplit.com/zh-CN/developers/score)

Browser notation SDK · [v0.1.0-alpha.1](https://github.com/choui666/voxsplit-score/releases/tag/v0.1.0-alpha.1)

Download the three .tgz files from the release into your React 19 project and run the following command. Core alone needs only the first archive. The packages are not on the public npm registry.

```sh
npm install ./voxsplit-score-core-0.1.0-alpha.1.tgz ./voxsplit-score-react-0.1.0-alpha.1.tgz ./voxsplit-score-studio-0.1.0-alpha.1.tgz
```


[中文说明](README.zh-CN.md) · [Core](packages/core/README.md) · [Studio](packages/studio/README.md) · [Lite React](packages/react/README.md) · [User guide](docs/usage.md) · [Licensing](docs/licensing.md) · [Release checklist](docs/release.md)

Three ESM packages with TypeScript declarations. Core edits MusicXML documents using the browser DOM. Studio is the default React 19 editor with 15 score types. The smaller React component focuses on numbered notation and is available at [Lite](http://127.0.0.1:5188/?lite). The playground stores documents locally in this browser.

### Local development

Use Node 24 and npm 11. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [the playground](http://127.0.0.1:5188/). After editing package sources, run `npm run build` to refresh compiled workspace entries. Use `npm run demo` after building to bundle the playground.

### Verification

Run `npm test` with Chrome installed on macOS or Playwright Chromium on Linux. The test runner packs all three packages, checks standalone imports, measures gzip output and checks a single browser page. Run `npx playwright install chromium` on Linux before the first run. Outputs in `artifacts/` stay local. For an integration trial, install the three generated tarballs in a React 19 project.

Run `npm run test:studio` after building for the full browser suite. Screenshots and JSON reports go to `artifacts/studio`.

Public registry publishing is disabled in the manifests. Maintained by 杨树云科技（深圳）有限责任公司. Core and React Lite use [Apache-2.0](LICENSE). The full Studio editor is [source available under separate terms](packages/studio/LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md).

### Integration and verification

[Product demo](http://127.0.0.1:5188/?home) · [Searchable API](https://www.voxsplit.com/developers/score#api) · [Browser coverage and upgrades](docs/upgrade.md)

The Studio /render subpath provides mountStudio and renderScoreSvg. See [browser adapter examples](packages/studio/README.md). Run npm run test:consumer after npm test to compile examples from all three packages. For cross-engine checks install Firefox and WebKit with Playwright and run npm run test:engines.
