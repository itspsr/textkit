# TextKit — Free Offline Text Tools for Chrome

![TextKit brand](assets/social-preview.svg)

**Free, privacy-first Chrome text tools** for word counting, character counting, case conversion, whitespace cleanup, duplicate-line removal, line sorting, find and replace, and TXT export. Lightweight, offline-first and open source.

[Download latest Chrome package](https://github.com/itspsr/textkit/releases/latest/download/textkit-chrome.zip) · [Install guide](#download-and-install) · [About](#about-textkit) · [Privacy](PRIVACY.md) · [Contribute](CONTRIBUTING.md)

> **Project status:** early open-source MVP. TextKit is not yet published on the Chrome Web Store. Download the ZIP from Releases or load the source folder locally.

## About TextKit

TextKit is a small collection of everyday text utilities in one Chrome extension. It is made for students, writers, developers, researchers, editors and professionals who need quick text cleanup without switching websites or pasting private content into online tools.

The current MVP processes text locally in the browser. It does not require an account, API key, backend service or internet connection for its core transformations. TextKit is free and open source under the MIT License.

## Features

- **Word counter and character counter:** see word, character and sentence counts, plus estimated reading time.
- **Case converter:** uppercase, lowercase, title case and sentence case.
- **Text cleaner:** normalize extra spaces and remove duplicate lines.
- **Line tools:** reverse text and sort lines alphabetically.
- **Find and replace:** replace all occurrences of a phrase.
- **TXT export:** copy transformed text or download a plain-text file.
- **Offline-first privacy:** no analytics, advertising, remote AI calls or account required in the current MVP.

## Preview

![TextKit extension preview](assets/hero.svg)

![TextKit animated promo](assets/textkit-promo.gif)

Brand assets: [logo](assets/logo.svg) · [social preview](assets/social-preview.svg) · [animated mark](assets/textkit-loop.svg)

## Download and install

1. Open [TextKit Releases](https://github.com/itspsr/textkit/releases).
2. Download **textkit-chrome.zip** from the latest release.
3. Extract the ZIP into a folder on your computer.
4. In Chrome, open chrome://extensions.
5. Turn on **Developer mode**.
6. Select **Load unpacked** and choose the extracted folder.

## Run from source

Clone or download this repository, then load the project folder containing manifest.json using the same Chrome steps above.

    git clone https://github.com/itspsr/textkit.git
    cd textkit
    npm test
    npm run check

Node.js 18+ is needed only for local validation. The extension itself has no runtime npm dependencies and requires no build step.

## SEO keywords

Relevant search terms: free Chrome text tools, offline text editor extension, Chrome word counter, character counter extension, case converter, text cleaner, uppercase lowercase converter, remove duplicate lines, sort text lines, find and replace text, privacy-first writing tools, lightweight Chrome productivity extension.

These phrases describe actual product features; no ranking or traffic outcome is guaranteed.

## Privacy

Text transformations run locally in the extension popup. The current MVP does not include analytics, advertising, account registration, remote scripts or network transmission of entered text. Clipboard writing and TXT download happen only when you choose those actions.

Read the full [TextKit Privacy Statement](PRIVACY.md).

## Roadmap

- [x] Core text statistics and transformations
- [x] Find and replace, copy and TXT export
- [x] Automated validation and tests
- [x] Logo, preview artwork and animated promo
- [x] GitHub Actions package build
- [ ] Keyboard shortcuts
- [ ] Optional saved snippets using local-only storage
- [ ] Import/export preferences
- [ ] Accessibility and cross-browser testing
- [ ] Chrome Web Store publication after testing and review

Roadmap items are planned, not current features or guarantees.

## Contributing

Bug reports, documentation improvements and pull requests are welcome. Keep the extension privacy-first and dependency-light. Do not add analytics, remote code or network transmission of user text. Run npm test and npm run check before submitting changes.

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Project links

- Website: https://itspsr.github.io/textkit/
- Source code: https://github.com/itspsr/textkit
- Releases: https://github.com/itspsr/textkit/releases
- Issues: https://github.com/itspsr/textkit/issues

## License

MIT — see [LICENSE](LICENSE).
