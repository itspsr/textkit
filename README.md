<p align="center"><img src="assets/logo.svg" alt="TextKit logo" width="64" height="64"></p>

<h1 align="center">TextKit</h1>

<p align="center">Offline text cleanup and spreadsheet column formatting for desktop browsers.</p>

<p align="center">
  <a href="https://github.com/itspsr/textkit/actions/workflows/ci.yml"><img src="https://github.com/itspsr/textkit/actions/workflows/ci.yml/badge.svg" alt="TextKit automated checks"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-82536f" alt="MIT license"></a>
</p>

<p align="center"><a href="https://itspsr.github.io/textkit/demo/"><strong>Try the interactive demo</strong></a> · <a href="#browser-support-and-installation">Install for your browser</a> · <a href="https://itspsr.github.io/textkit/">Website</a></p>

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

## Text workspace

Open **Open text workspace** in the popup or try the tools in your browser.

| Tool | What it does | Open |
| --- | --- | --- |
| Compare two texts | Align revisions side by side with added, removed and changed lines. Optionally ignore case and extra spaces. | [Try](https://itspsr.github.io/textkit/workbench/#diff) |
| Compare two lists | Copy the first-only, second-only or shared entries. | [Try](https://itspsr.github.io/textkit/workbench/#lists) |
| Extract a spreadsheet column | Paste a table, select a header and export that column as lines, CSV, JSON or SQL. | [Try](https://itspsr.github.io/textkit/workbench/#column) |
| Build a cleanup recipe | Append trim, smart dedupe, sort and lowercase steps in your preferred order. Save a sequence locally. | [Try](https://itspsr.github.io/textkit/workbench/#recipe) |
| Mask contact details | Preview common email and phone matches, review them, and copy the masked text. | [Try](https://itspsr.github.io/textkit/workbench/#mask) |
| Open a local file | Drop or pick a TXT, CSV or TSV file, edit it in the workspace and download the result. | [Try](https://itspsr.github.io/textkit/workbench/#file) |

## Browser support and installation

<img src="docs/media/browsers/chrome.png" alt="Chrome" width="36" height="36"> <img src="docs/media/browsers/edge.png" alt="Edge" width="36" height="36"> <img src="docs/media/browsers/brave.png" alt="Brave" width="36" height="36"> <img src="docs/media/browsers/opera.png" alt="Opera" width="36" height="36"> <img src="docs/media/browsers/vivaldi.png" alt="Vivaldi" width="36" height="36"> <img src="docs/media/browsers/firefox.png" alt="Firefox" width="36" height="36"> <img src="docs/media/browsers/safari.png" alt="Safari" width="36" height="36">

| Desktop target | Installation |
| --- | --- |
| Chrome, Edge, Brave, Opera, Vivaldi (Chromium 121+) | Extract the source ZIP, open the browser’s extensions manager, enable Developer mode and choose **Load unpacked**. Select the folder containing `manifest.json`. |
| Firefox 121+ | At `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on** and select the extracted `manifest.json`. This development installation lasts until Firefox restarts. |
| Safari on Mac | With Python 3 and Xcode installed, run `python3 scripts/package.py safari`, then `xcrun safari-web-extension-converter dist/safari`. Open the generated project in Xcode, configure signing and build it for your Mac. Enable TextKit in Safari’s extension settings. |

[Download source ZIP](https://github.com/itspsr/textkit/archive/refs/heads/main.zip) · [Open the web workspace](https://itspsr.github.io/textkit/workbench/)

The web workspace also works independently of extension installation. Right-click capture belongs to the installed extension. Safari requires an Apple build; the source ZIP is not a signed app. Browser marks belong to their respective owners. [Logo source](https://github.com/alrra/browser-logos).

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

## First test

Paste a spreadsheet column with duplicate entries and extra spaces. Trim the values before removing duplicates, then inspect the JSON output.

[Browser support and installation](#browser-support-and-installation) · [Explore more projects by Pratik Kumar](https://itspsr.github.io/projects.html#start-here)

## Optional donation

If you love my work and would like to support TextKit, you can leave a Bitcoin tip. Every feature is free for everyone.

**Bitcoin mainnet** · `bc1qgragphxhay3882rktetftvtkwejewskmaxtj64`

<img src="docs/donation.png" alt="QR code for the Bitcoin donation address above" width="150">
