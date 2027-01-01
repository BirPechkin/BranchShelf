# BranchShelf 0.1.0

Find an earlier reply after regenerating a ChatGPT answer. Search every readable branch in an exported conversation and save the path you want as Markdown.

[**Open BranchShelf**](https://birpechkin.github.io/BranchShelf/) · [Download for offline use](https://github.com/BirPechkin/BranchShelf/releases/download/v0.1.0/index.html) · [Send feedback](https://github.com/BirPechkin/BranchShelf/issues/new?template=feedback.md)

## Find the missing answer in 30 seconds

1. Open BranchShelf and click **Try demo**. The current reply suggests tea and a short story.
2. Search for `memory`. The same prompt now shows an earlier suggestion to draw a map.
3. Clear the search to switch between both branches. Click **Save .md** to keep just the selected conversation path.

| Current reply | Search result for `memory` |
| --- | --- |
| ![Current branch with the suggestion to read a short story](demo-current.jpg) | ![Alternate branch with the suggestion to draw a map from memory](demo-search.jpg) |

## Read your own archive

For offline use, download the HTML file above and open it in your browser. Select **Open JSON** and choose one conversations JSON file from your unzipped ChatGPT export. The reader processes the file in browser memory. Close the tab to clear the view.

## Scope and privacy

Supports an array of conversations or one conversation with a mapping keyed by node ID, parent pointers and text strings in message.content.parts. Branch numbers follow leaf order. Current is marked only when current_node matches a leaf. Search filters paths and keeps their context.

Images, tools, system messages and hidden messages are omitted. Missing parents and cycles can make paths unreadable. Large archives can slow or freeze the tab. This preview uses synthetic fixtures. Compatibility with real exports needs testing.

Review downloaded Markdown before sharing or rendering it. It keeps original text, including private data, links and raw HTML.

## Contribute

Maintained by [BirPechkin](https://github.com/BirPechkin). [Report a bug](https://github.com/BirPechkin/BranchShelf/issues/new?template=feedback.md) or suggest an improvement. If you have an export that fails, share only the structure with invented text.

Run node check.cjs for logic checks. For browser tests install Python Playwright, run playwright install chromium and then python test.py from this directory. Report issues with browser version, steps, expected behavior and a small fictional sample. Never attach personal archives.

Version 0.1.0 introduces offline import, branch selection, search and Markdown download. Next priorities are testing more export formats and improving large archive handling.

Apache-2.0. Independent community project.
