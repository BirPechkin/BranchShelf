# BranchShelf 0.5.1

Find an earlier reply after regenerating a ChatGPT answer. Search every readable branch in an exported conversation and save the path you want as Markdown.

[**Open BranchShelf**](https://birpechkin.github.io/BranchShelf/) · [Compare sample replies](https://birpechkin.github.io/BranchShelf/#demo) · [Download for offline use](https://github.com/BirPechkin/BranchShelf/releases/latest/download/index.html) · [Send feedback](https://github.com/BirPechkin/BranchShelf/issues/new?template=feedback.md)

## Try three examples

On the start screen, pick a question to compare alternate replies, find `console.log` in an earlier answer or select a conversation path for Markdown export. Each example uses fictional data. Choose **Close archive** to return to the examples.

## New in 0.5.0

Choose an archive or try the sample from the start screen. The reader starts in a supported browser language and lets you switch at any time. The sample, navigation and Markdown speaker headings follow the selected language. Your imported titles and messages stay unchanged. Clear filters with **Show all** or return to the start screen with **Close archive**. Closing an archive leaves the original file and any saved downloads on disk.

## New in 0.4.0

Open a ChatGPT ZIP directly or select a JSON file. The four counters cover the whole imported archive, even during a search. A prompt shared across several branches counts once. Two separate messages with identical text count twice. Word counts include code and use runs of letters and digits, with browser word segmentation for Chinese, Japanese and Thai when available.

[Try the demo](https://birpechkin.github.io/BranchShelf/#demo). Two chats with four branches contain six visible messages. Hide the shared prompts or filter the results and the totals stay the same.

## Recover code from an earlier reply

You regenerate a debugging answer and the logging code you tried disappears from view. If the export still contains the original reply, you can recover it locally.

1. [Open the demo](https://birpechkin.github.io/BranchShelf/#demo), enable **Code only** and search for `console.log`.
2. Choose **Compare** to see how the two answers differ and which prompts led to each one.
3. Click **Save .md** under the version you want. Check the saved conversation for secrets before attaching it to a bug report.

The demo uses fictional data. For private chats, download the single HTML file and open it offline.

## Guides

- [What to check before sharing a ChatGPT answer](https://birpechkin.github.io/BranchShelf/share.html)
- [Rebuild a branched conversation in JavaScript](https://birpechkin.github.io/BranchShelf/branches.html)

## New in 0.3.0

Choose **Compare** and check **Hide shared messages** to skip the common opening of two paths. The number in parentheses counts shared visible messages. BranchShelf compares message IDs, so independently written replies stay visible even when their text is identical. **Save .md** always includes the full readable path. Changing the comparison resets the checkbox.

## Features introduced in 0.2.0

Choose English, Deutsch, Español, Français, Italiano, Português, Polski, Türkçe, Русский, 日本語, 한국어 or 简体中文. English is the fallback. Changing the interface language leaves your archive untouched. Use ◐ to toggle dark mode.

Choose **Compare** to open a second branch of the same chat, including a branch outside the search results. Each column has its own download button. On narrow screens the two paths stack vertically.

The **Code only** filter searches complete Markdown code blocks fenced by triple backticks at the start of a line. Results include the surrounding conversation. Inline code and indented fences are excluded.

## Find the missing answer in 30 seconds

1. Choose English and click **Try demo**. The current reply suggests tea and a short story.
2. Search for `memory`. The same prompt now shows an earlier suggestion to draw a map.
3. Clear the search to switch between both branches. Click **Save .md** to keep just the selected conversation path.

Screenshots from version 0.1.0

| Current reply | Search result for `memory` |
| --- | --- |
| ![Current branch with the suggestion to read a short story](demo-current.jpg) | ![Alternate branch with the suggestion to draw a map from memory](demo-search.jpg) |

## Read your own archive

For offline use, download the HTML file above and open it in your browser. Select **Open ZIP / JSON** and choose your export ZIP or an extracted conversation JSON file. The reader processes the file in browser memory. Close the tab to clear the view.

ZIP import reads conversations.json and numbered parts such as conversations-001.json inside folders, skipping unrelated files. Supports standard ZIP with stored or deflated entries, up to 256 matching files and 64 MiB total uncompressed conversation JSON. Encrypted archives and ZIP64 are unsupported. Deflate needs a browser with DecompressionStream deflate-raw support. If import fails, extract the archive and select one JSON file at a time. Failed imports leave the previous view intact.

## Scope and privacy

Supports an array of conversations or one conversation with a mapping keyed by node ID, parent pointers and text strings in message.content.parts. Branch numbers follow leaf order. Current is marked only when current_node matches a leaf. Search filters paths and keeps their context.

Images, tools, system messages and hidden messages are omitted. Missing parents and cycles can make paths unreadable. Large archives can slow or freeze the tab. This preview uses synthetic fixtures. Compatibility with real exports needs testing.

Review downloaded Markdown before sharing or rendering it. It keeps original text, including private data, links and raw HTML.

## Contribute

Maintained by [BirPechkin](https://github.com/BirPechkin). [Report a bug](https://github.com/BirPechkin/BranchShelf/issues/new?template=feedback.md) or suggest an improvement. If you have an export that fails, share only the structure with invented text.

Run `node check.cjs` and `python zip-test.py` for logic and ZIP checks (Node 24 and Python 3). For browser tests install Python Playwright, run playwright install chromium and then python test.py from this directory. Report issues with browser version, steps, expected behavior and a small fictional sample. Never attach personal archives.

See the [release history](https://github.com/BirPechkin/BranchShelf/releases) for previous versions. The next priorities are testing more export formats and improving large archive handling.

Apache-2.0. Independent community project.
