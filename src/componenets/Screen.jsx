import { indexCompanies, loadCompanyPage } from "./utils/companyMedicines";
import React, { useEffect, useState } from "react";
import API_BASE, { apiUrl } from "./config/api";
import {
  medicineReferencesStockist,
  medicineDisplayName,
  nameMatchesStockistItems,
  tokenOverlapScore,
} from "./utils/normalizeMatching";
import { useNavigate, useLocation } from "react-router-dom";
import { Phone, MapPin, Eye, ChevronLeft, ChevronRight, X, Info } from "lucide-react";
import MedicineIcon from "./ui/MedicineIcon";

function CompanyMedicines({ stockist, company, companyIds }) {
  const [medicines, setMedicines] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [next, setNext] = useState(null);
  const [visible, setVisible] = useState(30);
  const [status, setStatus] = useState("loading");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    loadCompanyPage({
      stockist, company, companyIds, cursor,
      request: async (path, options) => {
        const response = await fetch(apiUrl(path), { ...options, credentials: "omit" });
        if (!response.ok) throw new Error(`Catalogue request failed (${response.status})`);
        return response.json();
      },
      signal: controller.signal,
    }).then(({ rows, next }) => {
      if (controller.signal.aborted) return;
      setMedicines((previous) => [...previous, ...rows]);
      setNext(next);
      setStatus("done");
    }).catch(() => {
      if (!controller.signal.aborted) setStatus("error");
    });
    return () => controller.abort();
  }, [stockist, company, companyIds, cursor, retry]);

  function showMore() {
    if (visible >= medicines.length) setCursor(next);
    setVisible((count) => count + 30);
  }

  return (
    <div className="px-3 py-2 text-sm text-slate-700" aria-live="polite">
      <ul className="divide-y divide-slate-100">
        {medicines.slice(0, visible).map((med) => (
          <li key={med._id} className="flex items-center gap-2 py-2">
            <MedicineIcon size={20} />
            {medicineDisplayName(med)}
          </li>
        ))}
      </ul>
      {status === "loading" && <p>Loading medicines…</p>}
      {status === "done" && !medicines.length && <p>No medicines listed for this company at this supplier.</p>}
      {status === "error" && (
        <button className="py-2 text-cyan-700" onClick={() => setRetry((n) => n + 1)}>
          Couldn’t load medicines. Try again
        </button>
      )}
      {status === "done" && (visible < medicines.length || next) && (
        <button className="py-2 font-semibold text-cyan-700" onClick={showMore}>
          Show more medicines
        </button>
      )}
    </div>
  );
}

