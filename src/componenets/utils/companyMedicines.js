const normalize = (name) => String(name || "").trim().toLowerCase();

export function indexCompanies(companies) {
  return new Map(companies.map((c) => [normalize(c.name || c.shortName), c._id]));
}

export async function loadCompanyPage({ stockist, company, companyIds, cursor, request, signal }) {
  const companyId = companyIds?.get(normalize(company));
  let { page, limit } = cursor ?? { page: 1, limit: 30 };

  // Older public APIs paginate the whole supplier before applying any company filter.
  // Skip empty batches automatically and resume at the next unread server page.
  while (true) {
    signal.throwIfAborted();
    const params = new URLSearchParams({ stockist, companyName: company, page, limit });
    const result = await request(`/api/medicine?${params}`, { signal });
    if (limit === 30 && !("matchedCompanyId" in result) && result.totalPages > 1) {
      limit = 1000;
      continue;
    }
    const rows = result.data.filter((med) => {
      if (med.active === false) return false;
      const id = med.company?._id || med.company;
      const target = companyId || result.matchedCompanyId;
      if (id && target) return id === target;
      return normalize(med.companyName || med.company?.name) === normalize(company);
    });
    const next = page < result.totalPages ? { page: page + 1, limit } : null;
    if (rows.length || !next) return { rows, next };
    page++;
  }
}
