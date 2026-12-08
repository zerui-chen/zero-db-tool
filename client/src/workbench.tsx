/**
 * 数据库工作台：不依赖组件库，自己实现下拉、树、数据网格（虚拟滚动）、JSON。
 * 目标是把客户端体积压到几十 KB——插件 bundle 每次打开 DSH 都要解析一遍。
 */
import React, { useCallback, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { api, type ColumnSummary, type Connection, type DbEngine, type IndexSummary, type QueryResult, type TablePage, type TableSummary } from "./api";
import { getWorkbenchTheme, subscribeWorkbenchTheme } from "./theme";

const HISTORY_KEY = "zero-db-tool.sql-history";
const WIDTH_KEY = "zero-db-tool.tree-width";
const COLUMN_WIDTH = 168;
const ROWNUM_WIDTH = 44;
const ROW_HEIGHT = 28;
const NODE_HEIGHT = 26;

const ENGINE: Record<DbEngine, { label: string }> = {
	sqlite: { label: "SQLite" },
	postgres: { label: "PostgreSQL" },
	mysql: { label: "MySQL" },
};

const EMPTY_TABLES: TableSummary[] = [];
const EMPTY_COLUMNS: ColumnSummary[] = [];
const EMPTY_ROWS: Array<Record<string, unknown>> = [];

function cell(value: unknown): string {
	if (value === null || value === undefined) return "NULL";
	if (typeof value === "string") return value;
	if (typeof value === "number" || typeof value === "boolean" || typeof value === "bigint") return String(value);
	if (value instanceof Date) return value.toISOString();
	try { return JSON.stringify(value) ?? String(value); } catch { return String(value); }
}

/** 粗略估宽：中日韩字符按 12.5px，其它按 6.8px，夹在 88~320 之间。 */
function textWidth(text: string): number {
	let units = 0;
	for (const character of text) units += /[\u1100-\u11ff\u2e80-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(character) ? 12.5 : 6.8;
	return units;
}

function estimateWidth(name: string, rows: Array<Record<string, unknown>>, sample = 24): number {
	let widest = textWidth(name) + 26;
	const limit = Math.min(rows.length, sample);
	for (let index = 0; index < limit; index += 1) {
		const value = textWidth(cell(rows[index]?.[name]));
		if (value > widest) widest = value;
	}
	return Math.max(88, Math.min(320, Math.round(widest + 22)));
}

function targetOf(connection: Connection): string {
	if (connection.engine === "sqlite") return connection.path ?? "";
	if (connection.mode === "url-env") return "env:" + (connection.urlEnv ?? "");
	const port = connection.port ? ":" + connection.port : "";
	return (connection.host ?? "") + port + (connection.database ? "/" + connection.database : "");
}

function csvOf(columns: string[], rows: Array<Record<string, unknown>>): string {
	const escape = (text: string) => (/[",\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text);
	return [columns.map(escape).join(","), ...rows.map((row) => columns.map((key) => escape(cell(row[key]))).join(","))].join("\n") + "\n";
}

function download(name: string, text: string, type = "text/csv;charset=utf-8"): void {
	const url = URL.createObjectURL(new Blob([text], { type }));
	const link = document.createElement("a");
	link.href = url;
	link.download = name;
	link.click();
	setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function readStored<T>(key: string, fallback: T): T {
	try {
		const raw = localStorage.getItem(key);
		return raw ? (JSON.parse(raw) as T) : fallback;
	} catch {
		return fallback;
	}
}

/* ------------------------------ 图标 ------------------------------ */

function Svg({ children, size = 13 }: { children: React.ReactNode; size?: number }): React.JSX.Element {
	return (
		<svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
			{children}
		</svg>
	);
}

const IconDatabase = () => <Svg size={14}><ellipse cx="8" cy="3.6" rx="5" ry="2" /><path d="M3 3.6v8.8c0 1.1 2.24 2 5 2s5-.9 5-2V3.6" /><path d="M3 8c0 1.1 2.24 2 5 2s5-.9 5-2" /></Svg>;
const IconTable = () => <Svg size={12}><rect x="2.5" y="3" width="11" height="10" rx="1.6" /><path d="M2.5 6.4h11M6.6 6.4V13" /></Svg>;
const IconView = () => <Svg size={12}><path d="M1.6 8S4 4.2 8 4.2 14.4 8 14.4 8 12 11.8 8 11.8 1.6 8 1.6 8Z" /><circle cx="8" cy="8" r="1.7" /></Svg>;
const IconSearch = () => <Svg size={11}><circle cx="7" cy="7" r="3.9" /><path d="M10 10l3 3" /></Svg>;
const IconRefresh = ({ spinning }: { spinning?: boolean }) => (
	<svg className={spinning ? "dbw-spin" : undefined} width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
		<path d="M13.2 8a5.2 5.2 0 1 1-1.6-3.75" /><path d="M13.4 2.6v3.1h-3.1" />
	</svg>
);
const IconMore = () => <Svg size={14}><circle cx="3.4" cy="8" r="0.9" fill="currentColor" stroke="none" /><circle cx="8" cy="8" r="0.9" fill="currentColor" stroke="none" /><circle cx="12.6" cy="8" r="0.9" fill="currentColor" stroke="none" /></Svg>;
const IconPlus = () => <Svg size={12}><path d="M8 3.2v9.6M3.2 8h9.6" /></Svg>;
const IconChevron = () => <Svg size={11}><path d="M6.2 3.6 10.6 8l-4.4 4.4" /></Svg>;
const IconChevronDown = () => <Svg size={11}><path d="M3.6 6.2 8 10.6l4.4-4.4" /></Svg>;
const IconDownload = () => <Svg size={13}><path d="M8 2.6v7.2" /><path d="M5.2 7.2 8 10l2.8-2.8" /><path d="M3 12.6h10" /></Svg>;
const IconPlay = () => <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.6 2.9 12.4 8l-7.8 5.1z" /></svg>;
const IconCopy = () => <Svg size={12}><rect x="5.4" y="5.4" width="8" height="8" rx="1.6" /><path d="M10.4 5.4V4A1.6 1.6 0 0 0 8.8 2.4H4A1.6 1.6 0 0 0 2.4 4v4.8A1.6 1.6 0 0 0 4 10.4h1.4" /></Svg>;
const IconTrash = () => <Svg size={13}><path d="M3 4.4h10" /><path d="M6.2 4.4V3.1h3.6v1.3" /><path d="M4.4 4.4l.6 8.2c0 .5.4.9.9.9h4.2c.5 0 .9-.4.9-.9l.6-8.2" /></Svg>;
const IconEdit = () => <Svg size={13}><path d="M11 2.6 13.4 5 6.4 12H4v-2.4z" /></Svg>;
const IconPlug = () => <Svg size={13}><path d="M9.2 1.6 4 9.2h3.4L6.8 14.4 12 6.8H8.6z" /></Svg>;
const IconClose = () => <Svg size={13}><path d="M4 4l8 8M12 4l-8 8" /></Svg>;
const IconColumns = () => <Svg size={12}><rect x="2.5" y="3" width="11" height="10" rx="1.6" /><path d="M8 3v10M2.5 6.4h11" /></Svg>;
const IconCode = () => <Svg size={12}><path d="M6 4.4 2.4 8 6 11.6M10 4.4 13.6 8 10 11.6" /></Svg>;
const IconLeft = () => <Svg size={11}><path d="M10.4 3.6 6 8l4.4 4.4" /></Svg>;
const IconRight = () => <Svg size={11}><path d="M5.6 3.6 10 8l-4.4 4.4" /></Svg>;
const IconLayers = () => <Svg size={13}><path d="M8 2.2 2.4 5.2 8 8.2l5.6-3z" /><path d="M2.4 8.2 8 11.2l5.6-3" /><path d="M2.4 11.2 8 14.2l5.6-3" /></Svg>;
const IconKey = () => <Svg size={10}><circle cx="5.4" cy="10.6" r="2.4" /><path d="M7.2 8.8 12.4 3.6M10.4 5.6l1.6 1.6" /></Svg>;

/* ------------------------------ 提示 / 确认 ------------------------------ */

type ToastItem = { id: number; tone: "ok" | "bad" | "info"; text: string };
let toastSeq = 0;
let toastItems: ToastItem[] = [];
const toastListeners = new Set<(items: ToastItem[]) => void>();

function emitToasts(): void {
	for (const listener of toastListeners) listener(toastItems);
}

function pushToast(tone: ToastItem["tone"], text: string): void {
	const item = { id: ++toastSeq, tone, text };
	toastItems = [...toastItems, item].slice(-3);
	emitToasts();
	setTimeout(() => {
		toastItems = toastItems.filter((entry) => entry.id !== item.id);
		emitToasts();
	}, 2600);
}

const toast = {
	success: (text: string) => pushToast("ok", text),
	error: (text: string) => pushToast("bad", text),
	info: (text: string) => pushToast("info", text),
};

function ToastHost(): React.JSX.Element | null {
	const items = useSyncExternalStore(
		(listener) => { toastListeners.add(listener); return () => { toastListeners.delete(listener); }; },
		() => toastItems,
		() => toastItems,
	);
	if (items.length === 0) return null;
	return (
		<div className="dbw-toasts" role="status" aria-live="polite">
			{items.map((item) => <div key={item.id} className="dbw-toast" data-tone={item.tone}>{item.text}</div>)}
		</div>
	);
}

type ConfirmRequest = { id: number; title: string; body: React.ReactNode; okText: string; tone?: "danger" };
type PendingConfirm = { request: ConfirmRequest; resolve: (value: boolean) => void };

let confirmSeq = 0;
let pendingConfirm: PendingConfirm | null = null;
const confirmListeners = new Set<() => void>();

function emitConfirm(): void {
	for (const listener of confirmListeners) listener();
}

export function confirmAction(request: Omit<ConfirmRequest, "id">): Promise<boolean> {
	return new Promise<boolean>((resolve) => {
		if (pendingConfirm) pendingConfirm.resolve(false);
		pendingConfirm = { request: { ...request, id: ++confirmSeq }, resolve };
		emitConfirm();
	});
}

function settleConfirm(value: boolean): void {
	const pending = pendingConfirm;
	pendingConfirm = null;
	emitConfirm();
	pending?.resolve(value);
}

function ConfirmHost(): React.JSX.Element | null {
	useSyncExternalStore(
		(listener) => { confirmListeners.add(listener); return () => { confirmListeners.delete(listener); }; },
		() => pendingConfirm?.request.id ?? 0,
		() => pendingConfirm?.request.id ?? 0,
	);
	const pending = pendingConfirm;
	useEffect(() => {
		if (!pending) return;
		const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") settleConfirm(false); };
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [pending]);
	if (!pending) return null;
	return (
		<div className="dbw-mask" onMouseDown={(event) => { if (event.target === event.currentTarget) settleConfirm(false); }}>
			<div className="dbw-dialog" role="dialog" aria-modal="true" style={{ width: "min(520px, 100%)" }}>
				<div className="dbw-dialog-head">{pending.request.title}<span className="dbw-grow" /></div>
				<div className="dbw-dialog-body">{pending.request.body}</div>
				<div className="dbw-dialog-foot">
					<button type="button" className="dbw-btn" onClick={() => settleConfirm(false)}>取消</button>
					<button type="button" className="dbw-btn" data-tone="primary" onClick={() => settleConfirm(true)}>{pending.request.okText}</button>
				</div>
			</div>
		</div>
	);
}

/* ------------------------------ 虚拟滚动 ------------------------------ */

function useWindow(count: number, rowHeight: number, scroller: React.RefObject<HTMLDivElement | null>, overscan = 6): { start: number; end: number } {
	const [range, setRange] = useState({ start: 0, end: Math.min(count, 40) });
	const measure = useCallback(() => {
		const node = scroller.current;
		if (!node) return;
		const start = Math.max(0, Math.floor(node.scrollTop / rowHeight) - overscan);
		const visible = Math.ceil(node.clientHeight / rowHeight) + overscan * 2;
		const end = Math.min(count, start + visible);
		setRange((previous) => (previous.start === start && previous.end === end ? previous : { start, end }));
	}, [count, overscan, rowHeight, scroller]);

	useEffect(() => {
		const node = scroller.current;
		if (!node) return;
		measure();
		node.addEventListener("scroll", measure, { passive: true });
		const observer = new ResizeObserver(measure);
		observer.observe(node);
		return () => {
			node.removeEventListener("scroll", measure);
			observer.disconnect();
		};
	}, [measure, scroller]);

	return range;
}

/* ------------------------------ 数据网格 ------------------------------ */

export type Column<T> = {
	key: string;
	label: string;
	width?: number;
	align?: "left" | "right";
	head?: React.ReactNode;
	render: (row: T, index: number) => React.ReactNode;
	title?: (row: T) => string;
	/** 双击单元格时的动作；放在列上是为了让单元格里只留一个文本节点。 */
	copy?: (row: T) => void;
};

function Grid<T>(props: {
	columns: Array<Column<T>>;
	rows: T[];
	rowNumber?: boolean;
	selectedIndex?: number;
	onRowClick?: (row: T, index: number) => void;
	empty?: React.ReactNode;
	loading?: boolean;
	resetKey?: unknown;
	keepWidth?: boolean;
}): React.JSX.Element {
	const { columns, rows, rowNumber = true, selectedIndex, onRowClick, empty, loading, resetKey } = props;
	const scroller = useRef<HTMLDivElement>(null);
	const { start, end } = useWindow(rows.length, ROW_HEIGHT, scroller, 4);

	// 列也做窗口化：宿主拖动分栏时会对整棵文档强制重算样式，节点越少越跟手。
	const offsets = useMemo(() => {
		const out: number[] = [0];
		for (const column of columns) out.push((out[out.length - 1] ?? 0) + (column.width ?? COLUMN_WIDTH));
		return out;
	}, [columns]);
	const [colRange, setColRange] = useState({ start: 0, end: Math.min(columns.length, 8) });
	const measureColumns = useCallback(() => {
		const node = scroller.current;
		if (!node) return;
		const left = node.scrollLeft - (rowNumber ? ROWNUM_WIDTH : 0);
		const right = left + node.clientWidth;
		let first = 0;
		while (first < columns.length - 1 && (offsets[first + 1] ?? 0) <= left) first += 1;
		let last = first;
		while (last < columns.length && (offsets[last] ?? 0) < right) last += 1;
		const next = { start: Math.max(0, first - 1), end: Math.min(columns.length, last + 1) };
		setColRange((previous) => (previous.start === next.start && previous.end === next.end ? previous : next));
	}, [columns.length, offsets, rowNumber, scroller]);

	useEffect(() => {
		const node = scroller.current;
		if (!node) return;
		let frame = 0;
		let timer = 0;
		const onScroll = () => {
			if (frame) return;
			frame = requestAnimationFrame(() => { frame = 0; measureColumns(); });
		};
		// 拖动分栏时宽度每帧都在变。此时沿用旧窗口即可：它是超集，多出来的列本来就在视口外；
		// 每帧重算会让 200 多个单元格重新挂载，反而拖慢拖动。停手后再收敛到真实窗口。
		const onResize = () => {
			if (timer) clearTimeout(timer);
			timer = window.setTimeout(measureColumns, 140);
		};
		measureColumns();
		node.addEventListener("scroll", onScroll, { passive: true });
		const observer = new ResizeObserver(onResize);
		observer.observe(node);
		return () => {
			node.removeEventListener("scroll", onScroll);
			observer.disconnect();
			if (frame) cancelAnimationFrame(frame);
			if (timer) clearTimeout(timer);
		};
	}, [measureColumns, scroller]);

	useLayoutEffect(() => {
		if (scroller.current) scroller.current.scrollTop = 0;
	}, [resetKey]);

	const template = useMemo(() => {
		const widths = columns.map((column) => (column.width ?? COLUMN_WIDTH) + "px");
		return (rowNumber ? ROWNUM_WIDTH + "px " : "") + widths.join(" ");
	}, [columns, rowNumber]);

	const total = useMemo(
		() => (rowNumber ? ROWNUM_WIDTH : 0) + columns.reduce((sum, column) => sum + (column.width ?? COLUMN_WIDTH), 0),
		[columns, rowNumber],
	);

	return (
		<div className="dbw-grid-wrap">
			<div className="dbw-grid" ref={scroller}>
				<div className="dbw-grid-inner" style={{ width: total }}>
					<div className="dbw-grid-head" style={{ gridTemplateColumns: template }} role="row">
						{rowNumber ? <div className="dbw-gh" data-align="right" style={{ gridColumnStart: 1 }}>#</div> : null}
						{columns.slice(colRange.start, colRange.end).map((column, offset) => (
							<div
								key={column.key}
								className="dbw-gh"
								data-align={column.align === "right" ? "right" : undefined}
								title={typeof column.label === "string" ? column.label : undefined}
								style={{ gridColumnStart: (rowNumber ? 1 : 0) + colRange.start + offset + 1 }}
							>
								{column.head ?? column.label}
							</div>
						))}
					</div>
					<div className="dbw-grid-body" style={{ height: rows.length * ROW_HEIGHT }}>
						{rows.slice(start, end).map((row, offset) => {
							const index = start + offset;
							return (
								<div
									key={index}
									className="dbw-row"
									data-parity={index % 2}
									data-active={selectedIndex === index ? "true" : undefined}
									style={{ height: ROW_HEIGHT, top: index * ROW_HEIGHT, gridTemplateColumns: template }}
									onClick={onRowClick ? () => onRowClick(row, index) : undefined}
								>
									{rowNumber ? <div className="dbw-cell dbw-rownum" style={{ gridColumnStart: 1 }}>{index + 1}</div> : null}
									{columns.slice(colRange.start, colRange.end).map((column, offset) => (
										<div
											key={column.key}
											className="dbw-cell"
											style={{ gridColumnStart: (rowNumber ? 1 : 0) + colRange.start + offset + 1 }}
											data-align={column.align === "right" ? "right" : undefined}
											title={column.title ? column.title(row) : undefined}
											onDoubleClick={column.copy ? () => column.copy?.(row) : undefined}
										>
											{column.render(row, index)}
										</div>
									))}
								</div>
							);
						})}
					</div>
				</div>
				{rows.length === 0 && !loading ? (
					<div className="dbw-empty">
						<div className="dbw-empty-inner">{empty ?? "没有数据"}</div>
					</div>
				) : null}
				{loading ? <div className="dbw-progress" /> : null}
			</div>
		</div>
	);
}

/* ------------------------------ 对象树 ------------------------------ */

type TreeRow = {
	key: string;
	kind: "db" | "table";
	label: string;
	depth: number;
	open?: boolean;
	count?: number;
	loading?: boolean;
	view?: boolean;
	database: string;
	table?: string;
};

function TreeView(props: {
	rows: TreeRow[];
	selectedKey: string;
	onToggle: (database: string) => void;
	onPick: (row: TreeRow) => void;
}): React.JSX.Element {
	const { rows, selectedKey, onToggle, onPick } = props;
	const scroller = useRef<HTMLDivElement>(null);
	const { start, end } = useWindow(rows.length, NODE_HEIGHT, scroller, 8);
	return (
		<div className="dbw-tree" ref={scroller} role="tree">
			<div className="dbw-tree-body" style={{ height: rows.length * NODE_HEIGHT }}>
				{rows.slice(start, end).map((row, offset) => {
					const index = start + offset;
					return (
						<div
							key={row.key}
							className="dbw-node"
							role="treeitem"
							aria-selected={row.key === selectedKey}
							aria-expanded={row.kind === "db" ? Boolean(row.open) : undefined}
							data-active={row.key === selectedKey ? "true" : undefined}
							style={{ top: index * NODE_HEIGHT, paddingLeft: 6 + row.depth * 14 }}
							onClick={() => (row.kind === "db" ? onToggle(row.database) : onPick(row))}
						>
							<span className="dbw-caret" data-open={row.open ? "true" : undefined} data-leaf={row.kind === "table" ? "true" : undefined}>
								<IconChevron />
							</span>
							<span className="dbw-node-icon">{row.kind === "db" ? <IconDatabase /> : row.view ? <IconView /> : <IconTable />}</span>
							<span className="dbw-node-label">{row.label}</span>
							{row.loading ? <span className="dbw-node-badge">…</span> : row.count !== undefined && row.count > 0 ? <span className="dbw-node-badge">{row.count}</span> : null}
						</div>
					);
				})}
			</div>
			{rows.length === 0 ? (
				<div className="dbw-empty"><div className="dbw-empty-inner">没有匹配的表</div></div>
			) : null}
		</div>
	);
}

/* ------------------------------ 连接表单 ------------------------------ */

type FormState = {
	name: string;
	engine: DbEngine;
	path: string;
	mode: "parameters" | "url-env";
	urlEnv: string;
	host: string;
	port: string;
	database: string;
	username: string;
	password: string;
	passwordMode: "encrypted" | "runtime" | "environment";
	passwordEnv: string;
	ssl: boolean;
};

const EMPTY_FORM: FormState = {
	name: "", engine: "sqlite", path: "", mode: "parameters", urlEnv: "",
	host: "127.0.0.1", port: "", database: "", username: "", password: "",
	passwordMode: "encrypted", passwordEnv: "", ssl: false,
};

function formFrom(connection: Connection): FormState {
	return {
		name: connection.name,
		engine: connection.engine,
		path: connection.path ?? "",
		mode: connection.mode ?? "parameters",
		urlEnv: connection.urlEnv ?? "",
		host: connection.host ?? "127.0.0.1",
		port: connection.port ? String(connection.port) : "",
		database: connection.database ?? "",
		username: connection.username ?? "",
		password: "",
		passwordMode: connection.passwordMode ?? "runtime",
		passwordEnv: connection.passwordEnv ?? "",
		ssl: connection.ssl === true,
	};
}

function ConnectionDialog(props: {
	editing: Connection | null;
	saving: boolean;
	onClose: () => void;
	onSave: (form: FormState) => void;
}): React.JSX.Element {
	const { editing, saving, onClose, onSave } = props;
	const [form, setForm] = useState<FormState>(() => (editing ? formFrom(editing) : EMPTY_FORM));
	const patch = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((current) => ({ ...current, [key]: value }));

	useEffect(() => {
		const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [onClose]);

	const submit = () => {
		if (form.name.trim() === "") { toast.error("请填写连接名称"); return; }
		if (form.engine === "sqlite" && form.path.trim() === "") { toast.error("请填写数据库文件路径"); return; }
		if (form.engine !== "sqlite" && form.mode === "url-env" && form.urlEnv.trim() === "") { toast.error("请填写 DSN 环境变量名"); return; }
		if (form.engine !== "sqlite" && form.mode === "parameters") {
			if (form.host.trim() === "" || form.username.trim() === "") { toast.error("请填写主机地址和用户名"); return; }
			if (form.passwordMode === "environment" && form.passwordEnv.trim() === "") { toast.error("请填写密码环境变量名"); return; }
			if (!editing && form.passwordMode !== "environment" && form.password === "") { toast.error("请填写密码"); return; }
		}
		onSave(form);
	};

	return (
		<div className="dbw-mask" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
			<div className="dbw-dialog" role="dialog" aria-modal="true" aria-label={editing ? "编辑连接" : "新增连接"}>
				<div className="dbw-dialog-head">
					{editing ? "编辑 " + editing.name : "新增连接"}
					<span className="dbw-grow" />
					<button type="button" className="dbw-iconbtn" aria-label="关闭" onClick={onClose}><IconClose /></button>
				</div>
				<div className="dbw-dialog-body">
					<div className="dbw-field">
						<label htmlFor="dbw-name">连接名称</label>
						<input id="dbw-name" value={form.name} autoFocus placeholder="例如：订单生产库" onChange={(event) => patch("name", event.target.value)} />
					</div>
					<div className="dbw-field">
						<label>数据库类型</label>
						<div className="dbw-seg">
							{(["sqlite", "postgres", "mysql"] as DbEngine[]).map((engine) => (
								<button key={engine} type="button" data-active={form.engine === engine ? "true" : undefined} onClick={() => patch("engine", engine)}>
									{ENGINE[engine].label}
								</button>
							))}
						</div>
					</div>
					{form.engine === "sqlite" ? (
						<div className="dbw-field">
							<label htmlFor="dbw-path">数据库文件绝对路径</label>
							<input id="dbw-path" value={form.path} placeholder="D:\data\app.db" onChange={(event) => patch("path", event.target.value)} />
						</div>
					) : (
						<>
							<div className="dbw-field">
								<label>连接方式</label>
								<div className="dbw-seg">
									<button type="button" data-active={form.mode === "parameters" ? "true" : undefined} onClick={() => patch("mode", "parameters")}>地址和账号</button>
									<button type="button" data-active={form.mode === "url-env" ? "true" : undefined} onClick={() => patch("mode", "url-env")}>DSN 环境变量</button>
								</div>
							</div>
							{form.mode === "url-env" ? (
								<div className="dbw-field">
									<label htmlFor="dbw-url-env">完整 DSN 环境变量名</label>
									<input id="dbw-url-env" value={form.urlEnv} placeholder="DATABASE_URL" onChange={(event) => patch("urlEnv", event.target.value)} />
								</div>
							) : (
								<>
									<div className="dbw-field-row">
										<div className="dbw-field">
											<label htmlFor="dbw-host">主机地址</label>
											<input id="dbw-host" value={form.host} placeholder="127.0.0.1" onChange={(event) => patch("host", event.target.value)} />
										</div>
										<div className="dbw-field" data-slim="true">
											<label htmlFor="dbw-port">端口</label>
											<input id="dbw-port" value={form.port} inputMode="numeric" placeholder={form.engine === "postgres" ? "5432" : "3306"} onChange={(event) => patch("port", event.target.value.replace(/[^\d]/g, ""))} />
										</div>
									</div>
									<div className="dbw-field">
										<label htmlFor="dbw-db">数据库名</label>
										<input id="dbw-db" value={form.database} placeholder="留空使用默认库" onChange={(event) => patch("database", event.target.value)} />
									</div>
									<div className="dbw-field">
										<label htmlFor="dbw-user">用户名</label>
										<input id="dbw-user" value={form.username} onChange={(event) => patch("username", event.target.value)} />
									</div>
									<div className="dbw-field">
										<label>密码保存方式</label>
										<div className="dbw-radios">
											{([["encrypted", "本地加密"], ["runtime", "本次运行"], ["environment", "环境变量"]] as Array<[FormState["passwordMode"], string]>).map(([value, label]) => (
												<label key={value}>
													<input type="radio" name="dbw-pw" checked={form.passwordMode === value} onChange={() => patch("passwordMode", value)} />
													{label}
												</label>
											))}
										</div>
									</div>
									{form.passwordMode === "environment" ? (
										<div className="dbw-field">
											<label htmlFor="dbw-pw-env">密码环境变量名</label>
											<input id="dbw-pw-env" value={form.passwordEnv} placeholder="DB_PASSWORD" onChange={(event) => patch("passwordEnv", event.target.value)} />
										</div>
									) : (
										<div className="dbw-field">
											<label htmlFor="dbw-pw">{editing ? "密码（留空不修改）" : "密码"}</label>
											<input
												id="dbw-pw"
												type="password"
												value={form.password}
												placeholder={form.passwordMode === "runtime" ? "仅保存在当前进程内存" : "AES-256-GCM 加密保存"}
												onChange={(event) => patch("password", event.target.value)}
											/>
										</div>
									)}
									<label className="dbw-check">
										<input type="checkbox" checked={form.ssl} onChange={(event) => patch("ssl", event.target.checked)} />
										启用 SSL/TLS
									</label>
								</>
							)}
						</>
					)}
				</div>
				<div className="dbw-dialog-foot">
					<button type="button" className="dbw-btn" onClick={onClose}>取消</button>
					<button type="button" className="dbw-btn" data-tone="primary" disabled={saving} onClick={submit}>{saving ? "保存中…" : "保存"}</button>
				</div>
			</div>
		</div>
	);
}

/* ------------------------------ 工作台 ------------------------------ */

type Health = { ok: boolean; ms?: number; message?: string };
type LoadTable = (name: string, database: string, table: string, page?: number, size?: number) => Promise<void>;

function Workbench(): React.JSX.Element {
	const theme = useSyncExternalStore(subscribeWorkbenchTheme, getWorkbenchTheme, getWorkbenchTheme);
	const [connections, setConnections] = useState<Connection[]>([]);
	const [activeName, setActiveName] = useState("");
	const [health, setHealth] = useState<Record<string, Health>>({});
	const [databases, setDatabases] = useState<string[]>([]);
	const [tablesByDb, setTablesByDb] = useState<Record<string, TableSummary[]>>({});
	const [loadingDb, setLoadingDb] = useState<Record<string, boolean>>({});
	const [database, setDatabase] = useState("");
	const [table, setTable] = useState("");
	const [pageSize, setPageSize] = useState(50);
	const [page, setPage] = useState<TablePage | null>(null);
	const [mode, setMode] = useState<"data" | "schema" | "sql">("data");
	const [sql, setSql] = useState("");
	const [result, setResult] = useState<QueryResult | null>(null);
	const [resultPage, setResultPage] = useState(1);
	const [indexes, setIndexes] = useState<IndexSummary[]>([]);
	const [loading, setLoading] = useState("");
	const [search, setSearch] = useState("");
	const [expanded, setExpanded] = useState<string[]>([]);
	const [history, setHistory] = useState<string[]>(() => readStored<string[]>(HISTORY_KEY, []));
	const [version, setVersion] = useState("");
	const [narrow, setNarrow] = useState(false);
	const [treeOpen, setTreeOpen] = useState(true);
	const [drawerOpen, setDrawerOpen] = useState(false);
	const [treeWidth, setTreeWidth] = useState<number>(() => readStored<number>(WIDTH_KEY, 0));
	const [connMenu, setConnMenu] = useState(false);
	const [moreMenu, setMoreMenu] = useState(false);
	const [dialog, setDialog] = useState<{ editing: Connection | null } | null>(null);
	const [saving, setSaving] = useState(false);

	const rootRef = useRef<HTMLDivElement>(null);
	const fileRef = useRef<HTMLInputElement>(null);
	const active = useMemo(() => connections.find((item) => item.name === activeName), [connections, activeName]);

	useEffect(() => {
		void api.version().then((payload) => setVersion(payload.version)).catch(() => setVersion(""));
	}, []);

	useEffect(() => {
		const node = rootRef.current;
		if (!node || typeof ResizeObserver === "undefined") return;
		const observer = new ResizeObserver((entries) => setNarrow((entries[0]?.contentRect.width ?? node.clientWidth) < 560));
		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	const refreshHealth = useCallback(async () => {
		try {
			const payload = await api.health();
			const next: Record<string, Health> = {};
			for (const item of payload.connections ?? []) next[item.name] = { ok: item.ok, ms: item.elapsedMs, message: item.message };
			setHealth(next);
		} catch { /* 探活失败不影响连接列表 */ }
	}, []);

	const loadConnections = useCallback(async () => {
		setLoading("connections");
		try {
			const payload = await api.list();
			setConnections(payload.connections ?? []);
			void refreshHealth();
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : String(cause));
		} finally {
			setLoading("");
		}
	}, [refreshHealth]);

	useEffect(() => { void loadConnections(); }, [loadConnections]);

	const loadTable: LoadTable = useCallback(async (name, db, tableName, nextPage = 1, size = pageSize) => {
		setLoading("rows");
		try {
			const payload = await api.browse(name, tableName, nextPage, size, db || undefined);
			setPage(payload.result);
			setTable(tableName);
			setDatabase(db);
			setIndexes([]);
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : String(cause));
		} finally {
			setLoading("");
		}
	}, [pageSize]);

	useEffect(() => {
		if (mode !== "schema" || !active || !table) return;
		let alive = true;
		void api.indexes(active.name, table, database || undefined)
			.then((payload) => { if (alive) setIndexes(payload.indexes ?? []); })
			.catch(() => { if (alive) setIndexes([]); });
		return () => { alive = false; };
	}, [mode, active, table, database]);

	const selectConnection = useCallback(async (name: string) => {
		const connection = connections.find((item) => item.name === name);
		if (!connection) return;
		setConnMenu(false);
		setActiveName(name);
		setPage(null); setResult(null); setTablesByDb({}); setLoadingDb({});
		setDatabase(""); setTable(""); setSearch(""); setIndexes([]); setExpanded([]);
		setLoading("catalog");
		try {
			const payload = await api.catalog(name, connection.database ?? undefined);
			const dbs = payload.databases ?? [];
			const configured = (connection.database ?? "").trim();
			const serverLevel = (connection.engine === "mysql" || connection.engine === "postgres") && configured === "";
			const db = configured !== "" ? configured : dbs.length === 1 ? dbs[0] ?? "" : "";
			setDatabases(dbs.length > 0 ? dbs : [""]);
			setDatabase(db);
			if (serverLevel) {
				setTablesByDb({});
			} else {
				setExpanded((dbs.length > 0 ? dbs : [""]).map((item) => item));
				setTablesByDb({ [db]: payload.tables ?? [] });
				const first = (payload.tables ?? [])[0];
				if (first) await loadTable(name, db, first.name, 1, pageSize);
			}
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : String(cause));
		} finally {
			setLoading("");
		}
	}, [connections, loadTable, pageSize]);

	const ensureTables = useCallback(async (db: string) => {
		if (!active || tablesByDb[db] !== undefined) return;
		setLoadingDb((current) => ({ ...current, [db]: true }));
		try {
			const payload = await api.catalog(active.name, db || undefined);
			setTablesByDb((current) => ({ ...current, [db]: payload.tables ?? [] }));
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : String(cause));
		} finally {
			setLoadingDb((current) => ({ ...current, [db]: false }));
		}
	}, [active, tablesByDb]);

	const toggleDatabase = useCallback((db: string) => {
		setExpanded((current) => (current.includes(db) ? current.filter((item) => item !== db) : [...current, db]));
		if (!expanded.includes(db)) void ensureTables(db);
	}, [ensureTables, expanded]);

	const pickDatabase = useCallback(async (value: string) => {
		if (!active) return;
		setDatabase(value); setTable(""); setPage(null); setIndexes([]);
		await ensureTables(value);
	}, [active, ensureTables]);

	const pickTable = useCallback((db: string, name: string) => {
		setMode("data");
		if (narrow) setDrawerOpen(false);
		void loadTable(activeName, db, name, 1, pageSize);
	}, [activeName, loadTable, narrow, pageSize]);

	const pushHistory = useCallback((statement: string) => {
		const text = statement.trim();
		if (!text) return;
		setHistory((current) => {
			const next = [text, ...current.filter((item) => item !== text)].slice(0, 8);
			try { localStorage.setItem(HISTORY_KEY, JSON.stringify(next)); } catch { /* ignore */ }
			return next;
		});
	}, []);

	const runSql = useCallback(async () => {
		if (!active || sql.trim() === "") return;
		const readOnly = /^\s*(select|pragma|explain|show|describe|desc|with)\b/i.test(sql);
		setLoading("sql");
		setResult(null);
		setResultPage(1);
		try {
			if (readOnly) {
				const payload = await api.query(active.name, sql, database || undefined);
				setResult(payload.result);
				pushHistory(sql);
				return;
			}
			const first = await api.execute(active.name, sql, { database: database || undefined });
			if (first.needsConfirmation && first.challengeId) {
				const confirmed = await confirmAction({
					title: "确认执行 UPDATE？",
					okText: "执行",
					body: <div><div className="dbw-hint" style={{ paddingBottom: 6 }}>这条语句会修改数据，确认后才执行：</div><pre>{sql.trim()}</pre></div>,
				});
				if (!confirmed) return;
				const second = await api.execute(active.name, sql, { database: database || undefined, confirmationId: first.challengeId });
				if (second.result) toast.success("执行成功：影响 " + second.result.affectedRows + " 行");
			} else if (first.result) {
				toast.success("执行成功：影响 " + first.result.affectedRows + " 行");
			}
			pushHistory(sql);
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : String(cause));
		} finally {
			setLoading("");
		}
	}, [active, database, pushHistory, sql]);

	const saveConnection = useCallback(async (form: FormState) => {
		const body: Record<string, unknown> = form.engine === "sqlite"
			? { name: form.name, engine: "sqlite", path: form.path }
			: form.mode === "url-env"
				? { name: form.name, engine: form.engine, mode: "url-env", urlEnv: form.urlEnv }
				: {
					name: form.name, engine: form.engine, mode: "parameters",
					host: form.host, port: form.port ? Number(form.port) : undefined,
					database: form.database, username: form.username,
					passwordMode: form.passwordMode, ssl: form.ssl,
					...(form.passwordMode === "environment" ? { passwordEnv: form.passwordEnv } : (form.password ? { password: form.password } : {})),
				};
		setSaving(true);
		try {
			if (dialog?.editing) await api.update(dialog.editing.name, body);
			else await api.add(body);
			toast.success(dialog?.editing ? "连接已更新" : "连接已保存");
			setDialog(null);
			await loadConnections();
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : String(cause));
		} finally {
			setSaving(false);
		}
	}, [dialog, loadConnections]);

	const removeConnection = useCallback(async (connection: Connection) => {
		const confirmed = await confirmAction({
			title: "删除连接 " + connection.name + "？",
			okText: "删除",
			body: <div className="dbw-hint">只删除本机保存的连接配置，不会动数据库里的数据。</div>,
		});
		if (!confirmed) return;
		try {
			await api.remove(connection.name);
			toast.success("已删除 " + connection.name);
			if (activeName === connection.name) {
				setActiveName(""); setPage(null); setDatabases([]); setTablesByDb({}); setExpanded([]);
			}
			await loadConnections();
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : String(cause));
		}
	}, [activeName, loadConnections]);

	const testConnection = useCallback(async (connection: Connection) => {
		try {
			const payload = await api.test(connection.name);
			setHealth((current) => ({ ...current, [connection.name]: { ok: true, ms: payload.result?.elapsedMs } }));
			toast.success(connection.name + " 可用" + (payload.result?.elapsedMs !== undefined ? "：" + payload.result.elapsedMs + "ms" : ""));
		} catch (cause) {
			const text = cause instanceof Error ? cause.message : String(cause);
			setHealth((current) => ({ ...current, [connection.name]: { ok: false, message: text } }));
			toast.error(text);
		}
	}, []);

	const exportConnections = useCallback(async () => {
		setMoreMenu(false);
		try {
			const payload = await api.exportAll();
			download("zero-db-tool-connections-" + new Date().toISOString().slice(0, 10) + ".json", JSON.stringify(payload.document, null, 2) + "\n", "application/json");
			toast.success("已导出（不含密码）");
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : String(cause));
		}
	}, []);

	const importConnections = useCallback(async (file: File) => {
		try {
			const document_ = JSON.parse(await file.text());
			const payload = await api.importAll(document_, "skip");
			toast.success("导入完成：新增 " + payload.result.imported + "，跳过 " + payload.result.skipped);
			await loadConnections();
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : String(cause));
		}
	}, [loadConnections]);

	const copyValue = useCallback((value: unknown) => {
		const text = cell(value);
		if (text === "" || text === "NULL") return;
		void navigator.clipboard?.writeText(text).then(() => toast.success("已复制"));
	}, []);

	const beginDrag = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
		event.preventDefault();
		const container = rootRef.current;
		if (!container) return;
		const divider = event.currentTarget;
		divider.setAttribute("data-dragging", "true");
		const bounds = container.getBoundingClientRect();
		const move = (moveEvent: PointerEvent) => {
			const next = Math.round(moveEvent.clientX - bounds.left - 12);
			const max = Math.round(bounds.width * 0.58);
			setTreeWidth(Math.max(168, Math.min(max, next)));
		};
		const finish = () => {
			divider.removeAttribute("data-dragging");
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerup", finish);
			setTreeWidth((current) => {
				try { localStorage.setItem(WIDTH_KEY, JSON.stringify(current)); } catch { /* ignore */ }
				return current;
			});
		};
		window.addEventListener("pointermove", move);
		window.addEventListener("pointerup", finish);
	}, []);

	useEffect(() => {
		if (!connMenu && !moreMenu) return;
		const close = (event: MouseEvent) => {
			const target = event.target as Element | null;
			if (target?.closest?.(".dbw-menu, .dbw-connwrap, .dbw-actions")) return;
			setConnMenu(false);
			setMoreMenu(false);
		};
		document.addEventListener("mousedown", close);
		return () => document.removeEventListener("mousedown", close);
	}, [connMenu, moreMenu]);

	const deferredSearch = useDeferredValue(search);

	const treeRows = useMemo(() => {
		const query = deferredSearch.trim().toLowerCase();
		const rows: TreeRow[] = [];
		for (const db of databases) {
			const tables = tablesByDb[db] ?? EMPTY_TABLES;
			const matched = query === "" ? tables : tables.filter((item) => item.name.toLowerCase().includes(query));
			if (query !== "" && matched.length === 0) continue;
			const open = query !== "" ? true : expanded.includes(db);
			rows.push({
				key: "db:" + db,
				kind: "db",
				label: db === "" ? "(默认库)" : db,
				depth: 0,
				database: db,
				open: query === "" ? open : undefined,
				count: tables.length,
				loading: loadingDb[db] === true,
			});
			if (open) {
				for (const item of matched) {
					rows.push({ key: "tb:" + db + ":" + item.name, kind: "table", label: item.name, depth: 1, database: db, table: item.name, view: item.type === "view" });
				}
			}
		}
		return rows;
	}, [databases, tablesByDb, deferredSearch, expanded, loadingDb]);

	const dataColumns = useMemo<Array<Column<Record<string, unknown>>>>(() => {
		const columns = page?.columns ?? EMPTY_COLUMNS;
		return columns.map((column) => ({
			key: column.name,
			label: column.name,
			width: estimateWidth(column.name, page?.rows ?? EMPTY_ROWS),
			head: (
				<span style={{ display: "inline-flex", alignItems: "center", gap: 4, minWidth: 0 }}>
					<span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{column.name}</span>
					{column.primaryKey ? <span className="dbw-node-badge" style={{ marginLeft: 0 }}>PK</span> : null}
				</span>
			),
			title: (row: Record<string, unknown>) => cell(row[column.name]),
			copy: (row: Record<string, unknown>) => copyValue(row[column.name]),
			render: (row: Record<string, unknown>) => {
				const value = row[column.name];
				return value === null || value === undefined ? <span className="dbw-null">NULL</span> : cell(value);
			},
		}));
	}, [page, copyValue]);

	const sqlColumns = useMemo<Array<Column<Record<string, unknown>>>>(() => {
		const columns = result?.columns ?? [];
		return columns.map((name) => ({
			key: name,
			label: name,
			width: estimateWidth(name, result?.rows ?? EMPTY_ROWS),
			title: (row: Record<string, unknown>) => cell(row[name]),
			copy: (row: Record<string, unknown>) => copyValue(row[name]),
			render: (row: Record<string, unknown>) => cell(row[name]),
		}));
	}, [result, copyValue]);

	const schemaColumns = useMemo<Array<Column<ColumnSummary>>>(() => [
		{ key: "name", label: "字段", width: 148, render: (row) => <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{row.name}{row.primaryKey ? <span className="dbw-node-badge" style={{ marginLeft: 4 }}>PK</span> : null}</span> },
		{ key: "type", label: "类型", width: 116, render: (row) => row.type || "-" },
		{ key: "nullable", label: "约束", width: 92, render: (row) => (row.nullable ? "可空" : "非空") },
	], []);

	const indexColumns = useMemo<Array<Column<IndexSummary>>>(() => [
		{ key: "name", label: "名称", width: 172, render: (row) => <span style={{ overflow: "hidden", textOverflow: "ellipsis" }} title={row.name}>{row.name}</span> },
		{ key: "columns", label: "列", width: 172, render: (row) => <span style={{ overflow: "hidden", textOverflow: "ellipsis" }} title={row.columns.join(", ")}>{row.columns.join(", ")}</span> },
		{ key: "unique", label: "唯一", width: 76, render: (row) => (row.unique ? "是" : "-") },
		{ key: "type", label: "类型", width: 96, render: (row) => row.type || (row.definition ? "索引" : "-") },
	], []);

	const tables = tablesByDb[database] ?? EMPTY_TABLES;
	const selectedKey = table ? "tb:" + database + ":" + table : "";
	const state = active ? health[active.name] : undefined;
	const resultRows = result?.rows ?? EMPTY_ROWS;
	const resultPageSize = 50;
	const resultPageCount = Math.max(1, Math.ceil(resultRows.length / resultPageSize));
	const resultSlice = resultRows.slice((resultPage - 1) * resultPageSize, resultPage * resultPageSize);
	const resultTotalWidth = ROWNUM_WIDTH + sqlColumns.length * COLUMN_WIDTH;

	const treePane = (
		<div className="dbw-pane">
			<div className="dbw-pane-head">
				<span className="dbw-pane-title">对象</span>
				<div className="dbw-search">
					<IconSearch />
					<input value={search} placeholder="搜索表" onChange={(event) => setSearch(event.target.value)} aria-label="搜索表" />
				</div>
			</div>
			<TreeView rows={treeRows} selectedKey={selectedKey} onToggle={toggleDatabase} onPick={(row) => row.table && pickTable(row.database, row.table)} />
		</div>
	);

	const mainPane = (
		<div className="dbw-main">
			<div className="dbw-main-head">
				<div className="dbw-main-title">
					<button
						type="button"
						className="dbw-iconbtn"
						aria-label={narrow ? "对象" : treeOpen ? "隐藏对象树" : "显示对象树"}
						title={narrow ? "对象树" : treeOpen ? "隐藏对象树" : "显示对象树"}
						onClick={() => (narrow ? setDrawerOpen(true) : setTreeOpen(!treeOpen))}
					>
						<IconLayers />
					</button>
					<span style={{ color: "var(--dbw-muted)", display: "grid", placeItems: "center" }}><IconTable /></span>
					<div className="dbw-main-text">
						<span className="dbw-table-name">{table || "选择表或视图"}</span>
						<span className="dbw-table-path">{table ? (database ? database + " / " : "") + table : "从对象树选择"}</span>
					</div>
				</div>
				<div className="dbw-main-actions">
					<select className="dbw-select" value={pageSize} aria-label="每页条数" onChange={(event) => {
						const size = Number(event.target.value);
						setPageSize(size);
						if (table) void loadTable(activeName, database, table, 1, size);
					}}>
						{[20, 50, 100].map((size) => <option key={size} value={size}>{size}/页</option>)}
					</select>
					<button type="button" className="dbw-iconbtn" title="刷新" aria-label="刷新" disabled={!table} onClick={() => void loadTable(activeName, database, table, page?.page ?? 1, pageSize)}>
						<IconRefresh spinning={loading === "rows"} />
					</button>
					<button
						type="button"
						className="dbw-iconbtn"
						title="导出 CSV"
						aria-label="导出 CSV"
						disabled={!page || page.rows.length === 0}
						onClick={() => { if (page) download(activeName + "-" + page.table + ".csv", csvOf(page.columns.map((column) => column.name), page.rows)); }}
					>
						<IconDownload />
					</button>
				</div>
			</div>
			<div className="dbw-tabs" role="tablist">
				{([["data", "数据", <IconTable key="i" />], ["schema", "结构", <IconColumns key="i" />], ["sql", "SQL", <IconCode key="i" />]] as Array<["data" | "schema" | "sql", string, React.ReactNode]>).map(([key, label, icon]) => (
					<button key={key} type="button" role="tab" aria-selected={mode === key} className="dbw-tab" data-active={mode === key ? "true" : undefined} onClick={() => setMode(key)}>
						{icon}{label}
					</button>
				))}
			</div>

			{mode === "data" ? (
				<div className="dbw-panel">
					<div className="dbw-toolbar">
						<select className="dbw-select-wide" aria-label="数据库" value={database} onChange={(event) => void pickDatabase(event.target.value)}>
							{databases.map((db) => <option key={db} value={db}>{db === "" ? "(默认库)" : db}</option>)}
						</select>
						<select
							className="dbw-select-wide"
							aria-label="表"
							value={table}
							onChange={(event) => { if (event.target.value) pickTable(database, event.target.value); }}
						>
							<option value="">选择表或视图</option>
							{tables.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
						</select>
					</div>
					<Grid
						columns={dataColumns}
						rows={page?.rows ?? EMPTY_ROWS}
						loading={loading === "rows"}
						resetKey={activeName + "|" + database + "|" + table + "|" + (page?.page ?? 1)}
						empty={table ? "没有数据" : "从左侧选择表或视图"}
					/>
					<div className="dbw-pager">
						<span>{page ? "第 " + page.page + " 页 · 本页 " + page.rows.length + " 行" : ""}</span>
						<span className="dbw-grow" />
						<button type="button" className="dbw-btn" disabled={!page || page.page <= 1 || loading === "rows"} onClick={() => void loadTable(activeName, database, table, (page?.page ?? 1) - 1, pageSize)}>
							<IconLeft />上一页
						</button>
						<button type="button" className="dbw-btn" disabled={!page?.hasNext || loading === "rows"} onClick={() => void loadTable(activeName, database, table, (page?.page ?? 1) + 1, pageSize)}>
							下一页<IconRight />
						</button>
					</div>
				</div>
			) : null}

			{mode === "schema" ? (
				<div className="dbw-panel">
					<div className="dbw-schema">
						<div className="dbw-schema-block" data-grow="true">
							<div className="dbw-schema-title">字段</div>
							<Grid columns={schemaColumns} rows={page?.columns ?? EMPTY_COLUMNS} empty="选择表后显示字段" />
						</div>
						<div className="dbw-schema-block" data-grow="true">
							<div className="dbw-schema-title">索引</div>
							<Grid columns={indexColumns} rows={indexes} empty="没有索引" />
						</div>
					</div>
				</div>
			) : null}

			{mode === "sql" ? (
				<div className="dbw-panel">
					<div className="dbw-sql">
						<textarea
							className="dbw-sql-editor"
							value={sql}
							spellCheck={false}
							placeholder="SELECT * FROM ..."
							onChange={(event) => setSql(event.target.value)}
							onKeyDown={(event) => {
								if ((event.metaKey || event.ctrlKey) && event.key === "Enter") { event.preventDefault(); void runSql(); }
							}}
							aria-label="SQL 编辑器"
						/>
						<div className="dbw-sql-actions">
							<button type="button" className="dbw-btn" data-tone="primary" disabled={!active || sql.trim() === "" || loading === "sql"} onClick={() => void runSql()}>
								<IconPlay />执行
							</button>
							<span className="dbw-hint">SELECT 只读 · <b>INSERT</b> 直通 · <b>UPDATE</b> 逐次确认 · DELETE/DDL 拒绝</span>
							<span className="dbw-grow" style={{ flex: 1 }} />
							<button type="button" className="dbw-iconbtn" title="复制 SQL" aria-label="复制 SQL" onClick={() => { void navigator.clipboard?.writeText(sql); toast.success("已复制 SQL"); }}><IconCopy /></button>
							<button type="button" className="dbw-iconbtn" title="清空" aria-label="清空" onClick={() => { setSql(""); setResult(null); }}><IconClose /></button>
						</div>
						{history.length > 0 ? (
							<div className="dbw-chips">
								<span className="dbw-chips-label">历史</span>
								{history.map((item) => (
									<button key={item} type="button" className="dbw-chip" title={item} onClick={() => setSql(item)}>{item.replace(/\s+/g, " ").slice(0, 40)}</button>
								))}
							</div>
						) : null}
						<div className="dbw-sql-meta">
							{result ? <span>{result.rows.length + " 行"}{result.truncated ? " · 已截断" : ""}</span> : <span>结果</span>}
							<span className="dbw-grow" />
							<button
								type="button"
								className="dbw-iconbtn"
								title="导出 CSV"
								aria-label="导出结果 CSV"
								disabled={!result || result.rows.length === 0}
								onClick={() => { if (result) download(activeName + "-result.csv", csvOf(result.columns, result.rows)); }}
							>
								<IconDownload />
							</button>
						</div>
						<div className="dbw-sql-result">
							<Grid
								columns={sqlColumns}
								rows={resultSlice}
								loading={loading === "sql"}
								resetKey={result}
								empty="执行 SQL 后显示结果"
							/>
						</div>
						{result && resultPageCount > 1 ? (
							<div className="dbw-pager">
								<span>共 {resultRows.length} 行 · 每页 {resultPageSize}</span>
								<span className="dbw-grow" />
								<button type="button" className="dbw-btn" disabled={resultPage <= 1} onClick={() => setResultPage((current) => Math.max(1, current - 1))}><IconLeft />上一页</button>
								<span>{resultPage} / {resultPageCount}</span>
								<button type="button" className="dbw-btn" disabled={resultPage >= resultPageCount} onClick={() => setResultPage((current) => Math.min(resultPageCount, current + 1))}>下一页<IconRight /></button>
							</div>
						) : null}
					</div>
				</div>
			) : null}
		</div>
	);

	const subtitle = active
		? <>{ENGINE[active.engine].label} · {targetOf(active)}{state?.ok && state.ms !== undefined ? <span className="dbw-ok"> · {state.ms}ms</span> : null}{state && !state.ok ? <span className="dbw-bad"> · 不可用</span> : null}</>
		: <>{connections.length} 个连接 · 只读优先</>;

	return (
		<div className="dbw-app" ref={rootRef} style={theme.vars as React.CSSProperties} data-theme={theme.dark ? "dark" : "light"}>
			<div className="dbw-topbar">
				<div className="dbw-brand">
					<span className="dbw-logo"><IconDatabase /></span>
					<div className="dbw-brand-text">
						<span className="dbw-title">数据库工作台</span>
						<span className="dbw-subtitle" title={active ? targetOf(active) : undefined}>{subtitle}</span>
					</div>
				</div>
				<div className="dbw-actions">
					<button type="button" className="dbw-iconbtn" title="刷新连接" aria-label="刷新连接" onClick={() => void loadConnections()}>
						<IconRefresh spinning={loading === "connections"} />
					</button>
					<div style={{ position: "relative" }}>
						<button type="button" className="dbw-iconbtn" title="更多" aria-label="更多" aria-expanded={moreMenu} onClick={() => setMoreMenu(!moreMenu)}><IconMore /></button>
						{moreMenu ? (
							<div className="dbw-menu" data-align="end">
								<button type="button" className="dbw-menu-item" disabled>插件 {version ? "v" + version : "版本未知"}</button>
								<div className="dbw-menu-sep" />
								<button type="button" className="dbw-menu-item" onClick={() => { setMoreMenu(false); fileRef.current?.click(); }}><IconDownload />导入连接</button>
								<button type="button" className="dbw-menu-item" onClick={() => void exportConnections()}><IconDownload />导出连接</button>
							</div>
						) : null}
					</div>
					<button type="button" className="dbw-primary" onClick={() => setDialog({ editing: null })}><IconPlus />新建</button>
				</div>
			</div>

			<div className="dbw-connbar">
				<div className="dbw-connwrap">
					<button type="button" className="dbw-connbtn" aria-expanded={connMenu} onClick={() => setConnMenu(!connMenu)}>
						<IconDatabase />
						{active ? <span className="dbw-dot" data-state={state ? (state.ok ? "ok" : "bad") : "unknown"} /> : null}
						<span className="dbw-conn-name">{active ? active.name : "选择连接"}</span>
						<span className="dbw-conn-meta">{active ? ENGINE[active.engine].label : connections.length + " 个连接"}</span>
						<span className="dbw-conn-arrow"><IconChevronDown /></span>
					</button>
					{connMenu ? (
						<div className="dbw-menu">
							{connections.length === 0 ? <button type="button" className="dbw-menu-item" disabled>还没有连接，点「新建」添加</button> : null}
							{connections.map((connection) => {
								const status = health[connection.name];
								return (
									<button
										key={connection.name}
										type="button"
										className="dbw-menu-item"
										data-active={connection.name === activeName ? "true" : undefined}
										onClick={() => void selectConnection(connection.name)}
									>
										<span className="dbw-dot" data-state={status ? (status.ok ? "ok" : "bad") : "unknown"} />
										<span className="dbw-menu-text">
											<span className="dbw-menu-name">{connection.name}</span>
											<span className="dbw-menu-meta">
												{ENGINE[connection.engine].label}
												{status?.ok ? (status.ms !== undefined ? " · " + status.ms + "ms" : " · 可用") : status && !status.ok ? " · 不可用" : " · 未检测"}
											</span>
										</span>
									</button>
								);
							})}
						</div>
					) : null}
				</div>
				{active ? (
					<>
						<button type="button" className="dbw-iconbtn" title="测试连接" aria-label="测试连接" onClick={() => void testConnection(active)}><IconPlug /></button>
						<button type="button" className="dbw-iconbtn" title="编辑连接" aria-label="编辑连接" onClick={() => setDialog({ editing: active })}><IconEdit /></button>
						<button type="button" className="dbw-iconbtn" data-tone="danger" title="删除连接" aria-label="删除连接" onClick={() => void removeConnection(active)}><IconTrash /></button>
					</>
				) : null}
			</div>

			<input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(event) => { const file = event.target.files?.[0]; if (file) void importConnections(file); event.target.value = ""; }} />

			{active ? (
				narrow ? (
					<div className="dbw-workarea" style={{ position: "relative" }}>
						{mainPane}
						{drawerOpen ? (
							<>
								<div className="dbw-scrim" onClick={() => setDrawerOpen(false)} />
								<div className="dbw-drawer" role="dialog" aria-label="对象">
									{treePane}
								</div>
							</>
						) : null}
					</div>
				) : treeOpen ? (
					<div className="dbw-workarea">
						<div style={{ flex: "0 0 auto", width: treeWidth > 0 ? treeWidth + "px" : "32%", display: "flex", minWidth: 0 }}>
							{treePane}
						</div>
						<div className="dbw-divider" role="separator" aria-orientation="vertical" onPointerDown={beginDrag} />
						<div style={{ flex: 1, minWidth: 0, display: "flex" }}>{mainPane}</div>
					</div>
				) : (
					<div className="dbw-workarea">{mainPane}</div>
				)
			) : (
				<div className="dbw-workarea">
					<div className="dbw-blank">
						<div className="dbw-blank-card">
							<IconDatabase />
							<strong>选择或新建一个连接</strong>
							<span>SQLite / PostgreSQL / MySQL，只读优先</span>
							<button type="button" className="dbw-primary" style={{ marginTop: 4 }} onClick={() => setDialog({ editing: null })}><IconPlus />新建连接</button>
						</div>
					</div>
				</div>
			)}

			<div className="dbw-footer">
				<span>{active ? ENGINE[active.engine].label : "未连接"}</span>
				<span>{active ? active.name : ""}</span>
				<span className="dbw-grow" />
				<span>{page ? page.rows.length + " 行 / 页" : ""}</span>
				<span>只读</span>
			</div>

			{dialog ? <ConnectionDialog editing={dialog.editing} saving={saving} onClose={() => setDialog(null)} onSave={(form) => void saveConnection(form)} /> : null}
			<ConfirmHost />
			<ToastHost />
		</div>
	);
}

/** 宿主在拖动分栏、流式输出时会整棵树重渲染；组件不接任何 props，直接屏蔽外部重渲染。 */
export const DatabaseWorkbench = React.memo(Workbench, () => true);
export { IconTable, IconColumns, IconCode };