const Screen = ({ navigation: navProp, searching, detail, setDetail }) => {
  const navigate = (() => {
    try {
      return useNavigate();
    } catch {
      return null;
    }
  })();

  const location = (() => {
    try {
      return useLocation();
    } catch {
      return { key: null };
    }
  })();

  // allow passing a navigation-like prop (backwards-compatible)
  const navigation = navProp || {
    navigate: (path) => {
      if (navigate) navigate(path);
      else window.location.href = path;
    },
    goBack: () => window.history.back(),
  };

  const [expandedCompany, setExpandedCompany] = useState(null);
  const dialogRef = React.useRef(null);
  useEffect(() => {
    if (!detail) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [detail]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAllMedicines, setShowAllMedicines] = useState(false);
  const [sectionData, setSectionData] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(null);
  const [pageLoading, setPageLoading] = useState(false);
  // debug UI removed: rawResponses and showDebug state intentionally discarded
  const [unmatchedMedicines, setUnmatchedMedicines] = useState([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setPageLoading(true);
        const [resStockist, resMedicine, resCompany] = await Promise.all([
          fetch(apiUrl(`/api/stockist?page=${page}&limit=${limit}`)),
          fetch(apiUrl("/api/medicine?limit=1000")),
          fetch(apiUrl("/api/company?limit=1000")),
        ]);

        const [jsonStockist, jsonMedicine, jsonCompany] = await Promise.all([
          resStockist.json(),
          resMedicine.json(),
          resCompany.json(),
        ]);

        const medicines = (jsonMedicine && jsonMedicine.data) || [];
        const companies = (jsonCompany && jsonCompany.data) || [];
        const companyIdsByName = indexCompanies(companies);

        // (debug data removed in production UI)

        if (mounted && jsonStockist && jsonStockist.data) {
          // extract pagination info if available
          try {
            const tp = jsonStockist.totalPages || jsonStockist.pages || (jsonStockist.totalStockists && Math.ceil(jsonStockist.totalStockists / limit));
            if (tp != null) setTotalPages(Number(tp));
          } catch (e) {}
          const mapped = jsonStockist.data.map((s) => {
            let medsForStockist = medicines
              .filter((m) => medicineReferencesStockist(m, s._id))
              .map((m) => medicineDisplayName(m))
              .filter(Boolean);

            // Fallback: attempt name-based matching if id-based produced no results
            if (
              (!medsForStockist || medsForStockist.length === 0) &&
              medicines.length > 0
            ) {
              const stockistNames = new Set(
                (s.Medicines || s.medicines || s.items || []).map((x) =>
                  String(x).toLowerCase()
                )
              );
              const fallback = medicines
                .filter((m) => {
                  const name = medicineDisplayName(m) || "";
                  if (!name) return false;
                  if (nameMatchesStockistItems(name, s)) return true;
                  const lname = name.toLowerCase();
                  for (const n of stockistNames) {
                    if (!n) continue;
                    if (n.includes(lname) || lname.includes(n)) return true;
                  }
                  return false;
                })
                .map((m) => medicineDisplayName(m))
                .filter(Boolean);
              if (fallback.length > 0) medsForStockist = fallback;
            }

            const companyIds = new Set(
              medicines
                .filter((m) =>
                  Array.isArray(m.stockists)
                    ? m.stockists.some((st) =>
                        String(st.stockist || st).includes(String(s._id))
                      )
                    : false
                )
                .map((m) =>
                  m.company && (m.company._id || m.company)
                    ? String(m.company._id || m.company)
                    : null
                )
                .filter(Boolean)
            );

            // Companies that are related via medicines/companyIds
            let companiesForStockist = companies
              .filter((c) => companyIds.has(String(c._id)))
              .map((c) => (c.name ? c.name : c.shortName || ""))
              .filter(Boolean);

            // deep scan a company object for any occurrence of the stockist id
            const deepScanCompanyReferences = (obj, sid) => {
              if (!obj) return false;
              const target = String(sid);
              const seen = new Set();

              const walk = (value) => {
                if (value == null) return false;
                if (seen.has(value)) return false;
                if (typeof value === "string" || typeof value === "number") {
                  return String(value) === target;
                }
                if (Array.isArray(value)) {
                  for (const item of value) if (walk(item)) return true;
                  return false;
                }
                if (typeof value === "object") {
                  if (seen.has(value)) return false;
                  seen.add(value);
                  for (const k of Object.keys(value))
                    if (walk(value[k])) return true;
                  return false;
                }
                return false;
              };

              return walk(obj);
            };

            const reverseCompanies = companies
              .filter((c) => deepScanCompanyReferences(c, s._id))
              .map((c) => (c.name ? c.name : c.shortName || ""))
              .filter(Boolean);

            companiesForStockist = Array.from(
              new Set([...companiesForStockist, ...reverseCompanies])
            );

            // Also derive company ids that the stockist advertises (s.companies may contain ids or objects)
            const companyIdsFromStockist = new Set(
              (s.companies || s.items || [])
                .map((c) => {
                  if (!c) return null;
                  if (typeof c === "string") return String(c);
                  if (c._id) return String(c._id);
                  if (c.id) return String(c.id);
                  return null;
                })
                .filter(Boolean)
            );

            if (
              (!medsForStockist || medsForStockist.length === 0) &&
              companyIdsFromStockist.size > 0
            ) {
              const byCompany = medicines
                .filter((m) => {
                  const comp = m.company && (m.company._id || m.company);
                  return comp && companyIdsFromStockist.has(String(comp));
                })
                .map((m) => medicineDisplayName(m))
                .filter(Boolean);
              if (byCompany.length > 0)
                medsForStockist = [
                  ...new Set([...(medsForStockist || []), ...byCompany]),
                ];
            }

            const explicitItems = (
              Array.isArray(s.companies) ? s.companies : []
            )
              .map((c) => {
                if (typeof c === "string") {
                  const found = companies.find(
                    (co) => String(co._id) === c || co.id === c
                  );
                  return found ? found.name || found.shortName || c : c;
                }
                if (c && (c.name || c.shortName)) return c.name || c.shortName;
                return "";
              })
              .filter(Boolean);

            const items = Array.from(
              new Set([
                ...(explicitItems || []),
                ...(companiesForStockist || []),
              ])
            );

            // Build medicines list for the stockist.
            // If the stockist provides a list of medicines by id/object, try to
            // resolve them against the fetched medicines array so we show names.
            let meds = [];
            if (Array.isArray(s.medicines) && s.medicines.length > 0) {
              meds = s.medicines
                .map((m) => {
                  // string names are fine
                  if (typeof m === "string") return m;
                  // object with name fields
                  if (m && (m.name || m.brandName))
                    return m.name || m.brandName;
                  // could be an id or an object with _id/id — try to resolve from fetched medicines
                  try {
                    const candidateId = m && (m._id || m.id || m);
                    if (candidateId && medicines && medicines.length > 0) {
                      const found = medicines.find(
                        (md) =>
                          String(md._id) === String(candidateId) ||
                          String(md._id) ===
                            String(
                              candidateId._id || candidateId.id || candidateId
                            )
                      );
                      if (found) return medicineDisplayName(found);
                    }
                  } catch (e) {
                    // ignore resolution errors and fallthrough to empty string
                  }
                  return "";
                })
                .filter(Boolean);
            } else {
              // fallback to previously computed medsForStockist (already names)
              meds = (medsForStockist || []).slice();
            }

            return {
              _id: s._id,
              title: s.name,
              phone: s.phone,
              address: s.address
                ? `${s.address.street || ""}${
                    s.address.city ? ", " + s.address.city : ""
                  }`
                : "",
              image: (s.logo && s.logo.url) || null,
              items,
              companyIds: companyIdsByName,
              Medicines: meds,
            };
          });

          // loaded stockists -> mapped.length
          setSectionData(mapped);

          // if backend returned an empty array for a page > 1, step back one page
          if (jsonStockist.data.length === 0 && page > 1) {
            setPage((p) => Math.max(1, p - 1));
          }

          // compute unmatched medicines (those that don't match any stockist)
          try {
            const matchesStockist = (m, s) => {
              const name = medicineDisplayName(m) || "";
              // id-based
              if (medicineReferencesStockist(m, s._id)) return true;
              // stronger name-based
              if (nameMatchesStockistItems(name, s)) return true;
              // simple substring check against stockist medicines/items
              const stockistNames = new Set(
                (s.Medicines || s.medicines || s.items || []).map((x) =>
                  String(x).toLowerCase()
                )
              );
              const lname = name.toLowerCase();
              for (const n of stockistNames) {
                if (!n) continue;
                if (n.includes(lname) || lname.includes(n)) return true;
              }
              return false;
            };

            const unmatched = (medicines || []).filter((m) => {
              // if no stockist matches this medicine, include in unmatched
              for (const s of jsonStockist.data) {
                if (matchesStockist(m, s)) return false; // matched
              }
              return true; // unmatched by any stockist
            });

            // attempt auto-assignment for unmatched meds using token overlap
            const autoAssigned = [];
            const remaining = [];
            const THRESHOLD = 1; // minimal overlapping tokens to consider
            for (const m of unmatched) {
              let bestScore = 0;
              let bestStockistIndex = -1;
              jsonStockist.data.forEach((s, idx) => {
                const score = tokenOverlapScore(
                  medicineDisplayName(m) || "",
                  s
                );
                if (score > bestScore) {
                  bestScore = score;
                  bestStockistIndex = idx;
                }
              });
              if (bestScore >= THRESHOLD && bestStockistIndex >= 0) {
                autoAssigned.push({
                  medicine: medicineDisplayName(m),
                  stockistIndex: bestStockistIndex,
                  score: bestScore,
                });
              } else {
                remaining.push(m);
              }
            }

            // inject auto-assigned medicines into mapped stockists (client-side only)
            for (const a of autoAssigned) {
              const sIndex = a.stockistIndex;
              if (mapped[sIndex]) {
                mapped[sIndex].Medicines = mapped[sIndex].Medicines || [];
                if (!mapped[sIndex].Medicines.includes(a.medicine))
                  mapped[sIndex].Medicines.push(a.medicine);
              }
            }

            setUnmatchedMedicines(remaining.slice(0, 50)); // store a trimmed list
          } catch (e) {
            // ignore unmatched computation errors in production UI
          }
        }
      } catch (err) {
        // failed to load stockists (errors are intentionally silent in UI)
      } finally {
        setPageLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [location && location.key, page]);

  // check admin from localStorage
  useEffect(() => {
    try {
      const userStr = localStorage.getItem("user");
      if (!userStr) return;
      const user = JSON.parse(userStr);
      setIsAdmin(user && user.role === "admin");
    } catch (err) {
      // ignore storage parse errors silently
    }
  }, []);

  const generateHealthColor = (index) => {
    const colors = [
      ["#06B6D4", "#0891B2"], // cyan - primary health color
      ["#10B981", "#059669"], // emerald - wellness
      ["#8B5CF6", "#7C3AED"], // violet - medical
      ["#F59E0B", "#D97706"], // amber - care
      ["#EF4444", "#DC2626"], // red - emergency
      ["#3B82F6", "#2563EB"], // blue - trust
      ["#EC4899", "#DB2777"], // pink - community
    ];
    return colors[index % colors.length];
  };

  const makePhoneCall = (phoneNumber) => {
    if (!phoneNumber) return;
    window.location.href = `tel:${phoneNumber}`;
  };

  const getHealthIcon = (item) => {
    // Map common business categories to health-related icons
    const healthIcons = {
      // Medicine categories
      cardiovascular: "❤",
      diabetes: "🩺",
      pain: "💊",
      mental: "🧠",
      pediatric: "👶",
      emergency: "🚨",
      chronic: "⚕",
      preventive: "🛡",
      oncology: "🎗",
      respiratory: "🫁",
      dermatology: "🧴",
      orthopedic: "🦴",
      gastro: "🫄",
      neurological: "🧠",
      pharmacy: "💊",
      hospital: "🏥",
      clinic: "🏥",
      medical: "⚕",
      health: "🩺",
      care: "💊",
      medicine: "💉",
      drug: "💊",
      pharma: "💊",
      therapeutic: "🩹",
      surgical: "🔬",
      diagnostic: "🔬",
      laboratory: "🧪",
      radiology: "📷",
      nutrition: "🍎",
      wellness: "🌱",
      fitness: "💪",
      rehabilitation: "🏃‍♂",
    };

    const itemLower = String(item).toLowerCase();
    for (const [key, icon] of Object.entries(healthIcons)) {
      if (itemLower.includes(key)) {
        return icon;
      }
    }
    return "💊"; // default health icon
  };

  // ----- Render helpers -----
  const ListHeader = () => (
    <div className="px-6 lg:px-8 pt-8 pb-6 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg">
            <span className="text-2xl">🏥</span>
          </div>
          <div>
            <span className="text-slate-700 text-lg font-semibold">
              Your Stockists
            </span>
            <div className="text-sm text-slate-500">
              Trusted Healthcare Network
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center shadow-md">
            <span className="text-white text-lg">❤</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-white/70 backdrop-blur-sm flex items-center justify-center shadow-md border border-white/50">
            <span className="text-slate-600 text-lg">♡</span>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 rounded-3xl p-8 lg:p-10 mb-8 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/10 rounded-full blur-lg"></div>
        <div className="relative flex items-center justify-between">
          <div>
            <h1 className="text-white text-2xl lg:text-3xl font-bold mb-3">
              Find Your Medical Partners
            </h1>
            <p className="text-cyan-100 text-base leading-relaxed">
              Connect with trusted healthcare suppliers & stockists
            </p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 shadow-lg"></div>
                <span className="text-white/90 text-sm">24/7 Support</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-yellow-400 shadow-lg"></div>
                <span className="text-white/90 text-sm">Verified Partners</span>
              </div>
            </div>
          </div>
          <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white/95 flex items-center justify-center shadow-lg">
            <MedicineIcon className="w-14 h-14 lg:w-16 lg:h-16" />
          </div>
        </div>
      </div>

      {isAdmin && (
        <div className="mb-8">
          <button
            onClick={() => navigation.navigate("/adminpanel")}
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white text-sm font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
          >
            Admin Panel
          </button>
        </div>
      )}

      <div className="mb-8">
      </div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-2xl font-bold text-slate-800">
            Medical Suppliers
          </div>
          <div className="text-base text-slate-600 mt-1">
            {sectionData.length} trusted stockist
            {sectionData.length !== 1 ? "s" : ""} available
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl px-5 py-3 shadow-lg">
          <span className="text-white text-lg font-bold">
            {sectionData.length}
          </span>
        </div>
      </div>
    </div>
  );

  const renderCard = (section, index) => {
    const [c1, c2] = generateHealthColor(index);
    return (
      <article
        key={section._id || index}
        className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-6 mx-2 lg:mx-0 lg:mb-0 flex flex-col justify-between h-full transform hover:-translate-y-1 lg:hover:scale-[1.02] hover:shadow-2xl transition-all duration-300 backdrop-blur-sm"
        onClick={() => {
          setShowAllMedicines(false);
          setDetail({ section, index });
        }}
        role="button"
      >
        {section.image ? (
          <div className="relative h-52 w-full">
            <img
              src={section.image}
              alt={section.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-gray-900/20 to-transparent" />
          </div>
        ) : (
          <div
            className="relative h-52 w-full flex items-center justify-center p-4 rounded-b-2xl"
            style={{
              background: `linear-gradient(135deg, ${c1 || "#00C4B3"}, ${
                c2 || "#007BFF"
              })`,
            }}
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                background: `linear-gradient(135deg, ${c1 || "#00C4B3"}, ${
                  c2 || "#007BFF"
                })`,
                filter: "blur(30px)",
              }}
            ></div>
            <div className="relative z-10 text-6xl font-extrabold font-poppins text-white drop-shadow-lg opacity-90">
              {section.title?.charAt(0)}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
            <div className="absolute bottom-4 left-4 w-10 h-10 bg-white/10 rounded-full blur-xl"></div>
          </div>
        )}

        <div className="p-8 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-poppins font-bold text-gray-800 mb-4 tracking-tight">
              {section.title}
            </h3>

            {/* Phone Number */}
            <div className="flex items-start gap-4 text-base font-inter text-gray-700 mb-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shadow-sm">
                <Phone className="text-base" />
              </div>
              <div className="flex-1 font-medium pt-0.5">
                {section.phone || "N/A"}
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4 text-base font-inter text-gray-700 mb-6">
              <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 shadow-sm">
                <MapPin className="text-base" />
              </div>
              <div className="flex-1 font-medium pt-0.5">
                {section.address || "N/A"}
              </div>
            </div>

            {/* Company Items / Services */}
            <div className="mb-6">
              <div className="text-base font-poppins text-gray-700 font-semibold mb-3">
                Company
              </div>
              <div className="flex flex-wrap gap-3">
                {section.items.slice(0, 2).map((it, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-teal-50 rounded-full px-4 py-2 border border-blue-100 shadow-sm"
                  >
                    <span className="text-base text-blue-600">
                      {getHealthIcon(it)}
                    </span>
                    <span className="text-gray-700 text-sm font-medium font-inter">
                      {it}
                    </span>
                  </div>
                ))}
                {section.items.length > 2 && (
                  <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 text-xs font-semibold text-gray-600">
                    +{section.items.length - 2} more
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            <div className="text-sm font-medium text-slate-500">
              View Details
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowAllMedicines(false);
                setDetail({ section, index });
              }}
              className="p-2 rounded-full hover:bg-slate-100 transition-colors group"
              aria-label="View Details"
            >
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shadow-sm group-hover:scale-110 transition-transform duration-200">
                <Eye className="text-lg" />
              </div>
            </button>
          </div>
        </div>
      </article>
    );
  };

  const renderMainView = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ListHeader />

        <div className="pb-40 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">{sectionData.map((s, i) => renderCard(s, i))}</div>
      </div>

      {/* --- Pagination controls (bottom) placed after cards --- */}
      <div className="px-6 py-6  -mt-40 flex justify-center items-center">
        {/* Prev button - gradient pill */}
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page <= 1 || pageLoading}
          className={
            (page <= 1 || pageLoading)
              ? "flex items-center  px-4 py-2 rounded-full mr-4 border-0 bg-gray-100 text-gray-400 cursor-not-allowed shadow-none"
              : "flex items-center px-4 py-2 rounded-full mr-4 border-0 bg-gradient-to-br from-cyan-500 to-blue-500 text-white font-bold shadow-xl hover:from-cyan-600 hover:to-blue-600 transform hover:-translate-y-0.5 transition-all"
          }
        >
          <ChevronLeft className={
            (page <= 1 || pageLoading) ? "w-5 h-5 text-gray-400" : "w-5 h-5 text-white"
          } />
          <span className="text-sm">Prev</span>
        </button>

        {/* Page indicator - white pill */}
        <div className="px-4 py-2 rounded-full bg-white text-cyan-700 font-semibold shadow-sm border border-cyan-50 flex items-center">
          <span className="text-sm">Page {page}{totalPages ? ` of ${totalPages}` : ""}</span>
        </div>

        {/* Next button - gradient pill */}
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={pageLoading || (totalPages != null && page >= totalPages)}
          className={
            (pageLoading || (totalPages != null && page >= totalPages))
              ? "flex items-center  px-4 py-2 rounded-full ml-4 border-0 bg-gray-100 text-gray-400 cursor-not-allowed shadow-none"
              : "flex items-center  px-4 py-2 rounded-full ml-4 border-0 bg-gradient-to-br from-cyan-500 to-blue-500 text-white font-bold shadow-xl hover:from-cyan-600 hover:to-blue-600 transform hover:-translate-y-0.5 transition-all"
          }
        >
          <span className="text-sm">Next</span>
          <ChevronRight className={
            (pageLoading || (totalPages != null && page >= totalPages)) ? "w-5 h-5 text-gray-400" : "w-5 h-5 text-white"
          } />
        </button>
      </div>

      <div className="h-40"></div>

      
    </div>
  );

  const closeDetail = () => {
    setExpandedCompany(null);
    setShowAllMedicines(false);
    setDetail(null);
  };

  const renderDetailView = (currentSection, idx) => {
    if (!currentSection) return null;
    const [color1, color2] = generateHealthColor(idx || 0);

    return (
      <div className="min-h-screen bg-slate-50 font-sans lg:flex lg:items-center lg:justify-center lg:p-8">
        <div className="w-full lg:max-w-3xl lg:bg-white lg:rounded-3xl lg:shadow-2xl lg:border lg:border-slate-200 lg:overflow-hidden">
          {/* --- Sticky Header --- */}
          <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-slate-200">
            <div className="px-4 lg:px-6 py-3.5">
              <div className="flex items-center gap-3">
                {/* Close Button */}
                <button
                  onClick={closeDetail}
                  className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5 text-slate-800" />
                </button>

                {/* Title */}
                <div className="flex-1 text-center mr-9">
                  <div className="text-lg font-bold text-slate-800">
                    {currentSection.title}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* --- Main Content Body --- */}
          <div className="p-4 sm:p-6 lg:p-8 space-y-6 pb-32 lg:pb-8">
            {/* --- Supplier Info Card & Call Action (Side-by-Side Flex on Desktop) --- */}
            <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-5 lg:p-6 lg:flex lg:items-center lg:justify-between lg:gap-6">
              <div className="flex items-start gap-4 flex-1">
                <div className="relative shrink-0">
                  {currentSection.image ? (
                    <img
                      src={currentSection.image}
                      alt={currentSection.title}
                      className="w-20 h-20 lg:w-24 lg:h-24 object-cover rounded-xl shadow-sm"
                    />
                  ) : (
                    <div
                      className="w-20 h-20 lg:w-24 lg:h-24 rounded-xl flex items-center justify-center shadow-sm"
                      style={{
                        background: `linear-gradient(135deg, ${color1}, ${color2})`,
                      }}
                    >
                      <span className="text-3xl lg:text-4xl font-bold text-white">
                        {currentSection.title?.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center border-2 border-white">
                    <span className="text-white text-xs">✓</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h1 className="text-xl lg:text-2xl font-bold text-slate-800 mb-1">
                    {currentSection.title}
                  </h1>
                  <p className="text-slate-500 text-sm mb-2">
                    {currentSection.address}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-orange-100 text-orange-600 rounded-full px-2.5 py-0.5 text-xs font-semibold">
                      <span>⭐</span>
                      <span>4.8</span>
                    </div>
                    <div className="text-slate-400 text-sm">(209 Reviews)</div>
                  </div>
                </div>
              </div>

              {/* Call Button on Desktop: auto width, fixed padding, cleanly aligned */}
              <div className="mt-4 lg:mt-0 shrink-0">
                <button
                  onClick={() => makePhoneCall(currentSection.phone)}
                  className="w-full lg:w-auto bg-cyan-500 text-white px-8 py-3.5 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 hover:bg-cyan-600 transform hover:-translate-y-0.5 transition-all"
                >
                  <span className="text-xl">📞</span>
                  <span>Call Now</span>
                </button>
              </div>
            </div>

            {detail?.filter !== "medicine" && (
              <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-5 lg:p-6">
                <h3 className="text-lg font-bold text-slate-800 mb-4">
                  Partner Companies
                </h3>
                {currentSection.items && currentSection.items.length > 0 ? (
                  <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
                    {currentSection.items.map((item) => {
                      const expanded = expandedCompany === item;
                      return (
                        <div key={item} className="min-w-0">
                          <button
                            type="button"
                            aria-expanded={expanded}
                            onClick={() => setExpandedCompany(expanded ? null : item)}
                            className="flex w-full items-center gap-4 p-3.5 text-left bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
                          >
                            <span className="w-10 h-10 rounded-lg bg-cyan-100 flex items-center justify-center shrink-0">
                              {getHealthIcon(item)}
                            </span>
                            <span className="flex-1 min-w-0 font-semibold text-slate-700">{item}</span>
                            <ChevronRight className={`w-5 h-5 text-cyan-600 shrink-0 transition-transform ${expanded ? "rotate-90" : ""}`} />
                          </button>
                          {expanded && <CompanyMedicines stockist={currentSection._id} company={item} companyIds={currentSection.companyIds} />}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 bg-slate-50 rounded-xl p-4">
                    <Info className="w-4 h-4 text-slate-500 shrink-0" />
                    <span className="text-sm font-medium text-slate-500">
                      No partner companies linked for this stockist yet.
                    </span>
                  </div>
                )}
              </div>
            )}
            {/* --- Available Medicines Section --- */}
            {!expandedCompany && detail?.filter !== "company" && currentSection.Medicines?.length > 0 && (
              <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-5 lg:p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-800">
                    Medicines In Stock
                  </h3>
                  <div className="bg-cyan-100 text-cyan-700 rounded-full px-3 py-1 text-xs font-bold">
                    {currentSection.Medicines.length} items
                  </div>
                </div>
                <div className="space-y-2 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
                  {(showAllMedicines
                    ? currentSection.Medicines
                    : currentSection.Medicines.slice(0, 6)
                  ).map((medicine, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100"
                    >
                      <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
                        <MedicineIcon size={26} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-slate-700 truncate">
                          {medicine}
                        </div>
                        <div className="text-xs text-slate-500">Available</div>
                      </div>
                    </div>
                  ))}
                  {currentSection.Medicines.length > 6 && (
                    <button
                      onClick={() => setShowAllMedicines((v) => !v)}
                      className="col-span-full w-full mt-3 p-3 bg-slate-100 rounded-xl text-slate-700 font-semibold hover:bg-slate-200 transition-all"
                    >
                      {showAllMedicines
                        ? "Show Less"
                        : `View All ${currentSection.Medicines.length} Medicines`}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderBottomNavigation = () => (
    <div className="fixed bottom-4 left-4 right-4 z-50 lg:hidden">
      <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-lg shadow-slate-300/50 border border-slate-100">
        <div className="flex justify-around py-2.5">
          <button
            onClick={() => navigation.navigate("/")}
            className="flex flex-col items-center text-cyan-600"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center mb-1">
              <span className="text-xl">🏠</span>
            </div>
            <div className="text-xs font-bold">Home</div>
          </button>
          <button
            onClick={() => navigation.navigate("/demand")}
            className="flex flex-col items-center text-slate-400 hover:text-cyan-600 transition-colors"
          >
            <div className="w-10 h-10 rounded-2xl bg-slate-100 hover:bg-gradient-to-br hover:from-cyan-100 hover:to-blue-100 flex items-center justify-center mb-1 transition-all">
              <span className="text-xl">📋</span>
            </div>
            <div className="text-xs font-medium">Demand</div>
          </button>

          <button
            className="flex flex-col items-center text-slate-400"
            onClick={() => navigation.navigate("/profile")}
          >
            <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center mb-1">
              <span className="text-xl">👤</span>
            </div>
            <div className="text-xs font-medium">Profile</div>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {!searching && renderMainView()}
      {renderBottomNavigation()}
      <div className="h-24 lg:hidden" />
      {detail && (
        <dialog
          ref={dialogRef}
          aria-label={detail.section.title}
          onCancel={closeDetail}
          className="fixed inset-0 m-0 w-full max-w-none h-dvh max-h-none overflow-y-auto overscroll-contain bg-white p-0 [overflow-wrap:anywhere]"
        >
          {renderDetailView(detail.section, detail.index)}
        </dialog>
      )}
    </div>
  );
};

export default Screen;