import { describe, expect, it } from "vitest";
import { assertDatabaseReadOnlySql } from "../src/connections.js";
import {
	assertReadOnlyStatement,
	assertSingleStatement,
	assertWriteStatement,
	isDbConnectionLoss,
	splitStatements,
	stripSqlComments,
} from "../src/sql-guard.js";

describe("stripSqlComments", () => {
	it("removes line and block comments but keeps literals", () => {
		expect(stripSqlComments("SELECT '--not a comment' -- trailing\nFROM t")).toContain("'--not a comment'");
		expect(stripSqlComments("SELECT 1 /* block */ FROM t").trim()).toBe("SELECT 1  FROM t");
	});
});

describe("isDbConnectionLoss", () => {
	it("recognizes mysql2 closed-connection errors", () => {
		expect(isDbConnectionLoss({ message: "Can't add new command when connection is in closed state" })).toBe(true);
		expect(isDbConnectionLoss({ message: "Connection is closed." })).toBe(true);
		expect(isDbConnectionLoss({ code: "PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR" })).toBe(true);
		expect(isDbConnectionLoss(new Error("You have an error in your SQL syntax"))).toBe(false);
	});
});

describe("splitStatements", () => {
	it("splits on top-level semicolons only", () => {
		expect(splitStatements("SELECT 1; SELECT ';';")).toHaveLength(2);
		expect(splitStatements("  ")).toHaveLength(0);
	});
});

describe("read-only guard", () => {
	it("accepts single read statements", () => {
		expect(() => assertReadOnlyStatement("SELECT 1")).not.toThrow();
		expect(() => assertReadOnlyStatement("  with x as (select 1) select * from x")).not.toThrow();
		expect(() => assertReadOnlyStatement("PRAGMA table_info(users)")).not.toThrow();
	});

	it("allows metadata statements whose syntax contains write keywords", () => {
		expect(() => assertReadOnlyStatement("SHOW CREATE TABLE users")).not.toThrow();
		expect(() => assertReadOnlyStatement("DESC users")).not.toThrow();
		expect(() => assertDatabaseReadOnlySql("SHOW CREATE TABLE users")).not.toThrow();
		expect(() => assertDatabaseReadOnlySql("SHOW CREATE VIEW v")).not.toThrow();
		expect(() => assertDatabaseReadOnlySql("DESCRIBE users")).not.toThrow();
		expect(() => assertDatabaseReadOnlySql("SHOW CREATE TABLE users; DROP TABLE x")).toThrow(/multiple SQL statements/);
		expect(() => assertDatabaseReadOnlySql("EXPLAIN DELETE FROM users")).toThrow(/forbidden/);
	});

	it("does not reject read queries whose text contains write-like words", () => {
		expect(() => assertReadOnlyStatement("SELECT REPLACE(name, 'a', 'b') FROM users")).not.toThrow();
		expect(() => assertDatabaseReadOnlySql("SELECT REPLACE(name, 'a', 'b') FROM users")).not.toThrow();
		expect(() => assertDatabaseReadOnlySql("SELECT 'DELETE FROM users; INTO' AS note FROM users")).not.toThrow();
		expect(() => assertDatabaseReadOnlySql("SELECT \"insert\", \"update\", \"delete\" FROM t")).not.toThrow();
		expect(() => assertDatabaseReadOnlySql("PRAGMA main.table_info(users)")).not.toThrow();
		expect(() => assertReadOnlyStatement("PRAGMA main.table_info(users)")).not.toThrow();
	});

	it("keeps semantic write checks at the connection layer", () => {
		expect(() => assertDatabaseReadOnlySql("SELECT * FROM users FOR UPDATE")).toThrow(/locking/);
		expect(() => assertDatabaseReadOnlySql("SELECT * INTO copy FROM users")).toThrow(/INTO/);
		expect(() => assertDatabaseReadOnlySql("WITH x AS (DELETE FROM users RETURNING *) SELECT 1")).toThrow(/forbidden/);
		expect(() => assertDatabaseReadOnlySql("EXPLAIN ANALYZE DELETE FROM users")).toThrow(/forbidden/);
		expect(() => assertDatabaseReadOnlySql("PRAGMA journal_mode = WAL")).toThrow(/writable PRAGMA/);
	});

	it("rejects writes, locking reads and multi-statement inputs", () => {
		expect(() => assertReadOnlyStatement("DELETE FROM users")).toThrow(/not read-only/);
		expect(() => assertReadOnlyStatement("SELECT * FROM users FOR UPDATE")).toThrow(/locking/);
		expect(() => assertReadOnlyStatement("SELECT * INTO copy FROM users")).toThrow(/creates a table/);
		expect(() => assertReadOnlyStatement("WITH x AS (DELETE FROM users RETURNING *) SELECT 1")).toThrow(/data-modifying/);
		expect(() => assertReadOnlyStatement("PRAGMA journal_mode = WAL")).toThrow(/writes configuration/);
		expect(() => assertReadOnlyStatement("PRAGMA table_info(users)")).not.toThrow();
		expect(() => assertReadOnlyStatement("PRAGMA journal_mode(WAL)")).toThrow(/writes configuration/);
		expect(() => assertSingleStatement(splitStatements("SELECT 1; SELECT 2"))).toThrow(/exactly one statement/);
	});
});

describe("write guard", () => {
	it("allows INSERT and UPDATE only", () => {
		expect(assertWriteStatement("INSERT INTO t VALUES (1)")).toBe("INSERT");
		expect(assertWriteStatement("update t set a = 1")).toBe("UPDATE");
		expect(() => assertWriteStatement("DELETE FROM t")).toThrow(/only INSERT and UPDATE/);
		expect(() => assertWriteStatement("INSERT INTO t SELECT * FROM t2; DROP TABLE t2")).toThrow(/forbidden mutation/);
		expect(assertWriteStatement("UPDATE t SET name = REPLACE(name, 'a', 'b')")).toBe("UPDATE");
		expect(assertWriteStatement("UPDATE t SET note = 'DROP TABLE t'")).toBe("UPDATE");
		expect(() => assertWriteStatement("UPDATE t SET x = 1; REPLACE INTO t SELECT * FROM u")).toThrow(/forbidden mutation/);
	});
});
