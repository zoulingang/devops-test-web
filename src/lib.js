// Pure helpers, shared by the browser app and the Node tests.
const FIELDS = ["name", "email", "phone", "company", "notes", "level"];

// 客户等级枚举，与后端共享契约一致：中文标签，默认「普通」。
const LEVELS = ["普通", "银卡", "金卡", "钻石"];

function formToCustomer(values) {
  const customer = {};
  for (const field of FIELDS) {
    const value = (values[field] ?? "").trim();
    customer[field] = value === "" ? null : value;
  }
  // 客户等级可选，缺省时默认「普通」。
  if (!customer.level) customer.level = "普通";
  return customer;
}

function formatLevel(level) {
  // 空值统一展示为「—」，与列表「客户等级」列约定一致。
  return level ? String(level) : "—";
}

function validateCustomer(customer) {
  if (!customer.name) return "姓名不能为空";
  if (customer.email && !/^[^\s@]+@[^\s@]+$/.test(customer.email)) return "邮箱格式不正确";
  if (customer.level && !LEVELS.includes(customer.level)) return "客户等级不正确";
  return null;
}

function escapeHtml(text) {
  return String(text ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
}

if (typeof module !== "undefined") {
  module.exports = { FIELDS, LEVELS, formToCustomer, validateCustomer, formatLevel, escapeHtml };
}
