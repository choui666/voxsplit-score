import { DEFAULT_KEYBOARD, type KeyboardConfig } from './KeyboardInput.js'

const STORAGE_KEY = 'scorefold-keyboard-config'

export function loadKeyboardConfig(): KeyboardConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_KEYBOARD }
    return { ...DEFAULT_KEYBOARD, ...JSON.parse(raw) as Partial<KeyboardConfig> }
  } catch { return { ...DEFAULT_KEYBOARD } }
}

export function saveKeyboardConfig(config: KeyboardConfig): void {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(config)) } catch {  }
}

export function resetKeyboardConfig(): KeyboardConfig {
  try { localStorage.removeItem(STORAGE_KEY) } catch {  }
  return { ...DEFAULT_KEYBOARD }
}
