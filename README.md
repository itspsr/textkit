<p align="center"><img src="assets/logo.svg" alt="TextKit logo" width="64" height="64"></p>

<h1 align="center">TextKit</h1>

<p align="center">Offline text cleanup and spreadsheet column formatting for Chrome.</p>

<p align="center">
  <a href="https://github.com/itspsr/textkit/actions/workflows/ci.yml"><img src="https://github.com/itspsr/textkit/actions/workflows/ci.yml/badge.svg" alt="TextKit automated checks"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-82536f" alt="MIT license"></a>
</p>

<p align="center"><a href="https://itspsr.github.io/textkit/demo/"><strong>Try the interactive demo</strong></a> · <a href="#install-in-chrome">Install in Chrome</a> · <a href="https://itspsr.github.io/textkit/">Website</a></p>

![TextKit product illustration showing live text counts and quick editing actions](assets/hero.svg)

TextKit turns a copied column into a SQL list, removes duplicate lines from a shortlist, or joins wrapped text into a paragraph. Every tool is free, and editing runs locally in your browser.

## From spreadsheet to SQL, CSV or JSON

Paste one cell per line. The formatter skips blank rows and handles punctuation according to the selected format. Preview the result before applying it, or undo the change to recover your original column.

![Animated example cycling through SQL, CSV and JSON outputs for the same three spreadsheet cells](docs/media/column-formats.gif)

| Format | Output for the example above |
| --- | --- |
| SQL IN list | `('Patna', 'Delhi, India', 'O''Brien')` |
| CSV row | `Patna,"Delhi, India",O'Brien` |
| JSON array | `["Patna","Delhi, India","O'Brien"]` |

## Everyday tools

| Tool | What it does |
| --- | --- |
| Text statistics | Count words, characters and sentences as you type. Estimate reading time at 200 words per minute. |
| Case conversion | Switch between UPPERCASE, lowercase, Title Case and Sentence case. |
| Whitespace cleanup | Trim each line, collapse repeated spaces and tabs, and reduce extra blank lines. |
| Duplicate lines | Remove blank lines and repeated lines after trimming. Matching is case-sensitive. |
| Sort and reverse | Sort lines alphabetically, or reverse the characters in the entire text. |
| Find and replace | Find a literal phrase and replace every matching occurrence. |
| Copy, export and clear | Copy the result to your clipboard, download a plain-text .txt file, or clear the editor. |

## Formatting workflows

| Tool | What it does | Try it |
| --- | --- | --- |
| Excel column formatter | Paste one value per line. Skip blank rows and turn the column into a CSV row, a JSON string array or a quoted SQL IN list. | [Demo](https://itspsr.github.io/textkit/demo/#sql) |
| Cleanup recipes | Clean and alphabetize a list in one operation, or join wrapped lines into one paragraph. | [Demo](https://itspsr.github.io/textkit/demo/#clean) |
| Preview and undo | Inspect the proposed result before applying a formatting change. Undo restores the original text. | [Demo](https://itspsr.github.io/textkit/demo/#preview) |
| Smart duplicate removal | Match lines regardless of case or surrounding spaces. Keep the first spelling and original order. | [Demo](https://itspsr.github.io/textkit/demo/#smart) |
| Right-click selection | Highlight text on a webpage and choose “Open selection in TextKit” to edit it in a new tab. The web demo simulates that menu. | [Demo](https://itspsr.github.io/textkit/demo/#selection) |

## Install in Chrome

1. [Download the source ZIP](https://github.com/itspsr/textkit/archive/refs/heads/main.zip) and extract it.
2. Open `chrome://extensions` in desktop Chrome and enable **Developer mode**.
3. Choose **Load unpacked** and select the extracted folder containing `manifest.json`.
4. Open **TextKit** from the Extensions menu. To edit text already on a webpage, highlight it and choose **Open selection in TextKit** from the right-click menu.

## Privacy

The extension processes editor text locally. Right-click selections pass through temporary browser session storage so the editor can open them in a new tab. TextKit removes the stored selection after the editor reads it. [Read the privacy statement](PRIVACY.md).

## Development

TextKit uses Manifest V3, vanilla JavaScript and CSS. The extension loads directly from the repository. Use Node.js 18 or later to run the tests and project checks.

```sh
git clone https://github.com/itspsr/textkit.git
cd textkit
npm test
npm run check
```

[Contribution guide](CONTRIBUTING.md) · [Report an issue](https://github.com/itspsr/textkit/issues) · [MIT license](LICENSE)

## Optional donation

If you love my work and would like to support TextKit, you can leave a Bitcoin tip. Every feature is free for everyone.

**Bitcoin mainnet** · `bc1qgragphxhay3882rktetftvtkwejewskmaxtj64`

<img src="docs/donation.png" alt="QR code for the Bitcoin donation address above" width="150">
