# Changelog

## [0.5.3](https://github.com/mechiland/translate-now/compare/v0.5.2...v0.5.3) (2026-11-30)


### Bug Fixes

* keep PDF translations in serif when the original font name is unknown ([#29](https://github.com/mechiland/translate-now/issues/29)) ([3ba94fe](https://github.com/mechiland/translate-now/commit/3ba94fed5681069657694aedcc4e6ace334d5fe1))

## [0.5.2](https://github.com/mechiland/translate-now/compare/v0.5.1...v0.5.2) (2026-11-25)


### Bug Fixes

* keep book-site translations visible and readable ([#27](https://github.com/mechiland/translate-now/issues/27)) ([fe48a27](https://github.com/mechiland/translate-now/commit/fe48a27a0805ec4819331b3f6ef0b1ebdf011e52))

## [0.5.1](https://github.com/mechiland/translate-now/compare/v0.5.0...v0.5.1) (2026-11-24)


### Bug Fixes

* keep translations readable and in the original's style on popular sites ([#26](https://github.com/mechiland/translate-now/issues/26)) ([65ec78a](https://github.com/mechiland/translate-now/commit/65ec78a6e5f4bf7a946b323651cfcfe35900cc61))
* stop translations flickering in translation-only mode and keep post line breaks ([#24](https://github.com/mechiland/translate-now/issues/24)) ([4f4712e](https://github.com/mechiland/translate-now/commit/4f4712e1bbc2a6424fae99a6ebfb42edcd0de641))

## [0.5.0](https://github.com/mechiland/translate-now/compare/v0.4.0...v0.5.0) (2026-11-24)


### Features

* keep the look of LaTeXML glossary terms, italics and code in translations ([#21](https://github.com/mechiland/translate-now/issues/21)) ([41f5c57](https://github.com/mechiland/translate-now/commit/41f5c57b724dc34c0f3d7267634758748fd85161))
* turn off model thinking by default for faster translation ([#23](https://github.com/mechiland/translate-now/issues/23)) ([f919877](https://github.com/mechiland/translate-now/commit/f9198775bef35630cf381b86ed19cf83e2de41e8))


### Bug Fixes

* keep fonts, colors, formulas, lists and table rules in PDF translations ([#22](https://github.com/mechiland/translate-now/issues/22)) ([a49d2cf](https://github.com/mechiland/translate-now/commit/a49d2cf5f5bff30b958effe5eecaa3f835f0389b))
* keep inline math formulas inside translated paragraphs ([#19](https://github.com/mechiland/translate-now/issues/19)) ([8eaecf8](https://github.com/mechiland/translate-now/commit/8eaecf86bcb343b702377b252fbae01f5a9413e5))

## [0.4.0](https://github.com/mechiland/translate-now/compare/v0.3.4...v0.4.0) (2026-11-23)


### Features

* translate PDFs side by side and export the translation ([#17](https://github.com/mechiland/translate-now/issues/17)) ([668b2a6](https://github.com/mechiland/translate-now/commit/668b2a6dcc21e5e4fcf7bc9305cd378da6600f20))

## [0.3.4](https://github.com/mechiland/translate-now/compare/v0.3.3...v0.3.4) (2026-11-18)


### Bug Fixes

* preserve links in translated text ([#15](https://github.com/mechiland/translate-now/issues/15)) ([496b0ac](https://github.com/mechiland/translate-now/commit/496b0ac5697d2d8fa68f79721905b605e0dcc623))

## [0.3.3](https://github.com/mechiland/translate-now/compare/v0.3.2...v0.3.3) (2026-11-16)


### Performance Improvements

* speed up extension popup startup ([#13](https://github.com/mechiland/translate-now/issues/13)) ([63fffbb](https://github.com/mechiland/translate-now/commit/63fffbbf54adb33388cdb40cbd1b6541e2858c78))

## [0.3.2](https://github.com/mechiland/translate-now/compare/v0.3.1...v0.3.2) (2026-11-16)


### Bug Fixes

* drop provider brand list from store descriptions ([#11](https://github.com/mechiland/translate-now/issues/11)) ([54c8ce9](https://github.com/mechiland/translate-now/commit/54c8ce9f9c93b4667495092ccbf0ded1ac2a5e58))

## [0.3.1](https://github.com/mechiland/translate-now/compare/v0.3.0...v0.3.1) (2026-11-14)


### Bug Fixes

* translate text in buttons and widget roles ([#9](https://github.com/mechiland/translate-now/issues/9)) ([cca807b](https://github.com/mechiland/translate-now/commit/cca807b534d3b8e4b8695880a88b6bd3fc47c461))

## [0.3.0](https://github.com/mechiland/translate-now/compare/v0.2.0...v0.3.0) (2026-11-14)


### Features

* rebuild the popup and options page with shadcn ([#6](https://github.com/mechiland/translate-now/issues/6)) ([fcf7304](https://github.com/mechiland/translate-now/commit/fcf7304a60f0a766e37f08de3ddf338d6f45f2a1))

## [0.2.0](https://github.com/mechiland/translate-now/releases/tag/v0.2.0) (2026-11-14)


### Features

* Tap Ctrl while hovering to translate a single paragraph ([#3](https://github.com/mechiland/translate-now/issues/3)) ([9834509](https://github.com/mechiland/translate-now/commit/9834509020dda9dd683c3851c905eacca0f40861))

## 0.1.1 - 2026-11-14

- Add automated Chrome Web Store API v2 and Firefox AMO submissions on version tags, with independent retries and credential dry runs.
- Declare Firefox data transmission accurately and require Firefox 140+ for built-in consent.
- Add privacy policy, store descriptions, reproducible AMO build instructions, and restricted source packaging.

## 0.1.0 - 2026-11-14

- Initial release: bring-your-own-key bilingual page translation, selection translation, multiple providers, translation styles, glossaries, and site rules.
