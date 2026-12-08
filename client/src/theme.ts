/** 从宿主 CSS 变量解析出 antd 需要的具体颜色值。 */
export function resolveColor(name: string, fallback: string): string {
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

/** 把可能带透明度的颜色与实色底混合，得到不透明颜色。 */
export function opaqueColor(color: string, fallbackBase: string): string {
	const parse = (value: string): [number, number, number, number] | null => {
		const match = /^rgba?\(([^)]+)\)$/i.exec(value.trim());
		if (!match) return null;
		const parts = match[1]!.split(/[,\s/]+/).filter(Boolean).map(Number);
		if (parts.length < 3 || parts.some((item) => Number.isNaN(item))) return null;
		return [parts[0]!, parts[1]!, parts[2]!, parts.length > 3 ? parts[3]! : 1];
	};
	const foreground = parse(color);
	const base = parse(fallbackBase) ?? [255, 255, 255, 1];
	if (!foreground) return fallbackBase;
	const alpha = Math.min(Math.max(foreground[3], 0), 1);
	const mix = (value: number, under: number) => Math.round(value * alpha + under * (1 - alpha));
	return `rgb(${mix(foreground[0], base[0])}, ${mix(foreground[1], base[1])}, ${mix(foreground[2], base[2])})`;
}

export function isDarkTheme(): boolean {
	try {
		const scheme = getComputedStyle(document.documentElement).colorScheme;
		if (scheme.includes("dark")) return true;
		if (scheme.includes("light")) return false;
		return window.matchMedia("(prefers-color-scheme: dark)").matches;
	} catch {
		return false;
	}
}

/** 一次解析好 antd 需要的主题；宿主每次重渲染都重新解析会触发 6 次强制样式计算 + 整套令牌重算。 */
export type WorkbenchTheme = {
	dark: boolean;
	solidBackground: string;
	solidLayer: string;
	tokens: Record<string, string | number>;
};

const FALLBACK_LIGHT = "#ffffff";
const FALLBACK_DARK = "#1b1b1b";

function buildWorkbenchTheme(): WorkbenchTheme {
	const dark = isDarkTheme();
	const fallback = dark ? FALLBACK_DARK : FALLBACK_LIGHT;
	const solidBackground = opaqueColor(resolveColor("--dsw-alias-bg-base", fallback), fallback);
	const solidLayer = opaqueColor(resolveColor("--dsw-alias-bg-layer-1", fallback), fallback);
	return {
		dark,
		solidBackground,
		solidLayer,
		tokens: {
			colorPrimary: resolveColor("--dsw-alias-button-primary-fill", "#1677ff"),
			colorInfo: resolveColor("--dsw-alias-state-business-primary", "#1677ff"),
			colorBgBase: solidBackground,
			colorBgContainer: solidLayer,
			colorBgElevated: solidLayer,
			colorText: resolveColor("--dsw-alias-label-primary", dark ? "#f5f5f5" : "#1a1a1a"),
			colorTextSecondary: resolveColor("--dsw-alias-label-secondary", dark ? "#9aa3ad" : "#6b7280"),
			colorBorder: resolveColor("--dsw-alias-border-l3", dark ? "#3a3a3a" : "#d9d9d9"),
			colorBorderSecondary: resolveColor("--dsw-alias-border-l1", dark ? "#2a2a2a" : "#e5e7eb"),
			borderRadius: 8,
			fontSize: 12,
			controlHeightSM: 24,
		},
	};
}

let cachedTheme: WorkbenchTheme | null = null;
let watching = false;
let rebuildScheduled = false;
const themeListeners = new Set<() => void>();

function scheduleRebuild(): void {
	if (rebuildScheduled) return;
	rebuildScheduled = true;
	const run = () => {
		rebuildScheduled = false;
		cachedTheme = buildWorkbenchTheme();
		for (const listener of themeListeners) listener();
	};
	if (typeof requestAnimationFrame === "function") requestAnimationFrame(run);
	else setTimeout(run, 16);
}

function watchHostTheme(): void {
	if (watching || typeof window === "undefined") return;
	watching = true;
	try {
		const observer = new MutationObserver(scheduleRebuild);
		observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme", "data-dsw-theme", "color-scheme"] });
		if (document.body) observer.observe(document.body, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
	} catch { /* 观察失败就退回初次解析 */ }
	try {
		window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", scheduleRebuild);
	} catch { /* 老浏览器没有 addEventListener */ }
}

/** useSyncExternalStore 的取值端：对象引用只在主题真的变了之后才换新。 */
export function getWorkbenchTheme(): WorkbenchTheme {
	watchHostTheme();
	if (!cachedTheme) cachedTheme = buildWorkbenchTheme();
	return cachedTheme;
}

export function subscribeWorkbenchTheme(listener: () => void): () => void {
	watchHostTheme();
	themeListeners.add(listener);
	return () => { themeListeners.delete(listener); };
}
