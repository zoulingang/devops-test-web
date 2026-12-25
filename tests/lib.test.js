const test = require("node:test");
const assert = require("node:assert");
const { FIELDS, LEVELS, formToCustomer, validateCustomer, formatLevel, escapeHtml } = require("../src/lib.js");

test("FIELDS includes level and LEVELS holds the shared enum", () => {
  assert.ok(FIELDS.includes("level"));
  assert.deepStrictEqual(LEVELS, ["普通", "银卡", "金卡", "钻石"]);
});

test("formToCustomer trims values and turns blanks into null", () => {
  assert.deepStrictEqual(
    formToCustomer({ name: "  Alice ", email: "", phone: "123", company: " ", notes: undefined }),
    { name: "Alice", email: null, phone: "123", company: null, notes: null, level: "普通" },
  );
});

test("formToCustomer keeps the chosen level and defaults empty level to 普通", () => {
  assert.strictEqual(formToCustomer({ name: "Alice", level: "银卡" }).level, "银卡");
  assert.strictEqual(formToCustomer({ name: "Alice", level: "" }).level, "普通");
  assert.strictEqual(formToCustomer({ name: "Alice" }).level, "普通");
});

test("validateCustomer requires a name", () => {
  assert.strictEqual(validateCustomer({ name: null }), "姓名不能为空");
  assert.strictEqual(validateCustomer({ name: "Bob" }), null);
});

test("validateCustomer checks email format", () => {
  assert.ok(validateCustomer({ name: "Bob", email: "not-an-email" }));
  assert.strictEqual(validateCustomer({ name: "Bob", email: "bob@example.com" }), null);
});

test("formatLevel shows a dash for empty values", () => {
  assert.strictEqual(formatLevel("银卡"), "银卡");
  assert.strictEqual(formatLevel(null), "—");
  assert.strictEqual(formatLevel(""), "—");
  assert.strictEqual(formatLevel(undefined), "—");
});

test("validateCustomer rejects an unknown level", () => {
  assert.strictEqual(validateCustomer({ name: "Bob", level: "未知" }), "客户等级不正确");
  assert.strictEqual(validateCustomer({ name: "Bob", level: "钻石" }), null);
});

test("escapeHtml escapes markup", () => {
  assert.strictEqual(escapeHtml('<b>"x"</b>'), "&lt;b&gt;&quot;x&quot;&lt;/b&gt;");
  assert.strictEqual(escapeHtml(null), "");
});
