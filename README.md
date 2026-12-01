<div align="center">

<h1>让 Codex 的右侧，直接开挂。</h1>

<p><strong>聊天留在左边，右边翻报告、改 Markdown、开本地网页。</strong></p>

<p>
  <a href="https://github.com/HuSiyue-ai/file-workspace/actions/workflows/check.yml"><img src="https://github.com/HuSiyue-ai/file-workspace/actions/workflows/check.yml/badge.svg?branch=main" alt="Checks"></a>
  <a href="https://github.com/HuSiyue-ai/file-workspace/releases/latest"><img src="https://img.shields.io/github/v/tag/HuSiyue-ai/file-workspace?label=version&amp;color=2563eb" alt="Version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2563eb" alt="MIT License"></a>
</p>

<p><strong>简体中文</strong> · <a href="README.en.md">English</a></p>

<p><a href="#浏览项目">浏览项目</a> · <a href="#编辑与讨论">编辑与讨论</a> · <a href="#多格式阅读">多格式阅读</a> · <a href="#安装">安装</a> · <a href="https://github.com/HuSiyue-ai/file-workspace/issues">反馈</a></p>

<p align="center"><a href="docs/images/showcase/cover.webp"><img src="docs/images/showcase/frames/cover.svg" alt="file-workspace — Read. Edit. Explore. 概念封面" width="680"></a></p>

</div>

## 刚看出一点门道，又得切出去找文件

你让 Codex 检查一份实验报告。推导在 Markdown，异常数据在 CSV，图放在 PDF 里，最后还得打开本地 HTML 看板。每查一处，就要切出对话找文件，回来再解释自己看到了哪一段。

**file-workspace 把项目文件树和预览搬进 Codex 右侧。** 它最早只负责排版 Markdown 公式。现在，从同一棵文件树就能翻报告、核对数据、修改段落，还能把原文和批注一起放进聊天草稿。

