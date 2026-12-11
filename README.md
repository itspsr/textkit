# TextKit — Free Offline Text Tools for Chrome

![TextKit brand](assets/social-preview.svg)

**A fast, private, offline-first Chrome extension for everyday text editing.** Count words and characters, change letter case, clean whitespace, sort or deduplicate lines, find and replace text, and export plain text — without an account or internet connection.

[Install locally](#install) · [Features](#features) · [Privacy](#privacy) · [Roadmap](#roadmap) · [Contribute](#contributing)

> TextKit is an early open-source project. It is not yet published on the Chrome Web Store. Please test it locally before relying on it.

## About TextKit

TextKit brings practical text utilities into one lightweight browser popup. It is designed for writers, students, developers, researchers, and anyone who regularly edits text. The core tools run locally in your browser: your text is not sent to a server.

## Features

- **Text statistics:** word, character and sentence counts, plus estimated reading time.
- **Case conversion:** uppercase, lowercase, title case and sentence case.
- **Text cleanup:** normalize extra spaces and remove duplicate lines.
- **Line utilities:** reverse text and sort lines alphabetically.
- **Find and replace:** replace all occurrences of a phrase.
- **Export:** copy the result or download a plain-text file.
- **Offline-first:** no account, API key, backend or analytics required.

## Preview

![TextKit product overview](assets/hero.svg)

Animated promo: ![Animated TextKit logo and product message](assets/textkit-promo.gif). The scalable animated brand mark is also available at [assets/textkit-loop.svg](assets/textkit-loop.svg).

## Install

1. Download this repository as a ZIP and extract it, or clone it: git clone https://github.com/itspsr/textkit.git
2. Open Chrome and visit chrome://extensions.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the extracted project folder containing manifest.json.

## Development

Requirements: Node.js 18+ (only for local validation; the extension itself has no runtime dependencies).

    npm test
    npm run check

No build step or package installation is required for the extension. The package scripts use Node's built-in modules only.

## Privacy

- Text transformations run locally in the extension popup.
- No analytics, advertising, accounts, remote scripts, or API calls are included.
- Text is not intentionally persisted by the extension.
- Clipboard access is used only when you choose **Copy result**.
- Download access is initiated only when you choose **Download .txt**.

Read [PRIVACY.md](PRIVACY.md) for the privacy statement.

## Roadmap

- [x] Core text statistics and transformations
- [x] Find and replace, copy and TXT export
- [x] Local validation scripts and automated tests
- [x] Brand assets and a search-friendly project landing page
- [ ] Keyboard shortcuts
- [ ] Optional saved snippets with local-only storage
- [ ] Import/export of user preferences
- [ ] Accessibility and cross-browser testing
- [ ] Chrome Web Store release (after testing and review)

Roadmap items are plans, not promises or current features.

## Contributing

Issues, bug reports, documentation improvements and pull requests are welcome. Keep the extension offline-first and dependency-light. Do not add analytics, remote code, or network transmission of user text. Run npm test and npm run check before opening a pull request.

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Project links

- Website / project page: https://itspsr.github.io/textkit/
- Source code: https://github.com/itspsr/textkit
- Issues: https://github.com/itspsr/textkit/issues

## License

MIT — see [LICENSE](LICENSE).
