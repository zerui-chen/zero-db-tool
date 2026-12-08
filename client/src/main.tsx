/**
 * 右侧栏入口：antd 数据库工作台。主题令牌从宿主 --dsw-alias-* 解析。
 */
import React, { useEffect, useLayoutEffect, useMemo, useSyncExternalStore } from "react";
import { App as AntdApp, ConfigProvider, theme as antdTheme } from "antd";
import zhCN from "antd/locale/zh_CN";
import { AntdWorkbench } from "./AntdWorkbench";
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

// 宿主在流式输出时会频繁重渲染插槽；这里必须自带缓存，否则每次渲染都要重新
// 解析 CSS 变量（6 次强制样式计算）并生成一套全新的 antd 令牌，整套组件跟着重算。
function Body(): React.JSX.Element {
	useEffect(() => { ensureStyle(); }, []);
	const { dark, solidBackground, tokens } = useSyncExternalStore(subscribeWorkbenchTheme, getWorkbenchTheme, getWorkbenchTheme);
	useLayoutEffect(() => { document.documentElement.style.setProperty("--dbw-solid-bg", solidBackground); }, [solidBackground]);
	const config = useMemo(() => ({
		algorithm: [dark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm, antdTheme.compactAlgorithm],
		token: tokens,
	}), [dark, tokens]);
	return (
		<ConfigProvider locale={zhCN} theme={config}>
			<AntdApp className="dbw-app-root">
				<div className="dbw-host">
					<AntdWorkbench />
				</div>
			</AntdApp>
		</ConfigProvider>
	);
}

function Title(): React.JSX.Element {
	return <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>数据库</span>;
}

const BodyView = React.memo(Body);
const TitleView = React.memo(Title);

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
