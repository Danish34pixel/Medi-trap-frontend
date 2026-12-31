import test from "node:test";
import assert from "node:assert/strict";
import { indexCompanies, loadCompanyPage } from "../src/componenets/utils/companyMedicines.js";

const options = {
  stockist: "supplier",
  company: "CIPLA LTD",
  companyIds: indexCompanies([{ name: "Cipla Ltd", _id: "cipla" }]),
  signal: new AbortController().signal,
};

test("dashboard always uses the public supplier and company catalogue", async () => {
  const result = await loadCompanyPage({
    ...options,
    request: async (path) => {
      const url = new URL(path, "http://localhost");
      assert.equal(url.pathname, "/api/medicine");
      assert.equal(url.searchParams.get("stockist"), "supplier");
      assert.equal(url.searchParams.get("companyName"), "CIPLA LTD");
      assert.equal(url.searchParams.get("limit"), "30");
      return { matchedCompanyId: "cipla", totalPages: 1, data: [{ company: "cipla" }] };
    },
  });
  assert.equal(result.rows.length, 1);
  assert.equal(result.next, null);
});

test("public catalogue skips unrelated pages, filters inactive rows and resumes", async () => {
  const pages = [];
  const request = async (path) => {
    const page = Number(new URL(path, "http://localhost").searchParams.get("page"));
    pages.push(page);
    return { totalPages: 6, data: [
      { company: "other", companyName: "CIPLA LTD" },
      { company: "cipla", active: false },
      ...(page === 5 ? [{ company: { _id: "cipla" } }] : []),
    ] };
  };
  const first = await loadCompanyPage({ ...options, request });
  assert.equal(first.rows.length, 1);
  assert.deepEqual(pages, [1, 1, 2, 3, 4, 5]);
  const last = await loadCompanyPage({ ...options, request, cursor: first.next });
  assert.deepEqual(last, { rows: [], next: null });
  assert.deepEqual(pages, [1, 1, 2, 3, 4, 5, 6]);
});
