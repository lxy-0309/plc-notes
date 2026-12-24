import { rmSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const generatedPaths = [
	".astro",
	"dist",
	"node_modules/.astro",
	"node_modules/.vite",
];

for (const relativePath of generatedPaths) {
	const target = resolve(root, relativePath);
	rmSync(target, { recursive: true, force: true });
	console.log(`已清理生成文件：${relativePath}`);
}
