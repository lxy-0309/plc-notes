// 首页导览文字都在这里修改。
// 只改英文双引号 "..." 里面的中文即可，保留引号、逗号、括号和英文字段名。
// 修改后保存，再按 README 的“首页怎么改”一节预览并发布。

export const homePage = {
	eyebrow: "StarFish-PLC实验室 · 学习导览",
	title: "欢迎来到StarFish-PLC实验室！",// 用英文
	description:
		"本站点内容覆盖 PLC 基础、编程、通信、工程实战以及学习资料，小海星会持续更新哦！",
	primaryAction: { label: "从零开始学习", href: "/catalog/#basics" },
	secondaryAction: { label: "资源入口", href: "/resources/" },

	pathsTitle: "我从哪里开始？",
	pathsDescription: "可以按你现在的需求选一个方向。",
	paths: [
		{
			number: "01",
			kicker: "零基础 / 刚开始接触",
			title: "PLC 入门",
			description:
				"先弄懂 PLC 是什么、怎样工作，再学会读梯形图和写第一段可验证的程序。",
			href: "/catalog/#basics",
			action: "进入基础入门",
		},
		{
			number: "02",
			kicker: "学编程与软件",
			title: "软件与编程基础",
			description:
				"从 TIA Portal 工程创建、硬件组态到指令练习，逻辑控制易如反掌。",
			href: "/catalog/#software-programming",
			action: "查看编程基础",
		},
		{
			number: "03",
			kicker: "想做完整的项目",
			title: "综合实战",
			description:
				"把顺控、通信、HMI 和调试串起来，用完整案例检验自己学到了哪里。",
			href: "/catalog/#practice",
			action: "查看实战方向",
		},
	],

	stepsTitle: "这个网站怎么用？",
	stepsDescription: "希望大家按照自己的需求利用资源。",
	steps: [
		{
			title: "选方向",
			description: "从上面的入口进入，或者打开学习路线，看看七个章节分别讲什么。",
		},
		{
			title: "读笔记",
			description: "每个小节都有独立页面。正文和配图会逐步补充到对应的文章里。",
		},
		{
			title: "动手验证",
			description: "在仿真软件或实验台上做一个小练习，再把关键步骤沉淀成自己的笔记。",
		},
	],

	statusKicker: "当前进度",
	statusTitle: "课程框架已就绪，第一篇笔记正在整理",
	statusDescription:
		"学习路线目前包含 7 章内容，文章会按目录逐步补充；暂时只有标题的页面是内容占位，还不算已完成的学习资料，请耐心等待。",
	statusAction: { label: "打开学习路线", href: "/catalog/" },
} as const;
