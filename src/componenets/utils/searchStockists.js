export function searchStockists(sections, type, query, exact = false) {
  const target = query.trim().toLowerCase();
  const suggestions = new Set();
  const stockists = [];
  const field = type === "medicine" ? "Medicines" : "items";

  function matches(value) {
    const name = String(value ?? "").trim();
    const normalized = name.toLowerCase();
    if (exact ? normalized !== target : !normalized.includes(target)) return false;
    suggestions.add(name);
    return true;
  }

  if (target) {
    for (const section of sections) {
      if (type === "stockist") {
        if (matches(section.title)) stockists.push(section);
      } else {
        const names = (section[field] || []).filter(matches);
        if (names.length) stockists.push({ ...section, [field]: names });
      }
    }
  }

  return { suggestions: [...suggestions], stockists };
}

// Search the catalogue before pagination, then group only the matched names by supplier.
export async function findSupplierMedicines(query, exact, request, signal) {
  const bySupplier = new Map();
  const params = new URLSearchParams({ q: query, exact, limit: 1000 });
  for (let page = 1; ; page++) {
    signal.throwIfAborted();
    params.set("page", page);
    const response = await request(`/api/medicine?${params}`, { signal });
    if (!response.ok) throw new Error(`Medicine search failed (${response.status})`);
    const result = await response.json();
    for (const medicine of result.data) {
      if (!medicine.name || medicine.active === false) continue;
      for (const supplier of medicine.stockists || []) {
        const id = supplier?._id || supplier;
        if (!bySupplier.has(id)) bySupplier.set(id, new Set());
        bySupplier.get(id).add(medicine.name);
      }
    }
    if (!(page < result.totalPages)) return bySupplier;
  }
}
