import test from "node:test";
import assert from "node:assert/strict";
import { findSupplierMedicines, searchStockists } from "../src/componenets/utils/searchStockists.js";

test("medicine search groups all pages by supplier and preserves exact selection", async () => {
  const request = async (path) => {
    const params = new URL(path, "http://localhost").searchParams;
    assert.equal(params.get("q"), "warf");
    const data = params.get("page") === "1"
      ? [{ name: "Warf 2", stockists: ["a", "b"] }]
      : [{ name: "Warf 2", stockists: ["a"] }, { name: "Warf 5", stockists: [{ _id: "b" }] }];
    return { ok: true, json: async () => ({ totalPages: 2, data }) };
  };
  const matches = await findSupplierMedicines("warf", false, request, new AbortController().signal);
  const sections = [...matches].map(([_id, names]) => ({ _id, Medicines: [...names] }));
  assert.deepEqual(searchStockists(sections, "medicine", "WARF").suggestions, ["Warf 2", "Warf 5"]);
  assert.deepEqual(searchStockists(sections, "medicine", "Warf 5", true).stockists,
    [{ _id: "b", Medicines: ["Warf 5"] }]);
});
