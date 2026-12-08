/**
 * 右侧栏入口：数据库工作台。组件与样式自带，不引入组件库——
 * 插件 bundle 每次打开 DSH 都要解析一遍，体积直接换算成首屏卡顿。
 */
import React, { useEffect, useSyncExternalStore } from "react";
import { DatabaseWorkbench } from "./workbench";
import { getWorkbenchTheme, subscribeWorkbenchTheme } from "./theme";
import css from "./workbench.css";

const TAB_ID = "zero-db-tool";
let styleInjected = false;

function ensureStyle(): void {
	if (styleInjected || typeof document === "undefined") return;
	const node = document.createElement("style");
	node.setAttribute("data-zero-db-tool", "1");
	node.textContent = css;
	document.head.appendChild(node);
	styleInjected = true;
}

// 宿主在流式输出时会频繁重渲染插槽；Body 必须自带缓存，否则每次都重算主题变量。
function Body(): React.JSX.Element {
	useEffect(() => { ensureStyle(); }, []);
	const theme = useSyncExternalStore(subscribeWorkbenchTheme, getWorkbenchTheme, getWorkbenchTheme);
	return (
		<div className="dbw-host" style={theme.vars as React.CSSProperties} data-theme={theme.dark ? "dark" : "light"}>
			<DatabaseWorkbench />
		</div>
	);
}

function Title(): React.JSX.Element {
	return <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>数据库</span>;
}

const BodyView = React.memo(Body, () => true);
const TitleView = React.memo(Title, () => true);

export const inject = ["slots", "sidebarRightTabs"];

export function apply(ctx: {
	effect: (fn: () => unknown, label?: string) => void;
	sidebarRightTabs: { register: (definition: unknown) => unknown };
	slots: { inject: (name: string, fn: () => unknown) => unknown; register: (options: { name: string; key: string }, component: unknown) => unknown };
}): void {
	ctx.effect(() => ctx.sidebarRightTabs.register({
		id: TAB_ID,
		kind: TAB_ID,
		keepMounted: true,
		priority: "extension",
		title: () => "数据库",
		guide: [{
			id: TAB_ID,
			order: 46,
			title: () => "数据库工作台",
			description: () => "连接管理、表浏览与只读 SQL",
		}],
	}), "zero-db-tool: register tab type");

	ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab", () =>
		ctx.slots.register({ name: "sidebar.right.pane.tab", key: TAB_ID }, BodyView)), "zero-db-tool: register tab body");

	ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab.title", () =>
		ctx.slots.register({ name: "sidebar.right.pane.tab.title", key: TAB_ID }, TitleView)), "zero-db-tool: register tab title");
}
