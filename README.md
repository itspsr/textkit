# TextKit

![TextKit — everyday text tools for Chrome](assets/social-preview.svg)

Clean a pasted list, count words, or turn a spreadsheet column into a SQL list without uploading your text. TextKit runs locally in Chrome and is open source under the MIT license.

**[Explore the website](https://itspsr.github.io/textkit/) · [Try the interactive demo](https://itspsr.github.io/textkit/demo/) · [Download for Chrome](https://github.com/itspsr/textkit/archive/refs/heads/main.zip)**

## See it in action

Paste three spreadsheet cells into the **Plus column formatter** and choose your output.

| Pasted column | SQL IN list |
| --- | --- |
| Patna<br>Delhi, India<br>O'Brien | `('Patna', 'Delhi, India', 'O''Brien')` |

![Animated preview of the TextKit extension](assets/textkit-promo.gif)

## Free tools

| Tool | What it does |
| --- | --- |
| Text statistics | Count words, characters and sentences as you type. Estimate reading time at 200 words per minute. |
| Case conversion | Switch between UPPERCASE, lowercase, Title Case and Sentence case. |
| Whitespace cleanup | Trim each line, collapse repeated spaces and tabs, and reduce extra blank lines. |
| Duplicate lines | Remove blank lines and repeated lines after trimming. Capitalization matters in the free tool. |
| Sort and reverse | Sort lines alphabetically, or reverse the characters in the entire text. |
| Find and replace | Find a literal phrase and replace every matching occurrence. |
| Copy, export and clear | Copy the result to your clipboard, download a plain-text .txt file, or clear the editor. |

## TextKit Plus

| Supporter tool | What it does | Try it |
| --- | --- | --- |
| Excel column formatter | Paste one value per line. Skip blank rows and turn the column into a CSV row, a JSON string array or a quoted SQL IN list. | [Demo](https://itspsr.github.io/textkit/demo/#sql) |
| Cleanup recipes | Clean and alphabetize a list in one operation, or join wrapped lines into one paragraph. | [Demo](https://itspsr.github.io/textkit/demo/#clean) |
| Preview and undo | Inspect the proposed result before applying a Plus change. Undo restores the original text. | [Demo](https://itspsr.github.io/textkit/demo/#preview) |
| Smart duplicate removal | Match lines regardless of case or surrounding spaces. Keep the first spelling and original order. | [Demo](https://itspsr.github.io/textkit/demo/#smart) |
| Right-click selection | Highlight text on a webpage and choose “Open selection in TextKit” to edit it in a new tab. The web demo simulates that menu. | [Demo](https://itspsr.github.io/textkit/demo/#selection) |

## Download and install

1. [Download the current source ZIP](https://github.com/itspsr/textkit/archive/refs/heads/main.zip) and extract it.
2. In desktop Chrome, open `chrome://extensions` and enable **Developer mode**.
3. Select **Load unpacked** and choose the extracted folder containing `manifest.json`.
4. Open TextKit from the Extensions menu. The free tools are ready to use.

### Unlock Plus

In the extension, open **TextKit Plus → Unlock with a Bitcoin donation**. Scan the Bitcoin mainnet QR or copy the address, donate any amount, and privately email the installation request ID and transaction ID to the maintainer at the address shown. After manual approval, click **Check approval** online once. Plus then works offline in that Chrome profile. Reinstalling clears the local activation. [Maintainer approval guide](docs/support/README.md)

## Privacy and development

Editor text stays in your browser. The approval check sends a hashed installation ID to the project website. [Privacy details](PRIVACY.md)

The extension uses Manifest V3 and has no build step or runtime npm dependencies. To validate a checkout with Node.js 18 or newer:

```sh
npm test
npm run check
```

[Contributing](CONTRIBUTING.md) · [Report an issue](https://github.com/itspsr/textkit/issues) · [MIT license](LICENSE)
