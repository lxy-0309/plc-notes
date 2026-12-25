/**
 * 生成本站原创的横幅、头像和站点图标。
 * 用法（在 plc-notes 目录运行）：node scripts/generate-brand-assets.mjs
 * 依赖：项目已经安装的 sharp。修改 SVG 中的配色或文案后重新运行即可。
 *
 * 横幅说明：Fuwari 会把横幅当作铺满屏幕的背景图，用 object-cover 裁切。
 * 所以这里使用居中的方形画布，把 PLC 模块和文字都放在中间安全区，
 * 宽屏、窄屏裁切后仍能看到完整主题，而不是把文字放在可能被裁掉的左右两头。
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imageDir = path.join(root, "src", "assets", "images");
const iconDir = path.join(root, "public", "favicon");
await mkdir(imageDir, { recursive: true });
await mkdir(iconDir, { recursive: true });

const font = "'Microsoft YaHei', 'Noto Sans SC', 'Segoe UI', sans-serif";

const bannerSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1000" viewBox="0 0 1200 1000">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#05111c"/>
      <stop offset="0.48" stop-color="#0a2434"/>
      <stop offset="1" stop-color="#103d4d"/>
    </linearGradient>
    <radialGradient id="warmGlow" cx="0.5" cy="0.40" r="0.42">
      <stop offset="0" stop-color="#ff9f43" stop-opacity="0.18"/>
      <stop offset="1" stop-color="#ff9f43" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="coolGlow" cx="0.5" cy="0.1" r="0.6">
      <stop offset="0" stop-color="#48c9d8" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#48c9d8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="orange" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffc46b"/>
      <stop offset="1" stop-color="#ff8a2b"/>
    </linearGradient>
    <linearGradient id="module" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1d4d61"/>
      <stop offset="1" stop-color="#0c2230"/>
    </linearGradient>
    <linearGradient id="cpu" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2a6277"/>
      <stop offset="1" stop-color="#0f2b39"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#9bdcf3" stroke-opacity="0.055"/>
    </pattern>
    <filter id="softShadow" x="-40%" y="-40%" width="180%" height="200%">
      <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#020a10" flood-opacity="0.6"/>
    </filter>
  </defs>

  <rect width="1200" height="1000" fill="url(#bg)"/>
  <rect width="1200" height="1000" fill="url(#grid)"/>
  <rect width="1200" height="1000" fill="url(#coolGlow)"/>
  <rect width="1200" height="1000" fill="url(#warmGlow)"/>

  <!-- 背景电路和淡光环：只作装饰，不承载必须读懂的信息 -->
  <g opacity="0.42" fill="none" stroke="#6ed2e8" stroke-width="2.5">
    <circle cx="600" cy="428" r="360" stroke-opacity="0.18"/>
    <circle cx="600" cy="428" r="300" stroke-opacity="0.11" stroke-dasharray="6 14"/>
    <path d="M38 475 H235 V385 H302 V420 H360" stroke-opacity="0.55"/>
    <path d="M1162 475 H965 V385 H898 V420 H840" stroke-opacity="0.55"/>
    <path d="M210 555 H320 V610 H365" stroke-opacity="0.38"/>
    <path d="M990 555 H880 V610 H835" stroke-opacity="0.38"/>
    <path d="M80 410 H175 V290 H310" stroke-opacity="0.28"/>
    <path d="M1120 410 H1025 V290 H890" stroke-opacity="0.28"/>
    <path d="M600 90 V225 H510 V324" stroke-opacity="0.35"/>
    <path d="M690 324 V262 H780" stroke-opacity="0.24"/>
  </g>
  <g>
    <circle cx="38" cy="475" r="7" fill="#ff9f43"/><circle cx="1162" cy="475" r="7" fill="#39d98a"/>
    <circle cx="210" cy="555" r="6" fill="#39b9d0"/><circle cx="990" cy="555" r="6" fill="#39b9d0"/>
    <circle cx="80" cy="410" r="5" fill="#6cdef1"/><circle cx="1120" cy="410" r="5" fill="#ffb45c"/>
    <circle cx="600" cy="225" r="5" fill="#6cdef1"/><circle cx="690" cy="262" r="5" fill="#ffb45c"/>
  </g>

  <!-- 居中徽标：三个通用 PLC 模块（示意，不代表真实型号） -->
  <text x="600" y="302" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="21" font-weight="600" letter-spacing="4.5" fill="#7cd9ed">PLC · INDUSTRIAL AUTOMATION NOTES</text>
  <g filter="url(#softShadow)">
    <rect x="360" y="538" width="480" height="20" rx="7" fill="#173647" stroke="#2f6176"/>
    <rect x="386" y="544" width="116" height="7" rx="3.5" fill="#0b1d29"/>
    <rect x="528" y="544" width="152" height="7" rx="3.5" fill="#0b1d29"/>
    <rect x="708" y="544" width="106" height="7" rx="3.5" fill="#0b1d29"/>

    <!-- 左侧 I/O 模块 -->
    <rect x="394" y="369" width="102" height="177" rx="13" fill="url(#module)" stroke="#388099"/>
    <rect x="394" y="369" width="102" height="9" rx="4.5" fill="#39d98a"/>
    <text x="445" y="423" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="21" font-weight="700" fill="#e3f6fb">I/O</text>
    <g fill="#39d98a">
      <circle cx="421" cy="448" r="5"/><circle cx="445" cy="448" r="5"/><circle cx="469" cy="448" r="5"/>
    </g>
    <g fill="#246074">
      <circle cx="421" cy="478" r="5"/><circle cx="445" cy="478" r="5"/><circle cx="469" cy="478" r="5"/>
      <circle cx="421" cy="501" r="5"/><circle cx="445" cy="501" r="5"/><circle cx="469" cy="501" r="5"/>
    </g>
    <g fill="#091a25" stroke="#3a6d82"><circle cx="423" cy="526" r="4"/><circle cx="445" cy="526" r="4"/><circle cx="467" cy="526" r="4"/></g>

    <!-- 中间 CPU 模块 -->
    <rect x="510" y="324" width="180" height="222" rx="19" fill="url(#cpu)" stroke="#4b93aa"/>
    <rect x="510" y="324" width="180" height="11" rx="5.5" fill="url(#orange)"/>
    <rect x="540" y="356" width="120" height="7" rx="3.5" fill="#0a1d29"/>
    <text x="600" y="421" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="58" font-weight="800" letter-spacing="2" fill="#ffffff">PLC</text>
    <g>
      <circle cx="559" cy="448" r="6" fill="#ff9f43"/><circle cx="583" cy="448" r="6" fill="#39d98a"/><circle cx="607" cy="448" r="6" fill="#39b9d0"/><circle cx="631" cy="448" r="6" fill="#2a5668"/>
    </g>
    <g opacity="0.9">
      <rect x="542" y="471" width="16" height="16" rx="3" fill="#17495c"/><rect x="565" y="471" width="16" height="16" rx="3" fill="#17495c"/><rect x="588" y="471" width="16" height="16" rx="3" fill="#17495c"/><rect x="611" y="471" width="16" height="16" rx="3" fill="#17495c"/><rect x="634" y="471" width="16" height="16" rx="3" fill="#17495c"/>
      <rect x="542" y="494" width="16" height="16" rx="3" fill="#17495c"/><rect x="565" y="494" width="16" height="16" rx="3" fill="#17495c"/><rect x="588" y="494" width="16" height="16" rx="3" fill="#17495c"/><rect x="611" y="494" width="16" height="16" rx="3" fill="#17495c"/><rect x="634" y="494" width="16" height="16" rx="3" fill="#17495c"/>
    </g>
    <g fill="#091a25" stroke="#3a6d82">
      <circle cx="547" cy="526" r="4"/><circle cx="574" cy="526" r="4"/><circle cx="600" cy="526" r="4"/><circle cx="626" cy="526" r="4"/><circle cx="653" cy="526" r="4"/>
    </g>

    <!-- 右侧通信模块 -->
    <rect x="704" y="369" width="102" height="177" rx="13" fill="url(#module)" stroke="#388099"/>
    <rect x="704" y="369" width="102" height="9" rx="4.5" fill="#b69cff"/>
    <text x="755" y="423" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="19" font-weight="700" fill="#e3f6fb">COMM</text>
    <rect x="724" y="441" width="62" height="28" rx="5" fill="#071923" stroke="#3a6d82"/>
    <g fill="#b69cff"><circle cx="738" cy="455" r="4"/><circle cx="755" cy="455" r="4"/></g>
    <circle cx="755" cy="499" r="8" fill="#b69cff"/>
    <g fill="#091a25" stroke="#3a6d82"><circle cx="733" cy="526" r="4"/><circle cx="755" cy="526" r="4"/><circle cx="777" cy="526" r="4"/></g>
  </g>

  <!-- 核心文字全部位于居中安全区 -->
  <text x="600" y="641" text-anchor="middle" font-family="${font}" font-size="60" font-weight="700" fill="#ffffff">StarFish-PLC实验室</text>
  <text x="600" y="693" text-anchor="middle" font-family="${font}" font-size="29" font-weight="400" fill="#c1e3ee">从一条梯形图，到一次完整的工程实践</text>
  <line x1="405" y1="721" x2="795" y2="721" stroke="#6ed2e8" stroke-opacity="0.34"/>
  <circle cx="405" cy="721" r="4" fill="#ff9f43"/>
  <circle cx="795" cy="721" r="4" fill="#39d98a"/>
  <text x="600" y="759" text-anchor="middle" font-family="'Segoe UI', sans-serif" font-size="17" letter-spacing="3.2" fill="#78a5b7">LEARN · PRACTICE · DOCUMENT · SHARE</text>
</svg>`;

const avatarSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0a2231"/>
      <stop offset="1" stop-color="#145066"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffc56d"/>
      <stop offset="1" stop-color="#ff8a2b"/>
    </linearGradient>
    <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="2" fill="#9bdcf3" fill-opacity="0.12"/>
    </pattern>
  </defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  <rect width="512" height="512" fill="url(#dots)"/>
  <rect x="34" y="34" width="444" height="444" rx="96" fill="none" stroke="#5ebbd2" stroke-opacity="0.33" stroke-width="3"/>
  <path d="M80 146 H132 V104 H170" fill="none" stroke="#48c9d8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="80" cy="146" r="10" fill="#ff9f43"/>
  <path d="M432 366 H380 V408 H342" fill="none" stroke="#48c9d8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="432" cy="366" r="10" fill="#ff9f43"/>
  <g stroke="#76d3e8" stroke-width="12" stroke-linecap="round" opacity="0.9">
    <line x1="112" y1="132" x2="112" y2="380"/>
    <line x1="400" y1="132" x2="400" y2="380"/>
  </g>
  <g stroke="#76d3e8" stroke-width="10" stroke-linecap="round" opacity="0.75">
    <line x1="112" y1="170" x2="400" y2="170"/>
    <line x1="112" y1="342" x2="400" y2="342"/>
  </g>
  <circle cx="242" cy="170" r="20" fill="#0d3445" stroke="#ff9f43" stroke-width="10"/>
  <circle cx="287" cy="342" r="20" fill="#0d3445" stroke="#ff9f43" stroke-width="10"/>
  <rect x="126" y="196" width="260" height="98" rx="24" fill="url(#gold)"/>
  <text x="256" y="266" text-anchor="middle" font-family="'Segoe UI', 'Microsoft YaHei', sans-serif" font-size="72" font-weight="800" letter-spacing="2" fill="#071923">PLC</text>
</svg>`;

const faviconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffc56d"/>
      <stop offset="1" stop-color="#ff8a2b"/>
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="28" fill="url(#gold)"/>
  <g fill="none" stroke="#071923" stroke-width="10" stroke-linecap="round">
    <path d="M35 30 V98"/>
    <path d="M93 30 V98"/>
    <path d="M35 37 H93"/>
    <path d="M35 91 H93"/>
    <path d="M35 64 H57"/>
    <path d="M78 64 H93"/>
  </g>
  <circle cx="67.5" cy="64" r="10.5" fill="#071923"/>
</svg>`;

const banner = path.join(imageDir, "plc-banner.png");
const avatar = path.join(imageDir, "plc-avatar.png");
await sharp(Buffer.from(bannerSvg)).png().toFile(banner);
await sharp(Buffer.from(avatarSvg)).png().toFile(avatar);
for (const size of [32, 128, 180, 192]) {
  await sharp(Buffer.from(faviconSvg)).resize(size, size).png().toFile(path.join(iconDir, `plc-${size}.png`));
}

console.log("Generated brand assets:");
console.log("  " + banner);
console.log("  " + avatar);
console.log("  " + path.join(iconDir, "plc-*.png"));
