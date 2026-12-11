# TextKit — Free Offline Text Tools for Chrome

![TextKit brand](assets/social-preview.svg)

**Free, privacy-first Chrome text tools** for word counting, character counting, case conversion, whitespace cleanup, duplicate-line removal, line sorting, find and replace, and TXT export. Lightweight, offline-first and open source.

[Download TextKit for Chrome](https://github.com/itspsr/textkit/archive/refs/heads/main.zip) · [Install guide](#download-and-install) · [About](#about-textkit) · [Privacy](PRIVACY.md) · [Contribute](CONTRIBUTING.md)

> **Project status:** early open-source MVP. TextKit is not yet published on the Chrome Web Store. Download the current source ZIP and load the extracted extension folder locally.

## About TextKit

TextKit is a small collection of everyday text utilities in one Chrome extension. It is made for students, writers, developers, researchers, editors and professionals who need quick text cleanup without switching websites or pasting private content into online tools.

The current MVP processes text locally in the browser. It does not require an account, API key, backend service or internet connection for its core transformations. TextKit core is free and the source is available under the MIT License.

## TextKit Plus

[Try the interactive demo](https://itspsr.github.io/textkit/demo/) or [download the current source](https://github.com/itspsr/textkit/archive/refs/heads/main.zip). Extract the ZIP and load its manifest folder in Chrome.

| Supporter tool | Example |
| --- | --- |
| Excel column formatter | Convert one value per line into a CSV row, JSON array or quoted SQL IN list. Blank rows are skipped. |
| One-click recipes | Clean and sort a list or join wrapped lines into a paragraph. Preview the recipe, then apply it. |
| Preview and undo | Inspect a proposed supporter change and restore the original after applying it. |
| Smart duplicate removal | Treat “Patna” and “ patna ” as one entry and keep the first spelling and order. |
| Right-click cleanup | Select webpage text and choose **Open selection in TextKit** to edit it in a new tab. |

### Donation unlock

Open **TextKit Plus → Unlock with a Bitcoin donation** in the installed extension. Scan its QR or copy the displayed Bitcoin mainnet address. Donate any amount. Email the installation request ID and transaction ID to the maintainer using the address shown. After manual payment verification and approval, click **Check approval** online once. All five tools then work offline in that Chrome profile. Reinstalling clears local activation. The unlock is an open-source supporter model. [Maintainer approval guide](docs/support/README.md).

## Free features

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

1. [Download the current extension source ZIP](https://github.com/itspsr/textkit/archive/refs/heads/main.zip).
2. Locate the downloaded **textkit-main.zip**.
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

TextKit Plus also supports Excel column to SQL IN list, column to JSON array, CSV row formatting, case-insensitive duplicate removal and browser selection cleanup.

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