| 手头的事 | 在右侧怎么做 |
| :--- | :--- |
| 找资料 | 用[文件树](#文件树连续切换保留上下文)切文件，用[大纲](#文章大纲按结构阅读长文)跳到章节 |
| 改报告，问具体问题 | [点开一段 Markdown 编辑](#块编辑只展开正在修改的那一段)，或[选中原文加评论](#选区评论把问题放在对应的段落旁) |
| 对照不同格式 | 连续翻 [PDF](#pdf读报告查关键词跳书签)，读 [Word](#word-文档)，右键打开[本地 HTML](#本地-html)，筛选 [CSV](#csv--tsv先筛选再阅读) |

## 浏览项目

### 文件树：连续切换，保留上下文

打开项目后，笔记、数据、图片和报告并排出现在目录中。单击文件即可在**当前预览页**切换，目录的展开状态、宽度与位置会在本次页面中保留。

<p align="center"><a href="docs/images/showcase/retina/01-tree-2x.jpg"><img src="docs/images/showcase/frames/01-tree.svg" alt="文件树近景：展开笔记分支，区分 Markdown、数据与文件夹图标" width="340"></a></p>

- **单击文件夹**展开 / 收起，**双击文件夹**进入；用 `↑` 返回上级，用定位按钮找到当前文件。
- 从项目下拉菜单切换根目录，或固定常用的本地和已配置的 SSH 文件夹。前进、后退可回到本标签里浏览过的目录和文件。
- 拖动左边界调整目录宽度，收起目录后正文恢复全宽，两侧独立滚动。
- 右键可复制路径、添加到聊天或在 Codex 右侧栏打开。支持的本机文件也可以用系统默认应用打开。

### 文章大纲：按结构阅读长文

长篇 Markdown 用「大纲」跳到对应标题，当前章节随正文滚动更新。PDF 也通过大纲查看内置书签。

<p align="center"><a href="docs/images/showcase/retina/10-outline-2x.jpg"><img src="docs/images/showcase/frames/10-outline.svg" alt="文章大纲：多级标题展开、章节定位和当前阅读位置" width="340"></a></p>

- 保留 Markdown 的标题层次，可单独展开章节，也可全部展开 / 折叠。
- 大纲与文件树共用可调整宽度的侧栏，随时切换或收起。

## 编辑与讨论

### 块编辑：只展开正在修改的那一段

「阅读」模式锁定内容，适合选文与浏览。切到「编辑」后，点击一个段落、列表或代码块，只展开该块的 Markdown 源码；周围的标题、公式和图片继续保持渲染。

<p align="center"><a href="docs/images/showcase/retina/02-editor-2x.jpg"><img src="docs/images/showcase/frames/02-editor.svg" alt="块编辑近景：当前段落显示加粗与行内公式源码，下方公式保持渲染" width="600"></a></p>

1. 在模式菜单选择「编辑」，点击需要修改的块；普通文字和代码尽量按点击位置放置光标。
2. 修改文本后，点击其他块；上一块恢复排版，新一块展开源码。
3. 需要调整整篇结构时，切换到「源码」模式；支持撤销 / 重做。
4. 点击「保存」或按 `Ctrl+S` 才写回文件。外部修改冲突会阻止覆盖，保存前会备份原文件。

支持编辑已有的 UTF-8 `.md` / `.markdown` 文档。

### 选区评论：把问题放在对应的段落旁

引用和自己的意见可以分开写，也可以收集多段后一起加入对话。确认过的评论显示为编号气泡，点击可回来修改。

<p align="center"><a href="docs/images/showcase/retina/05-comments-2x.jpg"><img src="docs/images/showcase/frames/05-comments.svg" alt="选区评论特写：第一段的编号气泡，以及第二段旁的简洁评论输入框" width="600"></a></p>

1. 选中文字，点「评论…」，在小输入框中补充问题或修改要求。
2. 点 `✓` 确认，段落旁保留编号气泡；也可继续选择下一段。
3. 顶部「批注 N」打开汇总面板，逐条修改评论或移除引用。
4. 点「加入聊天草稿」，引用与对应评论一起进入当前对话，**不会自动发送**。

评论暂存在当前标签内存中，关闭标签会清除；它不是写入 Markdown 的永久批注，也不等同于宿主原生评论卡片。

## 多格式阅读

### 公式：让推导回到正文中

行内公式跟着句子走，块级公式独立排版。矩阵、分式、积分和上下标都由本地 KaTeX 渲染，不必把推导拆成图片。

<p align="center"><a href="docs/images/showcase/retina/03-math-2x.jpg"><img src="docs/images/showcase/frames/03-math.svg" alt="公式特写：文字混排、状态转移矩阵与下括号" width="600"></a></p>

- 支持 `$...$` 行内公式与 `$$...$$` 块级公式。
- 可以在段落、列表、引用和表格中混排公式。

超宽行内公式可以单独横向滚动。阅读字号可设为 10–32 px。

试用：[公式笔记](examples/atlas-lab/notes/equations.md)。

### 流程图：内嵌正文，放大看细节

Mermaid 代码块直接变成文档中的图，不需要另外弹出一个绘图窗口。图上方可缩放，图下方继续阅读解释。

<p align="center"><a href="docs/images/showcase/retina/04-mermaid-vector.svg"><img src="docs/images/showcase/frames/04-mermaid.svg" alt="Mermaid 原生矢量图：带条件分支的彩色数据流水线" width="600"></a></p>

- 悬停或聚焦图表后显示 `−` / `+` / 重置按钮。
- 按住 `Ctrl` / `⌘` 并滚动滚轮缩放，放大后按住拖动。
- 缩放保持原有占位高度，不把后面的正文顶走。
- 阅读显示图形；编辑与源码模式仍可修改 Mermaid 定义。解析失败时保留源码供排查。

试用：[数据流水线](examples/atlas-lab/notes/pipeline.md)。

### 图片：从完整构图到局部细节

同一工作台可以直接查看图片。先适应窗口看全貌，再放大检查截图、图表或照片中的细节。

<p align="center"><a href="docs/images/showcase/retina/06-images-2x.jpg"><img src="docs/images/showcase/frames/06-images.svg" alt="图片查看器：山水样图完整显示，工具栏提供比例、缩放、适应窗口和原始大小" width="600"></a></p>

- 滚轮围绕鼠标位置缩放，放大后按住拖动；工具栏支持 `−` / `+`、适应窗口与原始大小。
- 双击切换适应窗口 / 原始大小；聚焦图片区域后可用键盘缩放和平移。
- 显示像素尺寸与格式；PNG、JPEG、GIF、WebP、SVG、BMP、ICO、AVIF 的实际解码取决于宿主。
- Markdown 嵌图支持本地相对路径、中文与空格路径、引用式图片和 Obsidian 图片语法。

图中的[山水样图](examples/atlas-lab/figures/alpine-lake.webp)由 AI 生成，仅作为图片查看器的演示素材。

### PDF：读报告、查关键词、跳书签

滚轮连续翻页。需要看清数字、坐标轴或图表时，按住 `Ctrl` 滚动，围绕鼠标指向的位置缩放。也可以输入页码、用书签跳到指定章节，或搜索文字并查看高亮结果。

<p align="center"><a href="docs/images/showcase/retina/07-pdf-continuous-2x.jpg"><img src="docs/images/showcase/frames/07-pdf-continuous.svg" alt="PDF 连续阅读：上一页末尾、下一页开头和缩放工具" width="560"></a></p>

[试读 Atlas Lab 报告](examples/atlas-lab/reports/benchmark-report.pdf) · [PDF 依赖](docs/installation.md)

### Word 文档

单击 `.docx`，即可阅读正文、标题、表格和内嵌图片。内容会按栏宽重排。需要编辑或对照原版式时，可右键用系统默认应用打开。

<p align="center"><a href="docs/images/showcase/retina/11-word-2x.jpg"><img src="docs/images/showcase/frames/11-word.svg" alt="Word 只读预览：标题、加粗正文与复核表格" width="580"></a></p>

### 本地 HTML

文件树里右键 `.html` 或 `.htm`，选 **在 Codex 右侧栏打开**，把本地看板或离线报告交给 Codex 网页预览。单击文件仍可查看源码。

<p align="center"><a href="docs/images/showcase/retina/12-html-2x.jpg"><img src="docs/images/showcase/frames/12-html.svg" alt="HTML 右键菜单，焦点位于「在 Codex 右侧栏打开」" width="320"></a></p>

### CSV / TSV：先筛选，再阅读

实验记录或导出的数据表，不必先打开电子表格软件。工作台按列展示，支持筛选、分页和原文切换。

<p align="center"><a href="docs/images/showcase/retina/08-csv-2x.jpg"><img src="docs/images/showcase/frames/08-csv.svg" alt="CSV 表格近景：从 48 条虚构记录中筛选待复核项目，保留表头与行号" width="600"></a></p>

- 输入关键词筛选当前载入的表格，保留原始行号，便于回查。
- 可切换首行是否作为表头，按页阅读较长数据。
- 在「表格」与「原文」之间切换，检查分隔与原始内容。
- 这是只读预览，不修改单元格、不运行公式；超出行列与大小限制时会提示。

试用：[48 条实验记录](examples/atlas-lab/data/benchmark.csv)，数据均为虚构示例。

### 代码：高亮阅读，保持只读

查看文档时顺手点开实现文件，函数、字符串、注释与关键字通过语法高亮区分。

<p align="center"><a href="docs/images/showcase/retina/09-code-2x.jpg"><img src="docs/images/showcase/frames/09-code.svg" alt="代码特写：Python 数据类、类型标注与中文文档字符串" width="560"></a></p>

- 按文件类型识别支持的语言；普通 UTF-8 文本可直接查看。
- 高亮资源随插件打包，运行时不请求 CDN。
- 只读取文本，不运行代码；代码文件编辑可交给外部编辑器。
- Notebook 当前显示 JSON 原文。

试用：[Python 示例](examples/atlas-lab/src/reconstruct.py)。

## 安装

**Windows 桌面版**需要 Python **3.12+**、支持本地插件的 Codex 桌面端和带 `codex plugin` 命令的 CLI。文件选择框需要 Tkinter。

已有安装见[升级指南](docs/installation.md)，服务器端见 [Linux / SSH 指南](docs/linux-ssh-installation.md)。

### 1. 获取、构建、检查

将仓库放在准备长期保留的位置，在 PowerShell 中运行：

```powershell
git clone https://github.com/HuSiyue-ai/file-workspace.git
cd file-workspace
python build.py
python doctor.py
```

### 2. 注册本地插件

在仓库根目录继续运行：

```powershell
codex plugin marketplace add .
codex plugin add markdown-math-preview@markdown-preview-local
```

安装后的显示名为 **file-workspace**，命令中保留旧内部标识以兼容已有版本。必须先本地构建，GitHub 地址本身不是即装即用的远程插件源。

### 3. 从右侧打开

完整退出并重开 Codex。在右侧标签栏点「＋ → file-workspace」，选择项目文件夹。也可以在右侧打开一份 Markdown，再从「打开」菜单选择 **file-workspace**。

升级到 **1.16.0** 后也需要完整重启一次，让 Codex 重新注册 Word 和 HTML 的打开方式。

<details>
<summary><strong>启用 PDF 预览</strong></summary>

```powershell
python -m pip install -r requirements-pdf.txt
```

运行 `python doctor.py` 检查实际使用的 PDF Python。插件优先使用可用的 Codex PDF 运行时，否则使用构建时的解释器；可用 `FILE_WORKSPACE_PDF_PYTHON` 指定。`doctor.py` 只检查，不会自动安装软件或修改设置。

</details>

## 数据、保存与兼容性

- **本地渲染**：插件不上传文件、不联网拉取图片、不执行文档代码。主动加入聊天的引用进入草稿，随后由 Codex 处理。
- **手动保存**：校验原文件版本，并备份到 `~/.codex/backups/file-preview/`；未保存草稿和内存批注不能作为永久备份。
- **访问边界**：所选文件或项目建立访问锚点，之后可浏览同一磁盘，**并非项目目录沙箱**；不支持 UNC / 网络共享。
- **宿主兼容**：原生标签名通常仍显示插件名；文件名显示在插件工具栏。项目自动识别与聊天草稿入口依赖宿主，失效时可手选文件夹。

完整的格式、文件大小和功能限制见 [支持范围](docs/limitations.md)。这是持续迭代的独立项目，不代表每个 Codex 桌面版本均已验证。

## 文档与开发

[安装与升级](docs/installation.md) · [支持范围](docs/limitations.md) · [架构](docs/architecture.md) · [更新记录](CHANGELOG.md) · [贡献指南](CONTRIBUTING.md) · [配图与素材说明](docs/visuals.md)

<details>
<summary><strong>运行开发检查</strong></summary>

需要 Python 3.12+ 和 Node.js：

```powershell
python -m pip install -r requirements-dev.txt
python build.py
python check.py --require-pdf
```

未安装 PDF 依赖时，可用 `python check.py` 检查其他功能。`python dev_preview.py` 启动只监听 `127.0.0.1` 的隔离调试页，聊天草稿请求会被截获，不发送给真实聊天；它不能代替实际桌面宿主测试。

</details>

## 许可与致谢

[MIT](LICENSE) © HuSiyue-ai。第三方组件保留各自许可证，见 [第三方声明](THIRD-PARTY-NOTICES.md)。

基于 Marked、KaTeX、Mermaid、DOMPurify、highlight.js 与 pypdfium2 等开源组件构建。由 **HuSiyue-ai** 基于实际需求设计、测试与维护，开发使用 AI 辅助，与 OpenAI 无隶属或背书关系。

封面为 AI 概念插画。功能图来自真实查看器，使用虚构演示数据。点图可查看原图。
