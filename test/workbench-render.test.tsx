import { describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import React from "react";
import { DatabaseWorkbench } from "../client/src/workbench.js";

describe("workbench", () => {
	it("renders the shell without any component library", () => {
		const html = renderToString(<DatabaseWorkbench />);
		expect(html).toContain("数据库工作台");
		expect(html).toContain("新建");
		expect(html).toContain("选择连接");
		expect(html).toContain("选择或新建一个连接");
		expect(html).not.toContain("ant-");
	});
});
