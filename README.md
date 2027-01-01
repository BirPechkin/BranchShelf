# BranchShelf 0.1.0

Find an earlier reply after regenerating a ChatGPT answer. Search every readable branch in an exported conversation and save the path you want as Markdown.

## Try it in a minute

[Open BranchShelf](https://birpechkin.github.io/BranchShelf/) or [download index.html](https://github.com/BirPechkin/BranchShelf/releases/download/v0.1.0/index.html) and open it locally. Click **Try demo**. Search for **memory** to recover the alternate reply. Clear the query to switch between both paths. **Save .md** includes the shared prompt and the selected replies.

For your own data, unzip your export and open one conversations JSON file at a time. Processing happens in memory. Close the tab to clear the view. No account, server or build step is required.

## Scope and privacy

Supports an array of conversations or one conversation with a mapping keyed by node ID, parent pointers and text strings in message.content.parts. Branch numbers follow leaf order. Current is marked only when current_node matches a leaf. Search filters paths and keeps their context.

Images, tools, system messages and hidden messages are omitted. Missing parents and cycles can make paths unreadable. Large archives can slow or freeze the tab. This preview uses synthetic fixtures. Compatibility with real exports needs testing.

Review downloaded Markdown before sharing or rendering it. It keeps original text, including private data, links and raw HTML.

## Contribute

Maintained by [BirPechkin](https://github.com/BirPechkin). [Report a bug](https://github.com/BirPechkin/BranchShelf/issues/new) or suggest an improvement. If you have an export that fails, share only the structure with invented text.

Run node check.cjs for logic checks. For browser tests install Python Playwright, run playwright install chromium and then python test.py from this directory. Report issues with browser version, steps, expected behavior and a small fictional sample. Never attach personal archives.

Version 0.1.0 introduces offline import, branch selection, search and Markdown download. Next priorities are testing more export formats and improving large archive handling.

Apache-2.0. Independent community project.
