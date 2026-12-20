# Changelog

## 0.1.0-alpha.1 · GitHub pre-release

- Added Studio's optional /render entry, browser mounting and SVG snapshots.
- Scoped keyboard and form actions to the active editor. Ctrl/Cmd+S now uses the host save callback when available.
- Added the searchable declarations and symbol directory, a template explorer and browser engine tests.
- The MusicXML model and local draft storage keys remain unchanged.

- Replaced the bundled music font with an OFL subset, VoxScoreSymbols. The original font license and a modification log are included.
- Hardened MXL reads and made external watermark loading an explicit action.

## 0.1.0-alpha.0 · local

- Adopted VoxSplit Score package names. Legacy browser storage keys remain readable. Studio now supports async saves, offline certificate checks and an opt-in host usage callback.
- Extracted browser Core and 15 blank document templates.
- Added the React numbered-notation playground and independent toolbar design.
- Added package content, gzip, browser and XML round-trip tests.
- Migrated Studio and the multi-notation browser suite. The default playground opens a local library. Lite remains available via ?lite.
