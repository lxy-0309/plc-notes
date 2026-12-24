/* 创建一篇中文文章草稿：每篇文章一个文件夹，方便和图片一起保存。 */

import fs from "node:fs";
import path from "node:path";

function getDate() {
	const today = new Date();
	const year = today.getFullYear();
	const month = String(today.getMonth() + 1).padStart(2, "0");
	const day = String(today.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

const slug = process.argv[2]?.trim().toLowerCase();

if (!slug) {
	console.error("用法：pnpm new-post <英文短名>");
	console.error("示例：pnpm new-post plc-timer-counter");
	process.exit(1);
}

// 短名会成为网址的一部分。只用小写英文字母、数字和单个连字符，兼容性最好。
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
	console.error("英文短名只能包含小写字母、数字和连字符，且不能以连字符开头或结尾。");
	console.error("例如：plc-timer-counter、modbus-rtu-basics");
	process.exit(1);
}

const postsDir = "./src/content/posts";
const flatFile = path.join(postsDir, `${slug}.md`);
const bundleDir = path.join(postsDir, slug);
const targetFile = path.join(bundleDir, "index.md");

if (fs.existsSync(flatFile) || fs.existsSync(bundleDir)) {
	console.error(`已存在同名文章或文件夹：${slug}`);
	console.error("请换一个英文短名，不要覆盖已经写好的内容。");
	process.exit(1);
}

fs.mkdirSync(path.join(bundleDir, "images"), { recursive: true });

const content = `---
title: "新文章标题"
published: ${getDate()}
description: "用一两句话说明这篇文章解决什么问题。"
image: ""
tags: []
category: "未分类"
draft: true
---

在这里开始写正文。保存文件后，可以在本地预览里查看效果。

## 第一小节

正文第一段。

`;

fs.writeFileSync(targetFile, content, "utf8");

console.log(`已创建文章草稿：${targetFile}`);
console.log(`图片目录：${path.join(bundleDir, "images")}`);
console.log("请先修改 title、description、tags、category，写完后把 draft 改成 false。");
