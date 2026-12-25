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
	title: "StarFish-PLC实验室",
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
		{ name: "学习路线", url: "/catalog/" },
		{ name: "资源", url: "/resources/" },
		LinkPreset.About,
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/plc-avatar.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "StarFish",
	bio: "分享 PLC 编程、工业通信与自动化实战的学习笔记。",
	links: [
		{ name: "GitHub", url: "https://github.com/lxy-0309", icon: "fa6-brands:github" },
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

// Giscus 评论配置：评论保存在公开仓库的 GitHub Discussions 中。
// 更换仓库时，重新到 https://giscus.app/zh-CN 获取 repoId、categoryId。
// repo 和 category 名称必须与 GitHub 上的实际名称一致。
export const giscusConfig: GiscusConfig = {
	enable: true,
	repo: "lxy-0309/plc-notes",
	repoId: "R_kgDOWgMVCw",
	category: "Announcements",
	categoryId: "DIC_kwDOWgMVC84DOQ-N",
	mapping: "pathname",
	strict: "0",
	reactionsEnabled: "1",
	inputPosition: "top",
	lang: "zh-CN",
};
