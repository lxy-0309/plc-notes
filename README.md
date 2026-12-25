# StarFish-PLC实验室 · 使用说明书

这是 StarFish 的个人 PLC 学习资料站，使用 [Fuwari](https://github.com/saicaca/fuwari)（Astro）搭建。源码在 [GitHub](https://github.com/lxy-0309/plc-notes)，推送到 `main` 后由 Netlify 自动发布到 <https://plc-notes.netlify.app/>。

> 这份手册按“我想改哪里”来查。每个板块都给出：**改哪个文件 → 怎么改 → 怎么验证**。不需要懂前端，也不需要每次找 AI。

## 1. 先认识五个地方

| 你看到的位置 | 网址 | 内容在哪里改 |
| --- | --- | --- |
| 首页 | `/` | 文字在 `src/data/home.ts`，版式在 `src/pages/index.astro` |
| 学习路线（原“目录”） | `/catalog/` | 章节在 `src/content/catalog/`，每篇文章在 `src/content/posts/` |
| 资源 | `/resources/` | `src/content/spec/resources.md`；自己的文件放 `public/resources/` |
| 关于 | `/about/` | `src/content/spec/about.md` |
| 归档 | `/archive/` | 自动生成；点页脚的“文章归档”或直接输入网址进入 |

顶部导航、站名、作者、头像、横幅、主题色、评论都在 `src/config.ts`。

**最重要的一条规则：** 一篇 Markdown 文章在两条 `---` 之间写 frontmatter，下面的正文如果还是空白，它只是一个课程占位页：学习路线里可以点开，但不会出现在归档、分类、标签、全站搜索和 RSS 里。只要你在正文里写了真实内容并改成 `draft: false`，它就会自动出现在这些地方；首页的入口卡片和进度文案不会自动改，需要你按第 3.1 节手动更新。

## 2. 第一次在电脑上打开

在 PowerShell 中执行：

```powershell
Set-Location -LiteralPath 'D:\Myfile\Engineering Course\Project\网站搭建\plc-notes'
node --version
pnpm --version
pnpm install
pnpm dev
```

- Node.js 需要 20 或以上（本机为 24.4.1）。在项目里执行 `pnpm --version` 会按 `package.json` 自动使用 pnpm 9.14.4，这是正常的。
- 只有换电脑或删过 `node_modules` 才需要 `pnpm install`。
- 浏览器打开 <http://localhost:4321>。`pnpm dev` 的窗口要一直开着，按 `Ctrl + C` 停止。
- 如果提示禁止运行 `pnpm.ps1`，执行 `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`，然后重开 PowerShell。
- 如果找不到 `pnpm`，先重开终端；仍不行时运行 `where.exe pnpm`，本机位于 `C:\Users\Lenovo\.local\bin`。

## 3. 各板块怎么自己改

### 3.1 首页

首页是一张手写的学习导览页，不是自动滚动的文章列表。所有文案在 **`src/data/home.ts`**，每个字段只改英文双引号里的内容，保留引号、逗号、方括号和字段名。

| 字段 | 在页面哪里 | 怎么改 |
| --- | --- | --- |
| `eyebrow` | 大标题上方的小字 | 改引号里的文字 |
| `title` | 首页大标题（`<h1>`） | 同样保持一句话即可 |
| `description` | 大标题下的简介 | 写清这个网站是什么 |
| `primaryAction` / `secondaryAction` | 两个按钮 | `label` 是按钮字；`href` 是点击后去的站内网址 |
| `pathsTitle` / `pathsDescription` | “我从哪里开始？”标题和说明 | 直接改文字 |
| `paths` | 三张学习方向卡片 | 每张卡有 `number`、`kicker`、`title`、`description`、`href`、`action`；可以改文字，也可以按同样结构增加或删除整张卡 |
| `stepsTitle` / `stepsDescription` / `steps` | “这个网站怎么用？”三步 | 三步的文字都在 `steps` 里 |
| `statusKicker` / `statusTitle` / `statusDescription` | 右下“当前进度”卡片 | 进度变了要自己改这三项 |
| `statusAction` | “打开学习路线”链接 | `label` 和 `href` |

**例子：把第一张卡的标题和描述改掉。** 打开 `src/data/home.ts`，在 `paths` 的第一项里把 `title: "PLC 入门"` 改成 `title: "PLC 零基础入门"`，把 `description` 的内容改成你希望显示的一句话，保存并刷新 `pnpm dev` 的页面。

**例子：让首页按钮去通信章节。** 首页目前用 `href: "/catalog/#basics"` 这样的链接跳到对应章节。可用的章节锚点由 `src/content/catalog/` 的文件名决定：

| 章节 | 锚点 |
| --- | --- |
| 基础入门 | `/catalog/#basics` |
| 软件与编程基础 | `/catalog/#software-programming` |
| 进阶功能与拓展 | `/catalog/#advanced` |
| 程序结构 | `/catalog/#program-structure` |
| 通信 | `/catalog/#communication` |
| 人机交互界面（HMI） | `/catalog/#hmi` |
| 综合实战 | `/catalog/#practice` |

卡片里的三个 `href` 也是同样的写法。**不要只改显示文字而忘了改链接目标**。右下角的 `7 章 / 30 个小节 / 45 个子项` 是从学习路线自动数出来的；但“课程框架已就绪，第一篇笔记正在整理”这句话是文案，需要你在开始发文后自行更新。

### 3.2 学习路线：增加、改名、排序

学习路线的数据在 `src/content/catalog/` 的 7 个 `.md` 文件里。它们不是文章，只负责列出章节结构。每个文件长这样（下面是“通信”的实际结构）：

```yaml
---
title: "通信"
order: 5
items:
  - title: "通信简介"
    slug: "c05-01"
    children:
      - title: "通信简介子项一"
        slug: "c05-01-01"
  - title: "工业以太网通信"
    slug: "c05-02"
---
```

真实的 `src/content/catalog/communication.md` 已经填好了所有条目，请以文件内容为准。字段含义：

| 字段 | 含义 |
| --- | --- |
| `title` | 左侧章节按钮和右侧标题文字 |
| `order` | 数字越小越靠前；1 是基础入门，7 是综合实战 |
| `items` | 本章所有小节，必须至少有一项 |
| `items[].title` / `slug` | 小节显示标题 / 点击后文章的文件短名 |
| `items[].children` | 可省略；这个子项下面的进一步细分，每个也有 `title` 和 `slug` |

每个 `slug` 都对应 `src/content/posts/<slug>.md`（或 `src/content/posts/<slug>/index.md`）。例如目录中的 `slug: "c05-01"` 会生成按钮链接 `/posts/c05-01/`。

**给已有章节加一个小节：**

1. 在项目根目录运行 `pnpm new-post c05-05`，它会创建 `src/content/posts/c05-05/index.md` 和图片文件夹。
2. 打开 `src/content/posts/c05-05/index.md`，填好标题、摘要、标签、分类和正文，把 `draft: true` 改为 `draft: false`。
3. 打开 `src/content/catalog/communication.md`，在 `items:` 的最后一项下面加：

```yaml
  - title: "你要显示的小节标题"
    slug: "c05-05"
```

注意缩进：`- title` 前面要有两个空格，要和同文件的其他小节对齐。`children` 如果没有内容可以整段不写。

**给已有小节加一个子项：** 同样先用 `pnpm new-post c05-01-07` 创建并写好文章，再在该小节的 `children:` 下追加：

```yaml
      - title: "你要显示的子项标题"
        slug: "c05-01-07"
```

**新增一整章：** 在 `src/content/catalog/` 新建文件，例如 `src/content/catalog/new-project.md`，最少写成：

```yaml
---
title: "新章节名称"
order: 8
items:
  - title: "第一小节"
    slug: "c08-01"
---
```

然后运行 `pnpm new-post c08-01` 并填写这篇文章。保存后刷新页面，左栏会按 `order` 自动多出一章，首页的章节、小节、子项计数也会自动变化。若希望首页提到它，再到 `src/data/home.ts` 改文案或加卡片。

**改章节名**：只改对应目录文件的 `title` 引号里的文字，不需要改任何文章。**改章节顺序**：改 `order` 数字，尽量保持每个数字唯一。**删章节或小节**：从目录文件里删掉对应块；对应文章如不再需要，再删 `src/content/posts/` 里的文件。**不要随意改已有 `slug`**：它会改变文章网址，还会让旧的 Giscus 评论对不上。

小提示：章节数很多时左侧会自动排下去；模板内置的左侧章节序号从“一”到“十”，超过十章会改用数字，不会出错。你现在有 7 章、30 小节、45 子项。

### 3.3 文章：写正文、发布、图片与代码

所有文章在 `src/content/posts/`。现有 75 个文件 `c01-01-01.md` 等与学习路线里的 75 个 slug 一一对应，目前只有 frontmatter、没有正文。**要写现成的占位文章，直接打开对应文件**，把第二个 `---` 下面的空行换成正文即可；`draft` 已经是 `false`，正文非空后会自动出现在归档、搜索、RSS 和分类/标签里。

**要新建一篇不在当前大纲里的文章**，在项目根目录执行：

```powershell
pnpm new-post plc-ton-timer
```

`plc-ton-timer` 是网址用的短名，只能用小写字母、数字和连字符，不能以连字符开头或结尾。已经有同名文件时命令不会覆盖。它会创建：

```text
src/content/posts/plc-ton-timer/
├── index.md
└── images/
```

打开新生成的 `index.md` 编辑。新的独立文章默认不会出现在学习路线，需要按 3.2 节把它的 slug 加进某个章节。如果你只是想补充现有大纲里的知识点，优先直接写已有的 `c01-...md`，不要重复造第二篇。

**frontmatter 模板**（完整可复制版在 `docs/文章模板.md`）：

```yaml
---
title: "PLC 定时器入门：TON、TOF 与 TP 的区别"
published: 2026-12-25
updated: 2026-12-30
description: "用生活里的延时灯和冲水阀，理解三种定时器何时计时、何时输出。"
image: "./cover.png"
tags: ["PLC", "定时器", "小型案例"]
category: "基础入门"
draft: true
---
```

| 字段 | 含义 |
| --- | --- |
| `title` | 必须。标题，含冒号时用英文双引号包住整个标题 |
| `published` | 必须。发布日期 `YYYY-MM-DD`，不要加引号 |
| `updated` | 可选。大改旧文时填最后更新日期 |
| `description` | 强烈建议填。摘要，显示在卡片、搜索结果和 RSS |
| `image` | 可选。封面路径，如 `./cover.png`；没有就留空字符串或删除该行 |
| `tags` | 可选。标签数组，用英文双引号、英文逗号和方括号，如 `["PLC", "S7-1200"]`；没有就写 `[]` |
| `category` | 建议从七个主分类选一个：`基础入门`、`软件与编程基础`、`进阶功能与拓展`、`程序结构`、`通信`、`人机交互界面（HMI）`、`综合实战`。新文章不确定时可先写 `未分类` |
| `draft` | `true` 为草稿，不进入正式构建；写完必须改为 `false`。不写时默认 `false` |
| `lang` | 中文文章无需填写；只有特殊语言文章才填 |

不要自己添加或修改 `prevTitle`、`prevSlug`、`nextTitle`、`nextSlug`，它们是程序自动生成的。字段名拼错往往会构建报错或文章不显示。

**正文写法：** 标题已经由 frontmatter 显示，不要再写 `#` 一级标题。用 `## 主要小节` 和 `### 步骤小标题`，保存并刷新后页面右侧会自动生成可点击目录。正文用 UTF-8 保存。设备地址放反引号里，例如 `I0.0`、`DB1.DBW0`。

**图片：** 推荐把自己拍的/自己截的图放文章自己的 `images/` 文件夹。封面 `cover.png` 与新文章 `index.md` 同级，frontmatter 写 `image: "./cover.png"`；正文图写：

```markdown
![图 1：TON 通电延时定时器的时序示意](./images/ton-timing.png)
```

`./` 是“相对当前这篇 Markdown 文件”的意思。不要写 `D:\...` 这种本机路径；大小写要一致，`images` 不要写成 `Images`。不用的图片直接删除对应文件，同时删掉文章里引用它的那一行。全站共用的小图才放 `public/images/` 并用 `/images/xx.png` 引用。构建时 Astro 会自动压缩随文图片。

梯形图与博图截图：一图只讲一件事；截取必要梯级、触点、线圈、地址；不要带桌面、通知、客户信息或真实设备密码；宽度尽量不少于 1000 像素并保存 PNG；图后用 `*图 1：...*` 写图注，并在替代文字里写清楚图讲了什么。示例：

```markdown
## 自锁电路

按下启动按钮后，输出得电；松开后由输出自己的常开触点继续供电。

![图 1：带启动和停止按钮的 PLC 自锁梯形图，停止按钮使用常闭触点](./images/self-lock.png)

*图 1：自锁电路。停止按钮使用常闭触点时，梯形图中的对应触点画成常开形式。*
```

代码块：用三个反引号围住，第一行后面写语言名。内置常用 `powershell`、`json`、`yaml`、`python`、`c`、`cpp`、`csharp`、`sql` 等；SCL 暂时用 `pascal` 近似高亮，普通文字用 `text`。例如：

````markdown
```pascal
IF "StartButton" AND NOT "StopButton" THEN
    "MotorRun" := TRUE;
END_IF;
```
````

**写完怎么确认是否被收录：** 草稿 `draft: true` 不会进正式构建；正式构建里，正文为空（或只有空白）的占位文章不会进入归档、分类、标签、搜索索引、RSS 和 sitemap 之外的发现入口。给 `c01-01.md` 补上一段真实文字并改为 `draft: false` 后，重新 `pnpm build`，`/archive/`、侧栏分类/标签、搜索和 `/rss.xml` 就会多出这一篇（搜索索引只在 build 时更新）。

### 3.4 资源页：加链接、加分组、放自己的文件

资源页的正文全部来自 **`src/content/spec/resources.md`**。页面外层的“资源库”标题和介绍在 `src/pages/resources.astro`，一般不用改。

打开 `src/content/spec/resources.md`，每个 `## 标题` 是一个资料分组，组内占位文字是 `_资料正在整理，欢迎常来看看。_`。把占位行替换成链接列表即可：

```markdown
## 入门与基础

- [S7-1200 可编程控制器系统手册](https://support.industry.siemens.com/) —— 查硬件接线、模块参数和指令说明时使用。
- [某教程：从继电器到 PLC](https://example.com/) —— 刚开始接触时先看，建立整体概念。
```

**添加普通网页链接：** 写成 `- [显示名称](https://...) —— 一句话说明`，一行一条。链接前最好自己点一次确认可访问。不要把网盘临时链接、带密码的下载地址或别人的付费资料直接贴上来。

**添加自己的 PDF、表格、压缩包：** 把文件复制到 `public/resources/`（当前已存在；可先删掉里面的 `.gitkeep` 也可以保留）。然后在资源页写站点根路径：

```markdown
- [S7-1200 接线速查表（PDF）](/resources/s7-1200-wiring.pdf) —— 实验台接线前用来核对端子。
```

文件名建议只用小写英文字母、数字、连字符，例如 `s7-1200-wiring.pdf`；不要用 `D:\...` 或中文空格路径。`public/resources/` 里的文件会原样发布，不会被图片优化，也不会在 `dist` 外多出副本。文件不要太大，公开前确认无版权、隐私或客户信息问题。

**添加新的资料分组：** 在文件任意位置加一行 `## 新分组名称`，下面照常写列表。**删除一条资料：** 删除那一行列表；**删除整个分组：** 删除分组标题和下面列表。不要删除文件开头那句总介绍和引用提示，除非你也想改页面语气。保存后 `pnpm dev` 会即时刷新；发布仍需 commit + push。

### 3.5 关于页

关于页正文在 **`src/content/spec/about.md`**。直接用 Markdown 修改：`##` 是小标题，`- ` 是列表，`**文字**` 是加粗。现在的内容已写明站点定位、课程框架、说明和致谢。改完刷新 `/about/` 即可看到。

作者名字、头像、简介和 GitHub 链接不在 about.md，而在 `src/config.ts` 的 `profileConfig`。改名字会同时影响文章作者署名和页脚版权；不需要改文章文件。

### 3.6 顶部导航和全站信息

打开 **`src/config.ts`**。当前导航是：

```ts
export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		{ name: "学习路线", url: "/catalog/" },
		{ name: "资源", url: "/resources/" },
		LinkPreset.About,
	],
};
```

想加一个页脚里已有的归档入口，可在资源后加 `LinkPreset.Archive`。想加外部链接，写成：

```ts
{ name: "GitHub", url: "https://github.com/lxy-0309", icon: "fa6-brands:github" },
```

`name` 是按钮文字，`url` 是地址，`icon` 可以省略；内部页面写 `/catalog/` 这种以 `/` 开头的路径。**注意：导航栏和手机菜单共用这个数组**，加一项两处都会出现；网页的顶部导航不要再重复加入 `LinkPreset.Home`。改完保存即可看到效果。

其他常用字段都在同一个文件的 `siteConfig` 和 `profileConfig`：

- `siteConfig.title` / `subtitle`：站名与副标题，影响导航栏、浏览器标签和版权。
- `siteConfig.themeColor.hue`：主题色相 0–360，现为 200（青蓝）；`fixed: false` 表示访客可以自己选色。
- `siteConfig.banner`：首页横幅开关、图片路径、`position`（`top`/`center`/`bottom`）。换横幅时把图片放到 `src/assets/images/`，修改 `src`；同时确认图片的许可或来源，必要时启用 `credit`。当前横幅是用户自己替换的图片，`scripts/generate-brand-assets.mjs` 只是早期生成草稿的脚本，**不要再直接运行它，否则会覆盖当前横幅和头像**。
- `siteConfig.favicon`：浏览器小图标清单。替换 `public/favicon/` 里的同名 PNG，或改 `src` 与 `sizes` 一一对应。
- `profileConfig.avatar` / `name` / `bio` / `links`：头像、作者名、简介和头像下的社交按钮。当前头像和名字属于 StarFish。
- `licenseConfig` 与 `expressiveCodeConfig`：文章许可卡片和代码配色，一般不用改。
- `giscusConfig`：评论区的真实 ID，已经指向本仓库和 `Announcements` 分类，**不要为了“看起来更干净”而改动 ID**；除非以后换仓库或迁移评论区，并且按 giscus.app 重新取值。

## 4. 保存后怎么预览、检查、构建

开发时：

```powershell
pnpm dev
```

只要窗口开着，保存文件后浏览器会自动刷新。改完一批内容后，先按 `Ctrl + C` 停止它，再跑发布前检查：

```powershell
pnpm check
pnpm build
pnpm preview
```

- `pnpm check`：检查语法/类型。当前结果应为 `0 errors`，会有一条关于 `_cssVar` 未使用的提示（hint），不是错误。有 error 时先按提示里的文件名和行号改，改完重新跑。
- `pnpm build`：先清理 `.astro`、`dist`、`node_modules/.astro`、`node_modules/.vite` 这些自动生成的文件，再重新生成 `dist/`。当前应为 `exit code 0`，生成 80 个 HTML（75 个占位文章、学习路线、资源、关于、归档、404 等），Pagefind 显示索引 3 页（关于、学习路线、资源）。**以后你给文章补了正文，HTML 数不会增加，Pagefind 索引数会增加；空占位文章不算已发布内容。**
- 构建时如果出现浏览器兼容数据库（Browserslist）的旧提示但退出码是 0，可以忽略。构建期间不要同时开 `pnpm dev` 或另一个 `pnpm build`，以免 Windows 文件占用。
- `pnpm preview`：用制作好的 `dist/` 在 <http://localhost:4321> 预览。要验收搜索、RSS、空状态和文章目录显示，请看这里，不要只看 `pnpm dev`（开发模式没有 Pagefind 索引）。按 `Ctrl + C` 停止。

`pnpm build` 后可以顺手核对：

```powershell
(Get-ChildItem -Path dist -Recurse -Filter *.html).Count
(Select-String -Path dist\rss.xml -Pattern '<item>').Count
```

前者当前 80；后者当前 0（因为占位文章没有正文，RSS 只收录有正文的正式文章）。写第一篇完整文章后应变成 1。

## 5. 发布到公网

确认 `pnpm check` 和 `pnpm build` 都成功后，在项目目录执行：

```powershell
git status
git add --all
git commit -m "content: 补充 PLC 概述正文"
git push
```

- `git status` 是看改了哪些文件；`git add --all` 把改动放入下一次存档；`git commit` 在本地存档；`git push` 上传到 GitHub。
- 当前远端是 `https://github.com/lxy-0309/plc-notes.git`，默认分支 `main`，作者邮箱已设为 GitHub noreply 地址，不会暴露 QQ 邮箱。
- 推送成功后，Netlify 的 `plc-notes` 项目会自动收到新提交并重新构建。打开 <https://app.netlify.com/projects/plc-notes> 查看最新记录：`Building/Processing` 表示正在制作，`Published` 或 `Live` 才算更新完成（通常 20–40 秒）。
- 然后打开正式网址 <https://plc-notes.netlify.app/>，按 `Ctrl + F5` 强刷，检查首页、学习路线、新写的文章和 `/rss.xml`。如果 Netlify 显示新提交已发布但浏览器还是旧页面，先强制刷新；仍不行时确认你推送的是 `main`。
- 一次改动的完整操作就是：保存 → `pnpm check` → `pnpm build` → `pnpm preview` 看一遍 → `git add --all` → `git commit -m "..."` → `git push`。
- 想撤销**还没提交**的改动：`git restore 文件路径`；想查看最近提交：`git log --oneline -5`。已经推送的历史不要随便改写。

**可选：以后改用自己的域名。** 先在域名注册商购买并实名认证，再在 Netlify 项目 Settings → Domain management 添加域名并按提示配置 DNS。绑定后，在 Netlify 的 Environment variables 添加 `SITE_URL=https://你的域名`，重新部署；这样 RSS、sitemap 和文章底部的链接才会使用新域名。若以后迁到国内托管，Markdown 文章、图片和目录结构都可原样保留，只需用 `pnpm build` 重新生成 `dist/` 再上传；ICP 备案需要按当时的国内云服务商政策由本人办理。Giscus 评论按文章路径匹配，只要保留 `/posts/<slug>/` 的路径就不会丢。

## 6. 常见问题

- **文章写完不显示在归档/搜索/RSS**：先看 `draft` 是否改成了 `false`，再看正文是否确实不为空。空占位文章是故意隐藏的，只在学习路线作为“未来会写”的页面存在。
- **新文章不在学习路线里**：`pnpm new-post` 只创建文章，不会自动改目录；按 3.2 节把 slug 加进章节文件。
- **改完页面还是旧的**：`pnpm dev` 是否仍在运行；如果是公网，等 Netlify 状态变 Published 后按 `Ctrl + F5`。页面 `localhost` 或旧域名链接：检查构建环境 `SITE_URL`。
- **`pnpm build` 报 `EPERM`/文件被占用或旧文章残留**：`pnpm build` 会自动清理缓存，先关掉正在运行的 `pnpm dev` / `pnpm preview`，再重新运行。不要手动复制旧 `dist/`。
- **YAML 或 frontmatter 报错**：文件名和行号已经在错误信息里；重点检查最后一行 `---`、冒号后有没有引号、标签是否用了英文逗号和双引号、日期是否是 `YYYY-MM-DD`。不要因为一处语法错就重装依赖。
- **图片不显示**：检查路径和大小写、图片是否真的在 `images/`、代码块里的反引号有没有漏；不要写成 `D:\...`。
- **搜索没有结果**：`pnpm dev` 没有 Pagefind 索引，要 `pnpm build && pnpm preview`；新文章改完必须重新 build。当前仅有关于、学习路线、资源三页有可搜索正文。
- **评论不显示**：需要能访问 GitHub，且仓库公开、已启用 Discussions、安装了 giscus GitHub App、`giscusConfig.enable` 为 `true`、ID 没改错。校园网或网络受限时加载失败不是网站构建错误。不要把 GitHub 密码或 token 写进任何文件。
- **`pnpm` 找不到或提示脚本禁止运行**：重开 PowerShell，检查 PATH 和 Execution Policy，见第 2 节。

## 7. 目录速查与已有凭据

| 文件/目录 | 用途 |
| --- | --- |
| `src/data/home.ts` | 首页文案和入口卡片 |
| `src/pages/index.astro` | 首页版式（通常不用动） |
| `src/content/catalog/` | 学习路线 7 章的结构 |
| `src/content/posts/` | 75 篇大纲占位文章及以后的新文章 |
| `src/content/spec/resources.md` | 资源页正文 |
| `src/content/spec/about.md` | 关于页正文 |
| `public/resources/` | 可直接下载的 PDF、表格、压缩包 |
| `src/config.ts` | 导航、站名、头像、横幅、主题色、社交链接、Giscus |
| `src/pages/resources.astro` / `catalog.astro` | 资源页/学习路线页版式 |
| `scripts/new-post.js` | `pnpm new-post` 创建文章草稿 |
| `scripts/clean-build-cache.mjs` | `pnpm build` 前清理旧缓存 |
| `docs/文章模板.md` | 可复制的文章 starter |
| `docs/README.*.md` | 上游 Fuwari 原版说明，可查阅高级定制 |

已连接的服务：GitHub 仓库 `lxy-0309/plc-notes`（Public，默认分支 `main`）；Netlify 团队 `lxy-0309’s team` 的项目 `plc-notes`，构建命令 `pnpm build`，发布目录 `dist`，Production 与 Deploy Preview 均为 Public；Giscus 使用本仓库的 Discussions 和 `Announcements` 分类，评论存储在 GitHub。**这些账号的密码、短信验证码、Git 凭据只保存在你自己的电脑或浏览器里，不要写进仓库。**
