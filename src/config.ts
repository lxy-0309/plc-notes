import type {
	ExpressiveCodeConfig,
	GiscusConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "PLC 学习资料汇总",
	subtitle: "记录 PLC 学习与工程实践",
	lang: "zh_CN", // Language code, e.g. 'en', 'zh_CN', 'ja', etc.
	themeColor: {
		hue: 200, // Default hue for the theme color, from 0 to 360. e.g. red: 0, teal: 200, cyan: 250, pink: 345
		fixed: false, // Hide the theme color picker for visitors
	},
	banner: {
		enable: true,
		src: "assets/images/plc-banner.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
		position: "center", // Equivalent to object-position, only supports 'top', 'center', 'bottom'. 'center' by default
		credit: {
			enable: false, // Display the credit text of the banner image
			text: "", // Credit text to be displayed
			url: "", // (Optional) URL link to the original artwork or artist's page
		},
	},
	toc: {
		enable: true, // Display the table of contents on the right side of the post
		depth: 2, // Maximum heading depth to show in the table, from 1 to 3
	},
	favicon: [
		// Leave this array empty to use the default favicon
		{ src: "/favicon/plc-32.png", sizes: "32x32" },
		{ src: "/favicon/plc-128.png", sizes: "128x128" },
		{ src: "/favicon/plc-180.png", sizes: "180x180" },
		{ src: "/favicon/plc-192.png", sizes: "192x192" },
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/plc-avatar.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "PLC 学习者",
	bio: "分享 PLC 编程、工业通信与自动化实战的学习笔记。",
	links: [
		// 第 6 步会在这里加入你的 GitHub 等社交链接。
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};

// Giscus 评论配置。
// 1. 先把本站源码推送到公开的 GitHub 仓库；
// 2. 在该仓库安装 https://github.com/apps/giscus 并启用 Discussions；
// 3. 打开 https://giscus.app/zh-CN ，填入仓库名，选择用 Discussion 标题映射文章路径；
// 4. 把页面生成的 repo、repoId、category、categoryId 填到下面，并把 enable 改为 true。
// 未填完时不会加载任何第三方评论脚本，文章页面也不会出现空白评论框。
export const giscusConfig: GiscusConfig = {
	enable: false,
	repo: "",
	repoId: "",
	category: "Announcements",
	categoryId: "",
	mapping: "pathname",
	strict: "0",
	reactionsEnabled: "1",
	inputPosition: "top",
	lang: "zh-CN",
};
