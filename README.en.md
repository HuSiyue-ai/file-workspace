<div align="center">

<h1>Give Codex a sidebar superpower.</h1>

<p><strong>Read reports, edit Markdown, and open local pages alongside the conversation.</strong></p>

<p>
  <a href="https://github.com/HuSiyue-ai/file-workspace/actions/workflows/check.yml"><img src="https://github.com/HuSiyue-ai/file-workspace/actions/workflows/check.yml/badge.svg?branch=main" alt="Checks"></a>
  <a href="https://github.com/HuSiyue-ai/file-workspace/releases/latest"><img src="https://img.shields.io/github/v/tag/HuSiyue-ai/file-workspace?label=version&amp;color=2563eb" alt="Version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2563eb" alt="MIT License"></a>
</p>

<p><a href="README.md">简体中文</a> · <strong>English</strong></p>

<p><a href="#browse-your-project">Browse</a> · <a href="#edit-and-discuss">Edit & discuss</a> · <a href="#read-each-format">File previews</a> · <a href="#installation">Install</a> · <a href="https://github.com/HuSiyue-ai/file-workspace/issues">Feedback</a></p>

<p align="center"><a href="docs/images/showcase/cover.webp"><img src="docs/images/showcase/frames/cover.svg" alt="file-workspace — Read. Edit. Explore. Concept cover" width="680"></a></p>

</div>

## How many windows does it take to check one finding?

Ask Codex to review an experiment and the evidence scatters. The explanation is in Markdown, the outlier is in a CSV, and the chart is in a PDF. Each time you switch windows to verify something, you have to find your place in the conversation again.

**file-workspace puts the project tree and previews alongside the conversation.** It began as a Markdown math viewer and grew to cover the files you reach for while reviewing, writing, and asking follow-up questions.

