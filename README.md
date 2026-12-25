# StarFish-PLC实验室

这是一个用 [Fuwari](https://github.com/saicaca/fuwari) 模板搭建的个人学习资料站。内容以 Markdown 编写，由 Astro 生成纯静态网页，源码托管在 [GitHub](https://github.com/lxy-0309/plc-notes)，通过 Netlify 自动构建并发布到 <https://plc-notes.netlify.app/>。

> 这份 README 是本站自己的使用说明。上游模板更详细的开发文档仍在 `docs/` 目录；日常写文章、改配置和发布，看这一份就够了。

## 先认识几个词

不必为了写 PLC 笔记先成为前端工程师。先知道每个工具扮演什么角色即可：

| 名词 | 通俗理解 | 在本站的作用 |
| --- | --- | --- |
| Astro | 把“食材”加工成“成品”的厨房机器 | 把 Markdown 文章和模板变成浏览器能直接打开的 HTML、CSS、JavaScript |
| 静态站点 | 提前做好的盒饭，不是顾客点单后才现炒 | 每次发布先全部生成好；访问时直接取用，速度快、费用低、无需自己的服务器 |
| Fuwari | 一套现成的博客房屋户型与装修 | 提供首页、归档、标签、分类、文章页、深色模式等 |
| Tailwind CSS | 装好的一盒现成积木 | 模板用它控制颜色、间距、字体等外观；写普通文章通常不用碰它 |
| Node.js | 运行这套制作工具的“电源和操作台” | 让 Astro、pnpm 等工具能在电脑上运行 |
| pnpm | 负责采购和保管零件、再组装工具的管家 | 安装项目需要的工具包，运行 `dev`、`build` 等命令 |
| 依赖包 | 别人已经写好的功能零件 | 例如搜索、图片压缩、代码高亮；由 `package.json` 记录清单 |
| Markdown | 带少量标记符号的纯文本 | 写文章的主要格式，例如 `## 标题`、`**加粗**` |
| frontmatter | 贴在文章最前面的“登记标签” | 用两条 `---` 夹住的标题、日期、标签、摘要等字段 |
| Git | 本地的时间机器和存档点 | 记录每次改了哪些文件，可以退回、比较、迁移 |
| GitHub | 存放 Git 存档的云端仓库 | 备份代码，也供 Vercel、Netlify 拉取并构建 |
| 构建 | 把原料一次性加工成成品 | `pnpm build` 把文章和模板加工到 `dist/` 文件夹 |
| 部署 | 把成品搬到公网上的托管房间里 | Vercel、Netlify 在每次 `git push` 后自动构建并发布 |
| Pagefind | 给成品书自动编“索引页”的图书馆员 | `pnpm build` 时扫描文章，生成不依赖外部服务的站内搜索索引 |
| 目录（TOC） | 一份带跳转链接的小目录 | 根据文章里的 `##`、`###` 小标题自动生成，点击可跳到相应位置 |
| RSS | 让阅读器自动收到新文章通知的“订阅单” | 站点生成 `/rss.xml`；生成地址也会写入文章底部许可卡片 |
| Giscus | 借 GitHub Discussions 当留言板的前台 | 访客用 GitHub 账号登录后评论；评论保存在本项目的 GitHub Discussions 中 |

## 当前状态

- 站点框架、中文界面、品牌图标和横幅、响应式布局、Pagefind 搜索和 Giscus 评论区均已完成。
- “目录”页已按《StarFish-PLC实验室课程目录》整理为 7 个章节、30 个小节和 45 个子项；每个节点都建有一篇独立文章，共 75 篇占位文章，点击目录中的标题即可打开对应页面。正文暂为空，后续直接在对应 Markdown 文件里补内容即可，原有示例文章和旧文章已全部下线。
- 占位文章会参与首页、归档、分类、标签、搜索和 RSS；因为正文为空，阅读时长暂显示 0 字、文章目录也暂时为空，写入带 `##` 小标题的正文后会自动生成。以后如果把文章全部删掉，首页和归档页仍会显示整理提示，空的分类/标签小组件和分页按钮自动隐藏。目录页本身不显示评论区。
- 源码已推送到公开仓库 <https://github.com/lxy-0309/plc-notes>，默认分支 `main`；Git 作者邮箱使用 GitHub 的 noreply 邮箱，不公开私人 QQ 邮箱。
- Netlify 已连接仓库并完成首次部署：<https://plc-notes.netlify.app/>。Production 与 Deploy Preview 的访问权限都是 Public；以后向 `main` 推送新提交，Netlify 会自动构建发布。
- 本地已实测：`pnpm check` 无错误；`pnpm build` 成功，生成 88 个 HTML 页面；Pagefind 索引 77 页（75 篇占位文章、关于页和目录页）；`/rss.xml` 包含 75 个条目，sitemap 列出 88 个页面，访问已删除的旧文章地址返回 404。`pnpm build` 会先清理旧的 Astro 缓存和 `dist/`，避免删除文章后旧页面从缓存残留。
- Giscus 已启用：仓库已开启 Discussions，并只对 `plc-notes` 安装了 giscus GitHub App；评论分类为 `Announcements`。访客发表评论需要登录 GitHub 并且网络能访问 GitHub，读取评论还取决于其网络环境。

## 目录速查

| 路径 | 用途 |
| --- | --- |
| `src/config.ts` | 站名、头像、导航、主题色、横幅、favicon、Giscus 等站点设置 |
| `astro.config.mjs` | 构建规则、公开网址、Astro 插件、Markdown 处理 |
| `src/content/posts/` | 所有文章。现有 75 篇由课程目录生成的占位文章（文件名为课程编号，如 `c01-01.md`），正文为空；以后新增文章仍推荐用“一文一文件夹”并运行 `pnpm new-post` |
| `src/content/catalog/` | “目录”页的 7 个章节；每章一个 Markdown 文件，`order` 控制章节顺序，`items` 列出小节，`children` 列出子项；每个节点的 `slug` 必须与 `src/content/posts/` 里对应的文章文件名一致 |
| `src/pages/catalog.astro` | “目录”页布局和交互：桌面端左侧章节列表、右侧本章的小节和子项链接，窄屏自动上下排列；点击标题会进入对应文章 |
| `src/content/spec/about.md` | “关于”页面正文 |
| `src/assets/images/` | 通过配置引用的站点素材（横幅、头像） |
| `public/favicon/` | 浏览器标签页小图标 |
| `scripts/new-post.js` | 创建中文文章草稿的辅助脚本 |
| `scripts/generate-brand-assets.mjs` | 用代码生成当前横幅、头像和 favicon 的脚本；想重新设计时可以修改 |
| `docs/` | 上游 Fuwari 的多语言说明，以及本站的写作模板 |
| `dist/` | 每次 `pnpm build` 后生成的成品；不要手动修改，也已被 Git 忽略 |
| `package.json` | 依赖清单、命令和 pnpm 版本；不要随便删字段 |
| `.github/` | 上游模板的仓库协作配置；本项目使用 Vercel/Netlify 自动部署，不使用 GitHub Actions |

## 日常打开项目

所有命令都在 **PowerShell** 中执行。当前电脑的项目路径是 `D:\Myfile\Engineering Course\Project\网站搭建\plc-notes`，路径中有空格，所以要用单引号括起来：

```powershell
Set-Location -LiteralPath 'D:\Myfile\Engineering Course\Project\网站搭建\plc-notes'
node --version
pnpm --version
```

- `node --version` 应为 20 或更高。本机安装的是 Node.js 24.4.1。
- 在项目文件夹中执行 `pnpm --version` 时，模板的 `packageManager` 会让它自动使用 pnpm 9.14.4，这是正常的；直接安装的 pnpm 12 也可用，但项目内以声明的版本为准。
- 换了一台电脑或删过 `node_modules` 后，先在项目根目录执行 `pnpm install`。如果提示证书、网络或代理错误，先解决网络，不要连续重试或删锁文件。
- 同一时间只开一个会写同一构建缓存的开发服务器。要开第二个 PowerShell 窗口跑命令是可以的。

如果 PowerShell 提示“无法加载 pnpm.ps1，因为在此系统上禁止运行脚本”，只对当前用户放开本地脚本：

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

然后关闭并重新打开 PowerShell。如果提示找不到 `pnpm`，先重开终端；仍不行时检查 `where.exe pnpm` 是否能看到 `C:\Users\你的用户名\.local\bin\pnpm.cmd`，本机是在 `C:\Users\Lenovo\.local\bin`。

## 每天写一篇新文章

### 1. 更新本地代码并创建草稿

如果已经关联了 GitHub，开始前先同步云端：

```powershell
Set-Location -LiteralPath 'D:\Myfile\Engineering Course\Project\网站搭建\plc-notes'
git pull
pnpm new-post plc-ton-timer
```

`plc-ton-timer` 是文章在网址里的英文短名，只能用小写英文字母、数字和连字符；以后最好别改它，因为评论也是按网址路径对应的。命令会创建：

- `src/content/posts/plc-ton-timer/index.md`：文章正文和 frontmatter；
- `src/content/posts/plc-ton-timer/images/`：这篇专属的图片文件夹。

模板把 `draft: true`、`category: "未分类"` 作为安全默认值；写好后再填真实信息。已存在的同名文章不会被覆盖。

### 2. 在编辑器里写文章

推荐安装 Visual Studio Code，然后选择“文件 → 打开文件夹”，打开 `plc-notes`。在左侧找到新生成的 `index.md` 直接编辑并保存。Windows 自带的记事本也能写，但容易出现编码或 YAML 缩进错误，不推荐。

### 3. 本地预览

在项目根目录运行：

```powershell
pnpm dev
```

浏览器打开 <http://localhost:4321>。改动保存后页面会自动刷新。这个黑色窗口是正在运行的本地服务器，不要关；要停止时按 `Ctrl + C`。

注意：`pnpm dev` 是“边做边预览”，草稿也会在本地显示；Pagefind 搜索索引只在正式构建时生成，开发模式里搜索没有结果不代表线上坏了。要验收搜索，请用下面的 `pnpm build` 加 `pnpm preview`。

### 4. 发布前验收

先按 `Ctrl + C` 停掉开发服务器，再执行：

```powershell
pnpm check
pnpm build
pnpm preview
```

- `pnpm check`：检查 TypeScript 类型和 Astro 文件。最后应看到 0 errors；模板自带一个未使用变量提示，不影响运行。若出现错误，不要直接推送，先根据文件名和行号修正。
- `pnpm build`：检查内容格式并生成 `dist/`。当前构建会生成 88 个页面，Pagefind 会打印“Indexed 77 pages”（索引 75 篇占位文章、关于页和目录页）；以后 Pagefind 的收录页数会随公开文章数变化，草稿不计入正式文章数。若把所有文章都删掉，Astro 会提示 posts 集合为空、Pagefind 显示只索引 2 页，那是正常的空站提示。
- 构建命令会先自动删除 `.astro`、`dist`、`node_modules/.astro` 和 `node_modules/.vite` 这些可重新生成的文件。以后删文章、改文件名或清理缓存，直接重新执行 `pnpm build` 即可，不需要手动删除；不要把这些自动生成目录提交到 Git。
- `pnpm preview`：在本地预览制作好的成品，通常是 <http://localhost:4321>。这里测试全站搜索、目录和文章。按 `Ctrl + C` 停止。
- 如果新文章没有出现在首页，检查：`draft` 是否已经由 `true` 改为 `false`；`published` 是否是有效日期；文件是否真的保存在 `src/content/posts/` 下；`category` 拼写是否正确。

### 5. 提交并推送

先在 PowerShell 里按 `Ctrl + C` 停止 `pnpm preview`，再执行：

```powershell
git status
git add --all
git commit -m "content: add plc ton timer"
git push
```

`git add --all` 把改动放进下一次存档；`git commit` 在本机创建存档；`git push` 上传到 GitHub。推送成功后，Vercel 或 Netlify 会收到通知并自动重新构建。到它的项目面板查看构建日志，再用手机和电脑各打开一次正式网址确认。

如果不确定要提交什么，先只执行 `git status`。里面不应出现 `node_modules/`、`dist/`、`.env` 或密码文件；它们已在 `.gitignore` 里。

## 文章 frontmatter 模板

把下面整段放在文章最前面，`---` 必须在第一行和最后单独一行。带 `#` 的中文是说明；真正使用时可以留下或删除说明行。

```yaml
---
title: "PLC 定时器入门：TON、TOF 与 TP 的区别"
published: 2026-12-24
updated: 2026-12-30
description: "用生活里的延时灯和冲水阀，理解三种定时器何时计时、何时输出。"
image: "./cover.png"
tags: ["PLC", "定时器", "小型案例"]
category: "基础入门"
draft: true
---
```

| 字段 | 是否必须 | 含义与写法 |
| --- | --- | --- |
| `title` | 必须 | 文章标题。含中文冒号、英文冒号时用英文双引号包起来较稳妥 |
| `published` | 必须 | 首次发布日期，`YYYY-MM-DD`，不要加引号也可以。首页按它倒序排列 |
| `updated` | 可选 | 最后更新日期。实质修改旧文时填写；不填也可以 |
| `description` | 可选但强烈建议 | 列表摘要和 RSS 描述；一两句话说清文章解决什么问题 |
| `image` | 可选 | 列表封面，如 `./cover.png`，图片放在同文件夹。没有就不要写或留空 |
| `tags` | 可选 | 标签数组，用英文双引号、英文逗号：`["PLC", "定时器"]`。一个标签就是一个筛选入口 |
| `category` | 可选但本站要求填 | 主分类只能是一个，从下面的七个名称中选一个 |
| `draft` | 可选 | `true` 是草稿，只在 `pnpm dev` 可见，正式 `pnpm build` 不发布；写完改为 `false`。不写时默认 `false`，所以写完一定检查 |
| `lang` | 可选 | 仅当某篇文章正文语言与站点不同才填，例如 `en`；中文文章不用写 |

不要自行写 `prevTitle`、`prevSlug`、`nextTitle`、`nextSlug`，它们是构建时自动生成的上一篇/下一篇信息。也不要把以上字段随意改名；例如写成了 `publish` 或 `summary`，构建就会报错或读不到。

本站预定的七个 `category` 值与课程目录的章节对应：

1. `基础入门`
2. `软件与编程基础`
3. `进阶功能与拓展`
4. `程序结构`
5. `通信`
6. `人机交互界面（HMI）`
7. `综合实战`

推荐一篇只选一个主分类，其他角度放进 `tags`。例如 S7-1200 寻址文章归 `基础入门`，标签可以加 `PLC`、`S7-1200`。也可以复制 `docs/文章模板.md` 作为起点。

### 标题层级怎么排

- 文章标题由 frontmatter 的 `title` 自动显示，**正文不要再写一个同名的一级标题 `# ...`**。
- 用 `##` 写主要小节，用 `###` 写某个小节里的步骤或补充。目录会自动从这些标题生成。
- 中文标点与代码、变量名之间加空格更易读；PLC 地址（如 `I0.0`、`Q0.0`、`DB1.DBW0`）放在反引号里，避免被当成普通文字。
- 在 Markdown 文件里用 UTF-8 保存，VS Code 默认就是 UTF-8。

## 图片如何存放和排版

### 推荐：每篇文章带自己的图片文件夹

`pnpm new-post` 已经建好下面这种结构：

```text
src/content/posts/plc-ton-timer/
├── index.md
├── cover.png
└── images/
    ├── ton-timing.png
    └── tia-timer-config.png
```

- 封面放在同一层，文章开头写 `image: "./cover.png"`。封面会显示在首页文章卡片上；没设置也能正常发布。
- 正文插图放在 `images/` 子文件夹，例如：

```markdown
![图 1：TON 通电延时定时器的时序示意](./images/ton-timing.png)
```

路径开头的 `./` 表示“相对于当前这篇 `index.md` 所在的文件夹”。不要把路径写成电脑本机的 `D:\...`，网页访客无法访问你的硬盘。大小写要一致，`images` 不应写成 `Images`。

构建时 Astro 会自动压缩/转换这类随文图片并放到 `/_astro/` 目录（实际生成带哈希的文件名），不需要你手动处理。若你迁移或重命名图片，同时更新文章里的相对路径即可。极少量全站共用的图片才放到 `public/`，并用 `/xxx.png` 这种从网站根目录开始的路径引用。

### 梯形图和博图截图的排版建议

1. **只截必要区域**：一张图只讲清一个电路或一个参数。截图保留梯级左母线、触点、线圈和必要地址；去掉无关桌面、通知、软件激活提示。不要上传包含 PLC 实际 IP、项目密码、客户信息的截图。
2. **大小合适、放大清楚**：直接从 TIA Portal 或 GX Works 用矩形截图工具截取，宽度一般不小于 1000 像素；保存 PNG。深色主题和浅色主题的截图都可以，但一个系列尽量一致。
3. **先图后解释或先问题后图都行，关键是有图号与说明**。例如：

```markdown
## 自锁电路

按下启动按钮后，输出得电；松开按钮后，由输出自己的常开触点继续为线圈供电。

![图 1：带启动和停止按钮的 PLC 自锁梯形图，停止按钮使用常闭触点](./images/self-lock.png)

*图 1：自锁电路。停止按钮使用常闭触点时，梯形图中的对应触点画成常开形式。*
```

图片的方括号里写清楚图讲什么，这是给读屏软件和图片加载失败时用的“替代文字”，也是好习惯。图号应与前后文保持一致；不要在梯形图里直接拿仿真图当真实接线图，涉及安全或真实设备的结论要明确说明条件和限制。多张对比图一张一段，不要用整屏照片互相压在一起。

### 代码块与语法高亮

模板已经内置 Expressive Code：用三个反引号围住代码，在第一行反引号后写语言名即可自动着色，还支持复制按钮。常见名称如 `powershell`、`json`、`yaml`、`python`、`c`、`cpp`、`csharp`、`sql`、`lua` 都是内置的。例如：

````markdown
```powershell
Get-Date -Format "yyyy-MM-dd"
```

```pascal
// 西门子 SCL 不是内置高亮语言，可暂用 pascal 做近似着色
IF "StartButton" AND NOT "StopButton" THEN
    "MotorRun" := TRUE;
END_IF;
```
````

实际写文件时，要使用示例中显示的三个英文反引号，而不是 Markdown 里的转义字符。语言名小写和大小写通常都可以。**SCL 不是内置语法高亮语言**，直接写 `scl` 不一定被识别；推荐暂时用 `pascal` 获得接近的着色，或代码量很少时用 `text`。博图的梯形图、FBD、HMI 组态优先放清晰的截图，不必把图形强行转成代码块。代码块里的中文注释可以正常显示。

## `src/config.ts` 逐项说明

打开 `src/config.ts` 就能改以下设置。改完保存，在 `pnpm dev` 时刷新预览；改动位置不要改错大括号或逗号。

### `siteConfig`

| 字段 | 当前值 | 含义 |
| --- | --- | --- |
| `title` | `"StarFish-PLC实验室"` | 网站名称，显示在导航栏、标签页标题和版权处 |
| `subtitle` | `"记录 PLC 学习与工程实践"` | 副标题，显示在浏览器标签标题中、首页横幅等位置 |
| `lang` | `"zh_CN"` | 页面语言和 Fuwari 界面翻译。`zh_CN` 让界面用简体中文；不是随便写的中文文件名 |
| `themeColor.hue` | `200` | 主题色色相，像调色盘的角度：0 偏红、120 偏绿、200 青蓝、250 蓝、345 粉。0 到 360 |
| `themeColor.fixed` | `false` | `false` 表示访客可自己换色；`true` 则固定主题色并隐藏访客的选色控件 |
| `banner.enable` | `true` | 是否显示首页横幅。没有合适图片时改为 `false` 即可回到朴素布局 |
| `banner.src` | `"assets/images/plc-banner.png"` | 横幅图。没有开头 `/` 是相对于 `src/`；以 `/` 开头则相对于 `public/`。改图时保持文件实际存在，否则构建失败或显示破图 |
| `banner.position` | `"center"` | 横幅图显示哪一部分：`top` / `center` / `bottom`。手机与电脑屏幕比例不同，图片主体应放中间 |
| `banner.credit.enable` | `false` | 是否在横幅角落显示图片作者出处。自己制作的图可关闭；用别人图且需要署名时设为 `true` 并填写下面两行 |
| `banner.credit.text` / `.url` | 空字符串 | 署名文字与原文链接；当前插图是自己生成的，所以暂不需要 |
| `toc.enable` | `true` | 文章页右侧是否生成可跳转目录。屏幕很窄时模板可能改成抽屉/隐藏，这是正常适配 |
| `toc.depth` | `2` | 目录最多显示到几级标题，范围 1 到 3。`2` 收录到 `##`，要显示 `###` 就改 `3` |
| `favicon` | 4 个 `{ src, sizes }` | 浏览器标签页和手机桌面使用的小图标清单。文件在 `public/favicon/`，`src` 从 `/favicon/...` 开始写；每个尺寸对应真实图片大小 |

当前横幅和头像都是本项目用 `scripts/generate-brand-assets.mjs` 生成的自制图，不存在模板示例图授权问题。若以后换成自己拍摄或从素材网站下载的图，先确认允许公开展示；需要署名时打开 `credit`。

### `navBarConfig`

`links` 数组决定顶部导航按钮及顺序。当前是：

```ts
links: [
	LinkPreset.Home,
	{ name: "目录", url: "/catalog/" },
	LinkPreset.Archive,
	LinkPreset.About,
],
```

`LinkPreset.Home` 是首页、`Archive` 是归档、`About` 是关于；`{ name: "目录", url: "/catalog/" }` 是本站自己的目录页，所以不要加 `external: true`。想再加自己的外部链接，可在数组里添加带图标的对象；以下示例要替换成你的真实账号，填完保存：

```ts
links: [
	LinkPreset.Home,
	{ name: "目录", url: "/catalog/" },
	LinkPreset.Archive,
	LinkPreset.About,
	{ name: "GitHub", url: "https://github.com/你的GitHub用户名", icon: "fa6-brands:github" },
],
```

`icon` 是图标库里的名字，模板已带 Font Awesome 图标；去掉图标字段也可以只显示文字。当前只保留一个指向本站作者 GitHub 主页的真实链接，模板自带的示例社交链接已经移除。

### `profileConfig`

| 字段 | 当前值 | 含义 |
| --- | --- | --- |
| `avatar` | `"assets/images/plc-avatar.png"` | 个人头像路径，规则同横幅：不带 `/` 相对于 `src/`；`/...` 相对于 `public/`。当前头像是自制 PLC 字母图案，可换自己的照片 |
| `name` | `"StarFish"` | 头像下显示的名字，也是文章和页脚的创作者署名；可改成你的昵称或真名 |
| `bio` | `"分享 PLC 编程、工业通信与自动化实战的学习笔记。"` | 一句自我介绍，手机上会换行 |
| `links` | GitHub → `https://github.com/lxy-0309` | 头像下方的社交图标。当前显示作者 GitHub 主页；添加时用 `{ name, url, icon }`，必须改成真实链接 |

`name` 也会作为文章页显示的作者名和版权署名。若想显示真名，改这里即可；不需要重新写所有文章。

### `licenseConfig`

`enable: true` 会在文章底部显示版权许可卡片；`name: "CC BY-NC-SA 4.0"` 是“署名—非商业性使用—相同方式共享”的知识共享许可名称；`url` 是许可说明链接。它约束的是你文章内容的授权，不代替模板或第三方素材本身的许可。若你只想“保留所有权利”，可把 `enable` 设为 `false`，但 `Footer` 仍会显示版权字样；不要删除许可链接时把别的字段弄坏。

### `expressiveCodeConfig`

`theme: "github-dark"` 决定代码块配色。这里请保留深色主题，因为模板的代码块背景样式按深色主题覆盖；若改成浅色主题，可能出现文字看不清，需要自行再调样式。普通写文章不需要改。

### `giscusConfig`：评论

当前已接入本站公开仓库：

| 字段 | 当前值 | 含义 |
| --- | --- | --- |
| `enable` | `true` | 真正的总开关。填好真实 ID 后才设为 true，文章页会加载 giscus.app 的评论脚本 |
| `repo` | `"lxy-0309/plc-notes"` | 公开的 GitHub 仓库，格式 `用户名/仓库名` |
| `repoId` | `"R_kgDOWgMVCw"` | GitHub 给该仓库的编号；由 <https://giscus.app/zh-CN> 填仓库后自动生成，不是你自己编的 |
| `category` | `"Announcements"` | 评论区使用的 Discussions 分类名称。你的仓库必须真的有这个分类 |
| `categoryId` | `"DIC_kwDOWgMVC84DOQ-N"` | 上述分类的编号，同样从 giscus.app 页面读取 |
| `mapping` | `"pathname"` | 按文章网址路径找评论区。本站文章网址形如 `/posts/plc-basics/`；以后不要随便改老文章的文件名，否则旧评论会对应不上 |
| `strict` | `"0"` | giscus 的严格标题匹配开关，默认不严格；这里是字符串 `0` 或 `1`，不要写成数字或 true/false 猜值 |
| `reactionsEnabled` | `"1"` | 是否启用表情回应，字符串 `1` |
| `inputPosition` | `"top"` | 评论输入框在讨论区上方还是下方 |
| `lang` | `"zh-CN"` | 评论区界面语言为简体中文 |

**接入记录（已完成，以后更换仓库或迁移评论区时可照做）：**

1. 仓库 `lxy-0309/plc-notes` 是 Public，所有者已登录 GitHub。
2. 仓库 Settings → Features 已勾选 Discussions；默认分类包含 `Announcements`、`General`、`Ideas`、`Polls`、`Q&A`、`Show and tell`。本项目使用 `Announcements`（公告型分类，通常只允许维护者和 giscus 创建讨论）。
3. 在 <https://github.com/apps/giscus> 安装 giscus GitHub App，选择 Only select repositories → `lxy-0309/plc-notes`，授予 “Read and write access to discussions” 和 “Read access to metadata”。
4. 打开 <https://giscus.app/zh-CN>，在“仓库”输入 `lxy-0309/plc-notes`，选择页面映射方式 `pathname`、分类 `Announcements`。页面显示“成功！该仓库满足所有条件”后，生成 `data-repo-id="R_kgDOWgMVCw"`、`data-category-id="DIC_kwDOWgMVC84DOQ-N"`。
5. 在 `plc-notes/src/config.ts` 的 `giscusConfig` 填入 `repo`、`repoId`、`categoryId`，确认 `category` 是实际分类名，设 `enable: true`，保存后运行 `pnpm check`、`pnpm build`。
6. 评论与 `pathname` 映射：同一路径对应同一个 Discussion；第一次有人真正发表评论时，giscus 才会自动创建讨论。评论真的发出来需要浏览器能访问 GitHub；网络不通的地区或校园网可能加载失败，这不是站点构建错误，切勿通过公开仓库写入 token 来“修复”。

### 站点公开网址

`astro.config.mjs` 里的 `site` 不是写死的模板地址。当前逻辑是：

- 本地 `pnpm build` 默认 `http://localhost:4321/`，只用于本地预览；
- Vercel 正式部署会自动读取 `VERCEL_PROJECT_PRODUCTION_URL`，拼成 `https://你的项目.vercel.app/`；
- Netlify 自动读取 `URL`；
- 设置了环境变量 `SITE_URL` 时以它为准。以后绑定自己的域名，请在部署平台的项目设置里加环境变量 `SITE_URL`，值为 `https://你的正式域名`（末尾带不带斜杠都可以）。

它会影响 RSS、sitemap 和文章底部版权卡片的链接。以后看到页面里仍有 `localhost` 或 `fuwari.vercel.app`，先检查构建时的环境变量和这份配置，不要手动改生成出来的 `dist/` 文件。

## Pagefind、目录、RSS 怎么确认

```powershell
pnpm build
pnpm preview
```

在预览窗口里：

- **搜索**：现在能搜到文章标题和关于页、目录页的文本；占位文章正文为空，所以还搜不到各知识点的讲解内容。往对应 Markdown 补正文并重新 `pnpm build` 后，正文里的关键词也会被索引。搜索框平时是灰的，因为输入框本身是控件，结果面板点开后才明显。回到顶部或按 Esc 可关闭。
- **RSS**：打开 <http://localhost:4321/rss.xml>。当前有 75 个 `<item>`（每个目录节点的占位文章一条）；正文整理后条目仍在，补全标题、日期和正文即可。链接以当前 `site` 为准，而不是模板默认域名。
- **目录页**：顶部导航点“目录”进入 `/catalog/`。宽屏时左侧列出 7 个章节，当前章节高亮，右侧显示本章的小节和子项；点击左侧章节或聚焦后用方向键切换，地址栏会记录 `#basics`、`#software-programming`、`#practice` 等定位。点击任意小节或子项标题会进入对应的占位文章页。窄屏时左侧目录会排在上方、正文目录排在下方。
- **文章目录（TOC）**：占位文章还没有正文和小标题，所以右侧暂无文章目录；在对应 Markdown 里写 `## 一、二、三` 这类小标题并重新构建后，宽屏下右侧目录会出现，点击条目会滚动到对应位置且地址栏增加 `#...`。屏幕较窄时模板会隐藏固定目录或改成适配布局，这不是故障。
- **sitemap**：`/sitemap-index.xml` 和 `/sitemap-0.xml` 是给搜索引擎的地图，也会跟随 `site`。

截图验收产物 `preview-home.png`、`preview-search.png`、`preview-article.png` 等是临时检查图，不属于网站内容；如果不需要可以删。不要放进 `public/`，否则会被发布成公开文件。

## 推送、部署与公网访问

### 当前实际状态（已完成）

| 项目 | 当前值 |
| --- | --- |
| GitHub 仓库 | <https://github.com/lxy-0309/plc-notes>（Public） |
| 默认分支与本地远端 | `main`、`origin` = `https://github.com/lxy-0309/plc-notes.git` |
| 本地 Git 作者 | `lxy-0309 <229891158+lxy-0309@users.noreply.github.com>` |
| 托管平台 | Netlify Free，`lxy-0309’s team` 团队，项目名 `plc-notes` |
| Netlify 构建 | Framework = Astro；Command = `pnpm build`；Publish directory = `dist`；Node 22（见根目录 `netlify.toml`） |
| 触发方式 | 每次向 GitHub `main` 推送后自动构建发布；Pull Request 生成预览 |
| 访问权限 | Production visibility = Public；Deploy Preview visibility = Public |
| 正式公开网址 | <https://plc-notes.netlify.app/> |

仓库已包含 `netlify.toml` 和 `pnpm-lock.yaml`，Netlify 不需要手填环境变量，也不要手动上传 `dist/`。首次自动部署已成功；后续推送可通过 Netlify 的 Manage → Build and deploy / Activity 查看新构建，或直接刷新公网页面验证。

### 以后如何把修改推上线

```powershell
Set-Location -LiteralPath 'D:\Myfile\Engineering Course\Project\网站搭建\plc-notes'
git status
git add --all
git commit -m "content: 更新我的文章"
git push
```

`git push` 成功后，Netlify 会自动检测 `main` 的新提交并重建。到 Netlify 项目页确认最新构建为 Published/Online；然后打开 <https://plc-notes.netlify.app/>，检查新文章、旧文章和 `/rss.xml`。若推送要求登录，按 Git Credential Manager 的浏览器提示登录 GitHub；不要把密码或 token 写进命令。

首次在 Windows 上配置时，旧版 Git Credential Manager 的浏览器回调曾报 `Missing 'state' in response`，已改用 GitHub 设备认证完成登录。若以后换电脑再次遇到，优先更新 Git for Windows；仍不行时选择设备认证，按窗口提示在 GitHub 页面批准即可。

### 可选：以后改用 Vercel

账号可用 GitHub 或邮箱登录 <https://vercel.com>，再 Import Git Repository 选择 `plc-notes`。Framework 选 Astro，Build Command `pnpm build`，Output Directory `dist`，Install Command 用 pnpm；Astro 配置会读取 `VERCEL_PROJECT_PRODUCTION_URL`。**注意：**本次注册 Vercel 时遇到强制手机短信验证，在收不到短信的情况下未完成注册，所以当前没有 Vercel 线上地址。不要同时为同一个正式站点保留两个自动发布地址；迁移时只保留一个。

## 常见问题速查

- **`pnpm` 不是内部或外部命令**：重开 PowerShell；确认 Node 已安装；检查 `$env:USERPROFILE\.local\bin` 在 PATH 中。不要用 `npm install` 替代整站的安装，`preinstall` 也会拦。
- **`No projects matched the filters` 或文章不显示**：检查文件扩展名是否为 `.md`、是否真的放在 `src/content/posts/`；新文章 `draft` 必须改为 `false` 才会进入正式构建。文件名、文件夹名尽量不要以下划线 `_` 开头，Astro 会把这类目录当作私有文件忽略。
- **YAML/frontmatter 报错**：常见是冒号后的内容没加引号、标签用了中文逗号、日期写错、少了结尾 `---`。先看报错里的文件名和行号，只改那一行，不要整站重装。
- **图片破图**：打开浏览器开发者工具或看文章源码里的地址；确认相对路径、大小写、文件真的存在，且没有写成 `D:\...` 绝对路径。封面可以省略，正文路径不能省略。
- **搜索无结果**：先确认你看的是 `pnpm build && pnpm preview` 的预览，不是 `pnpm dev`；Dev 工具 Network 里看 `/pagefind/pagefind.js` 是否 200。新文章后要重新 build，Pagefind 才会收录。
- **评论不显示**：Giscus 是本项目自己用 `enable` 控制的；确认 `enable` 为 true，`repoId`、`categoryId` 是从 giscus.app 取的当前值，仓库是公开的且已安装 giscus 应用并启用 Discussions。只需在浏览器控制台看是否请求 giscus.app，不要向任何人透露 GitHub 登录密码或 token。
- **构建时红字 Browserslist 提示旧**：如果命令最终 `exit code 0` 且有 `Complete!`，那只是浏览器兼容数据库的提示，不影响发布；如果退出码非 0，才算失败。PowerShell 会把 stderr 的红字显示出来，判断是否成功以退出码和是否有 `dist/` 为准。
- **字体或图标暂时空白**：首次打开需要下载字体，网络慢时会闪一下，刷新或稍等再看；不要在没加载完时就判定丢样式。
- **样式或导航突然不对**：先确认只改过 `src/config.ts` 的字符串和数组，且引号、逗号成对；再用 `git diff -- src/config.ts` 看改动。不要删除 `node_modules` 来“修复”所有问题。

## 以后购买域名、备案和迁移到国内

现在的文章是 `src/content/posts/` 里的纯文本，所有权和格式都不依赖 Vercel 或 Netlify。迁移不是把文章重写一遍，而是换一个存放 `dist/` 成品或重新构建的托管服务商：

1. **现在起就保持好习惯**：用 `pnpm new-post` 产生稳定的英文短名；站内链接用站内相对路径；图片随文章放在同一个文件夹；Git 持续往 GitHub 备份。不要直接在线改 `dist/`，因为下次构建会被覆盖。
2. **买域名**：在任何正规注册商买一个域名并完成实名认证。它是你的门牌号，和文章数据是两回事。买完可以先在 Vercel/Netlify 项目设置 → Domains 添加它并按提示配置 DNS 记录，让现有网站先用上自己的域名。
3. **备案**：如果要迁移到中国大陆的服务器/静态托管并用自己的域名对外提供网站，需要按当前规定由你的国内云服务商协助办理 ICP 备案（通常还要完成公安联网备案等要求，具体以购买时的政策为准）。备案需要材料、时间和一个国内接入的服务主体；这不能由网站模板替代，也不要相信“免备案”的境外 CDN 能绕开规定。未备案前可以先继续使用 Vercel/Netlify 的境外地址。
4. **准备国内托管**：国内云对象存储静态网站（如 OSS、COS）加 CDN 或云厂商的静态站点服务都可以托管 `dist/`；选择时确认支持自定义域名、HTTPS 和备案接入。因为本站是纯静态文件，不要求 Linux 服务器或数据库。
5. **迁移当天**：在部署平台把环境变量 `SITE_URL` 改为你的正式域名；再执行 `pnpm build`，把新的 `dist/` 上传到国内托管；或让国内平台连接 GitHub 仓库自动构建。切换 DNS 后等待生效，打开首页、文章、搜索、目录、RSS 逐项检查。评论使用 `pathname` 映射，只要正式域名的文章路径仍为 `/posts/英文短名/`，旧评论仍然对得上；若更换了路径，就在 giscus 讨论里更新或放弃旧映射，不要随意改老文章 slug。
6. **确认后**：旧 Vercel/Netlify 站点可以保留备份也可关闭，GitHub 仓库继续作为文章源和版本备份。不要同时让两个地方长期都能被搜索收录相同内容；优先用 301 重定向旧域名（如果域名曾经换过）。

这套流程中，真正需要重写的只有样式或模板升级时可能涉及的代码；Markdown 文章和图片素材可以原样保留。
