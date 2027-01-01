import test from "node:test";
import assert from "node:assert/strict";
import { loadDirectory, searchMarket } from "../src/componenets/utils/marketSearch.js";

const data = {
  "/api/stockist": [
    { _id: "s1", name: "Alpha Pharma", phone: "111", address: { city: "Indore", state: "MP" }, companies: ["c2"] },
    { _id: "s2", name: "Beta Medicos", phone: "222" },
  ],
  "/api/company": [
    { _id: "c1", name: "Cipla", stockists: ["s2"] },
    { _id: "c2", name: "Micro Labs", stockists: [] },
    { _id: "c3", name: "Microgen", stockists: ["not-approved"] },
    { _id: "c4", name: "Micro Closed", active: false, stockists: ["s1"] },
  ],
  "/api/medicine": [
    { name: "New Dolo", companyName: "Cipla", stockists: ["s2"] },
    { name: "Dolo 650", companyName: "Micro Labs", stockists: ["s1", "s2"] },
    { name: "Dolo Drops", stockists: ["not-approved"] },
    { name: "Dolo Old", active: false, stockists: ["s1"] },
  ],
};
const calls = [];
// One row per page, so paging is exercised too.
const getJson = async (path) => {
  calls.push(path);
  const url = new URL(path, "http://localhost");
  const rows = data[url.pathname];
  if (url.searchParams.has("q")) return { totalPages: 1, data: rows };
  const page = Number(url.searchParams.get("page"));
  return { totalPages: rows.length, data: [rows[page - 1]] };
};
const directory = await loadDirectory(getJson);
const find = (type, query, get = getJson) => searchMarket({ directory, type, query, getJson: get });

test("medicine search lists every approved supplier with the matching medicines", async () => {
  const result = await find("medicine", " DOLO ");
  assert.deepEqual(result.suppliers.map((s) => [s.name, s.phone, s.matches]), [
    ["Alpha Pharma", "111", ["Dolo 650 · Micro Labs"]],
    ["Beta Medicos", "222", ["Dolo 650 · Micro Labs", "New Dolo · Cipla"]],
  ]);
  assert.equal(result.suppliers[0].city, "Indore, MP");
  assert.deepEqual(result.unlisted, ["Dolo Drops"]);
});

test("company search uses links stored on either side and skips inactive companies", async () => {
  const result = await find("company", "micro");
  assert.deepEqual(result.suppliers.map((s) => [s.name, s.matches]), [["Alpha Pharma", ["Micro Labs"]]]);
  assert.deepEqual(result.unlisted, ["Microgen"]);
  assert.deepEqual((await find("company", "cipla")).suppliers.map((s) => s.name), ["Beta Medicos"]);
});

test("supplier search matches names", async () => {
  assert.deepEqual((await find("supplier", "beta")).suppliers.map((s) => s._id), ["s2"]);
  assert.deepEqual((await find("supplier", "zzz")).suppliers, []);
});

test("short queries send no request, special characters are encoded, and truncation is reported", async () => {
  const before = calls.length;
  assert.deepEqual((await find("medicine", "d")).suppliers, []);
  assert.equal(calls.length, before);
  let path;
  const result = await find("medicine", "a&b +", async (p) => ((path = p), { totalPages: 2, data: [] }));
  assert.match(path, /q=a%26b%20%2B&/);
  assert.equal(result.tooMany, true);
});

test("a failed request is reported, not shown as no results", async () => {
  await assert.rejects(find("medicine", "dolo", async () => { throw new Error("offline"); }), /offline/);
});
