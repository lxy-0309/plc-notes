import { spawnSync } from "node:child_process";
import { existsSync, renameSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const generatedPaths = [
	".astro",
	"dist",
	"node_modules/.astro",
	"node_modules/.vite",
];

/**
 * Remove one generated directory.
 * On some Windows terminals Node cannot delete files that another program has
 * open. In that case, first move the directory out of the way so the next build
 * starts clean, then ask PowerShell to delete the parked directory.
 */
function removeGenerated(target) {
	rmSync(target, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
	if (!existsSync(target)) return true;

	const parked = `${target}.stale-${Date.now()}`;
	try {
		renameSync(target, parked);
	} catch {
		console.warn(`无法移走旧生成文件：${target}。请先关闭正在运行的 pnpm dev / pnpm preview 终端后重试。`);
		return false;
	}

	rmSync(parked, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
	if (existsSync(parked) && process.platform === "win32") {
		const escaped = parked.replace(/'/g, "''");
		spawnSync(
			"powershell.exe",
			["-NoProfile", "-Command", `Remove-Item -LiteralPath '${escaped}' -Recurse -Force`],
			{ stdio: "ignore" },
		);
	}

	if (existsSync(parked)) {
		console.warn(`旧生成文件已移到：${parked}。它不参与构建，可以稍后手动删除。`);
	}
	return true;
}

for (const relativePath of generatedPaths) {
	const target = resolve(root, relativePath);
	if (!existsSync(target)) continue;
	if (removeGenerated(target)) {
		console.log(`已清理生成文件：${relativePath}`);
	}
}
