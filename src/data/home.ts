// 首页导览文字都在这里修改。
// 只改英文双引号 "..." 里面的中文即可，保留引号、逗号、括号和英文字段名。
// 修改后保存，再按 README 的“首页怎么改”一节预览并发布。

export const homePage = {
	eyebrow: "StarFish-PLC实验室 · 学习导览",
	title: "从一条梯形图，到一次完整的工程实践",
	description:
		"这里记录 PLC 基础、编程、通信和工程实战的学习过程。先选一个方向，再沿着学习路线逐步深入。",
	primaryAction: { label: "从零开始学习", href: "/catalog/#basics" },
	secondaryAction: { label: "先看看资源", href: "/resources/" },

	pathsTitle: "我从哪里开始？",
	pathsDescription: "按你现在的目标选一个入口。三条路最终会汇合到同一套学习路线。",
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
			kicker: "想补编程与软件",
			title: "软件与编程基础",
			description:
				"从 TIA Portal 工程创建、硬件组态到指令练习，把软件操作变成手感。",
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
	stepsDescription: "不用一次学完。每次只往前走一小步，遇到问题再回来查。",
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
		"学习路线目前包含 7 章、30 个小节和 45 个子项。文章会按目录逐步补充；暂时只有标题的页面是内容占位，还不算已完成的学习资料。",
	statusAction: { label: "打开学习路线", href: "/catalog/" },
} as const;