| When you need to | Use the sidebar to |
| :--- | :--- |
| Find your place | Switch files in the [tree](#file-tree-switch-files-without-losing-context) or jump to a section with the [outline](#outline-navigate-the-structure-of-a-document) |
| Change a passage or ask about it | [Edit one Markdown block](#block-editing-reveal-only-the-source-you-need) or [quote it with a comment](#selection-comments-keep-a-question-with-its-passage) |
| Check supporting files | Scroll a [PDF](#pdf-search-the-report-jump-to-a-bookmark), read [Word](#word-documents), open [local HTML](#local-html), or filter a [CSV](#csv--tsv-filter-first-then-read) |

## Browse your project

### File tree: switch files without losing context

Notes, data, figures, and reports sit together in the project tree. Single-click a file to replace the **current preview**, preserving expanded folders, tree width, and position within the page session.

<p align="center"><a href="docs/images/showcase/retina/01-tree-2x.jpg"><img src="docs/images/showcase/frames/01-tree.svg" alt="File tree: expanded notes and distinct file icons at two-times display resolution" width="340"></a></p>

- **Click a folder** to expand or collapse it; **double-click** to enter. Use `↑` to go up, or the locate button to find the active file.
- Switch roots from the project menu or pin local and configured SSH folders. Back and Forward revisit files and folders opened in the tab.
- Drag the divider to resize the tree; collapse it to restore the document's full width. Both areas scroll independently.
- Right-click to copy a path, add a file to chat, or open it in the Codex right pane. Supported local files can also open in their default app.

### Outline: navigate the structure of a document

Open **Outline** to browse a long Markdown document by heading. The current section follows your scroll position. The same panel shows PDF bookmarks.

<p align="center"><a href="docs/images/showcase/retina/10-outline-2x.jpg"><img src="docs/images/showcase/frames/10-outline.svg" alt="Document outline: expanded heading hierarchy and current reading location" width="340"></a></p>

- Expand individual sections or expand / collapse the entire heading hierarchy.
- The outline shares the resizable sidebar with the file tree; switch or hide it whenever needed.

## Edit and discuss

### Block editing: reveal only the source you need

**Read** mode locks the document for browsing and selection. Switch to **Edit**, then click a paragraph, list, or code block. Only that block reveals its Markdown; surrounding headings, equations, and images stay rendered.

<p align="center"><a href="docs/images/showcase/retina/02-editor-2x.jpg"><img src="docs/images/showcase/frames/02-editor.svg" alt="Block editing: bold and inline-math source in one passage, with rendered display math below" width="600"></a></p>

1. Select **Edit** and click a block. For ordinary text and code, the editor attempts to place the caret at the clicked position.
2. Change the text, then click another block. The previous one renders again and the next reveals its source.
3. Use **Source** mode for whole-document changes. Undo and redo are supported.
4. Click **Save** or press `Ctrl+S` to write to disk. An external-change conflict prevents an overwrite; the original file is backed up before saving.

Editing supports existing UTF-8 `.md` / `.markdown` documents.

### Selection comments: keep a question with its passage

Keep the quotation and your own thought separate, collect several passages, then add them to the conversation together. Confirmed comments appear as numbered bubbles you can revisit.

<p align="center"><a href="docs/images/showcase/retina/05-comments-2x.jpg"><img src="docs/images/showcase/frames/05-comments.svg" alt="Comment close-up: a numbered bubble on the first passage and a compact input beside the next" width="600"></a></p>

1. Select text, click **Comment…**, and enter a question or requested change in the compact input.
2. Confirm with `✓` to keep a numbered bubble, then continue selecting passages.
3. Open **Comments N** in the toolbar to edit individual comments or remove quotations.
4. Choose **Add to chat draft** to include each quote with its comment. **Nothing is sent automatically.**

Comments live in the current tab's memory and disappear when it closes. They are not permanent Markdown annotations or native host comment cards.

## Read each format

### Math: keep the derivation in the document

Inline equations flow with the sentence; display equations get their own space. Matrices, fractions, integrals, and scripts are rendered locally with KaTeX.

<p align="center"><a href="docs/images/showcase/retina/03-math-2x.jpg"><img src="docs/images/showcase/frames/03-math.svg" alt="Math close-up: inline notation, a transition matrix, and an underbrace" width="600"></a></p>

- Use `$...$` for inline math and `$$...$$` for display math.
- Mix equations into paragraphs, lists, blockquotes, and tables.

Wide inline equations scroll horizontally. Set a reading font size between 10 and 32 px.

Try the [equation notes](examples/atlas-lab/notes/equations.md).

### Diagrams: inline, readable, and zoomable

Mermaid code blocks become diagrams inside the document. Inspect the workflow, then keep reading the explanation immediately below it.

<p align="center"><a href="docs/images/showcase/retina/04-mermaid-vector.svg"><img src="docs/images/showcase/frames/04-mermaid.svg" alt="Mermaid close-up: the native SVG output of a colored branching workflow" width="600"></a></p>

- Hover or focus the diagram to reveal `−`, `+`, and reset controls.
- Use `Ctrl` / `⌘` + wheel to zoom, then drag to pan.
- Zoom retains the diagram's allocated height rather than pushing the following text down.
- Read mode shows the diagram; edit and source modes retain its definition. A parsing error leaves the source available for inspection.

Try the [data pipeline](examples/atlas-lab/notes/pipeline.md).

### Images: from the full frame to the details

Open images in the same workspace. Fit the complete image, then zoom in to inspect a screenshot, figure, or photograph.

<p align="center"><a href="docs/images/showcase/retina/06-images-2x.jpg"><img src="docs/images/showcase/frames/06-images.svg" alt="Image viewer: a complete alpine scene with zoom, fit-to-window, and actual-size controls" width="600"></a></p>

- Wheel zoom is centered on the pointer; drag after zooming in. The toolbar offers `−`, `+`, fit-to-window, and actual size.
- Double-click to switch fit / actual size. Focus the image area to use keyboard zoom and pan shortcuts.
- Pixel dimensions and format are shown. PNG, JPEG, GIF, WebP, SVG, BMP, ICO, and AVIF decoding depends on the host.
- Markdown embeds support local relative paths, spaces and Chinese characters in paths, reference images, and Obsidian image syntax.

The [alpine sample](examples/atlas-lab/figures/alpine-lake.webp) is AI-generated artwork used to demonstrate the viewer.

### PDF: search the report, jump to a bookmark

Scroll continuously across page breaks. Hold `Ctrl` and scroll to zoom around the pointer. Jump by page number or bookmark, or search the text and open a highlighted match.

<p align="center"><a href="docs/images/showcase/retina/07-pdf-continuous-2x.jpg"><img src="docs/images/showcase/frames/07-pdf-continuous.svg" alt="Continuous PDF reading at 75 percent zoom, with parts of two pages visible" width="560"></a></p>

[Try the Atlas Lab report](examples/atlas-lab/reports/benchmark-report.pdf) · [PDF dependencies](docs/installation.en.md)

### Word documents

Click a `.docx` file to read its headings, text, tables, and embedded images. The preview reflows to fit the pane. To edit or inspect the original layout, open the file in its default app.

<p align="center"><a href="docs/images/showcase/retina/11-word-2x.jpg"><img src="docs/images/showcase/frames/11-word.svg" alt="Word preview with a review checklist, formatted text, and a table" width="580"></a></p>

### Local HTML

Right-click an `.html` or `.htm` file and select **Open in Codex’s right pane** to hand the local page to Codex’s web preview. Single-click the file to read its source in file-workspace.

<p align="center"><a href="docs/images/showcase/retina/12-html-2x.jpg"><img src="docs/images/showcase/frames/12-html.svg" alt="Context menu with Open in Codex’s right pane focused" width="320"></a></p>

### CSV / TSV: filter first, then read

Inspect experiment logs and exported data without first opening a spreadsheet app. The viewer provides columns, filtering, pagination, and a raw-text view.

<p align="center"><a href="docs/images/showcase/retina/08-csv-2x.jpg"><img src="docs/images/showcase/frames/08-csv.svg" alt="CSV viewer: filtering 48 fictional records down to four review items, preserving headers and row numbers" width="600"></a></p>

- Filter the loaded table by a keyword while retaining original row numbers for reference.
- Toggle whether the first row is a header, and page through longer tables.
- Switch between **Table** and **Raw text** to inspect delimiters and original content.
- This is a read-only viewer: it does not edit cells or evaluate formulas. Size and row / column limits are reported rather than silently ignored.

Try the [48-record CSV](examples/atlas-lab/data/benchmark.csv). All data is fictional.

### Code: highlighted and read-only

Jump from a document into its implementation. Syntax highlighting distinguishes functions, strings, comments, and keywords.

<p align="center"><a href="docs/images/showcase/retina/09-code-2x.jpg"><img src="docs/images/showcase/frames/09-code.svg" alt="Code close-up: a Python data class, type annotations, and a Chinese docstring" width="560"></a></p>

- Language detection follows the file type; ordinary UTF-8 text is also readable.
- Highlighting assets ship with the plugin, without runtime CDN requests.
- Source is read, not executed. Use an external editor to change code files.
- Notebooks show raw JSON.

Try the [Python sample](examples/atlas-lab/src/reconstruct.py).

## Installation

**Windows desktop** requires Python **3.12+**, Codex desktop with local plugin support, and a CLI with the `codex plugin` command. Native file dialogs use Tkinter.

For an existing installation, see the [upgrade guide](docs/installation.en.md). For a server, see the [Linux / SSH guide](docs/linux-ssh-installation.en.md).

### 1. Clone, build, and check

Choose a directory you intend to keep, then run in PowerShell:

```powershell
git clone https://github.com/HuSiyue-ai/file-workspace.git
cd file-workspace
python build.py
python doctor.py
```

### 2. Register the local plugin

Continue from the repository root:

```powershell
codex plugin marketplace add .
codex plugin add markdown-math-preview@markdown-preview-local
```

The display name is **file-workspace**. Commands retain the legacy internal ID for compatibility. Build locally first; the GitHub URL alone is not a ready-to-install remote plugin source.

### 3. Open it in the sidebar

Quit and reopen Codex. Select **+ → file-workspace** in the tab bar and choose a project folder, or open a Markdown file and select **file-workspace** from its **Open** menu.

When upgrading to **1.16.0**, restart once to refresh the Word and HTML file registrations.

<details>
<summary><strong>Enable PDF previews</strong></summary>

```powershell
python -m pip install -r requirements-pdf.txt
```

Run `python doctor.py` to inspect the actual PDF Python environment. The plugin prefers an available Codex PDF runtime, then the build interpreter. Override it with `FILE_WORKSPACE_PDF_PYTHON`. The doctor only checks; it does not install software or change settings.

</details>

## Data, saves, and compatibility

- **Local rendering.** The plugin does not upload files, fetch remote images, or execute document code. Quotations explicitly added to chat enter its draft and are then handled by Codex.
- **Explicit saves.** Original-file versions are checked and backups go to `~/.codex/backups/file-preview/`. Unsaved drafts and in-memory comments are not permanent backups.
- **Access boundaries.** A selected file or project establishes an anchor; subsequent browsing can reach the same drive. **This is not a project-directory sandbox.** UNC / network shares are unsupported.
- **Host compatibility.** Native tabs usually display the plugin name; the active file name appears in the plugin toolbar. Project detection and chat-draft entry points depend on the host. Manual folder selection remains available.

See [support and limitations](docs/limitations.md) for format and size limits. This independent project is evolving; every Codex desktop version has not been validated.

## Documentation and development

[Installation](docs/installation.en.md) · [Limitations](docs/limitations.md) · [Architecture](docs/architecture.md) · [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md) · [Visual assets](docs/visuals.md)

<details>
<summary><strong>Run development checks</strong></summary>

Requires Python 3.12+ and Node.js:

```powershell
python -m pip install -r requirements-dev.txt
python build.py
python check.py --require-pdf
```

Without PDF dependencies, run `python check.py` for the other checks. `python dev_preview.py` provides an isolated UI bound only to `127.0.0.1`, intercepting chat-draft requests so they do not reach real conversations. It does not replace desktop-host compatibility testing.

</details>

## License and acknowledgements

[MIT](LICENSE) © HuSiyue-ai. Third-party components retain their licenses; see [third-party notices](THIRD-PARTY-NOTICES.md).

Built with Marked, KaTeX, Mermaid, DOMPurify, highlight.js, pypdfium2, and other open-source components. Designed, tested, and maintained by **HuSiyue-ai** around everyday needs, with AI-assisted development. Not affiliated with or endorsed by OpenAI.

The cover is AI-generated concept artwork. Feature images show the actual viewer with fictional demo files. Click an image to open its original.
