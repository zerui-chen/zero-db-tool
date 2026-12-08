/** 把宿主的 --dsw-alias-* 解析成工作台自己的 CSS 变量；宿主主题变化时才重算。 */

function readVar(name: string, fallback: string): string {
	try {
		const probe = document.createElement("div");
		probe.style.color = `var(${name})`;
		probe.style.display = "none";
		document.body.appendChild(probe);
		const color = getComputedStyle(probe).color;
		probe.remove();
		return color && color !== "rgba(0, 0, 0, 0)" ? color : fallback;
	} catch {
		return fallback;
	}
}

type Rgba = [number, number, number, number];

function parseColor(value: string): Rgba | null {
	const match = /^rgba?\(([^)]+)\)$/i.exec(value.trim());
	if (!match) return null;
	const parts = match[1]!.split(/[,\s/]+/).filter(Boolean).map(Number);
	if (parts.length < 3 || parts.some((item) => Number.isNaN(item))) return null;
	return [parts[0]!, parts[1]!, parts[2]!, parts.length > 3 ? parts[3]! : 1];
}

/** 宿主给的是带透明度的遮罩色，弹层/卡片必须先与实色底合成，否则会透出后面的内容。 */
export function flatten(color: string, base: string): string {
	const foreground = parseColor(color);
	const under = parseColor(base) ?? [255, 255, 255, 1];
	if (!foreground) return base;
	const alpha = Math.min(Math.max(foreground[3], 0), 1);
	const mix = (value: number, bottom: number) => Math.round(value * alpha + bottom * (1 - alpha));
	return `rgb(${mix(foreground[0], under[0])}, ${mix(foreground[1], under[1])}, ${mix(foreground[2], under[2])})`;
}

function isDark(): boolean {
	try {
		const scheme = getComputedStyle(document.documentElement).colorScheme;
		if (scheme.includes("dark")) return true;
		if (scheme.includes("light")) return false;
		return window.matchMedia("(prefers-color-scheme: dark)").matches;
	} catch {
		return false;
	}
}

function contrastText(color: string): string {
	const parsed = parseColor(color);
	if (!parsed) return "#ffffff";
	const [r, g, b] = parsed;
	const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
	return luminance > 0.62 ? "#1a1a1a" : "#ffffff";
}

export type WorkbenchTheme = { dark: boolean; vars: Record<string, string> };

const LIGHT = { base: "#f5f6f7", layer: "#ffffff" };
const DARK = { base: "#161616", layer: "#1f1f1f" };

function build(): WorkbenchTheme {
	const dark = isDark();
	const fallback = dark ? DARK : LIGHT;
	const base = flatten(readVar("--dsw-alias-bg-base", fallback.base), fallback.base);
	const layer = flatten(readVar("--dsw-alias-bg-layer-1", fallback.layer), base);
	const accentRaw = readVar("--dsw-alias-button-primary-fill", dark ? "#f5f5f5" : "#1f1f1f");
	const accent = parseColor(accentRaw)?.[3] === 0 ? (dark ? "#f5f5f5" : "#1f1f1f") : flatten(accentRaw, dark ? "#f5f5f5" : "#1f1f1f");
	return {
		dark,
		vars: {
			"--dbw-base": base,
			"--dbw-layer": layer,
			"--dbw-layer-2": dark ? "#262626" : "#f0f1f3",
			"--dbw-text": readVar("--dsw-alias-label-primary", dark ? "#f2f3f5" : "#1a1a1a"),
			"--dbw-muted": readVar("--dsw-alias-label-secondary", dark ? "#9aa3ad" : "#6b7280"),
			"--dbw-border": readVar("--dsw-alias-border-l3", dark ? "#3a3a3a" : "#e2e3e6"),
			"--dbw-border-soft": readVar("--dsw-alias-border-l1", dark ? "#2a2a2a" : "#ececee"),
			"--dbw-accent": accent,
			"--dbw-accent-fg": contrastText(accent),
			"--dbw-ok": readVar("--dsw-alias-state-success-primary", "#2e9d4f"),
			"--dbw-bad": readVar("--dsw-alias-state-error-primary", "#d92d20"),
			"--dbw-sel": dark ? "#2d2d2d" : "#eceef1",
			"--dbw-head": dark ? "#232323" : "#fafafa",
			"--dbw-zebra": dark ? "#1b1b1b" : "#fcfcfd",
			"--dbw-shadow": dark ? "0 10px 28px rgba(0, 0, 0, 0.55)" : "0 10px 28px rgba(15, 23, 42, 0.12)",
		},
	};
}

let cached: WorkbenchTheme | null = null;
let watching = false;
let scheduled = false;
const listeners = new Set<() => void>();

function rebuild(): void {
	if (scheduled) return;
	scheduled = true;
	const run = () => { scheduled = false; cached = build(); for (const listener of listeners) listener(); };
	if (typeof requestAnimationFrame === "function") requestAnimationFrame(run);
	else setTimeout(run, 16);
}

function watch(): void {
	if (watching || typeof window === "undefined") return;
	watching = true;
	try {
		const observer = new MutationObserver(rebuild);
		observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme", "data-dsw-theme", "color-scheme"] });
		if (document.body) observer.observe(document.body, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
	} catch { /* 观察失败就只用首次解析结果 */ }
	try { window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", rebuild); } catch { /* ignore */ }
}

export function getWorkbenchTheme(): WorkbenchTheme {
	watch();
	if (!cached) cached = build();
	return cached;
}

export function subscribeWorkbenchTheme(listener: () => void): () => void {
	watch();
	listeners.add(listener);
	return () => { listeners.delete(listener); };
}
