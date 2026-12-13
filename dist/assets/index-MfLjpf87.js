import {
  j as e,
  u as ne,
  r as a,
  M as ra,
  X as Ce,
  A as Tt,
  C as Xe,
  a as Ct,
  b as He,
  I as rt,
  P as Pe,
  c as Re,
  E as it,
  S as Rs,
  R as rs,
  T as lt,
  d as ze,
  L as Be,
  e as Ke,
  f as Qe,
  g as wt,
  H as _s,
  U as Me,
  h as Ze,
  i as la,
  k as ls,
  l as nt,
  m as Ts,
  n as _e,
  o as Ft,
  p as Et,
  q as na,
  s as Te,
  t as Ms,
  v as qt,
  B as Ds,
  w as ia,
  F as At,
  x as ss,
  y as zs,
  z as qe,
  D as oa,
  G as ns,
  J as St,
  K as Bt,
  N as Mt,
  O as xs,
  Q as us,
  V as ca,
  W as ot,
  Y as is,
  Z as Ge,
  _ as kt,
  $ as It,
  a0 as gt,
  a1 as De,
  a2 as da,
  a3 as ma,
  a4 as xa,
  a5 as ua,
  a6 as ha,
  a7 as fa,
  a8 as Ye,
  a9 as ga,
  aa as pa,
  ab as ba,
  ac as ja,
  ad as wa,
  ae as $t,
  af as Ut,
  ag as Lt,
  ah as Ve,
  ai as Na,
  aj as Os,
  ak as hs,
  al as fs,
  am as gs,
  an as Jt,
  ao as bt,
  ap as ya,
  aq as Fs,
  ar as qs,
  as as Bs,
  at as va,
  au as ka,
  av as os,
  aw as Sa,
  ax as Ca,
  ay as se,
  az as Aa,
  aA as Ia,
} from "./vendor-AZTbEhqT.js";
import { Q as Us } from "./vendor_qrcode-BqCCRlCZ.js";
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) l(i);
  new MutationObserver((i) => {
    for (const n of i)
      if (n.type === "childList")
        for (const f of n.addedNodes)
          f.tagName === "LINK" && f.rel === "modulepreload" && l(f);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(i) {
    const n = {};
    return (
      i.integrity && (n.integrity = i.integrity),
      i.referrerPolicy && (n.referrerPolicy = i.referrerPolicy),
      i.crossOrigin === "use-credentials"
        ? (n.credentials = "include")
        : i.crossOrigin === "anonymous"
          ? (n.credentials = "omit")
          : (n.credentials = "same-origin"),
      n
    );
  }
  function l(i) {
    if (i.ep) return;
    i.ep = !0;
    const n = r(i);
    fetch(i.href, n);
  }
})();
window.location.hostname === "localhost" ||
  window.location.hostname.startsWith("127.");
const Pa = (s) => (s.endsWith("/") ? s.slice(0, -1) : s),
  Ea = "https://api.medi-trap.com",
  pt = Pa(Ea),
  X = (s = "") => {
    if (!s) return `${pt}/api`;
    if (s.startsWith("/api")) return `${pt}${s}`;
    const t = s.startsWith("/") ? s : `/${s}`;
    return `${pt}/api${t}`;
  },
  $a = async () => {
    const s = localStorage.getItem("refreshToken");
    if (!s) return null;
    try {
      const t = await fetch(X("/auth/refresh"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken: s }),
      });
      if (!t.ok) return null;
      const r = await t.json().catch(() => null),
        l = r && (r.accessToken || r.token);
      if (l) {
        (localStorage.setItem("token", l),
          r.refreshToken &&
            localStorage.setItem("refreshToken", r.refreshToken));
        try {
          document.cookie = `token=${encodeURIComponent(l)}; expires=${new Date(Date.now() + 7 * 864e5).toUTCString()}; path=/`;
        } catch {}
      }
      return l || null;
    } catch {
      return null;
    }
  },
  La = () => {
    try {
      (localStorage.removeItem("token"),
        localStorage.removeItem("refreshToken"),
        localStorage.removeItem("user"),
        (document.cookie =
          "token=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/"));
    } catch {}
  },
  Ne = async (s, t = {}) => {
    var m;
    const r = X(s),
      l = localStorage.getItem("token"),
      i = {
        headers: {
          "Content-Type": "application/json",
          ...(t.headers || {}),
          ...(l ? { Authorization: `Bearer ${l}` } : {}),
        },
        ...t,
      },
      n = await fetch(r, i);
    if (n.status === 401 && !t._isRetry) {
      if (await $a()) return Ne(s, { ...t, _isRetry: !0 });
      La();
    }
    const f = await n.text(),
      p =
        (m = n.headers.get("content-type")) == null
          ? void 0
          : m.includes("application/json"),
      d = f && p ? JSON.parse(f) : f;
    if (!n.ok) {
      const j = new Error(
        (d == null ? void 0 : d.message) || `Request failed ${n.status}`,
      );
      throw ((j.status = n.status), (j.body = d), j);
    }
    return d;
  },
  We = async (s, t = {}) => {
    var x;
    const r = X(s);
    let l = null;
    try {
      l = localStorage.getItem("token") || null;
    } catch {
      l = null;
    }
    const i = t.credentials === void 0 ? "include" : t.credentials,
      n = {
        "Content-Type": "application/json",
        ...(t.headers || {}),
        ...(l ? { Authorization: `Bearer ${l}` } : {}),
      },
      f = { ...t, headers: n, credentials: i },
      p = await fetch(r, f),
      d = await p.text(),
      m =
        (x = p.headers.get("content-type")) == null
          ? void 0
          : x.includes("application/json"),
      j = d && m ? JSON.parse(d) : d;
    if (!p.ok) {
      const u = new Error(
        (j == null ? void 0 : j.message) || `Request failed ${p.status}`,
      );
      throw ((u.status = p.status), (u.body = j), u);
    }
    return j;
  },
  Js = async (s, t, r = {}) => {
    var p;
    const l = X(s),
      i = new AbortController(),
      n = r.timeout || 12e4,
      f = setTimeout(() => {
        (console.warn("⚠ postForm timeout hit for:", l),
          i.abort("Request timeout"));
      }, n);
    try {
      const d = await fetch(l, {
        method: "POST",
        body: t,
        mode: "cors",
        credentials: r.credentials || "include",
        headers: r.headers || {},
        signal: i.signal,
      });
      clearTimeout(f);
      const m = await d.text(),
        j =
          (p = d.headers.get("content-type")) == null
            ? void 0
            : p.includes("application/json"),
        x = m && j ? JSON.parse(m) : m;
      if (!d.ok) {
        const u = new Error(
          (x == null ? void 0 : x.message) || `Request failed ${d.status}`,
        );
        throw ((u.status = d.status), (u.body = x), u);
      }
      return x;
    } catch (d) {
      throw (
        clearTimeout(f),
        d.name === "AbortError" &&
          console.error(
            "🚨 Request aborted (likely timeout or mixed HTTPS):",
            l,
          ),
        d
      );
    }
  },
  jt = async (s, t, r = {}) => {
    var d;
    const l = X(s),
      i = localStorage.getItem("token"),
      n = new AbortController(),
      f = r.timeout || 6e4,
      p = setTimeout(() => {
        (console.warn("⚠ postJson timeout hit for:", l),
          n.abort("Request timeout"));
      }, f);
    try {
      const m = await fetch(l, {
        method: "POST",
        body: JSON.stringify(t),
        headers: {
          "Content-Type": "application/json",
          ...(r.headers || {}),
          ...(i ? { Authorization: `Bearer ${i}` } : {}),
        },
        mode: "cors",
        credentials: r.credentials || "include",
        signal: n.signal,
      });
      clearTimeout(p);
      const j = await m.text(),
        x =
          (d = m.headers.get("content-type")) == null
            ? void 0
            : d.includes("application/json"),
        u = j && x ? JSON.parse(j) : j;
      if (!m.ok) {
        const w = new Error(
          (u == null ? void 0 : u.message) || `Request failed ${m.status}`,
        );
        throw ((w.status = m.status), (w.body = u), w);
      }
      return u;
    } catch (m) {
      throw (
        clearTimeout(p),
        m.name === "AbortError" &&
          console.error("🚨 Request aborted (timeout or SSL issue):", l),
        m
      );
    }
  };
function Gs(s, t, r = 7, l = "/") {
  if (typeof document > "u") return;
  const i = new Date(Date.now() + r * 864e5).toUTCString();
  document.cookie = `${s}=${encodeURIComponent(t)}; expires=${i}; path=${l}`;
}
function be(s) {
  if (typeof document > "u") return null;
  const t = document.cookie.match(
    new RegExp(
      "(?:^|; )" + s.replace(/([.$?*|{}()\[\]\\\/\+^])/g, "\\$1") + "=([^;]*)",
    ),
  );
  return t ? decodeURIComponent(t[1]) : null;
}
function Ra(s, t = "/") {
  typeof document > "u" ||
    (document.cookie = `${s}=; expires=${new Date(0).toUTCString()}; path=${t}`);
}
function Dt(s, t) {
  if (!s || !t) return !1;
  try {
    const r = String(t);
    if (Array.isArray(s.stockists))
      for (const i of s.stockists) {
        const n = i && (i.stockist || i._id || i.id || i);
        if (n && String(n).includes(r)) return !0;
      }
    const l = [
      s.stockist,
      s.stockistId,
      s.seller,
      s.sellerId,
      s.vendor,
      s.vendorId,
      s.supplier,
      s.supplierId,
    ];
    for (const i of l) {
      if (!i) continue;
      const n = i && (i._id || i.id || i);
      if (String(n).includes(r)) return !0;
    }
    for (const i of Object.keys(s))
      if (/stock|seller|vendor|supplier/i.test(i)) {
        const n = s[i];
        if (!n) continue;
        const f = n && (n._id || n.id || n);
        if (String(f).includes(r)) return !0;
      }
  } catch {}
  return !1;
}
function Ie(s) {
  return (
    (s &&
      (s.name || s.brandName || s.title || s.medicineName || s.displayName)) ||
    ""
  );
}
function zt(s, t) {
  if (!s || !t) return !1;
  try {
    const r = (p) =>
        String(p || "")
          .toLowerCase()
          .replace(/[^a-z0-9\s]/g, " ")
          .replace(/\s+/g, " ")
          .trim(),
      l = r(s);
    if (!l) return !1;
    const i = new Set(),
      n = [t.Medicines, t.medicines, t.items, t.itemsList, t.companies];
    for (const p of n) if (Array.isArray(p)) for (const d of p) i.add(r(d));
    t.title && i.add(r(t.title));
    const f = l.split(" ").filter((p) => p.length > 2);
    if (f.length === 0) return !1;
    for (const p of i) {
      if (!p) continue;
      if (p.includes(l) || l.includes(p)) return !0;
      const d = p.split(" ").filter((m) => m.length > 2);
      for (const m of f) if (d.includes(m)) return !0;
    }
  } catch {}
  return !1;
}
function _a(s, t) {
  if (!s || !t) return 0;
  try {
    const r = (d) =>
        String(d || "")
          .toLowerCase()
          .replace(/[^a-z0-9\s]/g, " ")
          .replace(/\s+/g, " ")
          .trim(),
      l = r(s);
    if (!l) return 0;
    const i = new Set(l.split(" ").filter((d) => d.length > 2));
    if (i.size === 0) return 0;
    const n = new Set(),
      f = [t.Medicines, t.medicines, t.items, t.itemsList, t.companies];
    for (const d of f) if (Array.isArray(d)) for (const m of d) n.add(r(m));
    t.title && n.add(r(t.title));
    let p = 0;
    for (const d of n) {
      if (!d) continue;
      const m = new Set(d.split(" ").filter((x) => x.length > 2));
      let j = 0;
      for (const x of i) m.has(x) && j++;
      j > p && (p = j);
    }
    return p;
  } catch {
    return 0;
  }
}
function Nt({ className: s = "w-24 h-24", alt: t = "Meditrap Logo" }) {
  return e.jsx("img", {
    src: "/main-logo.png",
    alt: t,
    className: `mx-auto object-contain ${s} mb-2 ml-0 relative z-10`,
    onError: (r) => {
      r.currentTarget.src = "/final-logo.png";
    },
  });
}
const ps = [
  "from-violet-500 via-purple-500 to-fuchsia-500",
  "from-blue-500 via-cyan-500 to-teal-500",
  "from-pink-500 via-rose-500 to-red-500",
  "from-emerald-500 via-green-500 to-lime-500",
];
function Pt({ name: s, size: t = 64, online: r = !1, className: l = "" }) {
  const i = (s || "")
      .split(" ")
      .map((f) => (f ? f[0] : ""))
      .join("")
      .slice(0, 2)
      .toUpperCase(),
    n = s ? s.charCodeAt(0) % ps.length : 0;
  return e.jsxs("div", {
    className: "relative inline-block shrink-0",
    children: [
      e.jsx("div", {
        className: `flex items-center justify-center bg-gradient-to-br ${ps[n]} text-white font-bold shadow-card ring-2 ring-white ${l}`,
        style: { width: t, height: t, fontSize: t * 0.32, borderRadius: t / 3 },
        children: i || "?",
      }),
      r &&
        e.jsx("div", {
          className:
            "absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-400 border-2 border-white rounded-full",
        }),
    ],
  });
}
function ve({ size: s, className: t = "", alt: r = "Medicine", ...l }) {
  const i = s ? { width: s, height: s } : void 0;
  return e.jsx("img", {
    src: "/medicine-icon.png",
    alt: r,
    draggable: !1,
    style: i,
    className: `inline-block object-contain shrink-0 ${t}`,
    ...l,
  });
}
function Ta({ navigation: s }) {
  var $e, H;
  const t = (() => {
      try {
        return ne();
      } catch {
        return null;
      }
    })(),
    r = s || {
      navigate: (M) => {
        t ? t(M) : (window.location.href = M);
      },
      goBack: () => window.history.back(),
    },
    [l, i] = a.useState(""),
    [n, f] = a.useState([]),
    [p, d] = a.useState(!1),
    [m, j] = a.useState("company"),
    [x, u] = a.useState(!1),
    [w, v] = a.useState([]),
    [I, C] = a.useState(!1),
    [o, c] = a.useState(1),
    g = 10,
    [b, h] = a.useState(!1),
    [k, E] = a.useState(null),
    [z, _] = a.useState(!1),
    [W, K] = a.useState(!1),
    [re, ie] = a.useState(null),
    [P, N] = a.useState([]),
    [y, $] = a.useState(null),
    L = a.useRef({}),
    [A, R] = a.useState(1),
    O = a.useRef(!1);
  (a.useEffect(() => {
    const M = () => {
      O.current ||
        ((O.current = !0),
        window.requestAnimationFrame(() => {
          try {
            const U = window.scrollY || window.pageYOffset || 0,
              Y = Math.max(0.6, Math.min(1, 1 - U / 300));
            R(Y);
          } catch {}
          O.current = !1;
        }));
    };
    return (
      window.addEventListener("scroll", M, { passive: !0 }),
      () => window.removeEventListener("scroll", M)
    );
  }, []),
    a.useEffect(() => {
      let M = !0;
      return (
        (async () => {
          try {
            const [U, Y, Z] = await Promise.all([
                fetch(X("/api/stockist?limit=1000")),
                fetch(X("/api/medicine?limit=1000")),
                fetch(X("/api/company?limit=1000")),
              ]),
              [ee, he, ye] = await Promise.all([U.json(), Y.json(), Z.json()]),
              fe = (he && he.data) || [],
              st = (ye && ye.data) || [];
            if (M && ee && ee.data) {
              const Rt = ee.data.map((ke) => {
                let Oe = fe
                  .filter((J) => Dt(J, ke._id))
                  .map((J) => Ie(J))
                  .filter(Boolean);
                if ((!Oe || Oe.length === 0) && fe.length > 0) {
                  const J = new Set(
                      (ke.Medicines || ke.medicines || ke.items || []).map(
                        (B) => String(B).toLowerCase(),
                      ),
                    ),
                    ge = fe
                      .filter((B) => {
                        const me = Ie(B) || "";
                        if (!me) return !1;
                        if (zt(me, ke)) return !0;
                        const Se = me.toLowerCase();
                        for (const we of J)
                          if (we && (we.includes(Se) || Se.includes(we)))
                            return !0;
                        return !1;
                      })
                      .map((B) => Ie(B))
                      .filter(Boolean);
                  ge.length > 0 && (Oe = ge);
                }
                const je = new Set(
                    fe
                      .filter((J) =>
                        Array.isArray(J.stockists)
                          ? J.stockists.some((ge) =>
                              String(ge.stockist || ge).includes(
                                String(ke._id),
                              ),
                            )
                          : !1,
                      )
                      .map((J) =>
                        J.company && (J.company._id || J.company)
                          ? String(J.company._id || J.company)
                          : null,
                      )
                      .filter(Boolean),
                  ),
                  Fe = new Set(
                    (ke.companies || ke.items || [])
                      .map((J) =>
                        J
                          ? typeof J == "string"
                            ? String(J)
                            : J._id
                              ? String(J._id)
                              : J.id
                                ? String(J.id)
                                : null
                          : null,
                      )
                      .filter(Boolean),
                  );
                if ((!Oe || Oe.length === 0) && Fe.size > 0) {
                  const J = fe
                    .filter((ge) => {
                      const B = ge.company && (ge.company._id || ge.company);
                      return B && Fe.has(String(B));
                    })
                    .map((ge) => Ie(ge))
                    .filter(Boolean);
                  J.length > 0 && (Oe = [...new Set([...(Oe || []), ...J])]);
                }
                let Kt = st
                  .filter((J) => je.has(String(J._id)))
                  .map((J) => (J.name ? J.name : J.shortName || ""))
                  .filter(Boolean);
                const yt = (Array.isArray(ke.companies) ? ke.companies : [])
                    .map((J) => {
                      if (typeof J == "string") {
                        const ge = st.find(
                          (B) => String(B._id) === J || B.id === J,
                        );
                        return (ge && (ge.name || ge.shortName)) || J;
                      }
                      return J && (J.name || J.shortName)
                        ? J.name || J.shortName
                        : "";
                    })
                    .filter(Boolean),
                  Qt = Array.from(new Set([...(yt || []), ...(Kt || [])]));
                let vt = [];
                Array.isArray(ke.medicines) && ke.medicines.length > 0
                  ? (vt = ke.medicines
                      .map((J) => {
                        if (typeof J == "string") return J;
                        if (J && (J.name || J.brandName))
                          return J.name || J.brandName;
                        try {
                          const ge = J && (J._id || J.id || J);
                          if (ge && fe && fe.length > 0) {
                            const B = fe.find(
                              (me) =>
                                String(me._id) === String(ge) ||
                                String(me._id) ===
                                  String((ge && (ge._id || ge.id)) || ge),
                            );
                            if (B) return Ie(B);
                          }
                        } catch {}
                        return "";
                      })
                      .filter(Boolean))
                  : (vt = (Oe || []).slice());
                const _t = (J, ge) => {
                    if (!J) return !1;
                    const B = String(ge),
                      me = new Set(),
                      Se = (we) => {
                        if (we == null || me.has(we)) return !1;
                        if (typeof we == "string" || typeof we == "number")
                          return String(we) === B;
                        if (Array.isArray(we)) {
                          for (const Je of we) if (Se(Je)) return !0;
                          return !1;
                        }
                        if (typeof we == "object") {
                          if (me.has(we)) return !1;
                          me.add(we);
                          for (const Je of Object.keys(we))
                            if (Se(we[Je])) return !0;
                          return !1;
                        }
                        return !1;
                      };
                    return Se(J);
                  },
                  ms = st
                    .filter((J) => _t(J, ke._id))
                    .map((J) => (J.name ? J.name : J.shortName || ""))
                    .filter(Boolean);
                return {
                  _id: ke._id,
                  title: ke.name,
                  phone: ke.phone,
                  address: ke.address
                    ? `${ke.address.street || ""}${ke.address.city ? ", " + ke.address.city : ""}`
                    : "",
                  items: Qt,
                  Medicines: vt,
                };
              });
              N(Rt);
            }
          } catch (U) {
            console.warn("Nav: failed to load stockists", U);
          }
        })(),
        () => (M = !1)
      );
    }, []));
  const S = async (M = o) => {
    h(!0);
    try {
      const [U, Y, Z] = await Promise.all([
          fetch(X(`/api/stockist?page=${M}&limit=${g}`)),
          fetch(X("/api/medicine?limit=1000")),
          fetch(X("/api/company?limit=1000")),
        ]),
        [ee, he, ye] = await Promise.all([U.json(), Y.json(), Z.json()]),
        fe = (he && he.data) || [],
        st = (ye && ye.data) || [],
        Rt = (ee && ee.data) || [],
        ke = Rt.map((je) => {
          let Fe = fe
            .filter((B) => Dt(B, je._id))
            .map((B) => Ie(B))
            .filter(Boolean);
          if ((!Fe || Fe.length === 0) && fe.length > 0) {
            const B = new Set(
                (je.Medicines || je.medicines || je.items || []).map((Se) =>
                  String(Se).toLowerCase(),
                ),
              ),
              me = fe
                .filter((Se) => {
                  const we = Ie(Se) || "";
                  if (!we) return !1;
                  if (zt(we, je)) return !0;
                  const Je = we.toLowerCase();
                  for (const Le of B)
                    if (Le && (Le.includes(Je) || Je.includes(Le))) return !0;
                  return !1;
                })
                .map((Se) => Ie(Se))
                .filter(Boolean);
            me.length > 0 && (Fe = me);
          }
          const Kt = new Set(
            fe
              .filter((B) =>
                Array.isArray(B.stockists)
                  ? B.stockists.some((me) =>
                      String(me.stockist || me).includes(String(je._id)),
                    )
                  : !1,
              )
              .map((B) =>
                B.company && (B.company._id || B.company)
                  ? String(B.company._id || B.company)
                  : null,
              )
              .filter(Boolean),
          );
          let yt = st
            .filter((B) => Kt.has(String(B._id)))
            .map((B) => (B.name ? B.name : B.shortName || ""))
            .filter(Boolean);
          const Qt = (B, me) => {
              if (!B) return !1;
              const Se = String(me),
                we = new Set(),
                Je = (Le) => {
                  if (Le == null || we.has(Le)) return !1;
                  if (typeof Le == "string" || typeof Le == "number")
                    return String(Le) === Se;
                  if (Array.isArray(Le)) {
                    for (const Zt of Le) if (Je(Zt)) return !0;
                    return !1;
                  }
                  if (typeof Le == "object") {
                    if (we.has(Le)) return !1;
                    we.add(Le);
                    for (const Zt of Object.keys(Le)) if (Je(Le[Zt])) return !0;
                    return !1;
                  }
                  return !1;
                };
              return Je(B);
            },
            vt = st
              .filter((B) => Qt(B, je._id))
              .map((B) => (B.name ? B.name : B.shortName || ""))
              .filter(Boolean);
          yt = Array.from(new Set([...yt, ...vt]));
          const _t = new Set(
            (je.companies || je.items || [])
              .map((B) =>
                B
                  ? typeof B == "string"
                    ? String(B)
                    : B._id
                      ? String(B._id)
                      : B.id
                        ? String(B.id)
                        : null
                  : null,
              )
              .filter(Boolean),
          );
          if ((!Fe || Fe.length === 0) && _t.size > 0) {
            const B = fe
              .filter((me) => {
                const Se = me.company && (me.company._id || me.company);
                return Se && _t.has(String(Se));
              })
              .map((me) => Ie(me))
              .filter(Boolean);
            B.length > 0 && (Fe = [...new Set([...(Fe || []), ...B])]);
          }
          const ms = (Array.isArray(je.companies) ? je.companies : [])
              .map((B) => {
                if (typeof B == "string") {
                  const me = st.find(
                    (Se) => String(Se._id) === B || Se.id === B,
                  );
                  return (me && (me.name || me.shortName)) || B;
                }
                return B && (B.name || B.shortName)
                  ? B.name || B.shortName
                  : "";
              })
              .filter(Boolean),
            J = Array.from(new Set([...(ms || []), ...(yt || [])]));
          let ge = [];
          return (
            Array.isArray(je.medicines) && je.medicines.length > 0
              ? (ge = je.medicines
                  .map((B) => {
                    if (typeof B == "string") return B;
                    if (B && (B.name || B.brandName))
                      return B.name || B.brandName;
                    try {
                      const me = B && (B._id || B.id || B);
                      if (me && fe && fe.length > 0) {
                        const Se = fe.find(
                          (we) =>
                            String(we._id) === String(me) ||
                            String(we._id) === String(me._id || me.id || me),
                        );
                        if (Se) return Ie(Se);
                      }
                    } catch {}
                    return "";
                  })
                  .filter(Boolean))
              : (ge = (Fe || []).slice()),
            {
              _id: je._id,
              title: je.name,
              phone: je.phone,
              address: je.address
                ? `${je.address.street || ""}${je.address.city ? ", " + je.address.city : ""}`
                : "",
              image: (je.logo && je.logo.url) || null,
              items: J,
              Medicines: ge,
            }
          );
        });
      v(ke);
      const Oe =
        ee.totalPages ||
        ee.pages ||
        (ee.totalStockists && Math.ceil(ee.totalStockists / g));
      (Oe != null ? E(Number(Oe)) : E(null),
        Rt.length === 0 && M > 1 && c((je) => Math.max(1, je - 1)));
    } catch (U) {
      console.warn("Nav: failed to fetch stockists page", U);
    } finally {
      h(!1);
    }
  };
  (a.useEffect(() => {
    m === "stockist" && I && S(o);
  }, [m, I, o]),
    a.useEffect(() => {
      const M = be("token");
      ie(M);
    }, []));
  const T = (M) => {
      if (M === "company") {
        const U = new Set(),
          Y = (Z) =>
            String(Z || "")
              .toLowerCase()
              .trim();
        return (
          P.forEach((Z) => {
            var ee;
            return (ee = Z.items) == null
              ? void 0
              : ee.forEach((he) => U.add(Y(he)));
          }),
          Array.from(U)
        );
      } else {
        if (M === "stockist") return P.map((U) => U.title);
        if (M === "medicine") {
          const U = new Set();
          return (
            P.forEach((Y) => {
              var Z;
              return (Z = Y.Medicines) == null
                ? void 0
                : Z.forEach((ee) => U.add(ee));
            }),
            Array.from(U)
          );
        }
      }
      return [];
    },
    D = (M) => {
      (j(M), i(""), v([]), C(!0), K(!1));
      const U = T(M);
      if (M === "stockist") (v([]), c(1), C(!0));
      else if (M === "company") {
        const Y = [],
          Z = (ee) =>
            String(ee || "")
              .toLowerCase()
              .trim();
        (U.forEach((ee) => {
          const he = P.filter((ye) =>
            (ye.items || []).some((fe) => Z(fe) === ee),
          );
          Y.push(...he);
        }),
          v([...new Set(Y)]));
      } else if (M === "medicine") {
        const Y = [];
        (U.forEach((Z) => {
          const ee = P.filter((he) => he.Medicines && he.Medicines.includes(Z));
          Y.push(...ee);
        }),
          v([...new Set(Y)]));
      }
    };
  a.useEffect(() => {
    const M = l.trim().toLowerCase(),
      U = new Set();
    if (M)
      m === "stockist"
        ? P.forEach((Z) => {
            String(Z.title || "")
              .toLowerCase()
              .includes(M) && U.add(Z.title);
          })
        : m === "medicine"
          ? P.forEach((Z) =>
              (Z.Medicines || []).forEach((ee) => {
                String(ee || "")
                  .toLowerCase()
                  .includes(M) && U.add(ee);
              }),
            )
          : m === "company" &&
            P.forEach((Z) =>
              (Z.items || []).forEach((ee) => {
                const he = String(ee || "").trim();
                he && he.toLowerCase().includes(M) && U.add(he);
              }),
            );
    else {
      (f([]), d(!1));
      return;
    }
    const Y = [...U];
    if ((f(Y), d(Y.length > 0), m === "company")) {
      const Z = (ee) =>
        String(ee || "")
          .toLowerCase()
          .trim();
      if (M) {
        const ee = P.filter((he) =>
          (he.items || []).some((ye) => Z(ye).includes(M)),
        );
        (v(ee), C(!1), d(Y.length > 0), _(!1));
      }
    }
  }, [l, m, P]);
  const Q = (M) => {
      (_(!0),
        i(M),
        d(!1),
        setTimeout(() => {
          let U = [];
          if (m === "stockist") U = P.filter((Y) => Y.title === M);
          else if (m === "company") {
            const Y = (ee) =>
                String(ee || "")
                  .toLowerCase()
                  .trim(),
              Z = Y(M);
            U = P.filter((ee) => (ee.items || []).some((he) => Y(he) === Z));
          } else
            m === "medicine" &&
              (U = P.filter((Y) => Y.Medicines && Y.Medicines.includes(M)));
          (v(U), C(!1), _(!1));
        }, 300));
    },
    G = (M) => {
      if ((i(M), M === "")) {
        C(!0);
        const U = T(m);
        if (m === "stockist") v(P);
        else if (m === "company") {
          const Y = [],
            Z = (ee) =>
              String(ee || "")
                .toLowerCase()
                .trim();
          (U.forEach((ee) => {
            const he = P.filter((ye) =>
              (ye.items || []).some((fe) => Z(fe) === ee),
            );
            Y.push(...he);
          }),
            v([...new Set(Y)]));
        } else if (m === "medicine") {
          const Y = [];
          (U.forEach((Z) => {
            const ee = P.filter(
              (he) => he.Medicines && he.Medicines.includes(Z),
            );
            Y.push(...ee);
          }),
            v([...new Set(Y)]));
        }
      }
    },
    te = () => {
      (i(""), v([]), d(!1), C(!1));
    },
    ue = [
      { value: "medicine", label: "Medicine", icon: e.jsx(ve, { size: 26 }) },
      { value: "company", label: "Company", icon: "🏥" },
      { value: "stockist", label: "Supplier", icon: "⚕" },
    ],
    le = [
      { label: "Home", icon: "🏠", path: "/" },
      { label: "Saved", icon: "⭐", path: "/saved" },
      { label: "Profile", icon: "👤", path: "/profile" },
    ];
  (a.useEffect(() => D("company"), []),
    a.useEffect(() => {
      if (!P || P.length === 0 || (w && w.length > 0)) return;
      const M = T(m);
      if (m === "stockist") v(P);
      else if (m === "company") {
        const U = [],
          Y = (Z) =>
            String(Z || "")
              .toLowerCase()
              .trim();
        (M.forEach((Z) => {
          const ee = P.filter((he) =>
            (he.items || []).some((ye) => Y(ye) === Z),
          );
          U.push(...ee);
        }),
          v([...new Set(U)]));
      } else if (m === "medicine") {
        const U = [];
        (M.forEach((Y) => {
          const Z = P.filter((ee) => ee.Medicines && ee.Medicines.includes(Y));
          U.push(...Z);
        }),
          v([...new Set(U)]));
      }
      C(!0);
    }, [P]));
  const q = g,
    V = P && P.length ? Math.ceil(P.length / q) : 0,
    ae = k ?? V,
    pe =
      m === "stockist" && I && w && w.length === 0 && !b
        ? (P || []).slice((o - 1) * q, o * q)
        : w,
    F = (M) => {
      const U = {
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
        },
        Y = String(M).toLowerCase();
      for (const [Z, ee] of Object.entries(U)) if (Y.includes(Z)) return ee;
      return "💊";
    },
    oe = (M) => {
      $(y === M ? null : M);
    },
    de = (M, U) =>
      e.jsxs(
        "div",
        {
          ref: (Y) => {
            Y && M != null && M._id && (L.current[M._id] = Y);
          },
          className: `bg-white rounded-2xl shadow-lg border border-slate-100 p-4 transition-all duration-300 mb-5 ${y === M._id ? "ring-2 ring-cyan-400" : "shadow-md"}`,
          children: [
            e.jsxs("div", {
              className: "flex items-start gap-4 mb-4",
              children: [
                e.jsx(Pt, { name: M.title, size: 56 }),
                e.jsxs("div", {
                  className: "flex-1",
                  children: [
                    e.jsx("h3", {
                      className: "text-lg font-bold text-slate-800",
                      children: M.title,
                    }),
                    e.jsx("p", {
                      className: "text-sm text-slate-500",
                      children: M.address,
                    }),
                  ],
                }),
                e.jsx("button", {
                  onClick: () => {
                    try {
                      r.navigate(`/stockist/${M._id}`);
                    } catch {
                      window.location.href = `/stockist/${M._id}`;
                    }
                  },
                  className:
                    "text-cyan-500 h-8 w-8 flex items-center justify-center rounded-full hover:bg-cyan-50",
                  "aria-label": "View stockist",
                  children: e.jsx(Tt, { className: "w-4 h-4" }),
                }),
              ],
            }),
            m === "medicine" &&
              M.Medicines &&
              e.jsxs("div", {
                className: "mb-4",
                children: [
                  e.jsx("h4", {
                    className:
                      "text-xs uppercase font-semibold text-slate-500 mb-2",
                    children: "Available Medicines",
                  }),
                  e.jsx("div", {
                    className: "flex flex-wrap gap-2",
                    children: M.Medicines.map((Y, Z) => {
                      const ee = l && Y.toLowerCase().includes(l.toLowerCase());
                      return e.jsx(
                        "div",
                        {
                          className: `px-3 py-1 rounded-full text-sm font-semibold transition-all ${ee ? "bg-orange-500 text-white shadow-md" : "bg-slate-100 text-slate-700"}`,
                          children: Y,
                        },
                        Z,
                      );
                    }),
                  }),
                ],
              }),
            m === "company" &&
              M.items &&
              e.jsxs("div", {
                className: "mb-4",
                children: [
                  e.jsx("h4", {
                    className:
                      "text-xs uppercase font-semibold text-slate-500 mb-2",
                    children: "Partner Companies",
                  }),
                  e.jsx("div", {
                    className: "flex flex-wrap gap-2",
                    children: M.items.map((Y, Z) => {
                      const ee = l && Y.toLowerCase().includes(l.toLowerCase());
                      return e.jsxs(
                        "div",
                        {
                          className: `flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold transition-all ${ee ? "bg-orange-500 text-white shadow-md" : "bg-slate-100 text-slate-700"}`,
                          children: [
                            e.jsx("span", { children: F(Y) }),
                            e.jsx("span", { children: Y }),
                          ],
                        },
                        Z,
                      );
                    }),
                  }),
                ],
              }),
            m === "stockist" &&
              e.jsxs("div", {
                className: "space-y-4 mb-4",
                children: [
                  M.items &&
                    e.jsxs("div", {
                      children: [
                        e.jsx("h4", {
                          className:
                            "text-xs uppercase font-semibold text-slate-500 mb-2",
                          children: "Partner Companies",
                        }),
                        e.jsx("div", {
                          className: "flex flex-wrap gap-2",
                          children: M.items.map((Y, Z) =>
                            e.jsxs(
                              "div",
                              {
                                className:
                                  "flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold bg-slate-100 text-slate-700",
                                children: [
                                  e.jsx("span", { children: F(Y) }),
                                  e.jsx("span", { children: Y }),
                                ],
                              },
                              Z,
                            ),
                          ),
                        }),
                      ],
                    }),
                  M.Medicines &&
                    e.jsxs("div", {
                      children: [
                        e.jsx("h4", {
                          className:
                            "text-xs uppercase font-semibold text-slate-500 mb-2",
                          children: "Medicine Catalog",
                        }),
                        e.jsx("div", {
                          className: "flex flex-wrap gap-2",
                          children: M.Medicines.map((Y, Z) =>
                            e.jsx(
                              "div",
                              {
                                className:
                                  "px-3 py-1 rounded-full text-sm font-semibold bg-slate-100 text-slate-700",
                                children: Y,
                              },
                              Z,
                            ),
                          ),
                        }),
                      ],
                    }),
                ],
              }),
            e.jsxs("div", {
              className: "border-t border-slate-200 pt-3",
              children: [
                e.jsxs("div", {
                  className: "flex items-center justify-between",
                  children: [
                    e.jsxs("div", {
                      className: "flex items-center gap-2",
                      children: [
                        e.jsx("div", {
                          className:
                            "w-2 h-2 bg-green-500 rounded-full animate-pulse",
                        }),
                        e.jsx("span", {
                          className: "text-xs text-green-600 font-bold",
                          children: "Verified",
                        }),
                      ],
                    }),
                    e.jsx("button", {
                      onClick: () => oe(M._id),
                      className:
                        "bg-cyan-500 text-white font-bold text-sm px-5 py-2.5 rounded-lg shadow-md shadow-cyan-500/20 hover:bg-cyan-600 transition-all",
                      children: y === M._id ? "Hide Contact" : "Contact Now",
                    }),
                  ],
                }),
                Ae(M),
              ],
            }),
          ],
        },
        M._id || U,
      ),
    Ae = (M) =>
      y !== M._id
        ? null
        : e.jsx("div", {
            className:
              "bg-white p-4 rounded-2xl shadow-md border border-slate-100",
            children: e.jsxs("div", {
              className: "flex items-center gap-4",
              children: [
                e.jsxs("div", {
                  className: "flex-1",
                  children: [
                    e.jsx("div", {
                      className:
                        "text-xs font-bold uppercase text-slate-500 mb-1",
                      children: "Contact Details",
                    }),
                    e.jsx("h4", {
                      className: "text-lg font-bold text-slate-800",
                      children: M.title,
                    }),
                    e.jsx("p", {
                      className: "text-sm text-slate-500 mt-1",
                      children: M.address,
                    }),
                    e.jsx("p", {
                      className: "text-sm font-semibold text-cyan-600 mt-1",
                      children: M.phone,
                    }),
                  ],
                }),
                e.jsx("div", {
                  className: "flex flex-col gap-2",
                  children: e.jsx("a", {
                    href: `tel:${M.phone || ""}`,
                    className:
                      "w-12 h-12 bg-cyan-500 text-white rounded-xl font-bold text-2xl flex items-center justify-center shadow-lg shadow-cyan-500/20 hover:bg-cyan-600 transform hover:-translate-y-0.5 transition-all",
                    "aria-label": "Call",
                    children: e.jsx("span", { children: "📞" }),
                  }),
                }),
              ],
            }),
          });
  return e.jsx("div", {
    className: "bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50",
    style: { opacity: p || l ? 1 : A, transition: "opacity 300ms ease-out" },
    children: e.jsxs("div", {
      className: "max-w-4xl lg:max-w-7xl mx-auto px-6 lg:px-8",
      children: [
        e.jsxs("div", {
          className: "flex items-center justify-between py-4",
          children: [
            e.jsx(Nt, { className: "h-14 w-14" }),
            e.jsxs("nav", {
              className: "hidden lg:flex items-center gap-4",
              children: [
                e.jsxs("button", {
                  onClick: () => r.navigate("/"),
                  className:
                    "flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white hover:bg-violet-100 text-gray-800 font-bold transition-all shadow-sm hover:shadow-md",
                  children: [e.jsx("span", { children: "🏠" }), " Home"],
                }),
                e.jsxs("button", {
                  onClick: () => r.navigate("/demand"),
                  className:
                    "flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white hover:bg-violet-100 text-gray-800 font-bold transition-all shadow-sm hover:shadow-md",
                  children: [e.jsx("span", { children: "📋" }), " Demand"],
                }),
                e.jsxs("button", {
                  onClick: () => r.navigate("/profile"),
                  className:
                    "flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white hover:bg-violet-100 text-gray-800 font-bold transition-all shadow-sm hover:shadow-md",
                  children: [e.jsx("span", { children: "👤" }), " Profile"],
                }),
              ],
            }),
            e.jsx("div", {
              className: "flex items-center gap-3 lg:hidden",
              children: e.jsx("button", {
                onClick: () => u(!0),
                className:
                  "w-11 h-11 bg-white rounded-xl shadow-sm flex items-center justify-center border border-violet-100 hover:bg-violet-50 transition-colors",
                "aria-label": "open menu",
                children: e.jsx(ra, { className: "w-6 h-6 text-violet-700" }),
              }),
            }),
          ],
        }),
        x &&
          e.jsx("div", {
            className:
              "fixed inset-0 z-50 flex items-center mb-20 justify-center bg-black/60 backdrop-blur-sm",
            children: e.jsxs("div", {
              className:
                "bg-white rounded-3xl p-8 w-full max-w-md mx-4 max-h-[85vh] overflow-auto shadow-2xl border-2 border-violet-200",
              children: [
                e.jsxs("div", {
                  className: "flex justify-between items-center mb-6",
                  children: [
                    e.jsx("h2", {
                      className: "text-2xl font-black text-gray-900",
                      children: "Menu",
                    }),
                    e.jsx("button", {
                      onClick: () => u(!1),
                      className:
                        "p-3 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 hover:shadow-lg transition-all",
                      "aria-label": "close menu",
                      children: e.jsx(Ce, {
                        className: "w-5 h-5 text-gray-700",
                      }),
                    }),
                  ],
                }),
                e.jsx("nav", {
                  className: "space-y-3",
                  children: le.map((M, U) =>
                    e.jsxs(
                      "button",
                      {
                        onClick: () => {
                          (u(!1), r.navigate(M.path));
                        },
                        className:
                          "w-full text-left flex items-center gap-4 px-5 py-4 rounded-2xl bg-gradient-to-r from-violet-50 to-purple-50 hover:from-violet-100 hover:to-purple-100 border-2 border-violet-200 transition-all hover:scale-105 hover:shadow-lg",
                        children: [
                          e.jsx("span", {
                            className: "text-2xl",
                            children: M.icon,
                          }),
                          e.jsx("span", {
                            className: "font-bold text-gray-900 text-lg",
                            children: M.label,
                          }),
                        ],
                      },
                      U,
                    ),
                  ),
                }),
              ],
            }),
          }),
        e.jsxs("div", {
          className:
            "bg-white rounded-2xl p-4 sm:p-5 shadow-lg shadow-violet-200/40 border border-violet-100",
          children: [
            e.jsxs("div", {
              className: "flex flex-col sm:flex-row gap-3",
              children: [
                e.jsx("div", {
                  className: "flex-1",
                  children: e.jsxs("div", {
                    className:
                      "flex items-center gap-3 bg-slate-50 rounded-xl px-4 py-3 border border-violet-100 focus-within:border-violet-400 focus-within:bg-white transition-colors",
                    children: [
                      e.jsx("div", {
                        className:
                          "w-8 h-8 shrink-0 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 flex items-center justify-center",
                        children: e.jsx("span", {
                          className: "text-white text-sm",
                          children: "🔍",
                        }),
                      }),
                      e.jsx("input", {
                        value: l,
                        onChange: (M) => G(M.target.value),
                        onFocus: () => d(!0),
                        className:
                          "flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-500 font-semibold",
                        placeholder: `Search for ${m}...`,
                      }),
                      l &&
                        e.jsx("button", {
                          onClick: te,
                          className:
                            "p-2 rounded-xl hover:bg-violet-100 transition-all",
                          "aria-label": "clear search",
                          children: e.jsx(Ce, {
                            className: "w-4 h-4 text-gray-600",
                          }),
                        }),
                    ],
                  }),
                }),
                e.jsx("div", {
                  children: e.jsxs("button", {
                    onClick: () => K(!0),
                    className:
                      "flex w-full sm:w-auto items-center gap-2.5 bg-slate-50 px-4 py-3 rounded-xl border border-violet-100 hover:bg-violet-50 transition-colors",
                    children: [
                      e.jsx("span", {
                        className: "text-xl",
                        children:
                          ($e = ue.find((M) => M.value === m)) == null
                            ? void 0
                            : $e.icon,
                      }),
                      e.jsx("span", {
                        className: "font-bold text-gray-900",
                        children:
                          (H = ue.find((M) => M.value === m)) == null
                            ? void 0
                            : H.label,
                      }),
                      e.jsx("span", {
                        className: "ml-auto text-xs text-gray-500",
                        children: "▼",
                      }),
                    ],
                  }),
                }),
              ],
            }),
            W &&
              e.jsx("div", {
                className:
                  "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm",
                children: e.jsxs("div", {
                  className:
                    "bg-white rounded-3xl p-8 w-full max-w-md mx-4 shadow-2xl border-2 border-violet-200",
                  onClick: (M) => M.stopPropagation(),
                  children: [
                    e.jsx("h3", {
                      className:
                        "text-2xl font-black text-center mb-6 text-gray-900",
                      children: "Select Search Category",
                    }),
                    e.jsx("div", {
                      className: "space-y-3",
                      children: ue.map((M) =>
                        e.jsx(
                          "button",
                          {
                            onClick: () => D(M.value),
                            className: `w-full text-left px-6 py-5 rounded-2xl transition-all hover:scale-105 ${m === M.value ? "bg-gradient-to-r from-violet-400 to-purple-400 border-2 border-violet-500 shadow-2xl" : "bg-gradient-to-r from-violet-50 to-purple-50 hover:from-violet-100 hover:to-purple-100 border-2 border-violet-200"}`,
                            children: e.jsxs("div", {
                              className: "flex items-center gap-4",
                              children: [
                                e.jsx("span", {
                                  className: "text-2xl",
                                  children: M.icon,
                                }),
                                e.jsx("span", {
                                  className: `font-black text-lg ${m === M.value ? "text-white" : "text-gray-900"}`,
                                  children: M.label,
                                }),
                              ],
                            }),
                          },
                          M.value,
                        ),
                      ),
                    }),
                    e.jsx("div", {
                      className: "mt-8 text-center",
                      children: e.jsx("button", {
                        onClick: () => K(!1),
                        className:
                          "px-8 py-3 rounded-2xl bg-gradient-to-r from-gray-200 to-gray-300 text-gray-800 hover:from-gray-300 hover:to-gray-400 font-bold transition-all",
                        children: "Close",
                      }),
                    }),
                  ],
                }),
              }),
            p &&
              n.length > 0 &&
              e.jsxs("div", {
                className:
                  "mt-6 bg-white border-2 border-violet-200 rounded-2xl shadow-2xl max-h-96 overflow-auto",
                children: [
                  e.jsx("div", {
                    className:
                      "px-6 py-4 text-sm text-gray-600 border-b-2 border-violet-100 bg-gradient-to-r from-violet-50 to-purple-50 rounded-t-2xl font-bold",
                    children: "Click on any suggestion to see detailed results",
                  }),
                  e.jsx("div", {
                    className: "divide-y-2 divide-violet-100",
                    children: n.map((M, U) => {
                      var ee, he;
                      let Y = null,
                        Z = "";
                      if (m === "stockist") {
                        const ye = P.find((fe) => fe.title === M);
                        ((Y = ye ? ye.phone : null),
                          (Z = ye
                            ? `${((ee = ye.items) == null ? void 0 : ee.length) || 0} companies, ${((he = ye.Medicines) == null ? void 0 : he.length) || 0} medicines`
                            : ""));
                      } else if (m === "company") {
                        const ye = P.filter(
                          (fe) => fe.items && fe.items.includes(M),
                        );
                        Z = `Available at ${ye.length} supplier${ye.length > 1 ? "s" : ""}`;
                      } else if (m === "medicine") {
                        const ye = P.filter(
                          (fe) => fe.Medicines && fe.Medicines.includes(M),
                        );
                        Z = `Available at ${ye.length} supplier${ye.length > 1 ? "s" : ""}`;
                      }
                      return e.jsxs(
                        "button",
                        {
                          onClick: () => Q(M),
                          className:
                            "w-full text-left px-6 py-5 flex items-center gap-4 hover:bg-gradient-to-r hover:from-violet-50 hover:to-purple-50 transition-all",
                          children: [
                            e.jsx("div", {
                              className:
                                "w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center shadow-lg",
                              children: e.jsx("span", {
                                className: "text-white text-xl",
                                children:
                                  m === "medicine"
                                    ? e.jsx("span", {
                                        className:
                                          "inline-flex items-center justify-center w-8 h-8 rounded-full bg-white",
                                        children: e.jsx(ve, { size: 24 }),
                                      })
                                    : m === "company"
                                      ? "🏥"
                                      : "⚕",
                              }),
                            }),
                            e.jsxs("div", {
                              className: "flex-1",
                              children: [
                                e.jsx("div", {
                                  className:
                                    "font-bold text-gray-900 text-base",
                                  children: M,
                                }),
                                Z &&
                                  e.jsx("div", {
                                    className:
                                      "text-sm text-gray-600 font-semibold",
                                    children: Z,
                                  }),
                              ],
                            }),
                            Y &&
                              e.jsx("div", {
                                className: "text-sm text-gray-700 font-bold",
                                children: Y,
                              }),
                            e.jsx(Tt, {
                              className: "w-5 h-5 text-violet-600 ml-2",
                            }),
                          ],
                        },
                        U,
                      );
                    }),
                  }),
                ],
              }),
          ],
        }),
        w.length > 0 &&
          e.jsxs("div", {
            className: "mt-8",
            children: [
              z &&
                e.jsxs("div", {
                  className:
                    "flex items-center gap-4 bg-gradient-to-r from-cyan-100 to-blue-100 p-6 rounded-2xl mb-6 shadow-lg border-2 border-cyan-300",
                  children: [
                    e.jsx("div", {
                      className:
                        "animate-spin border-4 border-cyan-500 rounded-full w-8 h-8 border-t-transparent",
                    }),
                    e.jsx("div", {
                      className: "text-cyan-800 font-black text-lg",
                      children: "Loading results...",
                    }),
                  ],
                }),
              l &&
                e.jsx("div", {
                  className:
                    "bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 rounded-3xl p-8 mb-8 shadow-2xl border-2 border-violet-500",
                  children: e.jsxs("div", {
                    className:
                      "flex items-center justify-between gap-4 flex-wrap",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-center gap-5",
                        children: [
                          e.jsx("div", {
                            className:
                              "w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-xl",
                            children: e.jsx("span", {
                              className: "text-4xl",
                              children: "🔍",
                            }),
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsxs("div", {
                                className:
                                  "font-black text-white text-2xl mb-1",
                                children: ['Search Results for "', l, '"'],
                              }),
                              e.jsxs("div", {
                                className: "text-sm text-violet-100 font-bold",
                                children: [
                                  w.length,
                                  " medical supplier",
                                  w.length > 1 ? "s" : "",
                                  " found",
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsx("div", {
                        children: e.jsxs("button", {
                          onClick: () => {
                            (i(""), D(m));
                          },
                          className:
                            "px-6 py-3 bg-white text-violet-700 rounded-2xl font-black shadow-xl hover:shadow-2xl hover:scale-110 transition-all",
                          children: [
                            "Show All",
                            " ",
                            m === "stockist"
                              ? "Suppliers"
                              : m === "company"
                                ? "Companies"
                                : "Medicines",
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
              e.jsxs("div", {
                className: "mb-6",
                children: [
                  e.jsxs("div", {
                    className: "text-center mb-4",
                    children: [
                      e.jsx("h2", {
                        className:
                          "text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent",
                        children: l
                          ? `Search Results for "${l}"`
                          : m === "stockist"
                            ? "All Medical Suppliers"
                            : m === "company"
                              ? "All Healthcare Companies"
                              : "All Medicines",
                      }),
                      e.jsx("div", {
                        className: "text-sm text-gray-600 mt-3 font-semibold",
                        children: l
                          ? `Found ${w.length} result${w.length > 1 ? "s" : ""}`
                          : `Showing ${w.length} medical suppliers`,
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "flex justify-end",
                    children: e.jsx("button", {
                      onClick: te,
                      className:
                        "px-6 py-3 bg-gradient-to-r from-gray-200 to-gray-300 text-gray-800 rounded-2xl hover:from-gray-300 hover:to-gray-400 font-bold transition-all",
                      children: "Clear Results",
                    }),
                  }),
                ],
              }),
              e.jsx("div", {
                className: "grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8",
                children: pe.map((M, U) => de(M, U)),
              }),
              m === "stockist" &&
                I &&
                ae > 1 &&
                e.jsxs("div", {
                  className: "px-6 py-6 flex justify-center items-center",
                  children: [
                    e.jsxs("button", {
                      onClick: () => c((M) => Math.max(1, M - 1)),
                      disabled: o <= 1 || b,
                      className: `flex items-center gap-2 px-4 py-2 rounded-full mr-4 border-0 ${o <= 1 || b ? "bg-gray-100 text-gray-400 cursor-not-allowed shadow-none" : "bg-gradient-to-br from-cyan-500 to-blue-500 text-white font-bold shadow-xl hover:from-cyan-600 hover:to-blue-600 transform hover:-translate-y-0.5 transition-all"}`,
                      "aria-label": "Previous page",
                      children: [
                        e.jsx(Xe, {
                          className: `w-5 h-5 ${o <= 1 || b ? "text-gray-400" : "text-white"}`,
                        }),
                        e.jsx("span", {
                          className: "text-sm",
                          children: "Prev",
                        }),
                      ],
                    }),
                    e.jsx("div", {
                      className:
                        "px-3 py-2 rounded-full bg-white text-cyan-700 font-semibold shadow-sm border border-cyan-50 flex items-center",
                      children: e.jsxs("span", {
                        className: "text-sm",
                        children: ["Page ", o, ae ? ` of ${ae}` : ""],
                      }),
                    }),
                    e.jsxs("button", {
                      onClick: () => c((M) => M + 1),
                      disabled: b || (ae != null && o >= ae),
                      className: `flex items-center gap-2 px-4 py-2 rounded-full ml-4 border-0 ${b || (ae != null && o >= ae) ? "bg-gray-100 text-gray-400 cursor-not-allowed shadow-none" : "bg-gradient-to-br from-cyan-500 to-blue-500 text-white font-bold shadow-xl hover:from-cyan-600 hover:to-blue-600 transform hover:-translate-y-0.5 transition-all"}`,
                      "aria-label": "Next page",
                      children: [
                        e.jsx("span", {
                          className: "text-sm",
                          children: "Next",
                        }),
                        e.jsx(Ct, {
                          className: `w-5 h-5 ${b || (ae != null && o >= ae) ? "text-gray-400" : "text-white"}`,
                        }),
                      ],
                    }),
                  ],
                }),
            ],
          }),
        e.jsx("div", { className: "pb-12" }),
      ],
    }),
  });
}
const Ma = ({ navigation: s }) => {
  const t = (() => {
      try {
        return ne();
      } catch {
        return null;
      }
    })(),
    r = (() => {
      try {
        return He();
      } catch {
        return { key: null };
      }
    })(),
    l = s || {
      navigate: (P) => {
        t ? t(P) : (window.location.href = P);
      },
      goBack: () => window.history.back(),
    },
    [i, n] = a.useState(null),
    [f, p] = a.useState(null),
    [d, m] = a.useState(!1),
    [j, x] = a.useState([]),
    [u, w] = a.useState(1),
    [v] = a.useState(10),
    [I, C] = a.useState(null),
    [o, c] = a.useState(!1),
    [g, b] = a.useState([]);
  (a.useEffect(() => {
    let P = !0;
    return (
      (async () => {
        try {
          c(!0);
          const [N, y, $] = await Promise.all([
              fetch(X(`/api/stockist?page=${u}&limit=${v}`)),
              fetch(X("/api/medicine?limit=1000")),
              fetch(X("/api/company?limit=1000")),
            ]),
            [L, A, R] = await Promise.all([N.json(), y.json(), $.json()]),
            O = (A && A.data) || [],
            S = (R && R.data) || [];
          if (P && L && L.data) {
            try {
              const D =
                L.totalPages ||
                L.pages ||
                (L.totalStockists && Math.ceil(L.totalStockists / v));
              D != null && C(Number(D));
            } catch {}
            const T = L.data.map((D) => {
              let Q = O.filter((F) => Dt(F, D._id))
                .map((F) => Ie(F))
                .filter(Boolean);
              if ((!Q || Q.length === 0) && O.length > 0) {
                const F = new Set(
                    (D.Medicines || D.medicines || D.items || []).map((de) =>
                      String(de).toLowerCase(),
                    ),
                  ),
                  oe = O.filter((de) => {
                    const Ae = Ie(de) || "";
                    if (!Ae) return !1;
                    if (zt(Ae, D)) return !0;
                    const $e = Ae.toLowerCase();
                    for (const H of F)
                      if (H && (H.includes($e) || $e.includes(H))) return !0;
                    return !1;
                  })
                    .map((de) => Ie(de))
                    .filter(Boolean);
                oe.length > 0 && (Q = oe);
              }
              const G = new Set(
                O.filter((F) =>
                  Array.isArray(F.stockists)
                    ? F.stockists.some((oe) =>
                        String(oe.stockist || oe).includes(String(D._id)),
                      )
                    : !1,
                )
                  .map((F) =>
                    F.company && (F.company._id || F.company)
                      ? String(F.company._id || F.company)
                      : null,
                  )
                  .filter(Boolean),
              );
              let te = S.filter((F) => G.has(String(F._id)))
                .map((F) => (F.name ? F.name : F.shortName || ""))
                .filter(Boolean);
              const ue = (F, oe) => {
                  if (!F) return !1;
                  const de = String(oe),
                    Ae = new Set(),
                    $e = (H) => {
                      if (H == null || Ae.has(H)) return !1;
                      if (typeof H == "string" || typeof H == "number")
                        return String(H) === de;
                      if (Array.isArray(H)) {
                        for (const M of H) if ($e(M)) return !0;
                        return !1;
                      }
                      if (typeof H == "object") {
                        if (Ae.has(H)) return !1;
                        Ae.add(H);
                        for (const M of Object.keys(H)) if ($e(H[M])) return !0;
                        return !1;
                      }
                      return !1;
                    };
                  return $e(F);
                },
                le = S.filter((F) => ue(F, D._id))
                  .map((F) => (F.name ? F.name : F.shortName || ""))
                  .filter(Boolean);
              te = Array.from(new Set([...te, ...le]));
              const q = new Set(
                (D.companies || D.items || [])
                  .map((F) =>
                    F
                      ? typeof F == "string"
                        ? String(F)
                        : F._id
                          ? String(F._id)
                          : F.id
                            ? String(F.id)
                            : null
                      : null,
                  )
                  .filter(Boolean),
              );
              if ((!Q || Q.length === 0) && q.size > 0) {
                const F = O.filter((oe) => {
                  const de = oe.company && (oe.company._id || oe.company);
                  return de && q.has(String(de));
                })
                  .map((oe) => Ie(oe))
                  .filter(Boolean);
                F.length > 0 && (Q = [...new Set([...(Q || []), ...F])]);
              }
              const V = (Array.isArray(D.companies) ? D.companies : [])
                  .map((F) => {
                    if (typeof F == "string") {
                      const oe = S.find(
                        (de) => String(de._id) === F || de.id === F,
                      );
                      return (oe && (oe.name || oe.shortName)) || F;
                    }
                    return F && (F.name || F.shortName)
                      ? F.name || F.shortName
                      : "";
                  })
                  .filter(Boolean),
                ae = Array.from(new Set([...(V || []), ...(te || [])]));
              let pe = [];
              return (
                Array.isArray(D.medicines) && D.medicines.length > 0
                  ? (pe = D.medicines
                      .map((F) => {
                        if (typeof F == "string") return F;
                        if (F && (F.name || F.brandName))
                          return F.name || F.brandName;
                        try {
                          const oe = F && (F._id || F.id || F);
                          if (oe && O && O.length > 0) {
                            const de = O.find(
                              (Ae) =>
                                String(Ae._id) === String(oe) ||
                                String(Ae._id) ===
                                  String(oe._id || oe.id || oe),
                            );
                            if (de) return Ie(de);
                          }
                        } catch {}
                        return "";
                      })
                      .filter(Boolean))
                  : (pe = (Q || []).slice()),
                {
                  _id: D._id,
                  title: D.name,
                  phone: D.phone,
                  address: D.address
                    ? `${D.address.street || ""}${D.address.city ? ", " + D.address.city : ""}`
                    : "",
                  image: (D.logo && D.logo.url) || null,
                  items: ae,
                  Medicines: pe,
                }
              );
            });
            (x(T),
              L.data.length === 0 && u > 1 && w((D) => Math.max(1, D - 1)));
            try {
              const D = (le, q) => {
                  const V = Ie(le) || "";
                  if (Dt(le, q._id) || zt(V, q)) return !0;
                  const ae = new Set(
                      (q.Medicines || q.medicines || q.items || []).map((F) =>
                        String(F).toLowerCase(),
                      ),
                    ),
                    pe = V.toLowerCase();
                  for (const F of ae)
                    if (F && (F.includes(pe) || pe.includes(F))) return !0;
                  return !1;
                },
                Q = (O || []).filter((le) => {
                  for (const q of L.data) if (D(le, q)) return !1;
                  return !0;
                }),
                G = [],
                te = [],
                ue = 1;
              for (const le of Q) {
                let q = 0,
                  V = -1;
                (L.data.forEach((ae, pe) => {
                  const F = _a(Ie(le) || "", ae);
                  F > q && ((q = F), (V = pe));
                }),
                  q >= ue && V >= 0
                    ? G.push({ medicine: Ie(le), stockistIndex: V, score: q })
                    : te.push(le));
              }
              for (const le of G) {
                const q = le.stockistIndex;
                T[q] &&
                  ((T[q].Medicines = T[q].Medicines || []),
                  T[q].Medicines.includes(le.medicine) ||
                    T[q].Medicines.push(le.medicine));
              }
              b(te.slice(0, 50));
            } catch {}
          }
        } catch {
        } finally {
          c(!1);
        }
      })(),
      () => {
        P = !1;
      }
    );
  }, [r && r.key, u]),
    a.useEffect(() => {
      try {
        const P = localStorage.getItem("user");
        if (!P) return;
        const N = JSON.parse(P);
        m(N && N.role === "admin");
      } catch {}
    }, []));
  const h = (P) => {
      const N = [
        ["#06B6D4", "#0891B2"],
        ["#10B981", "#059669"],
        ["#8B5CF6", "#7C3AED"],
        ["#F59E0B", "#D97706"],
        ["#EF4444", "#DC2626"],
        ["#3B82F6", "#2563EB"],
        ["#EC4899", "#DB2777"],
      ];
      return N[P % N.length];
    },
    k = (P) => {
      P && (window.location.href = `tel:${P}`);
    },
    E = (P) => {
      const N = {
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
        },
        y = String(P).toLowerCase();
      for (const [$, L] of Object.entries(N)) if (y.includes($)) return L;
      return "💊";
    },
    z = () =>
      e.jsxs("div", {
        className:
          "px-6 lg:px-8 pt-8 pb-6 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 max-w-7xl mx-auto",
        children: [
          e.jsxs("div", {
            className: "flex items-center justify-between mb-8",
            children: [
              e.jsxs("div", {
                className: "flex items-center gap-4",
                children: [
                  e.jsx("div", {
                    className:
                      "w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg",
                    children: e.jsx("span", {
                      className: "text-2xl",
                      children: "🏥",
                    }),
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("span", {
                        className: "text-slate-700 text-lg font-semibold",
                        children: "Your Stockists",
                      }),
                      e.jsx("div", {
                        className: "text-sm text-slate-500",
                        children: "Trusted Healthcare Network",
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "flex gap-3",
                children: [
                  e.jsx("div", {
                    className:
                      "w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center shadow-md",
                    children: e.jsx("span", {
                      className: "text-white text-lg",
                      children: "❤",
                    }),
                  }),
                  e.jsx("div", {
                    className:
                      "w-10 h-10 rounded-xl bg-white/70 backdrop-blur-sm flex items-center justify-center shadow-md border border-white/50",
                    children: e.jsx("span", {
                      className: "text-slate-600 text-lg",
                      children: "♡",
                    }),
                  }),
                ],
              }),
            ],
          }),
          e.jsxs("div", {
            className:
              "bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 rounded-3xl p-8 lg:p-10 mb-8 shadow-2xl relative overflow-hidden",
            children: [
              e.jsx("div", { className: "absolute inset-0 bg-black/10" }),
              e.jsx("div", {
                className:
                  "absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-xl",
              }),
              e.jsx("div", {
                className:
                  "absolute bottom-4 left-4 w-16 h-16 bg-white/10 rounded-full blur-lg",
              }),
              e.jsxs("div", {
                className: "relative flex items-center justify-between",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("h1", {
                        className:
                          "text-white text-2xl lg:text-3xl font-bold mb-3",
                        children: "Find Your Medical Partners",
                      }),
                      e.jsx("p", {
                        className: "text-cyan-100 text-base leading-relaxed",
                        children:
                          "Connect with trusted healthcare suppliers & stockists",
                      }),
                      e.jsxs("div", {
                        className: "flex items-center gap-4 mt-4",
                        children: [
                          e.jsxs("div", {
                            className: "flex items-center gap-2",
                            children: [
                              e.jsx("div", {
                                className:
                                  "w-2 h-2 rounded-full bg-green-400 shadow-lg",
                              }),
                              e.jsx("span", {
                                className: "text-white/90 text-sm",
                                children: "24/7 Support",
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "flex items-center gap-2",
                            children: [
                              e.jsx("div", {
                                className:
                                  "w-2 h-2 rounded-full bg-yellow-400 shadow-lg",
                              }),
                              e.jsx("span", {
                                className: "text-white/90 text-sm",
                                children: "Verified Partners",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className:
                      "w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white/95 flex items-center justify-center shadow-lg",
                    children: e.jsx(ve, {
                      className: "w-14 h-14 lg:w-16 lg:h-16",
                    }),
                  }),
                ],
              }),
            ],
          }),
          d &&
            e.jsx("div", {
              className: "mb-8",
              children: e.jsx("button", {
                onClick: () => l.navigate("/adminpanel"),
                className:
                  "bg-gradient-to-r from-violet-500 to-purple-600 text-white text-sm font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200",
                children: "Admin Panel",
              }),
            }),
          e.jsx("div", { className: "mb-8" }),
          e.jsxs("div", {
            className: "flex items-center justify-between mb-6",
            children: [
              e.jsxs("div", {
                children: [
                  e.jsx("div", {
                    className: "text-2xl font-bold text-slate-800",
                    children: "Medical Suppliers",
                  }),
                  e.jsxs("div", {
                    className: "text-base text-slate-600 mt-1",
                    children: [
                      j.length,
                      " trusted stockist",
                      j.length !== 1 ? "s" : "",
                      " available",
                    ],
                  }),
                ],
              }),
              e.jsx("div", {
                className:
                  "bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl px-5 py-3 shadow-lg",
                children: e.jsx("span", {
                  className: "text-white text-lg font-bold",
                  children: j.length,
                }),
              }),
            ],
          }),
        ],
      }),
    _ = (P, N) => {
      var L;
      const [y, $] = h(N);
      return e.jsxs(
        "article",
        {
          className:
            "bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-6 mx-2 lg:mx-0 lg:mb-0 flex flex-col justify-between h-full transform hover:-translate-y-1 lg:hover:scale-[1.02] hover:shadow-2xl transition-all duration-300 backdrop-blur-sm",
          onClick: () => p(N),
          role: "button",
          children: [
            P.image
              ? e.jsxs("div", {
                  className: "relative h-52 w-full",
                  children: [
                    e.jsx("img", {
                      src: P.image,
                      alt: P.title,
                      className: "w-full h-full object-cover",
                    }),
                    e.jsx("div", {
                      className:
                        "absolute inset-0 bg-gradient-to-t from-gray-900/60 via-gray-900/20 to-transparent",
                    }),
                  ],
                })
              : e.jsxs("div", {
                  className:
                    "relative h-52 w-full flex items-center justify-center p-4 rounded-b-2xl",
                  style: {
                    background: `linear-gradient(135deg, ${y || "#00C4B3"}, ${$ || "#007BFF"})`,
                  },
                  children: [
                    e.jsx("div", {
                      className: "absolute inset-0 opacity-20",
                      style: {
                        background: `linear-gradient(135deg, ${y || "#00C4B3"}, ${$ || "#007BFF"})`,
                        filter: "blur(30px)",
                      },
                    }),
                    e.jsx("div", {
                      className:
                        "relative z-10 text-6xl font-extrabold font-poppins text-white drop-shadow-lg opacity-90",
                      children: (L = P.title) == null ? void 0 : L.charAt(0),
                    }),
                    e.jsx("div", {
                      className:
                        "absolute inset-0 bg-gradient-to-t from-black/10 to-transparent",
                    }),
                    e.jsx("div", {
                      className:
                        "absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full blur-xl",
                    }),
                    e.jsx("div", {
                      className:
                        "absolute bottom-4 left-4 w-10 h-10 bg-white/10 rounded-full blur-xl",
                    }),
                  ],
                }),
            e.jsxs("div", {
              className: "p-8 flex-1 flex flex-col justify-between",
              children: [
                e.jsxs("div", {
                  children: [
                    e.jsx("h3", {
                      className:
                        "text-2xl font-poppins font-bold text-gray-800 mb-4 tracking-tight",
                      children: P.title,
                    }),
                    e.jsxs("div", {
                      className:
                        "flex items-start gap-4 text-base font-inter text-gray-700 mb-3",
                      children: [
                        e.jsx("div", {
                          className:
                            "w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shadow-sm",
                          children: e.jsx(Pe, { className: "text-base" }),
                        }),
                        e.jsx("div", {
                          className: "flex-1 font-medium pt-0.5",
                          children: P.phone || "N/A",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className:
                        "flex items-start gap-4 text-base font-inter text-gray-700 mb-6",
                      children: [
                        e.jsx("div", {
                          className:
                            "w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 shadow-sm",
                          children: e.jsx(Re, { className: "text-base" }),
                        }),
                        e.jsx("div", {
                          className: "flex-1 font-medium pt-0.5",
                          children: P.address || "N/A",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "mb-6",
                      children: [
                        e.jsx("div", {
                          className:
                            "text-base font-poppins text-gray-700 font-semibold mb-3",
                          children: "Company",
                        }),
                        e.jsxs("div", {
                          className: "flex flex-wrap gap-3",
                          children: [
                            P.items
                              .slice(0, 2)
                              .map((A, R) =>
                                e.jsxs(
                                  "div",
                                  {
                                    className:
                                      "flex items-center gap-2 bg-gradient-to-r from-blue-50 to-teal-50 rounded-full px-4 py-2 border border-blue-100 shadow-sm",
                                    children: [
                                      e.jsx("span", {
                                        className: "text-base text-blue-600",
                                        children: E(A),
                                      }),
                                      e.jsx("span", {
                                        className:
                                          "text-gray-700 text-sm font-medium font-inter",
                                        children: A,
                                      }),
                                    ],
                                  },
                                  R,
                                ),
                              ),
                            P.items.length > 2 &&
                              e.jsxs("div", {
                                className:
                                  "flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 text-xs font-semibold text-gray-600",
                                children: ["+", P.items.length - 2, " more"],
                              }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className:
                    "pt-4 border-t border-gray-100 flex items-center justify-between",
                  children: [
                    e.jsx("div", {
                      className: "text-sm font-medium text-slate-500",
                      children: "View Details",
                    }),
                    e.jsx("button", {
                      onClick: (A) => {
                        (A.stopPropagation(), p(N));
                      },
                      className:
                        "p-2 rounded-full hover:bg-slate-100 transition-colors group",
                      "aria-label": "View Details",
                      children: e.jsx("div", {
                        className:
                          "w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shadow-sm group-hover:scale-110 transition-transform duration-200",
                        children: e.jsx(it, { className: "text-lg" }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        },
        P._id || N,
      );
    },
    W = () =>
      e.jsxs("div", {
        className:
          "min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/30",
        children: [
          e.jsxs("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
              e.jsx(z, {}),
              e.jsx("div", {
                className:
                  "pb-40 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8",
                children: j.map((P, N) => _(P, N)),
              }),
            ],
          }),
          e.jsxs("div", {
            className: "px-6 py-6  -mt-40 flex justify-center items-center",
            children: [
              e.jsxs("button", {
                onClick: () => w((P) => Math.max(1, P - 1)),
                disabled: u <= 1 || o,
                className:
                  u <= 1 || o
                    ? "flex items-center  px-4 py-2 rounded-full mr-4 border-0 bg-gray-100 text-gray-400 cursor-not-allowed shadow-none"
                    : "flex items-center px-4 py-2 rounded-full mr-4 border-0 bg-gradient-to-br from-cyan-500 to-blue-500 text-white font-bold shadow-xl hover:from-cyan-600 hover:to-blue-600 transform hover:-translate-y-0.5 transition-all",
                children: [
                  e.jsx(Xe, {
                    className:
                      u <= 1 || o
                        ? "w-5 h-5 text-gray-400"
                        : "w-5 h-5 text-white",
                  }),
                  e.jsx("span", { className: "text-sm", children: "Prev" }),
                ],
              }),
              e.jsx("div", {
                className:
                  "px-4 py-2 rounded-full bg-white text-cyan-700 font-semibold shadow-sm border border-cyan-50 flex items-center",
                children: e.jsxs("span", {
                  className: "text-sm",
                  children: ["Page ", u, I ? ` of ${I}` : ""],
                }),
              }),
              e.jsxs("button", {
                onClick: () => w((P) => P + 1),
                disabled: o || (I != null && u >= I),
                className:
                  o || (I != null && u >= I)
                    ? "flex items-center  px-4 py-2 rounded-full ml-4 border-0 bg-gray-100 text-gray-400 cursor-not-allowed shadow-none"
                    : "flex items-center  px-4 py-2 rounded-full ml-4 border-0 bg-gradient-to-br from-cyan-500 to-blue-500 text-white font-bold shadow-xl hover:from-cyan-600 hover:to-blue-600 transform hover:-translate-y-0.5 transition-all",
                children: [
                  e.jsx("span", { className: "text-sm", children: "Next" }),
                  e.jsx(Ct, {
                    className:
                      o || (I != null && u >= I)
                        ? "w-5 h-5 text-gray-400"
                        : "w-5 h-5 text-white",
                  }),
                ],
              }),
            ],
          }),
          e.jsx("div", { className: "h-40" }),
        ],
      }),
    K = (P = j[i], N = i) => {
      var A;
      const y = P;
      if (!y) return null;
      const [$, L] = h(N || 0);
      return e.jsx("div", {
        className:
          "min-h-screen bg-slate-50 font-sans lg:flex lg:items-center lg:justify-center lg:p-8",
        children: e.jsxs("div", {
          className:
            "w-full lg:max-w-3xl lg:bg-white lg:rounded-3xl lg:shadow-2xl lg:border lg:border-slate-200 lg:overflow-hidden",
          children: [
            e.jsx("div", {
              className:
                "sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-slate-200",
              children: e.jsx("div", {
                className: "px-4 lg:px-6 py-3.5",
                children: e.jsxs("div", {
                  className: "flex items-center gap-3",
                  children: [
                    e.jsx("button", {
                      onClick: () => p(null),
                      className:
                        "p-2 rounded-full hover:bg-slate-100 transition-colors",
                      "aria-label": "Close",
                      children: e.jsx(Ce, {
                        className: "w-5 h-5 text-slate-800",
                      }),
                    }),
                    e.jsx("div", {
                      className: "flex-1 text-center mr-9",
                      children: e.jsx("div", {
                        className: "text-lg font-bold text-slate-800",
                        children: y.title,
                      }),
                    }),
                  ],
                }),
              }),
            }),
            e.jsxs("div", {
              className: "p-4 sm:p-6 lg:p-8 space-y-6 pb-32 lg:pb-8",
              children: [
                e.jsxs("div", {
                  className:
                    "bg-white rounded-2xl shadow-md border border-slate-100 p-5 lg:p-6 lg:flex lg:items-center lg:justify-between lg:gap-6",
                  children: [
                    e.jsxs("div", {
                      className: "flex items-start gap-4 flex-1",
                      children: [
                        e.jsxs("div", {
                          className: "relative shrink-0",
                          children: [
                            y.image
                              ? e.jsx("img", {
                                  src: y.image,
                                  alt: y.title,
                                  className:
                                    "w-20 h-20 lg:w-24 lg:h-24 object-cover rounded-xl shadow-sm",
                                })
                              : e.jsx("div", {
                                  className:
                                    "w-20 h-20 lg:w-24 lg:h-24 rounded-xl flex items-center justify-center shadow-sm",
                                  style: {
                                    background: `linear-gradient(135deg, ${$}, ${L})`,
                                  },
                                  children: e.jsx("span", {
                                    className:
                                      "text-3xl lg:text-4xl font-bold text-white",
                                    children:
                                      (A = y.title) == null
                                        ? void 0
                                        : A.charAt(0),
                                  }),
                                }),
                            e.jsx("div", {
                              className:
                                "absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center border-2 border-white",
                              children: e.jsx("span", {
                                className: "text-white text-xs",
                                children: "✓",
                              }),
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "flex-1",
                          children: [
                            e.jsx("h1", {
                              className:
                                "text-xl lg:text-2xl font-bold text-slate-800 mb-1",
                              children: y.title,
                            }),
                            e.jsx("p", {
                              className: "text-slate-500 text-sm mb-2",
                              children: y.address,
                            }),
                            e.jsxs("div", {
                              className: "flex items-center gap-2",
                              children: [
                                e.jsxs("div", {
                                  className:
                                    "flex items-center gap-1 bg-orange-100 text-orange-600 rounded-full px-2.5 py-0.5 text-xs font-semibold",
                                  children: [
                                    e.jsx("span", { children: "⭐" }),
                                    e.jsx("span", { children: "4.8" }),
                                  ],
                                }),
                                e.jsx("div", {
                                  className: "text-slate-400 text-sm",
                                  children: "(209 Reviews)",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsx("div", {
                      className: "mt-4 lg:mt-0 shrink-0",
                      children: e.jsxs("button", {
                        onClick: () => k(y.phone),
                        className:
                          "w-full lg:w-auto bg-cyan-500 text-white px-8 py-3.5 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 hover:bg-cyan-600 transform hover:-translate-y-0.5 transition-all",
                        children: [
                          e.jsx("span", {
                            className: "text-xl",
                            children: "📞",
                          }),
                          e.jsx("span", { children: "Call Now" }),
                        ],
                      }),
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className:
                    "bg-white rounded-2xl shadow-md border border-slate-100 p-5 lg:p-6",
                  children: [
                    e.jsx("h3", {
                      className: "text-lg font-bold text-slate-800 mb-4",
                      children: "Partner Companies",
                    }),
                    y.items && y.items.length > 0
                      ? e.jsx("div", {
                          className:
                            "space-y-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0",
                          children: y.items.map((R, O) =>
                            e.jsxs(
                              "div",
                              {
                                className:
                                  "flex items-center gap-4 p-3.5 bg-slate-50 rounded-xl hover:bg-slate-100/80 transition-colors",
                                children: [
                                  e.jsx("div", {
                                    className:
                                      "w-10 h-10 rounded-lg bg-cyan-100 flex items-center justify-center shrink-0",
                                    children: e.jsx("span", {
                                      className: "text-lg text-cyan-600",
                                      children: E(R),
                                    }),
                                  }),
                                  e.jsx("div", {
                                    className: "flex-1 min-w-0",
                                    children: e.jsx("div", {
                                      className:
                                        "font-semibold text-slate-700 truncate",
                                      children: R,
                                    }),
                                  }),
                                  e.jsx(Ct, {
                                    className:
                                      "w-5 h-5 text-slate-300 shrink-0",
                                  }),
                                ],
                              },
                              O,
                            ),
                          ),
                        })
                      : e.jsxs("div", {
                          className:
                            "flex items-center gap-2 bg-slate-50 rounded-xl p-4",
                          children: [
                            e.jsx(rt, {
                              className: "w-4 h-4 text-slate-500 shrink-0",
                            }),
                            e.jsx("span", {
                              className: "text-sm font-medium text-slate-500",
                              children:
                                "No partner companies linked for this stockist yet.",
                            }),
                          ],
                        }),
                  ],
                }),
                y.Medicines &&
                  y.Medicines.length > 0 &&
                  e.jsxs("div", {
                    className:
                      "bg-white rounded-2xl shadow-md border border-slate-100 p-5 lg:p-6",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-center justify-between mb-4",
                        children: [
                          e.jsx("h3", {
                            className: "text-lg font-bold text-slate-800",
                            children: "Medicines In Stock",
                          }),
                          e.jsxs("div", {
                            className:
                              "bg-cyan-100 text-cyan-700 rounded-full px-3 py-1 text-xs font-bold",
                            children: [y.Medicines.length, " items"],
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className:
                          "space-y-2 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0",
                        children: [
                          y.Medicines.slice(0, 6).map((R, O) =>
                            e.jsxs(
                              "div",
                              {
                                className:
                                  "flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100",
                                children: [
                                  e.jsx("div", {
                                    className:
                                      "w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center shrink-0",
                                    children: e.jsx(ve, { size: 26 }),
                                  }),
                                  e.jsxs("div", {
                                    className: "flex-1 min-w-0",
                                    children: [
                                      e.jsx("div", {
                                        className:
                                          "font-semibold text-slate-700 truncate",
                                        children: R,
                                      }),
                                      e.jsx("div", {
                                        className: "text-xs text-slate-500",
                                        children: "Available",
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              O,
                            ),
                          ),
                          y.Medicines.length > 6 &&
                            e.jsxs("button", {
                              className:
                                "col-span-full w-full mt-3 p-3 bg-slate-100 rounded-xl text-slate-700 font-semibold hover:bg-slate-200 transition-all",
                              children: [
                                "View All ",
                                y.Medicines.length,
                                " Medicines",
                              ],
                            }),
                        ],
                      }),
                    ],
                  }),
              ],
            }),
          ],
        }),
      });
    },
    re = () =>
      e.jsx("div", {
        className: "fixed bottom-4 left-4 right-4 z-50 lg:hidden",
        children: e.jsx("div", {
          className:
            "bg-white/95 backdrop-blur-lg rounded-2xl shadow-lg shadow-slate-300/50 border border-slate-100",
          children: e.jsxs("div", {
            className: "flex justify-around py-2.5",
            children: [
              e.jsxs("button", {
                onClick: () => l.navigate("/"),
                className: "flex flex-col items-center text-cyan-600",
                children: [
                  e.jsx("div", {
                    className:
                      "w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center mb-1",
                    children: e.jsx("span", {
                      className: "text-xl",
                      children: "🏠",
                    }),
                  }),
                  e.jsx("div", {
                    className: "text-xs font-bold",
                    children: "Home",
                  }),
                ],
              }),
              e.jsxs("button", {
                onClick: () => l.navigate("/demand"),
                className:
                  "flex flex-col items-center text-slate-400 hover:text-cyan-600 transition-colors",
                children: [
                  e.jsx("div", {
                    className:
                      "w-10 h-10 rounded-2xl bg-slate-100 hover:bg-gradient-to-br hover:from-cyan-100 hover:to-blue-100 flex items-center justify-center mb-1 transition-all",
                    children: e.jsx("span", {
                      className: "text-xl",
                      children: "📋",
                    }),
                  }),
                  e.jsx("div", {
                    className: "text-xs font-medium",
                    children: "Demand",
                  }),
                ],
              }),
              e.jsxs("button", {
                className: "flex flex-col items-center text-slate-400",
                onClick: () => l.navigate("/profile"),
                children: [
                  e.jsx("div", {
                    className:
                      "w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center mb-1",
                    children: e.jsx("span", {
                      className: "text-xl",
                      children: "👤",
                    }),
                  }),
                  e.jsx("div", {
                    className: "text-xs font-medium",
                    children: "Profile",
                  }),
                ],
              }),
            ],
          }),
        }),
      });
  return e.jsx("div", {
    children:
      f === null
        ? e.jsxs(e.Fragment, {
            children: [
              i === null ? W() : K(),
              i === null && re(),
              i === null && e.jsx("div", { className: "h-24 lg:hidden" }),
            ],
          })
        : e.jsx("div", {
            style: {
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              zIndex: 9999,
              background: "white",
              overflowY: "auto",
            },
            children: f !== null && ie(f),
          }),
  });
  function ie(P) {
    const N = j[P];
    return N ? K(N, P) : null;
  }
};
function Da() {
  let s;
  try {
    const r = ne();
    s = (l) => r(l);
  } catch {
    s = (l) => {
      typeof l == "string"
        ? (window.location.href = l)
        : l && l.name && (window.location.href = l.name);
    };
  }
  const t = { navigate: s, goBack: () => window.history.back() };
  return e.jsxs("div", {
    className: "min-h-screen bg-white overflow-y-auto",
    children: [
      e.jsx("div", {
        className: "px-4 sm:px-6 pt-4",
        children: e.jsxs("button", {
          onClick: () => t.navigate("/MedicalOwner/urgent-request"),
          className:
            "w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:brightness-105 text-white font-semibold py-3 rounded-xl shadow-sm transition",
          children: [
            e.jsx(Rs, { className: "w-4 h-4" }),
            "Need Medicine Urgently?",
          ],
        }),
      }),
      e.jsx(Ta, { navigation: t }),
      (() => {
        try {
          const r = localStorage.getItem("user");
          if (!r) return null;
          const l = JSON.parse(r);
          if (l && l.role === "admin")
            return e.jsx("div", {
              className: "p-6",
              children: e.jsx("button", {
                onClick: () => {
                  try {
                    t && t.navigate
                      ? t.navigate("/adminpanel")
                      : (window.location.href = "/adminpanel");
                  } catch {
                    window.location.href = "/adminpanel";
                  }
                },
                className:
                  "bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-4 py-2 rounded",
                children: "Admin Panel",
              }),
            });
        } catch {
          return null;
        }
        return null;
      })(),
      e.jsx(Ma, { navigation: t }),
    ],
  });
}
const za = ({ className: s = "" }) =>
  e.jsx("div", {
    className: `${s} rounded-lg flex items-center justify-center`,
    children: e.jsx("img", {
      src: "/main-logo.png",
      alt: "Meditrap",
      className: "h-full w-auto object-contain",
      onError: (t) => {
        t.currentTarget.src = "/final-logo.png";
      },
    }),
  });
function Oa() {
  const s = ne(),
    [t, r] = a.useState(null),
    [l, i] = a.useState(null),
    [n, f] = a.useState(null),
    p = rs.useRef(null),
    d = [
      {
        id: "Stockist",
        name: "Stockist (Wholeseller)",
        icon: "/stockist-logo.jpg",
        gradient: "from-emerald-400 to-teal-500",
        bgGlow: "bg-emerald-500/10",
        description: "Manage inventory",
        color: "emerald",
      },
      {
        id: "Medical Owner",
        name: "Medical (Retailer)",
        icon: "/medical-owner.jpg",
        gradient: "from-orange-400 to-red-500",
        bgGlow: "bg-orange-500/10",
        description: "Clinic management",
        color: "orange",
      },
      {
        id: "Purchaser",
        name: "Purchaser",
        icon: "/purchaser-logo.jpg",
        gradient: "from-blue-400 to-indigo-500",
        bgGlow: "bg-blue-500/10",
        description: "Handle procurement",
        color: "blue",
      },
      {
        id: "Staff",
        name: "Staff",
        icon: "/staff-logo.png",
        gradient: "from-role-staff-from to-role-staff-to",
        bgGlow: "bg-purple-500/10",
        description: "Staff access",
        color: "purple",
      },
    ],
    m = (j) => {
      (localStorage.setItem("selectedRole", j),
        s(
          j === "Purchaser"
            ? "/purchaserLogin"
            : j === "Stockist"
              ? "/stockist-login"
              : j === "Medical Owner"
                ? "/login"
                : j === "Staff"
                  ? "/staff-login"
                  : "/dashboard",
        ));
    };
  return e.jsxs("div", {
    className:
      "min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4 relative overflow-hidden",
    children: [
      e.jsxs("div", {
        className: "absolute inset-0",
        children: [
          e.jsx("div", {
            className:
              "absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-blue-400/15 to-purple-400/15 rounded-full blur-3xl animate-pulse",
          }),
          e.jsx("div", {
            className:
              "absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl animate-pulse delay-1000",
          }),
          e.jsx("div", {
            className:
              "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-indigo-400/8 to-purple-400/8 rounded-full blur-3xl animate-pulse delay-2000",
          }),
          e.jsx("div", {
            className:
              "absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400/30 rounded-full animate-bounce delay-300",
          }),
          e.jsx("div", {
            className:
              "absolute top-3/4 right-1/4 w-3 h-3 bg-emerald-400/30 rounded-full animate-bounce delay-700",
          }),
          e.jsx("div", {
            className:
              "absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-purple-400/30 rounded-full animate-bounce delay-1100",
          }),
        ],
      }),
      e.jsxs("div", {
        className:
          "relative bg-white/80 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/60 p-10 w-full max-w-4xl",
        children: [
          e.jsxs("div", {
            className: "text-center mb-14",
            children: [
              e.jsx("div", {
                className:
                  "mt-8 mb-6 transform hover:scale-105 transition-transform duration-300",
                children: e.jsx(za, { className: "h-25 w-32 mx-auto" }),
              }),
              e.jsx("div", {
                className: "relative",
                children: e.jsx("h1", {
                  className:
                    "text-4xl font-bold bg-gradient-to-r from-gray-800 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3 tracking-tight",
                  children: "Select Your Role",
                }),
              }),
            ],
          }),
          e.jsx("div", {
            className:
              "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14",
            children: d.map((j, x) => {
              const u = j.icon,
                w = t === j.id || l === j.id,
                v = t === j.id;
              return e.jsxs(
                "div",
                {
                  onMouseEnter: () => r(j.id),
                  onMouseLeave: () => r(null),
                  onPointerDown: (I) => {
                    (f(I.pointerType),
                      I.pointerType === "touch" &&
                        (l === j.id
                          ? (m(j.id), i(null))
                          : (i(j.id),
                            p.current && clearTimeout(p.current),
                            (p.current = setTimeout(() => i(null), 3e3)))));
                  },
                  onClick: (I) => {
                    n !== "touch" && m(j.id);
                  },
                  className: `
                  group relative flex flex-col items-center p-8 rounded-3xl cursor-pointer transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 active:scale-105 active:-translate-y-1
                  ${w ? "bg-gradient-to-br from-white/90 to-white/70 border-2 border-blue-400/60 shadow-2xl shadow-blue-500/30" : "bg-white/70 border-2 border-gray-200/40 hover:bg-white/90 hover:border-gray-300/60 hover:shadow-xl"}
                `,
                  style: { animationDelay: `${x * 150}ms` },
                  children: [
                    w &&
                      e.jsxs(e.Fragment, {
                        children: [
                          e.jsx("div", {
                            className:
                              "absolute inset-0 bg-gradient-to-r from-blue-500/15 to-indigo-600/15 rounded-3xl blur-xl animate-pulse",
                          }),
                          e.jsx("div", {
                            className:
                              "absolute inset-0 bg-gradient-to-r from-blue-400/10 to-indigo-500/10 rounded-3xl",
                          }),
                        ],
                      }),
                    v &&
                      !w &&
                      e.jsx("div", {
                        className:
                          "absolute inset-0 bg-gradient-to-r from-gray-400/10 to-gray-500/10 rounded-3xl blur-lg",
                      }),
                    e.jsxs("div", {
                      className: `relative p-6 rounded-2xl mb-6 transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-3 ${w ? `bg-gradient-to-r ${j.gradient} shadow-2xl` : "bg-gradient-to-r from-gray-100/90 to-gray-200/90 group-hover:from-gray-200/90 group-hover:to-gray-300/90"}`,
                      children: [
                        typeof u == "string"
                          ? e.jsx("img", {
                              src: u,
                              alt: j.name + " icon",
                              className: `w-28 h-28 object-contain transition-all duration-500 ${w ? "" : "group-hover:opacity-90"}`,
                            })
                          : e.jsx(u, {
                              size: 32,
                              className: `transition-all duration-500 ${w ? "text-white drop-shadow-lg" : "text-gray-600 group-hover:text-gray-700"}`,
                            }),
                        w &&
                          e.jsxs(e.Fragment, {
                            children: [
                              e.jsx("div", {
                                className:
                                  "absolute -top-2 -right-2 w-3 h-3 bg-white/70 rounded-full animate-ping",
                              }),
                              e.jsx("div", {
                                className:
                                  "absolute -bottom-2 -left-2 w-2 h-2 bg-white/50 rounded-full animate-ping delay-500",
                              }),
                              e.jsx("div", {
                                className:
                                  "absolute top-1 right-1 w-1.5 h-1.5 bg-white/60 rounded-full animate-pulse",
                              }),
                            ],
                          }),
                        w &&
                          e.jsx("div", {
                            className:
                              "absolute inset-0 rounded-2xl border-2 border-white/30",
                            style: { animation: "spin 8s linear infinite" },
                          }),
                      ],
                    }),
                    e.jsx("h3", {
                      className: `text-xl font-bold mb-3 transition-all duration-500 text-center tracking-wide ${w ? "text-gray-800 drop-shadow-sm" : "text-gray-700 group-hover:text-gray-800"}`,
                      children: j.name,
                    }),
                    e.jsx("p", {
                      className: `text-sm transition-all duration-500 text-center font-medium ${w ? "text-gray-600" : "text-gray-500 group-hover:text-gray-600"}`,
                      children: j.description,
                    }),
                    e.jsx("div", {
                      className: `absolute -top-3 -right-3 w-8 h-8 rounded-full border-3 border-white transition-all duration-500 flex items-center justify-center ${w ? "bg-gradient-to-r from-blue-500 to-indigo-600 scale-100 shadow-lg" : "bg-gray-400/60 scale-0 group-hover:scale-75 group-hover:bg-gray-500/60"}`,
                      children:
                        w &&
                        e.jsxs(e.Fragment, {
                          children: [
                            e.jsx("div", {
                              className:
                                "w-3 h-3 bg-white rounded-full animate-pulse",
                            }),
                            e.jsx("div", {
                              className:
                                "absolute inset-0 bg-white/20 rounded-full animate-ping",
                            }),
                          ],
                        }),
                    }),
                    e.jsx("div", {
                      className: `absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 rounded-t-full transition-all duration-500 ${w ? "w-full bg-gradient-to-r from-blue-500 to-indigo-600" : "w-0 bg-gray-400"}`,
                    }),
                  ],
                },
                j.id,
              );
            }),
          }),
        ],
      }),
    ],
  });
}
function cs(s, t) {
  const r = String(s || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]/g, "");
  return [
    "medicalowner",
    "medicalretailer",
    "retailer",
    "medical",
    "user",
  ].includes(r)
    ? "/dashboard"
    : r === "purchaser"
      ? t
        ? `/purchaser/${t}`
        : "/purchaserLogin"
      : r === "stockist"
        ? "/stockist-outcode"
        : r === "staff"
          ? t
            ? `/staff/${t}`
            : "/staff-login"
          : r === "admin"
            ? "/adminpanel"
            : (console.warn(
                `getHomeRouteForRole: unrecognized role "${s}", falling back to /`,
              ),
              "/");
}
function ds(s) {
  if (!s || typeof s != "object") return {};
  const t = s.data && typeof s.data == "object" ? s.data : {},
    r = s.accessToken || s.token || t.accessToken || t.token || null,
    l = s.refreshToken || t.refreshToken || s.refresh_token || null,
    i = s.user || s.purchaser || s.profile || t.user || null;
  return { accessToken: r, refreshToken: l, user: i };
}
function et(s, t) {
  const { accessToken: r } = ds(t || {});
  return !!r;
}
function Vs({ accessToken: s, refreshToken: t, user: r, role: l }) {
  try {
    (s && (localStorage.setItem("token", s), Gs("token", s, 7)),
      t && localStorage.setItem("refreshToken", t),
      r &&
        localStorage.setItem(
          "user",
          JSON.stringify({ ...r, ...(l ? { role: l } : {}) }),
        ),
      l && localStorage.setItem("role", l));
  } catch {}
}
function Fa(s) {
  return s
    ? s.approved === !0 || s.status === "approved" || s.status === "Approved"
    : !1;
}
function Gt(s, { requestedRole: t, navigate: r } = {}) {
  const { accessToken: l, refreshToken: i, user: n } = ds(s),
    f = (n && n.role) || t;
  if (
    (Vs({ accessToken: l, refreshToken: i, user: n, role: f }),
    String(f || "").toLowerCase() === "stockist" && !Fa(n))
  ) {
    try {
      n &&
        (n._id || n.id) &&
        localStorage.setItem("pendingStockistId", n._id || n.id);
    } catch {}
    return (
      r("/stockist/verification", { replace: !0 }),
      { destination: "/stockist/verification", user: n, dbRole: f }
    );
  }
  const d = n && (n._id || n.id),
    m = cs(f, d);
  return (r(m, { replace: !0 }), { destination: m, user: n, dbRole: f });
}
function tt(s, { requestedRole: t } = {}) {
  const { accessToken: r, refreshToken: l, user: i } = ds(s),
    n = (i && i.role) || t;
  return (
    Vs({ accessToken: r, refreshToken: l, user: i, role: n }),
    s && s.accountStatus
  );
}
function Vt(s, t) {
  s(
    t === "pending_admin_verification"
      ? "/payment-pending"
      : "/SubscriptionPlans",
  );
}
function as(s) {
  const t = String(s || "");
  return `remembered${t.charAt(0).toUpperCase()}${t.slice(1)}Identifier`;
}
function Ht(s) {
  try {
    return (
      localStorage.getItem(as(s)) ||
      localStorage.getItem("rememberedIdentifier") ||
      ""
    );
  } catch {
    return "";
  }
}
function Wt(s, t, r) {
  try {
    r
      ? (localStorage.setItem(as(s), t),
        localStorage.setItem("rememberedIdentifier", t))
      : localStorage.removeItem(as(s));
  } catch {}
}
function Yt(s) {
  try {
    (Ra("token"),
      localStorage.removeItem("token"),
      localStorage.removeItem("refreshToken"),
      localStorage.removeItem("user"),
      localStorage.removeItem("lastSubscription"));
  } catch {}
  s("/", { replace: !0 });
}
function Xt({ open: s, accountStatus: t, onGoToPayment: r, onClose: l }) {
  if (!s) return null;
  const i = t === "pending_admin_verification";
  return e.jsx("div", {
    className:
      "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4",
    children: e.jsxs("div", {
      className: "w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 relative",
      children: [
        e.jsx("button", {
          onClick: l,
          className:
            "absolute right-4 top-4 text-slate-400 hover:text-slate-600",
          "aria-label": "Close",
          children: e.jsx(Ce, { className: "w-5 h-5" }),
        }),
        e.jsx("div", {
          className:
            "w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center mb-4",
          children: e.jsx(lt, { className: "w-7 h-7 text-amber-500" }),
        }),
        e.jsx("h2", {
          className: "text-xl font-bold text-slate-800 mb-2",
          children: i ? "Payment Under Review" : "Subscription Required",
        }),
        e.jsx("p", {
          className: "text-sm text-slate-500 mb-6",
          children: i
            ? "We've received your payment and it's awaiting admin verification. Check the status below."
            : "Your trial has ended. Choose a plan to continue using your account.",
        }),
        e.jsx("button", {
          onClick: r,
          className:
            "w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:brightness-105 transition",
          children: i ? "Check Status" : "Pay Now",
        }),
      ],
    }),
  });
}
const ct = "medicalOwner",
  bs = ({
    icon: s,
    label: t,
    name: r,
    type: l = "text",
    placeholder: i,
    showPasswordToggle: n = !1,
    form: f,
    handleChange: p,
    focusedField: d,
    setFocusedField: m,
    showPassword: j,
    setShowPassword: x,
    error: u,
  }) =>
    e.jsxs("div", {
      className: "relative group",
      children: [
        e.jsx("label", {
          className: `block text-sm font-medium transition-all duration-300 mb-2 ${d === r ? "text-blue-600" : "text-gray-700"}`,
          children: t,
        }),
        e.jsxs("div", {
          className: "relative",
          children: [
            e.jsx("div", {
              className: `absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-all duration-300 ${d === r ? "text-blue-500" : "text-gray-400"}`,
              children: e.jsx(s, { className: "h-5 w-5" }),
            }),
            e.jsx("input", {
              name: r,
              type: n ? (j ? "text" : "password") : l,
              placeholder: i,
              value: f[r],
              onChange: p,
              onFocus: () => m(r),
              onBlur: () => m(null),
              className: `block w-full pl-10 pr-12 py-3 border rounded-lg shadow-sm placeholder-gray-500 transition-all duration-300 transform hover:scale-[1.01] focus:scale-[1.01] ${u ? "border-red-400 ring-2 ring-red-100 bg-red-50/60" : d === r ? "border-blue-500 ring-2 ring-blue-200 bg-blue-50/50" : "border-gray-300 hover:border-gray-400 bg-white"}`,
            }),
            n &&
              e.jsx("button", {
                type: "button",
                onClick: () => x(!j),
                className:
                  "absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-all duration-200 hover:scale-110",
                children: j
                  ? e.jsx(wt, { className: "h-5 w-5" })
                  : e.jsx(it, { className: "h-5 w-5" }),
              }),
          ],
        }),
        u &&
          e.jsx("p", {
            className: "mt-1.5 text-xs font-semibold text-red-600",
            children: u,
          }),
      ],
    }),
  qa = () => {
    const s = ne(),
      [t, r] = a.useState({ email: "", password: "" }),
      [l, i] = a.useState(""),
      [n, f] = a.useState({}),
      [p, d] = a.useState(!1),
      [m, j] = a.useState(!1),
      [x, u] = a.useState(!1),
      [w, v] = a.useState(null),
      [I, C] = a.useState(!1),
      [o, c] = a.useState(!1),
      [g, b] = a.useState(null);
    a.useEffect(() => {
      u(!0);
      const E = Ht(ct);
      E && (r((z) => ({ ...z, email: E })), C(!0));
    }, []);
    const h = (E) => {
        (r({ ...t, [E.target.name]: E.target.value }),
          (n[E.target.name] || l) &&
            (f((z) => ({ ...z, [E.target.name]: void 0 })), i("")));
      },
      k = async (E) => {
        E && E.preventDefault && E.preventDefault();
        const z = {};
        if (
          (t.email.trim() || (z.email = "Email is required"),
          t.password || (z.password = "Password is required"),
          f(z),
          Object.keys(z).length > 0)
        ) {
          i("");
          return;
        }
        (d(!0), i(""));
        try {
          const _ = await jt("/auth/login", {
            email: t.email,
            password: t.password,
            role: ct,
          });
          if (_.success === !1) {
            if (et(!1, _)) {
              (b(tt(_, { requestedRole: ct })), c(!0));
              return;
            }
            i(_.message || "Login failed");
            return;
          }
          (Wt(ct, t.email, I),
            i("Login successful!"),
            Gt(_, { requestedRole: ct, navigate: s }));
        } catch (_) {
          if (_.body && et(!1, _.body)) {
            (b(tt(_.body, { requestedRole: ct })), c(!0));
            return;
          }
          _.status === 401
            ? (f({ email: " ", password: " " }), i("Invalid credentials"))
            : i(_.message || "Login failed. Please check your credentials.");
        } finally {
          d(!1);
        }
      };
    return e.jsxs(e.Fragment, {
      children: [
        e.jsx("style", {
          children: `
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@300;400;500;600;700;800&display=swap");

        * { font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
        .brand-font { font-family: "Poppins", sans-serif; }
        .fade-in { opacity: ${x ? 1 : 0}; transform: translateY(${x ? "0" : "30px"}); transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1); }
        .slide-in-left { opacity: ${x ? 1 : 0}; transform: translateX(${x ? "0" : "-50px"}); transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.2s; }
        .slide-in-right { opacity: ${x ? 1 : 0}; transform: translateX(${x ? "0" : "50px"}); transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.4s; }
        .scale-in { opacity: ${x ? 1 : 0}; transform: scale(${x ? 1 : 0.8}); transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.6s; }
        .floating { animation: floating 6s ease-in-out infinite; }
        .pulse-ring { animation: pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        @keyframes floating { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes pulse-ring { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(1.2); opacity: 0; } }
        .gradient-text { background: linear-gradient(135deg, #3b82f6, #10b981); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .glass-effect { background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.2); }
        .hover-lift:hover { transform: translateY(-2px); box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); }
        .button-gradient { background: linear-gradient(135deg, #3b82f6, #10b981); background-size: 200% 200%; animation: gradient-shift 3s ease infinite; }
        .button-gradient:hover { animation: gradient-shift 0.5s ease infinite; }
        @keyframes gradient-shift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        @media (max-width: 640px) { .mobile-padding { padding: 1rem; } .mobile-text { font-size: 2rem; } .mobile-card { margin: 1rem; padding: 1.5rem; } }
      `,
        }),
        e.jsxs("div", {
          className:
            "min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center py-4 sm:py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden",
          children: [
            e.jsxs("div", {
              className: "absolute inset-0 overflow-hidden",
              children: [
                e.jsx("div", {
                  className:
                    "absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse",
                }),
                e.jsx("div", {
                  className:
                    "absolute -bottom-40 -left-40 w-80 h-80 bg-green-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse",
                  style: { animationDelay: "2s" },
                }),
                e.jsx("div", {
                  className:
                    "absolute top-40 left-40 w-60 h-60 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse",
                  style: { animationDelay: "4s" },
                }),
              ],
            }),
            e.jsxs("div", {
              className: "max-w-md w-full relative z-10",
              children: [
                e.jsx("div", {
                  className: "relative flex justify-center items-center mb-4",
                  style: { height: "80px" },
                  children: e.jsx(Nt, { className: "h-25 w-32" }),
                }),
                e.jsxs("div", {
                  className:
                    "bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-100 glass-effect hover-lift transition-all duration-500 scale-in mobile-card",
                  children: [
                    e.jsxs("div", {
                      className: "mb-6 slide-in-left",
                      children: [
                        e.jsx("h2", {
                          className:
                            "text-xl sm:text-2xl font-semibold text-gray-900 mb-2 brand-font",
                          children: "Welcome Back",
                        }),
                        e.jsx("p", {
                          className: "text-gray-600 text-sm sm:text-base",
                          children: "Sign in to your MedTrap account",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "space-y-6 slide-in-right",
                      children: [
                        e.jsx(bs, {
                          icon: ze,
                          label: "Email Address",
                          name: "email",
                          type: "email",
                          placeholder: "Enter your email address",
                          required: !0,
                          form: t,
                          handleChange: h,
                          focusedField: w,
                          setFocusedField: v,
                          error: n.email,
                        }),
                        e.jsx(bs, {
                          icon: Be,
                          label: "Password",
                          name: "password",
                          type: "password",
                          placeholder: "Enter your password",
                          required: !0,
                          showPasswordToggle: !0,
                          form: t,
                          handleChange: h,
                          focusedField: w,
                          setFocusedField: v,
                          showPassword: m,
                          setShowPassword: j,
                          error: n.password,
                        }),
                        e.jsxs("div", {
                          className:
                            "flex items-center justify-between text-sm",
                          children: [
                            e.jsxs("div", {
                              className: "flex items-center",
                              children: [
                                e.jsx("input", {
                                  id: "remember-me",
                                  name: "remember-me",
                                  type: "checkbox",
                                  checked: I,
                                  onChange: (E) => C(E.target.checked),
                                  className:
                                    "h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded transition-all duration-200 hover:scale-110",
                                }),
                                e.jsx("label", {
                                  htmlFor: "remember-me",
                                  className:
                                    "ml-2 block text-gray-700 font-medium",
                                  children: "Remember me",
                                }),
                              ],
                            }),
                            e.jsx("button", {
                              type: "button",
                              onClick: () => s("/forgot-password"),
                              className:
                                "text-blue-600 hover:text-blue-500 transition-all duration-200 hover:underline font-medium",
                              children: "Forgot password?",
                            }),
                          ],
                        }),
                        e.jsx("button", {
                          type: "button",
                          onClick: k,
                          disabled: p,
                          className:
                            "w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white button-gradient hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]",
                          children: p
                            ? e.jsxs("div", {
                                className: "flex items-center",
                                children: [
                                  e.jsx("div", {
                                    className:
                                      "animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2",
                                  }),
                                  e.jsx("span", {
                                    className: "font-semibold",
                                    children: "Signing in...",
                                  }),
                                ],
                              })
                            : e.jsx("span", {
                                className: "font-semibold",
                                children: "Sign In",
                              }),
                        }),
                        l &&
                          e.jsxs("div", {
                            className: `flex items-center p-4 rounded-lg transition-all duration-500 transform ${l.includes("successful") ? "bg-green-50 border border-green-200 scale-100 opacity-100" : "bg-red-50 border border-red-200 scale-100 opacity-100"}`,
                            children: [
                              l.includes("successful")
                                ? e.jsx(Ke, {
                                    className:
                                      "h-5 w-5 text-green-600 mr-3 animate-bounce",
                                  })
                                : e.jsx(Qe, {
                                    className:
                                      "h-5 w-5 text-red-600 mr-3 animate-pulse",
                                  }),
                              e.jsx("span", {
                                className: `text-sm font-medium ${l.includes("successful") ? "text-green-700" : "text-red-700"}`,
                                children: l,
                              }),
                            ],
                          }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "mt-6 fade-in",
                      style: { animationDelay: "1s" },
                      children: [
                        e.jsxs("div", {
                          className: "relative",
                          children: [
                            e.jsx("div", {
                              className: "absolute inset-0 flex items-center",
                              children: e.jsx("div", {
                                className: "w-full border-t border-gray-300",
                              }),
                            }),
                            e.jsx("div", {
                              className: "relative flex justify-center text-sm",
                              children: e.jsx("span", {
                                className:
                                  "px-2 bg-white text-gray-500 font-medium",
                                children: "New to MedTrap?",
                              }),
                            }),
                          ],
                        }),
                        e.jsx("div", {
                          className: "mt-4 text-center",
                          children: e.jsx("button", {
                            onClick: () => {
                              s("/signup");
                            },
                            className:
                              "font-semibold text-blue-600 hover:text-blue-500 transition-all duration-200 hover:underline transform hover:scale-105 inline-block",
                            children: "Create your account",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsx("div", {
                  className: "mt-6 sm:mt-8 text-center fade-in",
                  style: { animationDelay: "1.2s" },
                  children: e.jsx("p", {
                    className: "text-xs text-gray-500 font-medium",
                    children:
                      "🔒 Protected by industry-standard security measures",
                  }),
                }),
              ],
            }),
          ],
        }),
        e.jsx(Xt, {
          open: o,
          accountStatus: g,
          onGoToPayment: () => Vt(s, g),
          onClose: () => c(!1),
        }),
      ],
    });
  };
function xe({
  children: s,
  className: t = "",
  glass: r = !1,
  padding: l = "p-6",
  elevated: i = !1,
  ...n
}) {
  const f = r ? "bg-white/85 backdrop-blur-sm" : "bg-white";
  return e.jsx("div", {
    ...n,
    className: `${f} rounded-2xl border border-slate-100 ${i ? "shadow-card-lg" : "shadow-card"} ${l} ${t}`,
    children: s,
  });
}
function ce({
  label: s,
  icon: t,
  type: r = "text",
  error: l,
  className: i = "",
  containerClassName: n = "",
  ...f
}) {
  const [p, d] = a.useState(!1),
    m = r === "password",
    j = m ? (p ? "text" : "password") : r;
  return e.jsxs("div", {
    className: n,
    children: [
      s &&
        e.jsx("label", {
          className: "block text-sm font-semibold text-slate-700 mb-1.5",
          children: s,
        }),
      e.jsxs("div", {
        className: "relative",
        children: [
          t &&
            e.jsx(t, {
              className:
                "absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400",
            }),
          e.jsx("input", {
            ...f,
            type: j,
            className: `w-full ${t ? "pl-11" : "pl-4"} ${m ? "pr-11" : "pr-4"} py-3 rounded-xl border ${l ? "border-red-300 focus:ring-red-500" : "border-slate-200 focus:ring-blue-500"} bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-colors ${i}`,
          }),
          m &&
            e.jsx("button", {
              type: "button",
              onClick: () => d((x) => !x),
              className:
                "absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600",
              tabIndex: -1,
              children: p
                ? e.jsx(wt, { className: "w-5 h-5" })
                : e.jsx(it, { className: "w-5 h-5" }),
            }),
        ],
      }),
      l && e.jsx("p", { className: "mt-1 text-xs text-red-500", children: l }),
    ],
  });
}
const js = {
  purchaser: "from-role-purchaser-from to-role-purchaser-to",
  stockist: "from-role-stockist-from to-role-stockist-to",
  medical: "from-role-medical-from to-role-medical-to",
  staff: "from-role-staff-from to-role-staff-to",
  slate: "from-slate-900 to-slate-800",
  none: "",
};
function Ee({
  title: s,
  subtitle: t,
  role: r = "none",
  onBack: l,
  showBack: i = !0,
  right: n,
  className: f = "",
}) {
  const p = ne(),
    d = js[r] || js.none,
    m = r !== "none";
  return e.jsxs("div", {
    className: `flex items-center gap-3 px-5 py-4 ${m ? `bg-gradient-to-r ${d} text-white` : "bg-white text-slate-900 border-b border-slate-100"} ${f}`,
    children: [
      i &&
        e.jsx("button", {
          onClick: l || (() => p(-1)),
          className: `p-2 rounded-full transition-colors ${m ? "hover:bg-white/15" : "hover:bg-slate-100"}`,
          "aria-label": "Go back",
          children: e.jsx(Xe, { className: "w-5 h-5" }),
        }),
      e.jsxs("div", {
        className: "flex-1 min-w-0",
        children: [
          e.jsx("h1", { className: "text-lg font-bold truncate", children: s }),
          t &&
            e.jsx("p", {
              className: `text-xs truncate ${m ? "text-white/80" : "text-slate-500"}`,
              children: t,
            }),
        ],
      }),
      n,
    ],
  });
}
function Ue({ children: s, className: t = "", variant: r = "default", ...l }) {
  const i =
      "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 transform hover:scale-105 active:scale-95",
    n = {
      default:
        "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 shadow-sm hover:shadow-md",
      primary:
        "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl",
      secondary:
        "bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 border border-white/20",
      success:
        "bg-gradient-to-r from-emerald-500 to-green-500 text-white hover:from-emerald-600 hover:to-green-600 shadow-lg hover:shadow-xl",
      danger:
        "bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600 shadow-lg hover:shadow-xl",
      purchaser:
        "bg-gradient-to-r from-role-purchaser-from to-role-purchaser-to text-white hover:brightness-105 shadow-lg hover:shadow-xl",
      stockist:
        "bg-gradient-to-r from-role-stockist-from to-role-stockist-to text-white hover:brightness-105 shadow-lg hover:shadow-xl",
      medical:
        "bg-gradient-to-r from-role-medical-from to-role-medical-to text-white hover:brightness-105 shadow-lg hover:shadow-xl",
      staff:
        "bg-gradient-to-r from-role-staff-from to-role-staff-to text-white hover:brightness-105 shadow-lg hover:shadow-xl",
    };
  return e.jsx("button", { ...l, className: `${i} ${n[r]} ${t}`, children: s });
}
const Ba = () => {
  const s = ne(),
    [t, r] = a.useState({
      medicalName: "",
      ownerName: "",
      address: "",
      email: "",
      contactNo: "",
      drugLicenseNo: "",
      password: "",
      drugLicenseImage: null,
    }),
    [l, i] = a.useState(""),
    [n, f] = a.useState(!1),
    [p, d] = a.useState(!1),
    [m, j] = a.useState(null),
    [x, u] = a.useState({}),
    [w, v] = a.useState(0),
    I = [
      "medicalName",
      "ownerName",
      "address",
      "email",
      "contactNo",
      "drugLicenseNo",
      "drugLicenseImage",
      "password",
    ];
  a.useEffect(() => {
    var E;
    if (!w) return;
    const h = I.find((z) => x[z]);
    if (!h) {
      (E = document.querySelector('[data-field="submit-error"]')) == null ||
        E.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const k =
      document.querySelector(`[data-field="${h}"]`) ||
      document.querySelector(`[name="${h}"]`);
    k &&
      (k.scrollIntoView({ behavior: "smooth", block: "center" }),
      typeof k.focus == "function" && k.focus({ preventScroll: !0 }));
  }, [w]);
  const C = () => {
    const h = {},
      k = (_) => String(_ || "").trim();
    (k(t.medicalName).length < 2 &&
      (h.medicalName = k(t.medicalName)
        ? "Store name is too short"
        : "Store name is required"),
      k(t.ownerName).length < 2 &&
        (h.ownerName = k(t.ownerName)
          ? "Owner name is too short"
          : "Owner name is required"),
      k(t.address).length < 5 &&
        (h.address = k(t.address)
          ? "Enter the complete address"
          : "Address is required"),
      k(t.email)
        ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(k(t.email)) ||
          (h.email = "Enter a valid email address")
        : (h.email = "Email is required"));
    const E = k(t.contactNo).length;
    E
      ? (E < 7 || E > 20) &&
        (h.contactNo = "Enter a valid phone number (7-20 characters)")
      : (h.contactNo = "Contact number is required");
    const z = k(t.drugLicenseNo).length;
    return (
      z
        ? z < 4 && (h.drugLicenseNo = "Enter a valid drug license number")
        : (h.drugLicenseNo = "Drug license number is required"),
      t.drugLicenseImage ||
        (h.drugLicenseImage = "Drug license image is required"),
      t.password
        ? t.password.length < 8 &&
          (h.password = "Password must be at least 8 characters")
        : (h.password = "Password is required"),
      h
    );
  };
  a.useEffect(() => {
    if (!t.drugLicenseImage) {
      j(null);
      return;
    }
    const h = URL.createObjectURL(t.drugLicenseImage);
    return (j(h), () => URL.revokeObjectURL(h));
  }, [t.drugLicenseImage]);
  const o = (h) => {
      const { name: k, value: E, files: z } = h.target;
      (x[k] && u((_) => ({ ..._, [k]: void 0 })),
        l && i(""),
        r(
          k === "drugLicenseImage"
            ? (_) => ({ ..._, drugLicenseImage: z[0] })
            : (_) => ({ ..._, [k]: E }),
        ));
    },
    c = (h) => {
      (h.preventDefault(),
        h.stopPropagation(),
        h.type === "dragenter" || h.type === "dragover"
          ? d(!0)
          : h.type === "dragleave" && d(!1));
    },
    g = (h) => {
      (h.preventDefault(),
        h.stopPropagation(),
        d(!1),
        h.dataTransfer.files &&
          h.dataTransfer.files[0] &&
          (r((k) => ({ ...k, drugLicenseImage: h.dataTransfer.files[0] })),
          u((k) => ({ ...k, drugLicenseImage: void 0 }))));
    },
    b = async (h) => {
      var z, _, W;
      (h && h.preventDefault && h.preventDefault(), i(""));
      const k = C();
      if ((u(k), Object.keys(k).length > 0)) {
        v((K) => K + 1);
        return;
      }
      f(!0);
      const E = new FormData();
      Object.entries(t).forEach(([K, re]) => {
        re != null && E.append(K, re);
      });
      try {
        const K = await fetch(X("/api/auth/signup"), {
            method: "POST",
            body: E,
          }),
          re = await K.json().catch(() => ({}));
        if (!K.ok) {
          const ie = new Error(re.message || "Registration failed");
          throw ((ie.body = re), ie);
        }
        if (re.success) {
          i("Registration successful! You can now log in.");
          try {
            const ie =
              ((z = re.user) == null ? void 0 : z._id) ||
              ((_ = re.user) == null ? void 0 : _.id) ||
              null;
            ie && localStorage.setItem("pendingUserId", String(ie));
          } catch {}
          setTimeout(() => s("/medical-middle"), 2e3);
        } else throw new Error("Invalid response format from server");
      } catch (K) {
        const re = String(K.message || ""),
          ie = re.toLowerCase(),
          P = {};
        ie.includes("email") && ie.includes("already")
          ? (P.email = "This email is already registered")
          : ie.includes("license") && ie.includes("already")
            ? (P.drugLicenseNo =
                "This drug license number is already registered")
            : (ie.includes("phone") || ie.includes("contact")) &&
              ie.includes("already") &&
              (P.contactNo = "This contact number is already registered");
        const N = Array.isArray((W = K.body) == null ? void 0 : W.errors)
          ? K.body.errors
          : [];
        for (const y of N) {
          const $ = typeof y == "string" ? y : y == null ? void 0 : y.message;
          /password/i.test($ || "")
            ? (P.password = $)
            : /email/i.test($ || "") && (P.email = $);
        }
        Object.keys(P).length > 0
          ? (u((y) => ({ ...y, ...P })), v((y) => y + 1))
          : (i(re || "Registration failed. Please try again."),
            v((y) => y + 1));
      } finally {
        f(!1);
      }
    };
  return e.jsxs("div", {
    className: "min-h-screen bg-gradient-to-br from-orange-50 to-red-50",
    children: [
      e.jsx(Ee, {
        title: "Create Account",
        subtitle: "Register your medical store",
        role: "medical",
      }),
      e.jsxs("div", {
        className: "max-w-md w-full mx-auto px-4 py-8",
        children: [
          e.jsxs(xe, {
            padding: "p-6",
            elevated: !0,
            className: "rounded-4xl",
            children: [
              e.jsx(ce, {
                icon: _s,
                label: "Medical Store Name",
                name: "medicalName",
                placeholder: "Enter store name",
                value: t.medicalName,
                onChange: o,
                error: x.medicalName,
                containerClassName: "mb-4",
              }),
              e.jsx(ce, {
                icon: Me,
                label: "Owner Name",
                name: "ownerName",
                placeholder: "Enter owner's name",
                value: t.ownerName,
                onChange: o,
                error: x.ownerName,
                containerClassName: "mb-4",
              }),
              e.jsx(ce, {
                icon: Re,
                label: "Address",
                name: "address",
                placeholder: "Complete address",
                value: t.address,
                onChange: o,
                error: x.address,
                containerClassName: "mb-4",
              }),
              e.jsx(ce, {
                icon: ze,
                label: "Email Address",
                name: "email",
                type: "email",
                placeholder: "your@email.com",
                value: t.email,
                onChange: o,
                error: x.email,
                containerClassName: "mb-4",
              }),
              e.jsx(ce, {
                icon: Pe,
                label: "Contact Number",
                name: "contactNo",
                type: "tel",
                placeholder: "Phone number",
                value: t.contactNo,
                onChange: o,
                error: x.contactNo,
                containerClassName: "mb-4",
              }),
              e.jsx(ce, {
                icon: Ze,
                label: "Drug License Number",
                name: "drugLicenseNo",
                placeholder: "License number",
                value: t.drugLicenseNo,
                onChange: o,
                error: x.drugLicenseNo,
                containerClassName: "mb-4",
              }),
              e.jsxs("div", {
                className: "mb-4",
                "data-field": "drugLicenseImage",
                children: [
                  e.jsx("label", {
                    className:
                      "block text-sm font-semibold text-slate-700 mb-1.5",
                    children: "Drug License Image",
                  }),
                  e.jsxs("div", {
                    className: `relative border-2 border-dashed rounded-2xl text-center transition-all overflow-hidden ${m ? "border-slate-200" : p ? "border-role-medical bg-orange-50" : "border-slate-200 hover:border-role-medical/60"}`,
                    onDragEnter: c,
                    onDragLeave: c,
                    onDragOver: c,
                    onDrop: g,
                    children: [
                      e.jsx("input", {
                        name: "drugLicenseImage",
                        type: "file",
                        accept: "image/*",
                        onChange: o,
                        className:
                          "absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10",
                      }),
                      m
                        ? e.jsxs("div", {
                            className: "relative h-36",
                            children: [
                              e.jsx("img", {
                                src: m,
                                alt: "Drug license preview",
                                className: "w-full h-full object-cover",
                              }),
                              e.jsxs("div", {
                                className:
                                  "absolute inset-0 bg-white/80 flex flex-col items-center justify-center gap-1",
                                children: [
                                  e.jsx(Ke, {
                                    className: "w-6 h-6 text-emerald-500",
                                  }),
                                  e.jsx("span", {
                                    className:
                                      "text-sm font-bold text-emerald-600",
                                    children: "License Selected",
                                  }),
                                ],
                              }),
                            ],
                          })
                        : e.jsxs("div", {
                            className:
                              "flex flex-col items-center justify-center bg-slate-50 py-8 px-4",
                            children: [
                              e.jsx(la, {
                                className: "w-9 h-9 text-slate-400 mb-2",
                              }),
                              e.jsxs("p", {
                                className: "text-sm text-slate-500",
                                children: [
                                  e.jsx("span", {
                                    className: "font-medium text-role-medical",
                                    children: "Tap to upload",
                                  }),
                                  " ",
                                  "or drag and drop",
                                ],
                              }),
                              e.jsx("p", {
                                className: "text-xs text-slate-400 mt-1",
                                children: "PNG, JPG, GIF up to 10MB",
                              }),
                            ],
                          }),
                    ],
                  }),
                  x.drugLicenseImage &&
                    e.jsx("p", {
                      className: "mt-1 text-xs text-red-500",
                      children: x.drugLicenseImage,
                    }),
                ],
              }),
              e.jsx(ce, {
                icon: Be,
                label: "Password",
                name: "password",
                type: "password",
                placeholder: "Create password",
                value: t.password,
                onChange: o,
                error: x.password,
                containerClassName: "mb-5",
              }),
              e.jsx(Ue, {
                type: "button",
                variant: "medical",
                onClick: b,
                disabled: n,
                className:
                  "w-full py-3.5 disabled:opacity-60 disabled:hover:scale-100 disabled:cursor-not-allowed",
                children: n
                  ? e.jsxs(e.Fragment, {
                      children: [
                        e.jsx("div", {
                          className:
                            "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin",
                        }),
                        "Creating Account...",
                      ],
                    })
                  : "Create Account",
              }),
              l &&
                e.jsxs("div", {
                  "data-field": "submit-error",
                  className: `mt-4 flex items-center gap-2 p-4 rounded-xl ${l.includes("successful") ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`,
                  children: [
                    l.includes("successful")
                      ? e.jsx(Ke, {
                          className: "h-5 w-5 text-green-600 flex-shrink-0",
                        })
                      : e.jsx(Qe, {
                          className: "h-5 w-5 text-red-600 flex-shrink-0",
                        }),
                    e.jsx("span", {
                      className: `text-sm font-medium ${l.includes("successful") ? "text-green-700" : "text-red-700"}`,
                      children: l,
                    }),
                  ],
                }),
              e.jsx("div", {
                className: "mt-6 text-center",
                children: e.jsxs("p", {
                  className: "text-sm text-slate-600",
                  children: [
                    "Already have an account?",
                    " ",
                    e.jsx("button", {
                      type: "button",
                      onClick: () => s("/login"),
                      className:
                        "font-semibold text-role-medical hover:brightness-90 transition-colors",
                      children: "Sign in",
                    }),
                  ],
                }),
              }),
            ],
          }),
          e.jsx("div", {
            className: "mt-6 text-center",
            children: e.jsxs("p", {
              className: "text-xs text-slate-500",
              children: [
                "By registering, you agree to our",
                " ",
                e.jsx("a", {
                  href: "#",
                  className:
                    "text-role-medical hover:brightness-90 font-medium",
                  children: "Terms of Service",
                }),
                " ",
                "and",
                " ",
                e.jsx(ls, {
                  to: "/privacy-policy",
                  className:
                    "text-role-medical hover:brightness-90 font-medium",
                  children: "Privacy Policy",
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
};
function Ua(s) {
  const t = He(),
    r = ne(),
    { company: l, stockists: i } = s,
    n = t.state || {},
    f = l || n.company,
    p = i || n.stockists || [],
    [d, m] = a.useState(null),
    j = {
      hidden: { opacity: 0, y: 8, scale: 0.995 },
      show: (v) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { delay: v * 0.05 },
      }),
      exit: { opacity: 0, y: -8, transition: { duration: 0.18 } },
    },
    x = {
      hidden: { y: 20, opacity: 0 },
      show: { y: 0, opacity: 1, transition: { duration: 0.28 } },
      exit: { y: 20, opacity: 0, transition: { duration: 0.2 } },
    };
  if (!f || !p || p.length === 0)
    return e.jsx("div", {
      className: "min-h-screen bg-blue-50 flex items-center justify-center p-6",
      children: e.jsxs("div", {
        className:
          "bg-white rounded-2xl shadow-lg max-w-lg w-full p-8 text-center",
        children: [
          e.jsx("div", {
            className:
              "mx-auto w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mb-6",
            children: e.jsx(nt, { size: 36, color: "#3B82F6" }),
          }),
          e.jsx("h2", {
            className: "text-3xl font-bold text-gray-800 mb-2",
            children: "No Results Found",
          }),
          e.jsx("p", {
            className: "text-lg text-gray-600 mb-6",
            children: "Please try searching for a different company.",
          }),
          e.jsx("button", {
            onClick: () => (r ? r(-1) : window.history.back()),
            className:
              "mt-2 inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg",
            children: "Go Back",
          }),
        ],
      }),
    });
  const u = ({ stockist: v, index: I }) =>
      e.jsxs(
        _e.div,
        {
          custom: I,
          initial: "hidden",
          animate: "show",
          exit: "exit",
          variants: j,
          className:
            "bg-white rounded-2xl shadow-md overflow-hidden m-2 w-72 cursor-pointer hover:shadow-lg",
          onClick: () => m(I),
          children: [
            v.image
              ? e.jsxs("div", {
                  className: "relative h-44 w-full",
                  children: [
                    e.jsx("img", {
                      src: v.image,
                      alt: v.title,
                      className: "w-full h-full object-cover",
                    }),
                    e.jsx("div", { className: "absolute inset-0 bg-black/30" }),
                  ],
                })
              : e.jsxs("div", {
                  className:
                    "relative h-44 w-full flex items-center justify-center",
                  style: { background: "#DBEAFE" },
                  children: [
                    e.jsx("div", {
                      className: "text-4xl font-extrabold text-white/90",
                      children: (v.title || "").charAt(0),
                    }),
                    e.jsx("div", { className: "absolute inset-0 bg-black/10" }),
                  ],
                }),
            e.jsxs("div", {
              className: "p-5",
              children: [
                e.jsx("h3", {
                  className: "text-xl font-semibold text-gray-800 mb-2",
                  children: v.title,
                }),
                v.address &&
                  e.jsxs("div", {
                    className: "flex items-start gap-3 mt-2",
                    children: [
                      e.jsx(Re, { size: 16, color: "#4B5563" }),
                      e.jsx("p", {
                        className: "text-sm text-gray-600 flex-1",
                        children: v.address,
                      }),
                    ],
                  }),
                v.phone &&
                  e.jsxs("div", {
                    className: "flex items-center gap-3 mt-3",
                    children: [
                      e.jsx(Pe, { size: 16, color: "#4B5563" }),
                      e.jsx("p", {
                        className: "text-sm text-gray-600",
                        children: v.phone,
                      }),
                    ],
                  }),
                e.jsx("div", {
                  className: "mt-4 pt-4 border-t border-gray-100",
                  children: e.jsx("button", {
                    className: "w-full text-blue-600 font-medium",
                    children: "View Details",
                  }),
                }),
              ],
            }),
          ],
        },
        v._id || I,
      ),
    w = ({ stockist: v }) =>
      e.jsxs(
        _e.div,
        {
          initial: "hidden",
          animate: "show",
          exit: "exit",
          variants: x,
          className:
            "bg-white rounded-2xl shadow-xl overflow-hidden max-w-3xl mx-auto",
          children: [
            e.jsxs("div", {
              className: "relative",
              children: [
                v.image
                  ? e.jsx("img", {
                      src: v.image,
                      alt: v.title,
                      className: "w-full h-64 object-cover",
                    })
                  : e.jsx("div", {
                      className: "h-64 bg-blue-600 flex items-center p-6",
                      children: e.jsx("h2", {
                        className: "text-3xl font-bold text-white",
                        children: v.title,
                      }),
                    }),
                e.jsx("button", {
                  onClick: () => m(null),
                  className:
                    "absolute top-4 right-4 bg-white p-2 rounded-full shadow",
                  "aria-label": "close details",
                  children: e.jsx(Ce, { size: 18, color: "#1F2937" }),
                }),
              ],
            }),
            e.jsxs("div", {
              className: "p-6",
              children: [
                v.address &&
                  e.jsxs("div", {
                    className: "flex items-start gap-4 mb-4",
                    children: [
                      e.jsx(Re, { size: 20, color: "#2563EB" }),
                      e.jsxs("div", {
                        children: [
                          e.jsx("div", {
                            className: "font-semibold text-gray-700",
                            children: "Address",
                          }),
                          e.jsx("div", {
                            className: "text-gray-600",
                            children: v.address,
                          }),
                        ],
                      }),
                    ],
                  }),
                v.phone &&
                  e.jsxs("div", {
                    className: "flex items-start gap-4 mb-4",
                    children: [
                      e.jsx(Pe, { size: 20, color: "#2563EB" }),
                      e.jsxs("div", {
                        children: [
                          e.jsx("div", {
                            className: "font-semibold text-gray-700",
                            children: "Phone",
                          }),
                          e.jsx("div", {
                            className: "text-gray-600",
                            children: v.phone,
                          }),
                        ],
                      }),
                    ],
                  }),
                v.medicines &&
                  v.medicines.length > 0 &&
                  e.jsxs("div", {
                    className: "mt-6",
                    children: [
                      e.jsx("h4", {
                        className: "text-xl font-bold mb-4 text-gray-800",
                        children: "Available Medicines",
                      }),
                      e.jsx("div", {
                        className: "space-y-2",
                        children: v.medicines.map((I, C) =>
                          e.jsxs(
                            "div",
                            {
                              className: "flex items-center gap-3",
                              children: [
                                e.jsx("div", {
                                  className:
                                    "w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-medium",
                                  children: C + 1,
                                }),
                                e.jsx("div", {
                                  className: "text-gray-700",
                                  children: I,
                                }),
                              ],
                            },
                            C,
                          ),
                        ),
                      }),
                    ],
                  }),
                e.jsx("div", {
                  className: "mt-8",
                  children: e.jsxs("button", {
                    onClick: () => m(null),
                    className:
                      "inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg",
                    children: [
                      e.jsx(Xe, { size: 18 }),
                      e.jsx("span", {
                        className: "font-medium",
                        children: "Back to All Stockists",
                      }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        },
        v._id || "detail",
      );
  return e.jsxs("div", {
    className: "min-h-screen bg-blue-50 p-6",
    children: [
      e.jsxs("div", {
        className: "bg-white rounded-2xl shadow-md p-6 mb-8 max-w-6xl mx-auto",
        children: [
          e.jsxs("h1", {
            className: "text-3xl font-bold text-gray-800",
            children: [
              e.jsx("span", { className: "text-blue-600", children: f }),
              " Stockists",
            ],
          }),
          e.jsxs("p", {
            className: "mt-2 text-gray-600",
            children: [p.length, " locations found"],
          }),
        ],
      }),
      e.jsx("div", {
        className: "max-w-6xl mx-auto",
        children: e.jsx(Ts, {
          children:
            d === null
              ? e.jsx(
                  _e.div,
                  {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    className: "flex flex-wrap gap-4",
                    children: p.map((v, I) =>
                      e.jsx(u, { stockist: v, index: I }, v._id || I),
                    ),
                  },
                  "list",
                )
              : e.jsx(w, { stockist: p[d] }),
        }),
      }),
    ],
  });
}
function Ja() {
  const { id: s } = Ft(),
    t = ne(),
    [r, l] = a.useState(null),
    [i, n] = a.useState([]),
    [f, p] = a.useState(!0),
    [d, m] = a.useState("");
  a.useEffect(() => {
    let x = !0;
    return (
      (async () => {
        (p(!0), m(""));
        try {
          const u = be("token"),
            w = u ? { Authorization: `Bearer ${u}` } : {},
            [v, I] = await Promise.all([
              fetch(X("/api/company?limit=1000"), { headers: w }),
              fetch(X("/api/medicine?limit=1000"), { headers: w }),
            ]),
            C = await v.json().catch(() => ({})),
            o = await I.json().catch(() => ({}));
          if (!x) return;
          const g = (C && C.data ? C.data : Array.isArray(C) ? C : []).find(
            (k) => String(k._id) === String(s) || String(k.id) === String(s),
          );
          l(g || null);
          const h = (o && o.data ? o.data : Array.isArray(o) ? o : []).filter(
            (k) => {
              try {
                return k
                  ? !!(
                      (k.company &&
                        (String(k.company) === String(s) ||
                          (k.company._id &&
                            String(k.company._id) === String(s)))) ||
                      (k.manufacturer &&
                        (String(k.manufacturer) === String(s) ||
                          (k.manufacturer._id &&
                            String(k.manufacturer._id) === String(s)))) ||
                      (k.companyId && String(k.companyId) === String(s)) ||
                      (g &&
                        k.company &&
                        typeof k.company == "string" &&
                        String(k.company)
                          .toLowerCase()
                          .includes((g.name || "").toLowerCase()))
                    )
                  : !1;
              } catch {
                return !1;
              }
            },
          );
          n(h);
        } catch (u) {
          (console.error("CompanyProducts fetch error", u),
            m("Failed to load products for this company."));
        } finally {
          x && p(!1);
        }
      })(),
      () => (x = !1)
    );
  }, [s]);
  const j = r ? r.name : "Company";
  return e.jsx("div", {
    className:
      "min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50",
    children: e.jsxs("div", {
      className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
      children: [
        e.jsxs("div", {
          className: "mb-8",
          children: [
            e.jsxs("button", {
              onClick: () => t(-1),
              className:
                "group mb-6 inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm hover:shadow-md transition-all duration-200 text-gray-700 hover:text-gray-900",
              children: [
                e.jsx(Et, {
                  className:
                    "w-4 h-4 group-hover:-translate-x-1 transition-transform",
                }),
                e.jsx("span", {
                  className: "text-sm font-medium",
                  children: "Back",
                }),
              ],
            }),
            e.jsx("div", {
              className:
                "bg-white rounded-3xl shadow-lg p-8 border border-gray-100",
              children: e.jsxs("div", {
                className: "flex items-center gap-4",
                children: [
                  e.jsx("div", {
                    className:
                      "w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg",
                    children: e.jsx("span", {
                      className: "bg-white rounded-full p-1 flex",
                      children: e.jsx(ve, { className: "w-9 h-9" }),
                    }),
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("h1", {
                        className: "text-3xl font-bold text-gray-900",
                        children: j,
                      }),
                      e.jsx("p", {
                        className: "text-gray-500 mt-1",
                        children: "Product Catalog",
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        }),
        f &&
          e.jsx("div", {
            className: "flex items-center justify-center py-20",
            children: e.jsxs("div", {
              className: "relative",
              children: [
                e.jsx("div", {
                  className: "w-16 h-16 border-4 border-blue-200 rounded-full",
                }),
                e.jsx("div", {
                  className:
                    "w-16 h-16 border-4 border-blue-500 rounded-full animate-spin border-t-transparent absolute top-0 left-0",
                }),
              ],
            }),
          }),
        d &&
          e.jsxs("div", {
            className:
              "bg-red-50 border border-red-200 rounded-2xl p-6 flex items-center gap-3",
            children: [
              e.jsx("div", {
                className:
                  "w-10 h-10 bg-red-100 rounded-full flex items-center justify-center",
                children: e.jsx("span", {
                  className: "text-red-600 text-xl",
                  children: "!",
                }),
              }),
              e.jsxs("div", {
                children: [
                  e.jsx("p", {
                    className: "text-red-800 font-medium",
                    children: "Error",
                  }),
                  e.jsx("p", {
                    className: "text-red-600 text-sm",
                    children: d,
                  }),
                ],
              }),
            ],
          }),
        !f &&
          !d &&
          e.jsxs(e.Fragment, {
            children: [
              e.jsx("div", {
                className: "mb-6 flex items-center justify-between",
                children: e.jsxs("div", {
                  className: "flex items-center gap-2 text-gray-600",
                  children: [
                    e.jsx(na, { className: "w-5 h-5" }),
                    e.jsxs("span", {
                      className: "text-sm font-medium",
                      children: [
                        i.length,
                        " ",
                        i.length === 1 ? "Product" : "Products",
                        " Available",
                      ],
                    }),
                  ],
                }),
              }),
              i.length === 0
                ? e.jsxs("div", {
                    className:
                      "bg-white rounded-3xl shadow-lg p-16 text-center border border-gray-100",
                    children: [
                      e.jsx("div", {
                        className:
                          "w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4",
                        children: e.jsx(ve, { className: "w-12 h-12" }),
                      }),
                      e.jsx("h3", {
                        className: "text-xl font-semibold text-gray-900 mb-2",
                        children: "No Products Found",
                      }),
                      e.jsx("p", {
                        className: "text-gray-500",
                        children:
                          "This company doesn't have any products listed yet.",
                      }),
                    ],
                  })
                : e.jsx("div", {
                    className:
                      "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
                    children: i.map((x) =>
                      e.jsxs(
                        "div",
                        {
                          className:
                            "group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200",
                          children: [
                            e.jsx("div", {
                              className: "p-6",
                              children: e.jsxs("div", {
                                className: "flex items-start gap-4",
                                children: [
                                  e.jsx("div", {
                                    className:
                                      "w-14 h-14 rounded-xl bg-white ring-1 ring-sky-100 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300",
                                    children: e.jsx(ve, {
                                      className: "w-7 h-7 text-white",
                                    }),
                                  }),
                                  e.jsxs("div", {
                                    className: "flex-1 min-w-0",
                                    children: [
                                      e.jsx("h3", {
                                        className:
                                          "font-bold text-lg text-gray-900 mb-1 group-hover:text-blue-600 transition-colors line-clamp-2",
                                        children:
                                          x.name || x.title || x.medicineName,
                                      }),
                                      e.jsx("p", {
                                        className:
                                          "text-sm text-gray-500 mb-3 line-clamp-1",
                                        children: (() => {
                                          const u =
                                            (x.company &&
                                              (x.company.name || x.company)) ||
                                            (x.manufacturer &&
                                              (x.manufacturer.name ||
                                                x.manufacturer)) ||
                                            x.companyName ||
                                            x.manufacturerName;
                                          return typeof u == "string" &&
                                            /^[0-9a-fA-F]{24}$/.test(u)
                                            ? ""
                                            : u || "";
                                        })(),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                            e.jsx("div", {
                              className:
                                "h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left",
                            }),
                          ],
                        },
                        x._id || x.id || x.name,
                      ),
                    ),
                  }),
            ],
          }),
      ],
    }),
  });
}
function Ga() {
  const s = He(),
    { medicine: t, stockists: r } = s.state || {},
    [l, i] = a.useState(null),
    [n, f] = a.useState(t || ""),
    [p, d] = a.useState(!0);
  if (
    (a.useEffect(() => {
      const u = setTimeout(() => {
        d(!1);
      }, 600);
      return () => clearTimeout(u);
    }, []),
    !t || !r || r.length === 0)
  )
    return e.jsx("div", {
      className: "min-h-screen flex items-center justify-center bg-slate-50",
      children: e.jsx(_e.div, {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.5 },
        children: e.jsxs(xe, {
          padding: "p-8",
          elevated: !0,
          className: "text-center rounded-4xl max-w-md mx-4",
          children: [
            e.jsx("div", {
              className:
                "w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6",
              children: e.jsx(Ce, { size: 40, className: "text-red-500" }),
            }),
            e.jsx("h1", {
              className: "text-3xl font-bold mb-4 text-slate-800",
              children: "No Results Found",
            }),
            e.jsx("p", {
              className: "text-slate-500 mb-6",
              children:
                "We couldn't find any stockists for your search. Please try searching for a different medicine.",
            }),
            e.jsx("button", {
              className:
                "bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-xl shadow-card transform transition-all hover:scale-105",
              onClick: () => window.history.back(),
              children: "Go Back",
            }),
          ],
        }),
      }),
    });
  const m = r.filter((u) => {
      var w;
      return (w = u.Medicines) == null
        ? void 0
        : w.some((v) => v.toLowerCase().includes(n.toLowerCase()));
    }),
    j = ({ stockist: u, index: w }) => {
      var v;
      return e.jsxs(_e.div, {
        className:
          "bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-card hover:shadow-card-lg transition-all duration-300 cursor-pointer",
        onClick: () => i(u),
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, scale: 0.95 },
        transition: { duration: 0.3, delay: w * 0.05 },
        whileHover: { y: -5 },
        whileTap: { scale: 0.98 },
        children: [
          e.jsxs("div", {
            className: "p-5 flex items-start gap-4",
            children: [
              e.jsx("div", {
                className:
                  "flex-shrink-0 w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center",
                children: e.jsx("span", {
                  className: "text-xl font-bold text-sky-600",
                  children: (u.title || "S").charAt(0).toUpperCase(),
                }),
              }),
              e.jsxs("div", {
                className: "flex-1 min-w-0",
                children: [
                  e.jsx("h3", {
                    className:
                      "text-lg font-bold text-slate-800 mb-2 line-clamp-1",
                    children: u.title,
                  }),
                  e.jsxs("div", {
                    className: "space-y-1.5",
                    children: [
                      u.phone &&
                        e.jsxs("div", {
                          className: "flex items-center text-sm text-slate-500",
                          children: [
                            e.jsx(Pe, {
                              size: 14,
                              className: "mr-2 text-slate-400",
                            }),
                            e.jsx("span", { children: u.phone }),
                          ],
                        }),
                      u.address &&
                        e.jsxs("div", {
                          className: "flex items-center text-sm text-slate-500",
                          children: [
                            e.jsx(Re, {
                              size: 14,
                              className: "mr-2 text-slate-400",
                            }),
                            e.jsx("span", {
                              className: "line-clamp-1",
                              children: u.address,
                            }),
                          ],
                        }),
                    ],
                  }),
                ],
              }),
              u.phone &&
                e.jsx("button", {
                  onClick: (I) => {
                    (I.stopPropagation(),
                      (window.location.href = `tel:${u.phone}`));
                  },
                  className:
                    "flex-shrink-0 w-10 h-10 rounded-full bg-sky-50 hover:bg-sky-100 flex items-center justify-center transition-colors",
                  "aria-label": `Call ${u.title}`,
                  children: e.jsx(Pe, { size: 16, className: "text-sky-600" }),
                }),
            ],
          }),
          e.jsxs("div", {
            className:
              "flex items-center px-5 py-3 border-t border-slate-100 bg-slate-50/60",
            children: [
              e.jsx(ve, { size: 14, className: "mr-2 text-sky-500" }),
              e.jsxs("span", {
                className: "text-xs font-semibold text-sky-600",
                children: [
                  ((v = u.Medicines) == null ? void 0 : v.length) || 0,
                  " medicine(s) available",
                ],
              }),
            ],
          }),
        ],
      });
    },
    x = () =>
      l
        ? e.jsx(_e.div, {
            className:
              "fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4",
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            onClick: () => i(null),
            children: e.jsxs(_e.div, {
              className:
                "bg-white rounded-4xl shadow-card-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto",
              initial: { opacity: 0, scale: 0.9, y: 20 },
              animate: { opacity: 1, scale: 1, y: 0 },
              exit: { opacity: 0, scale: 0.9 },
              transition: { type: "spring", damping: 25 },
              onClick: (u) => u.stopPropagation(),
              children: [
                l.image
                  ? e.jsxs("div", {
                      className: "relative h-56 md:h-64",
                      children: [
                        e.jsx("img", {
                          src: l.image,
                          alt: l.title,
                          className: "w-full h-full object-cover",
                        }),
                        e.jsx("div", {
                          className:
                            "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent",
                        }),
                        e.jsx("button", {
                          className:
                            "absolute top-4 left-4 bg-white p-2 rounded-full text-gray-800 hover:bg-gray-100",
                          onClick: () => i(null),
                          children: e.jsx(Xe, { size: 24 }),
                        }),
                      ],
                    })
                  : e.jsxs("div", {
                      className:
                        "relative h-40 bg-gradient-to-r from-sky-500 to-cyan-600 flex items-center justify-center",
                      children: [
                        e.jsx(Ms, { size: 60, className: "text-white" }),
                        e.jsx("button", {
                          className:
                            "absolute top-4 left-4 bg-white p-2 rounded-full text-gray-800 hover:bg-gray-100",
                          onClick: () => i(null),
                          children: e.jsx(Xe, { size: 24 }),
                        }),
                      ],
                    }),
                e.jsxs("div", {
                  className: "p-6 md:p-8",
                  children: [
                    e.jsx("h2", {
                      className: "text-3xl font-bold mb-2 text-gray-800",
                      children: l.title,
                    }),
                    e.jsxs("div", {
                      className: "grid grid-cols-1 md:grid-cols-2 gap-6 mt-6",
                      children: [
                        e.jsx("div", {
                          className: "space-y-4",
                          children: e.jsxs("div", {
                            className: "bg-sky-50 p-4 rounded-2xl",
                            children: [
                              e.jsxs("h3", {
                                className:
                                  "text-lg font-semibold text-gray-800 mb-3 flex items-center",
                                children: [
                                  e.jsx(rt, {
                                    size: 20,
                                    className: "mr-2 text-sky-600",
                                  }),
                                  "Contact Information",
                                ],
                              }),
                              e.jsxs("div", {
                                className: "space-y-3",
                                children: [
                                  l.phone &&
                                    e.jsxs("div", {
                                      className: "flex items-center",
                                      children: [
                                        e.jsx(Pe, {
                                          size: 18,
                                          className: "mr-3 text-sky-500",
                                        }),
                                        e.jsxs("div", {
                                          children: [
                                            e.jsx("div", {
                                              className:
                                                "text-sm text-gray-500",
                                              children: "Phone",
                                            }),
                                            e.jsx("div", {
                                              className: "font-medium",
                                              children: l.phone,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  l.address &&
                                    e.jsxs("div", {
                                      className: "flex items-start",
                                      children: [
                                        e.jsx(Re, {
                                          size: 18,
                                          className: "mr-3 mt-1 text-sky-500",
                                        }),
                                        e.jsxs("div", {
                                          children: [
                                            e.jsx("div", {
                                              className:
                                                "text-sm text-gray-500",
                                              children: "Address",
                                            }),
                                            e.jsx("div", {
                                              className: "font-medium",
                                              children: l.address,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  e.jsxs("div", {
                                    className: "flex items-start",
                                    children: [
                                      e.jsx(qt, {
                                        size: 18,
                                        className: "mr-3 mt-1 text-sky-500",
                                      }),
                                      e.jsxs("div", {
                                        children: [
                                          e.jsx("div", {
                                            className: "text-sm text-gray-500",
                                            children: "Business Hours",
                                          }),
                                          e.jsx("div", {
                                            className: "font-medium",
                                            children: "Mon-Sat: 9am - 8pm",
                                          }),
                                          e.jsx("div", {
                                            className: "text-sm text-gray-500",
                                            children: "Sunday: Closed",
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        e.jsx("div", {
                          children: e.jsxs("div", {
                            className: "bg-green-50 p-4 rounded-2xl",
                            children: [
                              e.jsxs("h3", {
                                className:
                                  "text-lg font-semibold text-gray-800 mb-3 flex items-center",
                                children: [
                                  e.jsx(ve, {
                                    size: 20,
                                    className: "mr-2 text-green-600",
                                  }),
                                  "Available Medicines",
                                ],
                              }),
                              l.Medicines && l.Medicines.length > 0
                                ? e.jsx("ul", {
                                    className: "space-y-2",
                                    children: l.Medicines.map((u, w) =>
                                      e.jsxs(
                                        "li",
                                        {
                                          className:
                                            "flex items-center bg-white p-3 rounded-lg shadow-sm",
                                          children: [
                                            e.jsx("span", {
                                              className:
                                                "w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3",
                                              children: e.jsx(ve, {
                                                size: 16,
                                                className: "text-green-600",
                                              }),
                                            }),
                                            e.jsx("span", {
                                              className: "font-medium",
                                              children: u,
                                            }),
                                          ],
                                        },
                                        w,
                                      ),
                                    ),
                                  })
                                : e.jsx("p", {
                                    className: "text-gray-600",
                                    children: "No medicines listed",
                                  }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className:
                        "mt-8 pt-4 border-t border-gray-200 flex justify-between items-center",
                      children: [
                        e.jsx("p", {
                          className: "text-sm text-gray-500",
                          children: "Last updated: April 28, 2025",
                        }),
                        e.jsx("button", {
                          className:
                            "bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-xl shadow-card transition-all hover:shadow-card-lg",
                          onClick: () => i(null),
                          children: "Close Details",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          })
        : null;
  return p
    ? e.jsx("div", {
        className:
          "min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100",
        children: e.jsxs("div", {
          className: "flex flex-col items-center",
          children: [
            e.jsx("div", {
              className:
                "w-16 h-16 border-4 border-blue-400 border-t-blue-600 rounded-full animate-spin",
            }),
            e.jsx("p", {
              className: "mt-4 text-lg text-gray-700",
              children: "Loading stockists...",
            }),
          ],
        }),
      })
    : e.jsx("div", {
        className: "min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100",
        children: e.jsxs("div", {
          className: "max-w-6xl mx-auto p-4 md:p-6",
          children: [
            e.jsxs("div", {
              className: "mb-8",
              children: [
                e.jsxs(_e.div, {
                  className:
                    "flex flex-col md:flex-row md:items-center md:justify-between",
                  initial: { opacity: 0, y: -20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.4 },
                  children: [
                    e.jsxs("div", {
                      className: "mb-4 md:mb-0",
                      children: [
                        e.jsxs("h1", {
                          className:
                            "text-3xl md:text-4xl font-extrabold text-gray-800",
                          children: [
                            e.jsx("span", {
                              className: "text-blue-700",
                              children: "Medicine",
                            }),
                            " Stockists",
                          ],
                        }),
                        e.jsxs("p", {
                          className: "text-gray-600 mt-2",
                          children: [
                            "Showing stockists with",
                            " ",
                            e.jsx("span", {
                              className: "font-semibold text-blue-600",
                              children: t,
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "relative w-full md:w-64",
                      children: [
                        e.jsx("div", {
                          className:
                            "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",
                          children: e.jsx(Te, {
                            size: 18,
                            className: "text-gray-400",
                          }),
                        }),
                        e.jsx("input", {
                          type: "text",
                          className:
                            "bg-white border border-gray-200 text-gray-700 rounded-lg pl-10 pr-4 py-2 w-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300",
                          placeholder: "Search medicines...",
                          value: n,
                          onChange: (u) => f(u.target.value),
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsx(_e.div, {
                  className:
                    "mt-4 bg-blue-600 text-white p-4 rounded-lg shadow-md",
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.4, delay: 0.2 },
                  children: e.jsxs("div", {
                    className: "flex items-start",
                    children: [
                      e.jsx(ve, { size: 24, className: "mr-3 mt-1" }),
                      e.jsxs("div", {
                        children: [
                          e.jsx("h2", {
                            className: "font-bold text-lg",
                            children: "Why Choose Local Stockists?",
                          }),
                          e.jsx("p", {
                            className: "mt-1 text-blue-100",
                            children:
                              "Supporting local stockists ensures you get authentic medicines and personalized service. Click on any stockist to see more details.",
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
            e.jsx(Ts, {
              mode: "wait",
              children: l
                ? e.jsx(x, {})
                : e.jsx(_e.div, {
                    className:
                      "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    transition: { duration: 0.3 },
                    children:
                      m.length > 0
                        ? m.map((u, w) =>
                            e.jsx(j, { stockist: u, index: w }, w),
                          )
                        : e.jsx("div", {
                            className:
                              "col-span-full flex justify-center py-16",
                            children: e.jsxs("div", {
                              className:
                                "bg-white p-8 rounded-xl shadow-lg text-center max-w-md",
                              children: [
                                e.jsx("div", {
                                  className:
                                    "w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6",
                                  children: e.jsx(rt, {
                                    size: 32,
                                    className: "text-amber-500",
                                  }),
                                }),
                                e.jsx("h3", {
                                  className:
                                    "text-2xl font-bold text-gray-800 mb-2",
                                  children: "No Results",
                                }),
                                e.jsxs("p", {
                                  className: "text-gray-600",
                                  children: [
                                    'No stockists found with medicine "',
                                    e.jsx("strong", { children: n }),
                                    '". Try searching for a different medicine or checking your spelling.',
                                  ],
                                }),
                              ],
                            }),
                          }),
                  }),
            }),
            e.jsx(_e.div, {
              className: "mt-12 text-center text-gray-500 text-sm",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 0.5, duration: 0.4 },
              children: e.jsx("p", {
                children:
                  "© 2025 DK Pharma. All stockist information is updated regularly.",
              }),
            }),
          ],
        }),
      });
}
const Va = () => {
    const s = (() => {
        try {
          const h = localStorage.getItem("user");
          return h ? JSON.parse(h) : null;
        } catch {
          return null;
        }
      })(),
      [t, r] = a.useState(s || null),
      [l, i] = a.useState(""),
      [n, f] = a.useState(!1),
      p = ne();
    a.useEffect(() => {
      let h = !0;
      return (
        (async () => {
          try {
            const k = be("token");
            if (!k) {
              if (!s) {
                p("/login", { replace: !0 });
                return;
              }
              return;
            }
            f(!0);
            const E = await fetch(X("/api/auth/me"), {
                headers: { Authorization: `Bearer ${k}` },
              }),
              z = await E.json().catch(() => ({}));
            if (!h) return;
            if (E.ok && z && z.success && z.user) {
              r(z.user);
              try {
                const _ = be("token");
                _ && k === _
                  ? localStorage.setItem("user", JSON.stringify(z.user))
                  : console.debug(
                      "Profile: skipped writing user because token changed",
                      {
                        tokenAtRequest: k && k.slice(0, 12) + "...",
                        currentToken: _ && _.slice(0, 12) + "...",
                      },
                    );
              } catch {}
            } else z && z.message && i(z.message);
          } catch (k) {
            (console.warn("Profile: failed to load current user", k),
              i("Failed to load profile"));
          } finally {
            h && f(!1);
          }
        })(),
        () => {
          h = !1;
        }
      );
    }, []);
    const d = () => {
        Yt(p);
      },
      m = ({ imageUrl: h }) => {
        const k = (() => {
          const E = t && (t.ownerName || t.medicalName || "");
          return E
            ? E.split(" ")
                .map((z) => z[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()
            : "U";
        })();
        return e.jsxs("div", {
          className: "relative",
          children: [
            e.jsx("div", {
              className:
                "w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg overflow-hidden bg-white",
              children: h
                ? e.jsx("img", {
                    src: h,
                    alt: "profile",
                    className: "w-full h-full object-cover",
                  })
                : e.jsx("div", {
                    className:
                      "w-full h-full bg-gradient-to-br from-cyan-400 to-cyan-500 flex items-center justify-center text-white text-xl font-bold",
                    children: k,
                  }),
            }),
            e.jsx("div", {
              className:
                "absolute -top-1 -right-1 w-6 h-6 bg-orange-400 rounded-full",
            }),
            e.jsx("div", {
              className:
                "absolute -bottom-1 -left-1 w-5 h-5 bg-orange-300 rounded-full",
            }),
          ],
        });
      },
      j = (h) =>
        !h || typeof h != "string"
          ? null
          : h.startsWith("//")
            ? `https:${h}`
            : h.startsWith("http://") || h.startsWith("https://")
              ? h
              : X(h.startsWith("/") ? h : `/${h}`),
      [x, u] = a.useState(!1),
      w = j(
        (t == null ? void 0 : t.profileImageUrl) ||
          (t == null ? void 0 : t.profileImage) ||
          (t == null ? void 0 : t.profileImageUrl) ||
          (t == null ? void 0 : t.photo) ||
          (t && t.logo && t.logo.url) ||
          null,
      ),
      v =
        (t == null ? void 0 : t.name) ||
        (t == null ? void 0 : t.medicalName) ||
        "",
      I =
        (t == null ? void 0 : t.contactPerson) ||
        (t == null ? void 0 : t.ownerName) ||
        "",
      C = (t == null ? void 0 : t.email) || "",
      o =
        (t == null ? void 0 : t.phone) ||
        (t == null ? void 0 : t.contactNo) ||
        (t == null ? void 0 : t.cntxNumber) ||
        "",
      c =
        typeof (t == null ? void 0 : t.address) == "object" &&
        t.address !== null
          ? [
              t.address.street,
              t.address.city,
              t.address.state,
              t.address.pincode,
            ]
              .filter(Boolean)
              .join(", ")
          : (t == null ? void 0 : t.address) || "",
      g =
        (t == null ? void 0 : t.licenseNumber) ||
        (t == null ? void 0 : t.drugLicenseNo) ||
        (t == null ? void 0 : t.druglicenseNo) ||
        null,
      b = j(
        (t == null ? void 0 : t.licenseImageUrl) ||
          (t == null ? void 0 : t.drugLicenseImage) ||
          (t == null ? void 0 : t.licenseImage) ||
          null,
      );
    return e.jsx("div", {
      className:
        "min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 lg:px-8 lg:py-12",
      children: e.jsxs("div", {
        className: "max-w-2xl lg:max-w-5xl mx-auto",
        children: [
          e.jsxs("div", {
            className: "relative text-center mb-8 lg:mb-10 mt-2",
            children: [
              e.jsx("button", {
                onClick: () => p(-1),
                className:
                  "absolute left-0 top-0 p-2.5 rounded-full bg-slate-200 hover:bg-slate-300 transition-colors shadow-sm",
                "aria-label": "Go back",
                children: e.jsx(Et, { className: "w-5 h-5 text-slate-900" }),
              }),
              e.jsx("div", {
                className: "flex justify-center mb-4",
                children: e.jsx(m, { imageUrl: w }),
              }),
              e.jsx("h1", {
                className:
                  "text-3xl lg:text-4xl font-bold bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent mb-2",
                children: "Your Profile",
              }),
              e.jsx("p", {
                className: "text-gray-600 font-medium",
                children: "Manage your medical store information",
              }),
            ],
          }),
          n &&
            e.jsxs("div", {
              className:
                "bg-white rounded-3xl shadow-xl p-8 text-center border-2 border-gray-100 mb-6",
              children: [
                e.jsx("div", {
                  className:
                    "w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4",
                  children: e.jsx("div", {
                    className:
                      "w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin",
                  }),
                }),
                e.jsx("p", {
                  className: "text-gray-600 text-lg font-medium",
                  children: "Loading your profile...",
                }),
              ],
            }),
          l &&
            e.jsx("div", {
              className:
                "bg-red-50 text-red-700 px-6 py-4 rounded-2xl border-2 border-red-200 mb-6 shadow-lg",
              children: e.jsxs("div", {
                className: "flex items-center gap-3",
                children: [
                  e.jsx("div", {
                    className:
                      "w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0",
                    children: e.jsx("span", {
                      className: "text-red-600 text-lg",
                      children: "⚠",
                    }),
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("h3", {
                        className: "font-semibold",
                        children: "Error Loading Profile",
                      }),
                      e.jsx("p", { children: l }),
                    ],
                  }),
                ],
              }),
            }),
          !n &&
            !t &&
            e.jsx("div", {
              className:
                "bg-white rounded-3xl shadow-xl p-8 text-center border-2 border-gray-100 mb-6",
              children: e.jsxs("p", {
                className: "text-gray-700",
                children: [
                  "You are not logged in. Please ",
                  e.jsx("button", {
                    onClick: () => p("/login"),
                    className: "text-cyan-600 underline",
                    children: "sign in",
                  }),
                  " to view your profile.",
                ],
              }),
            }),
          t &&
            e.jsxs("div", {
              className: "space-y-6 lg:space-y-8",
              children: [
                e.jsxs("div", {
                  className:
                    "bg-white rounded-3xl shadow-xl p-6 lg:p-8 border-2 border-gray-100",
                  children: [
                    e.jsxs("h2", {
                      className:
                        "text-xl font-bold text-gray-800 mb-5 flex items-center gap-2",
                      children: [
                        e.jsx(Ds, { className: "w-6 h-6 text-cyan-500" }),
                        "Store Information",
                      ],
                    }),
                    e.jsxs("div", {
                      className:
                        "grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6",
                      children: [
                        e.jsxs("div", {
                          className:
                            "bg-gradient-to-br from-cyan-50 to-cyan-100 p-5 lg:p-6 rounded-2xl border-2 border-cyan-200 flex flex-col justify-between",
                          children: [
                            e.jsxs("div", {
                              className: "flex items-center gap-2 mb-2",
                              children: [
                                e.jsx(_s, {
                                  className: "w-5 h-5 text-cyan-600",
                                }),
                                e.jsx("span", {
                                  className:
                                    "text-gray-600 text-sm font-semibold",
                                  children: "Medical Store Name",
                                }),
                              ],
                            }),
                            e.jsx("p", {
                              className: "text-gray-900 font-bold text-lg",
                              children: v,
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className:
                            "bg-gradient-to-br from-orange-50 to-orange-100 p-5 lg:p-6 rounded-2xl border-2 border-orange-200 flex flex-col justify-between",
                          children: [
                            e.jsxs("div", {
                              className: "flex items-center gap-2 mb-2",
                              children: [
                                e.jsx(Me, {
                                  className: "w-5 h-5 text-orange-600",
                                }),
                                e.jsx("span", {
                                  className:
                                    "text-gray-600 text-sm font-semibold",
                                  children: "Owner Name",
                                }),
                              ],
                            }),
                            e.jsx("p", {
                              className: "text-gray-900 font-bold text-lg",
                              children: I,
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className:
                            "bg-gradient-to-br from-purple-50 to-purple-100 p-5 lg:p-6 rounded-2xl border-2 border-purple-200 flex flex-col justify-between",
                          children: [
                            e.jsxs("div", {
                              className: "flex items-center gap-2 mb-2",
                              children: [
                                e.jsx(ze, {
                                  className: "w-5 h-5 text-purple-600",
                                }),
                                e.jsx("span", {
                                  className:
                                    "text-gray-600 text-sm font-semibold",
                                  children: "Email Address",
                                }),
                              ],
                            }),
                            e.jsx("p", {
                              className: "text-gray-900 font-bold break-all",
                              children: C,
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className:
                            "bg-gradient-to-br from-green-50 to-green-100 p-5 lg:p-6 rounded-2xl border-2 border-green-200 flex flex-col justify-between",
                          children: [
                            e.jsxs("div", {
                              className: "flex items-center gap-2 mb-2",
                              children: [
                                e.jsx(Pe, {
                                  className: "w-5 h-5 text-green-600",
                                }),
                                e.jsx("span", {
                                  className:
                                    "text-gray-600 text-sm font-semibold",
                                  children: "Contact Number",
                                }),
                              ],
                            }),
                            e.jsx("p", {
                              className: "text-gray-900 font-bold",
                              children: o,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className:
                    "bg-white rounded-3xl shadow-xl p-6 lg:p-8 border-2 border-gray-100",
                  children: [
                    e.jsxs("h2", {
                      className:
                        "text-xl font-bold text-gray-800 mb-5 flex items-center gap-2",
                      children: [
                        e.jsx(Re, { className: "w-6 h-6 text-cyan-500" }),
                        "Location & License",
                      ],
                    }),
                    e.jsxs("div", {
                      className:
                        "grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6",
                      children: [
                        e.jsxs("div", {
                          className:
                            "bg-gradient-to-br from-blue-50 to-blue-100 p-5 lg:p-6 rounded-2xl border-2 border-blue-200 flex flex-col justify-between",
                          children: [
                            e.jsxs("div", {
                              className: "flex items-center gap-2 mb-2",
                              children: [
                                e.jsx(ia, {
                                  className: "w-5 h-5 text-blue-600",
                                }),
                                e.jsx("span", {
                                  className:
                                    "text-gray-600 text-sm font-semibold",
                                  children: "Store Address",
                                }),
                              ],
                            }),
                            e.jsx("p", {
                              className: "text-gray-900 font-bold",
                              children: c,
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className:
                            "bg-gradient-to-br from-amber-50 to-amber-100 p-5 lg:p-6 rounded-2xl border-2 border-amber-200 flex flex-col justify-between",
                          children: [
                            e.jsxs("div", {
                              className: "flex items-center gap-2 mb-2",
                              children: [
                                e.jsx(At, {
                                  className: "w-5 h-5 text-amber-600",
                                }),
                                e.jsx("span", {
                                  className:
                                    "text-gray-600 text-sm font-semibold",
                                  children: "Drug License Number",
                                }),
                              ],
                            }),
                            e.jsx("p", {
                              className:
                                "text-gray-900 font-bold text-lg font-mono",
                              children:
                                g ||
                                e.jsx("span", {
                                  className: "text-gray-400",
                                  children: "Not provided",
                                }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className:
                    "bg-white rounded-3xl shadow-xl p-6 lg:p-8 border-2 border-gray-100",
                  children: [
                    e.jsxs("h2", {
                      className:
                        "text-xl font-bold text-gray-800 mb-4 flex items-center gap-2",
                      children: [
                        e.jsx(ss, { className: "w-6 h-6 text-cyan-500" }),
                        "Drug License",
                      ],
                    }),
                    e.jsx("div", {
                      className:
                        "max-w-xl mx-auto border-2 border-dashed border-gray-300 rounded-2xl overflow-hidden bg-slate-50 p-3 shadow-inner flex items-center justify-center",
                      children: b
                        ? e.jsx("img", {
                            src: b,
                            alt: "Drug License",
                            className:
                              "w-full h-64 lg:h-80 object-contain rounded-xl bg-white shadow-sm",
                          })
                        : e.jsxs("div", {
                            className:
                              "h-64 lg:h-80 flex flex-col items-center justify-center text-gray-400",
                            children: [
                              e.jsx(ss, {
                                className: "w-16 h-16 mb-3 text-gray-300",
                              }),
                              e.jsx("p", {
                                className:
                                  "text-center font-semibold text-gray-500",
                                children: "No image uploaded",
                              }),
                              e.jsx("p", {
                                className: "text-sm text-gray-400 mt-1",
                                children: "Upload your drug license",
                              }),
                            ],
                          }),
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className:
                    "bg-white rounded-3xl shadow-xl p-6 lg:p-8 border-2 border-gray-100",
                  children: [
                    e.jsx("h2", {
                      className:
                        "text-lg font-bold text-gray-800 mb-4 text-center lg:text-left",
                      children: "Quick Actions",
                    }),
                    e.jsx("div", {
                      className: "flex justify-center lg:justify-start",
                      children: e.jsxs("button", {
                        onClick: d,
                        className:
                          "w-full lg:w-auto lg:px-10 flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-5 py-3.5 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 active:scale-95",
                        children: [
                          e.jsx(zs, { className: "w-5 h-5" }),
                          e.jsx("span", { children: "Logout" }),
                        ],
                      }),
                    }),
                  ],
                }),
              ],
            }),
        ],
      }),
    });
  },
  Ha = [
    {
      title: "Purchaser Management",
      subtitle: "View all registered purchasers",
      icon: qe,
      gradient: "from-blue-500 to-blue-600",
      path: "/admin/purchasers",
    },
    {
      title: "Stockist Management",
      subtitle: "Verify and approve supplier applications",
      icon: nt,
      gradient: "from-teal-500 to-teal-600",
      path: "/admin/stockists",
    },
    {
      title: "Medical Management",
      subtitle: "Approve or decline medical retailer registrations",
      icon: Ms,
      gradient: "from-rose-500 to-rose-600",
      path: "/user-admin",
    },
    {
      title: "Create Company",
      subtitle: "Register a new pharmaceutical company",
      icon: oa,
      gradient: "from-amber-400 to-amber-600",
      path: "/adminCreateCompany",
    },
    {
      title: "Create Stockist",
      subtitle: "Add a new supplier/stockist account",
      icon: ns,
      gradient: "from-indigo-500 to-indigo-600",
      path: "/adminCreateStockist",
    },
    {
      title: "Create Medicine",
      subtitle: "Add new medicine with assignments",
      icon: ve,
      gradient: "from-white to-white ring-1 ring-pink-200",
      path: "/adminCreateMedicine",
    },
    {
      title: "Ads Management",
      subtitle: "Create, release, pause, and manage advertisements",
      icon: St,
      gradient: "from-cyan-500 to-cyan-600",
      path: "/admin/ads",
    },
    {
      title: "Announcements",
      subtitle: "Create, release, pause, and manage announcements",
      icon: Bt,
      gradient: "from-emerald-500 to-emerald-600",
      path: "/admin/announcements",
    },
  ];
function Wa() {
  const [s, t] = a.useState(!1),
    r = (() => {
      try {
        return ne();
      } catch {
        return null;
      }
    })();
  a.useEffect(() => {
    try {
      const n = localStorage.getItem("user");
      if (!n) return;
      const f = JSON.parse(n);
      t(f && f.role === "admin");
    } catch (n) {
      console.warn("AdminPanel: could not read user from storage", n);
    }
  }, []);
  const l = (() => {
      try {
        const n = localStorage.getItem("user");
        if (!n) return !1;
        const f = JSON.parse(n);
        return (
          (f && (f.email || f.contactNo || "")).toString().toLowerCase() ===
          "danishkhaannn34@gmail.com"
        );
      } catch {
        return !1;
      }
    })(),
    i = (n) => {
      r ? r(n) : (window.location.href = n);
    };
  return !s && !l
    ? e.jsxs("div", {
        className: "min-h-screen bg-slate-50",
        children: [
          e.jsx(Ee, { title: "Admin Panel", role: "slate", showBack: !0 }),
          e.jsx("div", {
            className: "p-6",
            children: e.jsx(xe, {
              children: e.jsx("p", {
                className: "text-slate-500",
                children: "You must be an admin to access this page.",
              }),
            }),
          }),
        ],
      })
    : e.jsxs("div", {
        className: "min-h-screen bg-slate-50",
        children: [
          e.jsx(Ee, { title: "Admin Panel", role: "slate", showBack: !0 }),
          e.jsx("div", {
            className: "max-w-2xl mx-auto p-6 space-y-4",
            children: Ha.map((n) => {
              const f = n.icon;
              return e.jsxs(
                xe,
                {
                  padding: "p-5",
                  elevated: !0,
                  onClick: () => i(n.path),
                  className:
                    "flex items-center gap-5 cursor-pointer transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99]",
                  children: [
                    e.jsx("div", {
                      className: `w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br ${n.gradient} flex items-center justify-center shadow-md`,
                      children: e.jsx(f, { className: "w-8 h-8 text-white" }),
                    }),
                    e.jsxs("div", {
                      className: "flex-1 min-w-0",
                      children: [
                        e.jsx("h3", {
                          className: "text-base font-bold text-slate-800",
                          children: n.title,
                        }),
                        e.jsx("p", {
                          className: "text-sm text-slate-500 leading-snug",
                          children: n.subtitle,
                        }),
                      ],
                    }),
                    e.jsx(Ct, { className: "w-6 h-6 text-slate-400 shrink-0" }),
                  ],
                },
                n.path,
              );
            }),
          }),
          e.jsx("div", {
            className: "text-center pb-10",
            children: e.jsx("p", {
              className:
                "text-xs font-semibold tracking-widest text-slate-400 uppercase",
              children: "Logged in as Administrator",
            }),
          }),
        ],
      });
}
const ws = async (s) => {
    const t = "https://api.cloudinary.com/v1_1/dspnmgzwh/image/upload",
      r = "project1",
      l = new FormData();
    (l.append("file", s), l.append("upload_preset", r));
    try {
      const n = await (await fetch(t, { method: "POST", body: l })).json();
      if (n.error) throw new Error("Image upload failed");
      return n.secure_url;
    } catch (i) {
      throw new Error("Error uploading image to Cloudinary: " + i.message);
    }
  },
  dt = ({ icon: s, title: t }) =>
    e.jsxs("div", {
      className: "flex items-center gap-3 mb-5 mt-6",
      children: [
        e.jsx("div", {
          className:
            "w-10 h-10 rounded-2xl bg-gradient-to-br from-role-stockist-from to-role-stockist-to flex items-center justify-center text-white shadow-lg",
          children: e.jsx(s, { className: "w-5 h-5" }),
        }),
        e.jsx("h3", {
          className: "text-base font-bold text-gray-800",
          children: t,
        }),
      ],
    }),
  Ns = ({ label: s, onChange: t, preview: r, fileName: l }) =>
    e.jsxs("div", {
      className: "mb-4",
      children: [
        e.jsx("label", {
          className: "block text-xs font-medium text-gray-600 mb-2",
          children: s,
        }),
        e.jsxs("label", {
          className: "block",
          children: [
            e.jsx("input", {
              type: "file",
              accept: "image/*",
              onChange: t,
              className: "hidden",
            }),
            e.jsx("div", {
              className:
                "relative bg-gradient-to-br from-role-stockist-from to-role-stockist-to rounded-3xl p-6 text-center cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden",
              children: r
                ? e.jsxs("div", {
                    className: "flex flex-col items-center gap-2",
                    children: [
                      e.jsx("img", {
                        src: r,
                        alt: l || "preview",
                        className:
                          "w-20 h-20 rounded-2xl object-cover border-2 border-white/80 shadow-md",
                      }),
                      e.jsxs("p", {
                        className:
                          "text-xs font-semibold text-white flex items-center gap-1",
                        children: [
                          e.jsx(ot, { className: "w-3.5 h-3.5" }),
                          l || "Uploaded",
                        ],
                      }),
                    ],
                  })
                : e.jsxs("div", {
                    className: "flex flex-col items-center",
                    children: [
                      e.jsx(is, { className: "w-8 h-8 text-white mb-2" }),
                      e.jsx("p", {
                        className: "text-sm font-semibold text-white",
                        children: "Tap to upload",
                      }),
                      e.jsx("p", {
                        className: "text-xs font-normal text-white/80",
                        children: "PNG, JPG up to 5MB",
                      }),
                    ],
                  }),
            }),
          ],
        }),
      ],
    }),
  ys = ({ label: s, value: t, onChange: r, options: l }) =>
    e.jsxs("div", {
      className: "mb-4",
      children: [
        e.jsx("label", {
          className: "block text-xs font-medium text-gray-600 mb-2",
          children: s,
        }),
        e.jsxs("select", {
          value: t,
          onChange: (i) => r(i.target.value),
          className:
            "w-full px-4 py-3 rounded-2xl border-0 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-role-stockist transition-all duration-200 text-gray-800 text-sm appearance-none cursor-pointer shadow-sm",
          style: {
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%230891b2' d='M0 0l6 8 6-8z'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 1rem center",
            paddingRight: "2.5rem",
          },
          children: [
            e.jsxs("option", { value: "", children: ["Select ", s] }),
            l.map((i) => e.jsx("option", { value: i, children: i }, i)),
          ],
        }),
      ],
    });
function Ya() {
  const s = ne(),
    [t, r] = a.useState({
      name: "",
      contactPerson: "",
      phone: "",
      email: "",
      password: "",
      address: { street: "", city: "", state: "", pincode: "" },
      licenseNumber: "",
      licenseExpiry: "",
      licenseImageUrl: "",
      dob: "",
      bloodGroup: "",
      profileImageUrl: "",
      roleType: "",
      cntxNumber: "",
    }),
    [l, i] = a.useState(!1),
    [n, f] = a.useState(null),
    [p, d] = a.useState(null),
    [m, j] = a.useState(null),
    [x, u] = a.useState(null),
    [w, v] = a.useState(1),
    I = 3,
    [C, o] = a.useState({}),
    [c, g] = a.useState("");
  (a.useEffect(() => {
    if (!Object.keys(C || {}).length) return;
    const P = setTimeout(() => {
      const N = document.querySelector(
        "input.border-red-300, textarea.border-red-300, select.border-red-300",
      );
      N &&
        (N.scrollIntoView({ behavior: "smooth", block: "center" }),
        N.focus({ preventScroll: !0 }));
    }, 60);
    return () => clearTimeout(P);
  }, [C]),
    a.useEffect(
      () => () => {
        (m && URL.revokeObjectURL(m), x && URL.revokeObjectURL(x));
      },
      [],
    ));
  const b = a.useCallback((P, N) => {
      if (
        (o((y) => {
          if (!y[P]) return y;
          const $ = { ...y };
          return (delete $[P], $);
        }),
        g(""),
        P && P.startsWith("address."))
      ) {
        const y = P.split(".")[1];
        r(($) => ({ ...$, address: { ...$.address, [y]: N } }));
      } else r((y) => ({ ...y, [P]: N }));
    }, []),
    h = (P) => {
      var y, $;
      const N =
        (($ = (y = P == null ? void 0 : P.target) == null ? void 0 : y.files) ==
        null
          ? void 0
          : $[0]) || null;
      (f(N),
        j(
          (L) => (
            L && URL.revokeObjectURL(L),
            N ? URL.createObjectURL(N) : null
          ),
        ));
    },
    k = (P) => {
      var y, $;
      const N =
        (($ = (y = P == null ? void 0 : P.target) == null ? void 0 : y.files) ==
        null
          ? void 0
          : $[0]) || null;
      (d(N),
        u(
          (L) => (
            L && URL.revokeObjectURL(L),
            N ? URL.createObjectURL(N) : null
          ),
        ));
    },
    E = (P) => {
      const N = {};
      if (P === 1) {
        (t.name.trim() || (N.name = "Firm name is required"),
          t.email.trim()
            ? /^[^s@]+@[^s@]+.[^s@]+$/.test(t.email.trim()) ||
              (N.email = "Enter a valid email address")
            : (N.email = "Email is required"));
        const y = t.phone.trim().length;
        (y
          ? (y < 7 || y > 20) &&
            (N.phone = "Enter a valid phone number (7-20 characters)")
          : (N.phone = "Phone number is required"),
          (!t.password || t.password.length < 6) &&
            (N.password = "Password must be at least 6 characters"));
      } else
        P === 2 &&
          (t.address.street.trim() ||
            (N["address.street"] = "Street address is required"),
          t.address.pincode.trim() ||
            (N["address.pincode"] = "Pincode is required"),
          t.licenseNumber.trim() ||
            (N.licenseNumber = "License number is required"),
          t.licenseExpiry &&
            new Date(t.licenseExpiry) <
              new Date(new Date().setHours(0, 0, 0, 0)) &&
            (N.licenseExpiry = "License expiry cannot be in the past"));
      return (o((y) => ({ ...y, ...N })), Object.keys(N).length === 0);
    },
    z = async (P) => {
      if ((P && P.preventDefault(), g(""), !E(1))) return v(1);
      if (!E(2)) return v(2);
      i(!0);
      try {
        let N = t.licenseImageUrl || "",
          y = t.profileImageUrl || "";
        (n && (N = await ws(n)), p && (y = await ws(p)));
        const $ = {
            name: t.name,
            contactPerson: t.contactPerson,
            phone: t.phone,
            email: t.email,
            password: t.password,
            address: t.address,
            licenseNumber: t.licenseNumber,
            licenseExpiry: t.licenseExpiry || null,
            licenseImageUrl: N,
            dob: t.dob || null,
            bloodGroup: t.bloodGroup || null,
            profileImageUrl: y,
            roleType: t.roleType || null,
            cntxNumber: t.cntxNumber || null,
          },
          L = await fetch(X("/api/stockist/register"), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify($),
            credentials: "include",
          }),
          A = await L.json().catch(() => ({}));
        if (!L.ok) {
          const R =
            (A == null ? void 0 : A.message) ||
            (A == null ? void 0 : A.error) ||
            `Request failed (${L.status})`;
          throw new Error(R);
        }
        try {
          A &&
            A.data &&
            A.data._id &&
            localStorage.setItem("pendingStockistId", String(A.data._id));
        } catch {}
        try {
          s("/stockist/verification");
        } catch {
          window.location.href = "/stockist/verification";
        }
      } catch (N) {
        console.error("Create stockist failed:", N);
        const y = String(N.message || "Failed to create stockist"),
          $ = y.toLowerCase(),
          L = {};
        ($.includes("email") &&
          $.includes("already") &&
          (L.email = "This email is already registered"),
          $.includes("phone") &&
            $.includes("already") &&
            (L.phone = "This phone number is already registered"),
          $.includes("name is required") && (L.name = "Firm name is required"),
          $.includes("contact number") &&
            (L.phone = "A valid phone number (7-20 characters) is required"),
          Object.keys(L).length ? (o((A) => ({ ...A, ...L })), v(1)) : g(y));
      } finally {
        i(!1);
      }
    },
    _ = () => {
      E(w) && w < I && v(w + 1);
    },
    W = () => {
      w > 1 && v(w - 1);
    },
    K = () => {
      w === 1 ? s(-1) : W();
    },
    re = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    ie = ["Proprietor", "Pharmacist"];
  return e.jsx("div", {
    className:
      "min-h-screen bg-gray-100 py-2 md:py-6 px-2 md:px-4 flex items-center justify-center",
    children: e.jsxs("div", {
      className:
        "w-full max-w-md mx-auto bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl overflow-hidden min-h-[calc(100vh-32px)] md:max-h-[800px] flex flex-col",
      children: [
        e.jsx(Ee, {
          title: "Stockist Registration",
          subtitle: `Step ${w} of ${I}`,
          role: "stockist",
          showBack: !0,
          onBack: K,
        }),
        e.jsxs("div", {
          className: "px-4 md:px-6 pt-4 md:pt-6",
          children: [
            e.jsx("div", {
              className: "flex gap-2 mb-6",
              children: [1, 2, 3].map((P) =>
                e.jsx(
                  "div",
                  {
                    className: `flex-1 h-1.5 rounded-full transition-all duration-500 ${P <= w ? "bg-gradient-to-r from-role-stockist-from to-role-stockist-to" : "bg-gray-200"}`,
                  },
                  P,
                ),
              ),
            }),
            e.jsxs("div", {
              className:
                "bg-gradient-to-br from-role-stockist-from to-role-stockist-to rounded-3xl p-6 shadow-xl mb-6 relative overflow-hidden",
              children: [
                e.jsx("div", {
                  className:
                    "absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10",
                }),
                e.jsx("div", {
                  className:
                    "absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-8 -mb-8",
                }),
                e.jsx("div", {
                  className: "relative",
                  children: e.jsxs("div", {
                    className: "flex items-center gap-3 mb-2",
                    children: [
                      e.jsx("div", { className: "text-3xl", children: "⚕️" }),
                      e.jsxs("div", {
                        children: [
                          e.jsx("h2", {
                            className: "text-white font-bold text-lg",
                            children: "MedTrap Partner",
                          }),
                          e.jsxs("p", {
                            className: "text-white/80 text-xs",
                            children: [
                              w === 1 && "Basic Information",
                              w === 2 && "Professional Details",
                              w === 3 && "Documents & Personal",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
        e.jsxs("div", {
          className: "px-4 md:px-6 pb-4 md:pb-6 overflow-y-auto flex-1",
          children: [
            w === 1 &&
              e.jsxs("div", {
                children: [
                  e.jsx(dt, { icon: Mt, title: "Firm Information" }),
                  e.jsx(ce, {
                    label: "Firm/Shop Name",
                    icon: Mt,
                    placeholder: "Enter your pharmacy name",
                    value: t.name,
                    error: C.name,
                    onChange: (P) => b("name", P.target.value),
                    containerClassName: "mb-4",
                  }),
                  e.jsx(ce, {
                    label: "Contact Person",
                    icon: Me,
                    placeholder: "Owner/Manager name",
                    value: t.contactPerson,
                    onChange: (P) => b("contactPerson", P.target.value),
                    containerClassName: "mb-4",
                  }),
                  e.jsx(dt, { icon: ze, title: "Contact Details" }),
                  e.jsx(ce, {
                    label: "Email Address",
                    type: "email",
                    icon: ze,
                    placeholder: "your.email@example.com",
                    value: t.email,
                    error: C.email,
                    onChange: (P) => b("email", P.target.value),
                    containerClassName: "mb-4",
                  }),
                  e.jsx(ce, {
                    label: "Phone Number",
                    icon: Pe,
                    placeholder: "+91 XXXXX XXXXX",
                    value: t.phone,
                    error: C.phone,
                    onChange: (P) => b("phone", P.target.value),
                    containerClassName: "mb-4",
                  }),
                  e.jsx(ce, {
                    label: "Create Password",
                    type: "password",
                    icon: Be,
                    placeholder: "••••••••",
                    value: t.password,
                    error: C.password,
                    onChange: (P) => b("password", P.target.value),
                    containerClassName: "mb-4",
                  }),
                ],
              }),
            w === 2 &&
              e.jsxs("div", {
                children: [
                  e.jsx(dt, { icon: Re, title: "Location" }),
                  e.jsx(ce, {
                    label: "Street Address",
                    icon: Re,
                    placeholder: "Shop address",
                    value: t.address.street,
                    error: C["address.street"],
                    onChange: (P) => b("address.street", P.target.value),
                    containerClassName: "mb-4",
                  }),
                  e.jsxs("div", {
                    className: "grid grid-cols-2 gap-3",
                    children: [
                      e.jsx(ce, {
                        label: "City",
                        placeholder: "City",
                        value: t.address.city,
                        onChange: (P) => b("address.city", P.target.value),
                      }),
                      e.jsx(ce, {
                        label: "State",
                        placeholder: "State",
                        value: t.address.state,
                        onChange: (P) => b("address.state", P.target.value),
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "mt-4",
                    children: e.jsx(ce, {
                      label: "Pincode",
                      icon: xs,
                      placeholder: "XXXXXX",
                      value: t.address.pincode,
                      error: C["address.pincode"],
                      onChange: (P) => b("address.pincode", P.target.value),
                      containerClassName: "mb-4",
                    }),
                  }),
                  e.jsx(dt, { icon: At, title: "License" }),
                  e.jsx(ce, {
                    label: "License Number",
                    icon: At,
                    placeholder: "Your pharmacy license number",
                    value: t.licenseNumber,
                    error: C.licenseNumber,
                    onChange: (P) => b("licenseNumber", P.target.value),
                    containerClassName: "mb-4",
                  }),
                  e.jsx(ce, {
                    label: "License Expiry Date",
                    type: "date",
                    icon: us,
                    error: C.licenseExpiry,
                    value: t.licenseExpiry,
                    onChange: (P) => b("licenseExpiry", P.target.value),
                    containerClassName: "mb-4",
                  }),
                ],
              }),
            w === 3 &&
              e.jsxs("div", {
                children: [
                  e.jsx(dt, { icon: Me, title: "Personal Info" }),
                  e.jsx(ce, {
                    label: "Date of Birth",
                    type: "date",
                    icon: us,
                    value: t.dob,
                    onChange: (P) => b("dob", P.target.value),
                    containerClassName: "mb-4",
                  }),
                  e.jsx(ys, {
                    label: "Blood Group",
                    value: t.bloodGroup,
                    onChange: (P) => b("bloodGroup", P),
                    options: re,
                  }),
                  e.jsx(ys, {
                    label: "Role Type",
                    value: t.roleType,
                    onChange: (P) => b("roleType", P),
                    options: ie,
                  }),
                  e.jsx(ce, {
                    label: "CNTX Number",
                    icon: xs,
                    placeholder: "CNTX identifier",
                    value: t.cntxNumber,
                    onChange: (P) => b("cntxNumber", P.target.value),
                    containerClassName: "mb-4",
                  }),
                  e.jsx(dt, { icon: ca, title: "Documents" }),
                  e.jsx(Ns, {
                    label: "Profile Photo",
                    onChange: k,
                    preview: x,
                    fileName: p == null ? void 0 : p.name,
                  }),
                  e.jsx(Ns, {
                    label: "License Document",
                    onChange: h,
                    preview: m,
                    fileName: n == null ? void 0 : n.name,
                  }),
                ],
              }),
          ],
        }),
        e.jsxs("div", {
          className: "px-4 md:px-6 pb-6 md:pb-8 bg-white",
          children: [
            c &&
              e.jsx("p", {
                role: "alert",
                className:
                  "mb-3 text-center text-sm font-semibold text-red-600",
                children: c,
              }),
            w < I
              ? e.jsx(Ue, {
                  variant: "stockist",
                  onClick: _,
                  className: "w-full",
                  children: "Continue",
                })
              : e.jsx(Ue, {
                  variant: "stockist",
                  onClick: z,
                  disabled: l,
                  className: "w-full",
                  children: l
                    ? e.jsxs(e.Fragment, {
                        children: [
                          e.jsx("div", {
                            className:
                              "w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin",
                          }),
                          "Registering...",
                        ],
                      })
                    : "Complete Registration",
                }),
          ],
        }),
      ],
    }),
  });
}
function Xa() {
  const [s, t] = a.useState({ name: "", stockists: [] }),
    [r, l] = a.useState(!1),
    [i, n] = a.useState([]),
    [f, p] = a.useState(!0),
    [d, m] = a.useState(null),
    [j, x] = a.useState("");
  a.useEffect(() => {
    let g = !0;
    return (
      (async () => {
        var h, k;
        (p(!0), m(null));
        try {
          const E = await gt.get(X("/api/stockist?limit=1000"));
          g && n(E.data.data || []);
        } catch (E) {
          g &&
            m(
              ((k = (h = E.response) == null ? void 0 : h.data) == null
                ? void 0
                : k.message) ||
                E.message ||
                "Failed to load stockists",
            );
        } finally {
          g && p(!1);
        }
      })(),
      () => {
        g = !1;
      }
    );
  }, []);
  const u = (g, b) => {
      t((h) => ({ ...h, [g]: b }));
    },
    w = (g) => {
      t((b) => ({
        ...b,
        stockists: b.stockists.includes(g)
          ? b.stockists.filter((h) => h !== g)
          : [...b.stockists, g],
      }));
    },
    v = i.filter(
      (g) =>
        (g.name || "").toLowerCase().includes(j.toLowerCase()) ||
        (g.email || "").toLowerCase().includes(j.toLowerCase()) ||
        (g.location || "").toLowerCase().includes(j.toLowerCase()),
    ),
    I = () => {
      const g = v.map((b) => b._id).filter(Boolean);
      t((b) => ({ ...b, stockists: [...new Set([...b.stockists, ...g])] }));
    },
    C = () => {
      t((g) => ({ ...g, stockists: [] }));
    },
    o = async (g) => {
      var b, h;
      (g && g.preventDefault(), l(!0));
      try {
        const k =
            (typeof document < "u" && document.cookie.includes("token="), null),
          z =
            (() => {
              try {
                const re = document.cookie.match(/(?:^|; )token=([^;]+)/);
                return re ? decodeURIComponent(re[1]) : null;
              } catch {
                return null;
              }
            })() ||
            (typeof localStorage < "u" ? localStorage.getItem("token") : null),
          _ = { name: s.name, stockists: s.stockists },
          W = {
            "Content-Type": "application/json",
            ...(z ? { Authorization: `Bearer ${z}` } : {}),
          },
          K = await gt.post(X("/api/company"), _, { headers: W });
        if (K && K.status >= 200 && K.status < 300) {
          alert("Success — company created");
          try {
            window.history.back();
          } catch {}
        } else
          alert((K && K.data && K.data.message) || "Failed to create company");
      } catch (k) {
        (console.error("Create company failed:", k),
          alert(
            ((h = (b = k.response) == null ? void 0 : b.data) == null
              ? void 0
              : h.message) ||
              k.message ||
              "Failed to create company",
          ));
      } finally {
        l(!1);
      }
    },
    c = ({ stockist: g, isSelected: b, onToggle: h }) =>
      e.jsx("div", {
        onClick: h,
        className:
          "group relative cursor-pointer transition-all duration-200 transform hover:scale-[1.02]",
        children: e.jsx("div", {
          className: `
        relative bg-white rounded-2xl border-2 transition-all duration-200 p-4 shadow-sm
        ${b ? "border-teal-400 shadow-lg shadow-teal-500/20 bg-teal-50/30" : "border-gray-200 hover:border-teal-300 hover:shadow-md"}
      `,
          children: e.jsxs("div", {
            className: "flex items-center space-x-4",
            children: [
              e.jsx("div", {
                className: `
            p-3 rounded-xl transition-all duration-200 flex-shrink-0
            ${b ? "bg-gradient-to-br from-teal-400 to-teal-500 shadow-lg" : "bg-gray-100 group-hover:bg-teal-100"}
          `,
                children: e.jsx(nt, {
                  size: 20,
                  className: `transition-colors duration-200 ${b ? "text-white" : "text-gray-600 group-hover:text-teal-600"}`,
                }),
              }),
              e.jsxs("div", {
                className: "flex-1 min-w-0",
                children: [
                  e.jsx("h3", {
                    className: `font-semibold text-sm transition-colors duration-200 truncate ${b ? "text-teal-700" : "text-gray-800 group-hover:text-gray-900"}`,
                    children: g.name,
                  }),
                  e.jsx("p", {
                    className: `text-xs transition-colors duration-200 truncate ${b ? "text-teal-600" : "text-gray-500"}`,
                    children: g.email,
                  }),
                  e.jsxs("p", {
                    className: `text-xs transition-colors duration-200 ${b ? "text-teal-500" : "text-gray-400"}`,
                    children: ["📍 ", g.location],
                  }),
                ],
              }),
              e.jsx("div", {
                className: `
            w-6 h-6 rounded-full border-2 transition-all duration-200 flex items-center justify-center flex-shrink-0
            ${b ? "border-teal-500 bg-teal-500 shadow-lg" : "border-gray-300 group-hover:border-teal-400"}
          `,
                children: b && e.jsx(De, { size: 14, className: "text-white" }),
              }),
            ],
          }),
        }),
      });
  return e.jsxs("div", {
    className: "min-h-screen bg-slate-50",
    children: [
      e.jsx(Ee, {
        title: "Create Company",
        subtitle: "Register a new pharmaceutical company",
        role: "slate",
        showBack: !0,
      }),
      e.jsxs("div", {
        className: "max-w-md mx-auto px-4 sm:px-6 py-6 space-y-6",
        children: [
          e.jsxs("div", {
            className:
              "bg-gradient-to-r from-role-stockist-from to-role-stockist-to rounded-3xl p-6 text-white shadow-card-lg",
            children: [
              e.jsxs("div", {
                className: "flex items-center justify-between mb-4",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("h2", {
                        className: "text-xl font-bold mb-1",
                        children: "Meditrap Admin",
                      }),
                      e.jsx("p", {
                        className: "text-white/85 text-sm",
                        children: "New Company Registration",
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "bg-white/20 p-3 rounded-2xl backdrop-blur-sm",
                    children: e.jsx(Ge, { size: 24, className: "text-white" }),
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "flex items-center gap-2 text-white/70 text-sm",
                children: [
                  e.jsx(kt, { size: 16 }),
                  e.jsx("span", {
                    children: "Secure Cloud Infrastructure Enabled",
                  }),
                ],
              }),
            ],
          }),
          e.jsxs(xe, {
            padding: "p-6",
            children: [
              e.jsxs("div", {
                className: "flex items-center gap-3 mb-4",
                children: [
                  e.jsx("div", {
                    className: "p-2 bg-orange-100 rounded-xl",
                    children: e.jsx(Ge, {
                      size: 20,
                      className: "text-orange-600",
                    }),
                  }),
                  e.jsx("h3", {
                    className: "text-lg font-semibold text-gray-800",
                    children: "Identity Details",
                  }),
                ],
              }),
              e.jsx(ce, {
                label: "Legal Company Name *",
                placeholder: "e.g. Medico Global",
                value: s.name,
                onChange: (g) => u("name", g.target.value),
                required: !0,
              }),
            ],
          }),
          e.jsxs(xe, {
            padding: "p-6",
            children: [
              e.jsxs("div", {
                className: "flex items-center justify-between mb-4",
                children: [
                  e.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [
                      e.jsx("div", {
                        className: "p-2 bg-teal-100 rounded-xl",
                        children: e.jsx(qe, {
                          size: 20,
                          className: "text-teal-600",
                        }),
                      }),
                      e.jsxs("div", {
                        children: [
                          e.jsx("h3", {
                            className: "text-lg font-semibold text-gray-800",
                            children: "Partner Stockists",
                          }),
                          e.jsx("p", {
                            className: "text-xs text-gray-500",
                            children: "Link partners to this company",
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "bg-teal-50 px-3 py-1 rounded-full",
                    children: e.jsxs("span", {
                      className: "text-xs font-medium text-teal-600",
                      children: [s.stockists.length, " selected"],
                    }),
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "flex items-center gap-3 mb-4",
                children: [
                  e.jsx("button", {
                    type: "button",
                    onClick: I,
                    className:
                      "text-xs font-bold text-teal-600 hover:text-teal-700",
                    children: "Select All",
                  }),
                  e.jsx("span", {
                    className: "w-1 h-1 rounded-full bg-gray-300",
                  }),
                  e.jsx("button", {
                    type: "button",
                    onClick: C,
                    className:
                      "text-xs font-bold text-red-500 hover:text-red-600",
                    children: "Clear All",
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "relative mb-4",
                children: [
                  e.jsx(ce, {
                    icon: Te,
                    placeholder: "Find partner...",
                    value: j,
                    onChange: (g) => x(g.target.value),
                    className: j ? "pr-10" : "",
                  }),
                  j &&
                    e.jsx("button", {
                      onClick: () => x(""),
                      className:
                        "absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none",
                      type: "button",
                      children: e.jsx(Ce, { size: 16 }),
                    }),
                ],
              }),
              e.jsx("div", {
                className: "space-y-3 max-h-80 overflow-y-auto",
                children:
                  i.length === 0
                    ? e.jsx("div", {
                        className:
                          "p-4 bg-yellow-50 border border-yellow-200 rounded-2xl text-center",
                        children: e.jsx("p", {
                          className: "text-yellow-700 text-sm font-medium",
                          children: "No stockists found.",
                        }),
                      })
                    : v.length === 0
                      ? e.jsx("div", {
                          className:
                            "p-4 bg-yellow-50 border border-yellow-200 rounded-2xl text-center",
                          children: e.jsx("p", {
                            className: "text-yellow-700 text-sm font-medium",
                            children: "No matching stockists found.",
                          }),
                        })
                      : v.map((g) =>
                          e.jsx(
                            c,
                            {
                              stockist: g,
                              isSelected: s.stockists.includes(g._id),
                              onToggle: () => w(g._id),
                            },
                            g._id,
                          ),
                        ),
              }),
            ],
          }),
          e.jsx("div", {
            className: "pb-6",
            children: e.jsx(Ue, {
              type: "submit",
              variant: "stockist",
              onClick: o,
              disabled: r,
              className: "w-full py-4",
              children: r
                ? e.jsxs(e.Fragment, {
                    children: [
                      e.jsx("div", {
                        className:
                          "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin",
                      }),
                      e.jsx("span", { children: "Creating Company..." }),
                    ],
                  })
                : e.jsxs(e.Fragment, {
                    children: [
                      e.jsx(It, { size: 20 }),
                      e.jsx("span", { children: "CREATE COMPANY" }),
                    ],
                  }),
            }),
          }),
        ],
      }),
    ],
  });
}
function Ka() {
  const [s, t] = a.useState({ name: "", company: "", stockists: [] }),
    [r, l] = a.useState(!1),
    [i, n] = a.useState([]),
    [f, p] = a.useState([]),
    [d, m] = a.useState(""),
    [j, x] = a.useState(""),
    u = i.filter(
      (k) =>
        (k.name || "").toLowerCase().includes(d.toLowerCase()) ||
        (k.email || "").toLowerCase().includes(d.toLowerCase()),
    ),
    w = f.filter(
      (k) =>
        (k.name || "").toLowerCase().includes(j.toLowerCase()) ||
        (k.email || "").toLowerCase().includes(j.toLowerCase()) ||
        (k.location || "").toLowerCase().includes(j.toLowerCase()),
    ),
    v = ne(),
    I = (k, E) => {
      t((z) => ({ ...z, [k]: E }));
    },
    C = (k) => {
      t((E) => ({
        ...E,
        stockists: E.stockists.includes(k)
          ? E.stockists.filter((z) => z !== k)
          : [...E.stockists, k],
      }));
    },
    o = () => {
      const k = w.map((E) => E._id);
      t((E) => ({ ...E, stockists: [...new Set([...E.stockists, ...k])] }));
    },
    c = () => {
      t((k) => ({ ...k, stockists: [] }));
    },
    g = async (k) => {
      (k && k.preventDefault(), l(!0));
      try {
        const E =
            be("token") ||
            (typeof localStorage < "u" ? localStorage.getItem("token") : null),
          z = await fetch(X("/api/medicine/quick"), {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              ...(E ? { Authorization: `Bearer ${E}` } : {}),
            },
            body: JSON.stringify(s),
          }),
          _ = await z.json().catch(() => ({}));
        if (z.ok)
          (window.alert("Success — medicine created"),
            v ? v(-1) : window.history.back());
        else {
          const W = (_ && _.message) || JSON.stringify(_) || z.statusText;
          window.alert(`Error: ${W}`);
        }
      } catch (E) {
        window.alert(`Error: ${String(E)}`);
      } finally {
        l(!1);
      }
    };
  a.useEffect(() => {
    (async () => {
      try {
        const k = await fetch(X("/api/company?limit=1000")),
          E = await k.json().catch(() => ({})),
          z = (E && E.data) || [];
        k.ok && Array.isArray(z) && n(z);
        const _ = await fetch(X("/api/stockist?limit=1000")),
          W = await _.json().catch(() => ({})),
          K = (W && W.data) || [];
        _.ok && Array.isArray(K) && p(K);
      } catch (k) {
        console.error("Failed to load companies/stockists", k);
      }
    })();
  }, []);
  const b = ({ company: k, isSelected: E, onClick: z }) =>
      e.jsx("div", {
        onClick: z,
        className: `group relative cursor-pointer transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 ${E ? "z-10" : ""}`,
        children: e.jsx("div", {
          className: `
        relative bg-white/80 backdrop-blur-xl rounded-2xl border transition-all duration-300 p-6
        ${E ? "border-blue-400/50 shadow-xl shadow-blue-500/20 bg-blue-50/50" : "border-white/40 hover:border-blue-300/30 hover:shadow-lg hover:shadow-blue-500/10"}
      `,
          children: e.jsxs("div", {
            className: "flex items-center space-x-4",
            children: [
              e.jsx("div", {
                className: `
            p-3 rounded-2xl transition-all duration-300
            ${E ? "bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg" : "bg-slate-100 group-hover:bg-blue-100"}
          `,
                children: e.jsx(Ge, {
                  size: 20,
                  className: `transition-colors duration-300 ${E ? "text-white" : "text-slate-600 group-hover:text-blue-600"}`,
                }),
              }),
              e.jsxs("div", {
                className: "flex-1",
                children: [
                  e.jsx("h3", {
                    className: `font-semibold transition-colors duration-300 ${E ? "text-blue-700" : "text-slate-700 group-hover:text-slate-800"}`,
                    children: k.name,
                  }),
                  e.jsx("p", {
                    className: `text-sm transition-colors duration-300 ${E ? "text-blue-600" : "text-slate-500"}`,
                    children: k.email,
                  }),
                ],
              }),
              e.jsx("div", {
                className: `
            w-6 h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center
            ${E ? "border-blue-500 bg-blue-500" : "border-slate-300 group-hover:border-blue-400"}
          `,
                children: E && e.jsx(De, { size: 14, className: "text-white" }),
              }),
            ],
          }),
        }),
      }),
    h = ({ stockist: k, isSelected: E, onToggle: z }) =>
      e.jsx("div", {
        onClick: z,
        className:
          "group relative cursor-pointer transition-all duration-300 transform hover:scale-105 hover:-translate-y-1",
        children: e.jsx("div", {
          className: `
        relative bg-white/80 backdrop-blur-xl rounded-2xl border transition-all duration-300 p-6
        ${E ? "border-emerald-400/50 shadow-xl shadow-emerald-500/20 bg-emerald-50/50" : "border-white/40 hover:border-emerald-300/30 hover:shadow-lg hover:shadow-emerald-500/10"}
      `,
          children: e.jsxs("div", {
            className: "flex items-center space-x-4",
            children: [
              e.jsx("div", {
                className: `
            p-3 rounded-2xl transition-all duration-300
            ${E ? "bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg" : "bg-slate-100 group-hover:bg-emerald-100"}
          `,
                children: e.jsx(nt, {
                  size: 20,
                  className: `transition-colors duration-300 ${E ? "text-white" : "text-slate-600 group-hover:text-emerald-600"}`,
                }),
              }),
              e.jsxs("div", {
                className: "flex-1",
                children: [
                  e.jsx("h3", {
                    className: `font-semibold transition-colors duration-300 ${E ? "text-emerald-700" : "text-slate-700 group-hover:text-slate-800"}`,
                    children: k.name,
                  }),
                  e.jsx("p", {
                    className: `text-sm transition-colors duration-300 ${E ? "text-emerald-600" : "text-slate-500"}`,
                    children: k.email,
                  }),
                ],
              }),
              e.jsx("div", {
                className: `
            w-6 h-6 rounded-lg border-2 transition-all duration-300 flex items-center justify-center
            ${E ? "border-emerald-500 bg-emerald-500" : "border-slate-300 group-hover:border-emerald-400"}
          `,
                children: E && e.jsx(De, { size: 14, className: "text-white" }),
              }),
            ],
          }),
        }),
      });
  return e.jsxs("div", {
    className: "min-h-screen bg-slate-50",
    children: [
      e.jsx(Ee, { title: "Create Medicine", role: "slate", showBack: !0 }),
      e.jsx("div", {
        className: "max-w-2xl mx-auto px-4 sm:px-6 py-6",
        children: e.jsxs(xe, {
          padding: "p-6 sm:p-8",
          elevated: !0,
          children: [
            e.jsxs("div", {
              className: "text-center mb-8",
              children: [
                e.jsx(Nt, { className: "w-24 h-16 mx-auto mb-2" }),
                e.jsx("h1", {
                  className: "text-2xl font-black text-slate-800",
                  children: "Add New Medicine",
                }),
                e.jsx("p", {
                  className: "text-slate-500 text-sm mt-1",
                  children:
                    "Register medicine with company and stockist assignments",
                }),
              ],
            }),
            e.jsxs("div", {
              className: "space-y-8",
              children: [
                e.jsxs("div", {
                  children: [
                    e.jsxs("h2", {
                      className:
                        "text-base font-bold text-slate-700 mb-4 flex items-center gap-2",
                      children: [
                        e.jsx(ve, { className: "text-blue-500", size: 18 }),
                        "Medicine Details",
                      ],
                    }),
                    e.jsx(ce, {
                      label: "Medicine Name",
                      placeholder: "Enter medicine name",
                      value: s.name,
                      onChange: (k) => I("name", k.target.value),
                      required: !0,
                    }),
                  ],
                }),
                e.jsxs("div", {
                  children: [
                    e.jsxs("h2", {
                      className:
                        "text-base font-bold text-slate-700 mb-4 flex items-center gap-2",
                      children: [
                        e.jsx(Ge, { className: "text-indigo-500", size: 18 }),
                        "Company Assignment",
                      ],
                    }),
                    e.jsxs("div", {
                      className: "relative mb-4",
                      children: [
                        e.jsx(ce, {
                          icon: Te,
                          placeholder: "Find company...",
                          value: d,
                          onChange: (k) => m(k.target.value),
                          className: d ? "pr-10" : "",
                        }),
                        d &&
                          e.jsx("button", {
                            onClick: () => m(""),
                            className:
                              "absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none",
                            type: "button",
                            children: e.jsx(Ce, { size: 16 }),
                          }),
                      ],
                    }),
                    e.jsx("div", {
                      className: "space-y-3",
                      children:
                        i.length === 0
                          ? e.jsx("div", {
                              className:
                                "p-4 bg-yellow-50 border border-yellow-200 rounded-2xl text-center",
                              children: e.jsx("p", {
                                className:
                                  "text-yellow-700 text-sm font-medium",
                                children: "No companies found.",
                              }),
                            })
                          : u.length === 0
                            ? e.jsx("div", {
                                className:
                                  "p-4 bg-yellow-50 border border-yellow-200 rounded-2xl text-center",
                                children: e.jsx("p", {
                                  className:
                                    "text-yellow-700 text-sm font-medium",
                                  children: "No matching companies found.",
                                }),
                              })
                            : e.jsx("div", {
                                className: "max-h-64 overflow-y-auto space-y-3",
                                children: u.map((k) =>
                                  e.jsx(
                                    b,
                                    {
                                      company: k,
                                      isSelected: s.company === k._id,
                                      onClick: () => I("company", k._id),
                                    },
                                    k._id,
                                  ),
                                ),
                              }),
                    }),
                  ],
                }),
                e.jsxs("div", {
                  children: [
                    e.jsxs("div", {
                      className: "flex items-center justify-between mb-4",
                      children: [
                        e.jsxs("h2", {
                          className:
                            "text-base font-bold text-slate-700 flex items-center gap-2",
                          children: [
                            e.jsx(qe, {
                              className: "text-emerald-500",
                              size: 18,
                            }),
                            "Assign Stockists",
                            e.jsx("span", {
                              className: "text-xs font-normal text-slate-400",
                              children: "(Optional)",
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "flex items-center gap-3",
                          children: [
                            e.jsx("button", {
                              type: "button",
                              onClick: o,
                              className:
                                "text-xs font-bold text-emerald-600 hover:text-emerald-700",
                              children: "Select All",
                            }),
                            e.jsx("span", {
                              className: "w-1 h-1 rounded-full bg-gray-300",
                            }),
                            e.jsx("button", {
                              type: "button",
                              onClick: c,
                              className:
                                "text-xs font-bold text-red-500 hover:text-red-600",
                              children: "Clear",
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "relative mb-4",
                      children: [
                        e.jsx(ce, {
                          icon: Te,
                          placeholder: "Search available stockists...",
                          value: j,
                          onChange: (k) => x(k.target.value),
                          className: j ? "pr-10" : "",
                        }),
                        j &&
                          e.jsx("button", {
                            onClick: () => x(""),
                            className:
                              "absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none",
                            type: "button",
                            children: e.jsx(Ce, { size: 16 }),
                          }),
                      ],
                    }),
                    e.jsx("div", {
                      className: "space-y-3",
                      children:
                        f.length === 0
                          ? e.jsx("div", {
                              className:
                                "p-4 bg-yellow-50 border border-yellow-200 rounded-2xl text-center",
                              children: e.jsx("p", {
                                className:
                                  "text-yellow-700 text-sm font-medium",
                                children: "No stockists found.",
                              }),
                            })
                          : w.length === 0
                            ? e.jsx("div", {
                                className:
                                  "p-4 bg-yellow-50 border border-yellow-200 rounded-2xl text-center",
                                children: e.jsx("p", {
                                  className:
                                    "text-yellow-700 text-sm font-medium",
                                  children: "No matching stockists found.",
                                }),
                              })
                            : e.jsx("div", {
                                className: "max-h-64 overflow-y-auto space-y-3",
                                children: w.map((k) =>
                                  e.jsx(
                                    h,
                                    {
                                      stockist: k,
                                      isSelected: s.stockists.includes(k._id),
                                      onToggle: () => C(k._id),
                                    },
                                    k._id,
                                  ),
                                ),
                              }),
                    }),
                    s.stockists.length > 0 &&
                      e.jsx("div", {
                        className:
                          "mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-2xl",
                        children: e.jsxs("p", {
                          className: "text-emerald-700 text-sm font-medium",
                          children: [
                            "Selected ",
                            s.stockists.length,
                            " stockist",
                            s.stockists.length === 1 ? "" : "s",
                          ],
                        }),
                      }),
                  ],
                }),
                e.jsx(Ue, {
                  type: "submit",
                  variant: "primary",
                  onClick: g,
                  disabled: r,
                  className: "w-full py-4",
                  children: r
                    ? e.jsxs(e.Fragment, {
                        children: [
                          e.jsx("div", {
                            className:
                              "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin",
                          }),
                          e.jsx("span", { children: "Creating Medicine..." }),
                        ],
                      })
                    : e.jsx("span", { children: "CREATE MEDICINE" }),
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
const es = (s) => {
    if (!s) return [];
    const t = [];
    return (
      s.startsWith("http") && t.push(s),
      t.push(`${pt}${s.startsWith("/") ? s : `/${s}`}`),
      t.push(`${"/".replace(/\/$/, "")}/${s.replace(/^\//, "")}`),
      t
    );
  },
  vs = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#06b6d4"],
  ks = (s) => vs[s % vs.length],
  Qa = () => {
    var O;
    const { id: s } = Ft(),
      t = ne(),
      [r, l] = a.useState(null),
      [i, n] = a.useState(!0),
      [f, p] = a.useState(null),
      [d, m] = a.useState("card"),
      [j, x] = a.useState([]),
      [u, w] = a.useState([]),
      [v, I] = a.useState(null),
      [C, o] = a.useState(null),
      [c, g] = a.useState(""),
      [b, h] = a.useState(!1),
      [k, E] = a.useState([]),
      [z, _] = a.useState(!1);
    (a.useEffect(() => {
      (async () => {
        n(!0);
        try {
          const T = localStorage.getItem("token"),
            D = await Ne(`/purchaser/${s}`, {
              headers: T ? { Authorization: `Bearer ${T}` } : {},
            });
          (l(D.data || D), p(null));
        } catch {
          p("Failed to fetch purchaser details");
        }
        n(!1);
      })();
    }, [s]),
      a.useEffect(() => {
        if (d !== "medical") return;
        (async () => {
          h(!0);
          try {
            const [T, D] = await Promise.all([
              Ne("/medicine?limit=500"),
              Ne("/stockist?limit=1000"),
            ]);
            (x(T.data || T || []), w(D.data || D || []));
          } catch (T) {
            (console.warn("Failed to load medical dashboard data", T.message),
              x([]),
              w([]));
          } finally {
            h(!1);
          }
        })();
      }, [d]));
    const W = () => {
        try {
          (localStorage.removeItem("pendingPurchaserId"),
            localStorage.removeItem("pendingPurchasingRequestId"));
        } catch {}
        Yt(t);
      },
      K = (S) => {
        var Q;
        const T =
          ((Q = S.company) == null ? void 0 : Q.name) ||
          S.company ||
          S.manufacturer ||
          "";
        return !T || typeof T != "string" || /^[0-9a-fA-F]{24}$/.test(T.trim())
          ? "Authorized Pharmacy"
          : T;
      },
      re = (S, T) => {
        if (!S || !T) return !1;
        const D =
          S.stockists ||
          S.stockist ||
          S.stockistId ||
          S.seller ||
          S.sellerId ||
          [];
        if (
          (Array.isArray(D) ? D : [D]).some((te) => {
            if (!te) return !1;
            const ue =
              te.stockist ||
              te.seller ||
              te.stockistId ||
              te.sellerId ||
              te._id ||
              te.id ||
              (typeof te == "string" ? te : null);
            return String(ue) === String(T);
          })
        )
          return !0;
        const G = u.find((te) => String(te._id || te.id) === String(T));
        if (G) {
          const te = G.medicines || G.Medicines || G.items || [];
          if (
            te.some((V) => {
              if (!V) return !1;
              const ae =
                V.medicine ||
                V._id ||
                V.id ||
                (typeof V == "string" ? V : null);
              return String(ae) === String(S._id || S.id);
            })
          )
            return !0;
          const ue = String(S.name || "")
              .toLowerCase()
              .trim(),
            le = String(S.genericName || "")
              .toLowerCase()
              .trim();
          if (
            te.some((V) => {
              const ae = String(
                typeof V == "string" ? V : V.name || V.brandName || "",
              )
                .toLowerCase()
                .trim();
              if (!ae) return !1;
              const pe = ae.includes(ue) || ue.includes(ae),
                F = le && (ae.includes(le) || le.includes(ae));
              return pe || F;
            })
          )
            return !0;
        }
        return !1;
      },
      ie = (S) => (S ? u.filter((T) => re(S, T._id || T.id)) : []),
      P = Array.isArray(j) ? j : [],
      N = P.filter((S) => {
        if (v && !re(S, v)) return !1;
        const T = c.trim().toLowerCase();
        if (!T) return !0;
        const D = [],
          Q = (G) => {
            if (G) {
              if (typeof G == "string") {
                D.push(G.toLowerCase());
                return;
              }
              if (typeof G == "number") {
                D.push(String(G));
                return;
              }
              if (Array.isArray(G)) {
                G.forEach(Q);
                return;
              }
              typeof G == "object" && Object.values(G).forEach(Q);
            }
          };
        return (Q(S), D.some((G) => G.includes(T)));
      }),
      y = (S) => {
        if ((g(S), S.trim().length > 1)) {
          const T = S.toLowerCase().trim(),
            D = P.filter((Q) => {
              const G = (Q.name || "").toLowerCase(),
                te = (Q.genericName || "").toLowerCase();
              return G.includes(T) || te.includes(T);
            }).slice(0, 5);
          (E(D), _(!0));
        } else (E([]), _(!1));
      },
      $ = (S) => {
        (g(S.name), _(!1), o(S));
      },
      L = () => o(null);
    if (i)
      return e.jsx("div", {
        className: "flex items-center justify-center min-h-screen",
        children: e.jsx("div", {
          className: "text-role-purchaser text-xl font-semibold animate-pulse",
          children: "Loading...",
        }),
      });
    if (f)
      return e.jsx("div", {
        className: "flex items-center justify-center min-h-screen",
        children: e.jsx("div", {
          className: "text-red-600 text-xl font-semibold",
          children: f,
        }),
      });
    if (!r)
      return e.jsx("div", {
        className: "flex items-center justify-center min-h-screen",
        children: e.jsx("div", {
          className: "text-slate-500 text-xl",
          children: "No details found.",
        }),
      });
    const A = es(r.photo),
      R = es(r.aadharImage);
    return e.jsxs("div", {
      className: "min-h-screen bg-slate-100",
      children: [
        e.jsx("div", {
          className:
            "bg-gradient-to-r from-role-purchaser-from to-role-purchaser-to text-white shadow-sm",
          children: e.jsxs("div", {
            className:
              "max-w-4xl lg:max-w-6xl mx-auto flex items-center justify-between gap-3 px-5 py-4 lg:px-8 lg:py-5",
            children: [
              e.jsxs("div", {
                className: "flex items-center gap-3.5 min-w-0",
                children: [
                  e.jsx("div", {
                    className:
                      "w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/20 flex items-center justify-center overflow-hidden flex-shrink-0 ring-2 ring-white/30",
                    children: r.photo
                      ? e.jsx("img", {
                          src: A[0],
                          alt: "",
                          className: "w-full h-full object-cover",
                          onError: (S) => {
                            const T = A.find((D) => D !== S.currentTarget.src);
                            T && (S.currentTarget.src = T);
                          },
                        })
                      : e.jsx(Me, {
                          className:
                            "w-[18px] h-[18px] lg:w-6 lg:h-6 text-white",
                        }),
                  }),
                  e.jsxs("div", {
                    className: "min-w-0",
                    children: [
                      e.jsx("p", {
                        className: "font-bold text-[15px] lg:text-lg truncate",
                        children: r.fullName,
                      }),
                      e.jsx("p", {
                        className:
                          "text-blue-100 text-[11px] lg:text-xs font-medium",
                        children: "Authorized Purchaser",
                      }),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "flex items-center gap-1.5 flex-shrink-0",
                children: [
                  e.jsxs("button", {
                    onClick: () => t("/purchaser/urgent-requests"),
                    className:
                      "p-2 lg:px-4 lg:py-2 rounded-full lg:rounded-xl hover:bg-white/15 transition flex items-center gap-2 cursor-pointer",
                    "aria-label": "Urgent requests",
                    children: [
                      e.jsx(Rs, {
                        className: "w-[18px] h-[18px] text-blue-100",
                      }),
                      e.jsx("span", {
                        className:
                          "hidden lg:inline text-xs font-semibold text-white",
                        children: "Urgent Requests",
                      }),
                    ],
                  }),
                  e.jsxs("button", {
                    onClick: W,
                    className:
                      "p-2 lg:px-4 lg:py-2 rounded-full lg:rounded-xl hover:bg-white/15 transition flex items-center gap-2 cursor-pointer",
                    "aria-label": "Log out",
                    children: [
                      e.jsx(zs, {
                        className: "w-[18px] h-[18px] text-blue-100",
                      }),
                      e.jsx("span", {
                        className:
                          "hidden lg:inline text-xs font-semibold text-white",
                        children: "Log Out",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
        e.jsx("div", {
          className: "bg-white border-b border-slate-200",
          children: e.jsxs("div", {
            className: "max-w-4xl lg:max-w-6xl mx-auto flex",
            children: [
              e.jsxs("button", {
                onClick: () => m("card"),
                className: `flex-1 flex items-center justify-center gap-2 py-3.5 lg:py-4 text-sm lg:text-base font-semibold border-b-2 transition-colors cursor-pointer ${d === "card" ? "border-role-purchaser text-role-purchaser" : "border-transparent text-slate-400 hover:text-slate-600"}`,
                children: [
                  e.jsx(da, { className: "w-4 h-4 lg:w-5 lg:h-5" }),
                  " My Card",
                ],
              }),
              e.jsxs("button", {
                onClick: () => m("medical"),
                className: `flex-1 flex items-center justify-center gap-2 py-3.5 lg:py-4 text-sm lg:text-base font-semibold border-b-2 transition-colors cursor-pointer ${d === "medical" ? "border-role-purchaser text-role-purchaser" : "border-transparent text-slate-400 hover:text-slate-600"}`,
                children: [
                  e.jsx(ma, { className: "w-4 h-4 lg:w-5 lg:h-5" }),
                  " Medical",
                ],
              }),
            ],
          }),
        }),
        e.jsxs("div", {
          className: "max-w-4xl lg:max-w-6xl mx-auto px-4 py-6 lg:px-8 lg:py-8",
          children: [
            d === "card" &&
              e.jsxs("div", {
                className:
                  "bg-white rounded-4xl shadow-card-lg border border-slate-200 overflow-hidden",
                children: [
                  e.jsxs("div", {
                    className:
                      "relative px-6 sm:px-8 py-6 lg:px-10 lg:py-8 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 overflow-hidden",
                    children: [
                      e.jsxs("div", {
                        className:
                          "absolute inset-0 opacity-10 pointer-events-none",
                        children: [
                          e.jsx("div", {
                            className:
                              "absolute -top-12 -left-12 w-36 h-36 border-[16px] border-white rounded-full",
                          }),
                          e.jsx("div", {
                            className:
                              "absolute -bottom-8 -right-5 w-24 h-24 border-[12px] border-white rounded-full",
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className:
                          "relative flex items-center justify-between gap-4",
                        children: [
                          e.jsxs("div", {
                            className: "min-w-0",
                            children: [
                              e.jsx("h2", {
                                className:
                                  "text-white font-black text-lg sm:text-xl lg:text-2xl tracking-wide truncate",
                                children: "PURCHASER ID CARD",
                              }),
                              e.jsx("p", {
                                className:
                                  "text-blue-200 text-xs lg:text-sm font-semibold mt-1",
                                children: "Authorized Purchaser",
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className:
                              "text-white font-mono text-xs sm:text-sm lg:text-base bg-white/20 px-3 sm:px-4 py-2 lg:px-5 lg:py-2.5 rounded-lg border border-white/30 flex-shrink-0",
                            children: [
                              "ID: ",
                              (s || r._id || "").slice(-8).toUpperCase(),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "p-5 sm:p-8 lg:p-10",
                    children: [
                      e.jsxs("div", {
                        className: "flex flex-col sm:flex-row lg:gap-10 gap-6",
                        children: [
                          e.jsxs("div", {
                            className:
                              "flex sm:flex-col items-center gap-4 sm:gap-0 sm:w-[110px] lg:w-[150px] flex-shrink-0",
                            children: [
                              e.jsxs("div", {
                                className: "relative",
                                children: [
                                  e.jsx("div", {
                                    className:
                                      "w-[100px] h-[130px] sm:w-[110px] sm:h-[140px] lg:w-[140px] lg:h-[175px] rounded-2xl bg-slate-100 border-4 border-slate-200 overflow-hidden flex items-center justify-center shadow-md",
                                    children: r.photo
                                      ? e.jsx("img", {
                                          src: A[0],
                                          alt: "Photo",
                                          className:
                                            "w-full h-full object-cover",
                                          onError: (S) => {
                                            const T = A.find(
                                              (D) => D !== S.currentTarget.src,
                                            );
                                            T
                                              ? (S.currentTarget.src = T)
                                              : ((S.currentTarget.onerror =
                                                  null),
                                                (S.currentTarget.style.display =
                                                  "none"));
                                          },
                                        })
                                      : e.jsxs("div", {
                                          className:
                                            "flex flex-col items-center justify-center w-full h-full bg-slate-100 text-slate-400 p-2",
                                          children: [
                                            e.jsx(Me, {
                                              className:
                                                "w-10 h-10 lg:w-14 lg:h-14 text-slate-400 mb-1",
                                            }),
                                            e.jsx("span", {
                                              className:
                                                "text-[10px] lg:text-xs font-semibold text-slate-400",
                                              children: "No Photo",
                                            }),
                                          ],
                                        }),
                                  }),
                                  e.jsx("div", {
                                    className:
                                      "absolute -bottom-2 -right-2 bg-green-500 text-white text-[9px] lg:text-[10px] font-bold px-2.5 py-1 rounded-xl border-2 border-white shadow-card",
                                    children: "VERIFIED",
                                  }),
                                ],
                              }),
                              e.jsxs("div", {
                                className: "text-center sm:mt-3 lg:mt-4",
                                children: [
                                  e.jsx("div", {
                                    className:
                                      "w-20 lg:w-24 h-0.5 bg-slate-800 mx-auto",
                                  }),
                                  e.jsx("p", {
                                    className:
                                      "text-[10px] lg:text-xs text-slate-500 mt-1 font-semibold",
                                    children: "Signature",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className:
                              "flex-1 min-w-0 flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:gap-6 lg:items-start",
                            children: [
                              e.jsxs("div", {
                                className:
                                  "border-b border-slate-100 lg:border border-slate-100 lg:bg-slate-50/70 lg:rounded-2xl lg:p-4 pb-2 lg:pb-4",
                                children: [
                                  e.jsx("label", {
                                    className:
                                      "text-[9px] lg:text-xs text-slate-500 uppercase font-extrabold tracking-wider block mb-1",
                                    children: "Full Name",
                                  }),
                                  e.jsx("h1", {
                                    className:
                                      "text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 truncate",
                                    children: r.fullName,
                                  }),
                                ],
                              }),
                              e.jsxs("div", {
                                className:
                                  "border-b border-slate-100 lg:border border-slate-100 lg:bg-slate-50/70 lg:rounded-2xl lg:p-4 pb-2 lg:pb-4",
                                children: [
                                  e.jsx("label", {
                                    className:
                                      "text-[9px] lg:text-xs text-slate-500 uppercase font-extrabold tracking-wider block mb-1",
                                    children: "Contact Number",
                                  }),
                                  e.jsxs("div", {
                                    className:
                                      "flex items-center gap-2 bg-slate-50 lg:bg-white rounded-lg px-3 py-2 w-fit border lg:border-slate-200",
                                    children: [
                                      e.jsx(xa, {
                                        className: "w-3.5 h-3.5 text-blue-600",
                                      }),
                                      e.jsx("span", {
                                        className:
                                          "text-slate-900 font-bold text-sm lg:text-base",
                                        children: r.contactNo,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              e.jsxs("div", {
                                className:
                                  "lg:col-span-2 lg:border border-slate-100 lg:bg-slate-50/70 lg:rounded-2xl lg:p-4",
                                children: [
                                  e.jsx("label", {
                                    className:
                                      "text-[9px] lg:text-xs text-slate-500 uppercase font-extrabold tracking-wider block mb-1",
                                    children: "ID Number",
                                  }),
                                  e.jsx("span", {
                                    className:
                                      "text-slate-600 font-mono text-[11px] lg:text-sm font-semibold break-all",
                                    children: r._id,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className: "mt-6 lg:mt-8",
                        children: [
                          e.jsx("label", {
                            className:
                              "text-[9px] lg:text-xs text-slate-500 uppercase font-extrabold tracking-wider block mb-2",
                            children: "Registered Address",
                          }),
                          e.jsxs("div", {
                            className:
                              "flex items-start gap-3 bg-slate-50 border border-slate-100 rounded-xl lg:rounded-2xl px-4 py-3 lg:px-6 lg:py-4",
                            children: [
                              e.jsx(Re, {
                                className:
                                  "w-4 h-4 lg:w-5 lg:h-5 text-blue-600 mt-0.5 flex-shrink-0",
                              }),
                              e.jsx("p", {
                                className:
                                  "text-slate-700 font-medium leading-relaxed text-sm lg:text-base",
                                children: r.address,
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsx("div", {
                        className: "h-px bg-slate-100 my-6 lg:my-8",
                      }),
                      e.jsxs("div", {
                        children: [
                          e.jsxs("div", {
                            className: "flex items-center gap-2 mb-3.5 lg:mb-4",
                            children: [
                              e.jsx(Ze, {
                                className:
                                  "w-[18px] h-[18px] lg:w-5 lg:h-5 text-slate-800",
                              }),
                              e.jsx("h3", {
                                className:
                                  "text-[13px] lg:text-sm font-extrabold text-slate-800 tracking-wide",
                                children: "GOVERNMENT ID VERIFICATION",
                              }),
                            ],
                          }),
                          r.aadharImage
                            ? e.jsxs("div", {
                                className:
                                  "bg-slate-50 rounded-2xl p-3.5 lg:p-5 border border-slate-200",
                                children: [
                                  e.jsx("img", {
                                    src: R[0],
                                    alt: "Aadhar",
                                    className:
                                      "w-full max-h-[180px] lg:max-h-[280px] object-contain rounded-xl bg-white border border-slate-100",
                                    onError: (S) => {
                                      const T = R.find(
                                        (D) => D !== S.currentTarget.src,
                                      );
                                      T
                                        ? (S.currentTarget.src = T)
                                        : ((S.currentTarget.onerror = null),
                                          (S.currentTarget.style.display =
                                            "none"));
                                    },
                                  }),
                                  e.jsxs("div", {
                                    className:
                                      "mt-3 flex items-center justify-between gap-2",
                                    children: [
                                      e.jsx("p", {
                                        className:
                                          "text-xs lg:text-sm font-bold text-slate-600",
                                        children: "Aadhar Card (Verified)",
                                      }),
                                      e.jsxs("div", {
                                        className:
                                          "flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-[10px] lg:text-xs font-bold flex-shrink-0",
                                        children: [
                                          e.jsx(ot, {
                                            className: "w-3.5 h-3.5",
                                          }),
                                          " Verified",
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              })
                            : e.jsxs("div", {
                                className:
                                  "p-7 lg:p-10 flex flex-col items-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300",
                                children: [
                                  e.jsx(At, {
                                    className:
                                      "w-8 h-8 lg:w-10 lg:h-10 text-slate-400",
                                  }),
                                  e.jsx("span", {
                                    className:
                                      "mt-2 text-slate-500 font-semibold text-sm lg:text-base",
                                    children: "No Government ID Uploaded",
                                  }),
                                ],
                              }),
                        ],
                      }),
                      e.jsxs("div", {
                        className:
                          "flex items-center justify-between mt-7 lg:mt-10 pt-3.5 lg:pt-5 border-t border-slate-100",
                        children: [
                          e.jsxs("div", {
                            children: [
                              e.jsx("p", {
                                className:
                                  "text-[9px] lg:text-xs text-slate-400 font-bold mb-0.5",
                                children: "Issue Date",
                              }),
                              e.jsx("p", {
                                className:
                                  "text-xs lg:text-sm font-bold text-slate-500",
                                children: new Date().toLocaleDateString(
                                  "en-IN",
                                ),
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "text-right",
                            children: [
                              e.jsx("p", {
                                className:
                                  "text-[9px] lg:text-xs text-slate-400 font-bold mb-0.5",
                                children: "Valid Until",
                              }),
                              e.jsx("p", {
                                className:
                                  "text-xs lg:text-sm font-bold text-slate-500",
                                children: "Permanent",
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsx("p", {
                        className:
                          "text-center text-[10px] lg:text-xs text-slate-400 mt-3.5 lg:mt-5",
                        children:
                          "This is an official purchaser identification card",
                      }),
                    ],
                  }),
                  e.jsx("div", {
                    className: "h-1.5 w-full",
                    style: {
                      background:
                        "linear-gradient(to right, #60a5fa, #a855f7, #ec4899, #60a5fa)",
                    },
                  }),
                ],
              }),
            d === "medical" &&
              e.jsxs("div", {
                children: [
                  e.jsxs("div", {
                    className:
                      "grid grid-cols-3 gap-2.5 sm:gap-3 lg:gap-6 mb-6 lg:mb-8",
                    children: [
                      e.jsxs("div", {
                        className:
                          "rounded-2xl p-3.5 sm:p-4 lg:p-6 flex flex-col lg:flex-row items-center lg:justify-start gap-1.5 lg:gap-4 text-center lg:text-left shadow-card bg-gradient-to-br from-blue-700 to-blue-600",
                        children: [
                          e.jsx("div", {
                            className:
                              "w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0",
                            children: e.jsx(ve, {
                              className: "w-7 h-7 lg:w-9 lg:h-9",
                            }),
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("span", {
                                className:
                                  "text-lg sm:text-xl lg:text-3xl font-bold text-white block",
                                children: j.length,
                              }),
                              e.jsx("span", {
                                className:
                                  "text-[10px] sm:text-[11px] lg:text-xs font-semibold text-white/80",
                                children: "Medicines",
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className:
                          "rounded-2xl p-3.5 sm:p-4 lg:p-6 flex flex-col lg:flex-row items-center lg:justify-start gap-1.5 lg:gap-4 text-center lg:text-left shadow-card bg-gradient-to-br from-teal-600 to-teal-700",
                        children: [
                          e.jsx("div", {
                            className:
                              "w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0",
                            children: e.jsx(Ke, {
                              className: "w-5 h-5 lg:w-6 lg:h-6 text-teal-200",
                            }),
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("span", {
                                className:
                                  "text-lg sm:text-xl lg:text-3xl font-bold text-white block",
                                children: "Active",
                              }),
                              e.jsx("span", {
                                className:
                                  "text-[10px] sm:text-[11px] lg:text-xs font-semibold text-white/80",
                                children: "Card Status",
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className:
                          "rounded-2xl p-3.5 sm:p-4 lg:p-6 flex flex-col lg:flex-row items-center lg:justify-start gap-1.5 lg:gap-4 text-center lg:text-left shadow-card bg-gradient-to-br from-purple-700 to-purple-800",
                        children: [
                          e.jsx("div", {
                            className:
                              "w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0",
                            children: e.jsx(qe, {
                              className:
                                "w-5 h-5 lg:w-6 lg:h-6 text-purple-200",
                            }),
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("span", {
                                className:
                                  "text-lg sm:text-xl lg:text-3xl font-bold text-white block",
                                children: u.length,
                              }),
                              e.jsx("span", {
                                className:
                                  "text-[10px] sm:text-[11px] lg:text-xs font-semibold text-white/80",
                                children: "Stockists",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className:
                      "bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs mb-6",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-center justify-between mb-3",
                        children: [
                          e.jsxs("div", {
                            className: "flex items-center gap-2",
                            children: [
                              e.jsx(ua, {
                                className:
                                  "w-[18px] h-[18px] lg:w-5 lg:h-5 text-role-purchaser",
                              }),
                              e.jsx("h2", {
                                className:
                                  "text-base lg:text-lg font-extrabold text-slate-800",
                                children: "Partner Stockists",
                              }),
                            ],
                          }),
                          e.jsxs("span", {
                            className:
                              "text-xs text-slate-400 font-semibold hidden lg:inline",
                            children: [
                              "Scroll horizontally to view all (",
                              u.length,
                              ")",
                            ],
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className:
                          "flex gap-3 lg:gap-5 overflow-x-auto pb-2 pt-1 px-1 scroll-smooth no-scrollbar",
                        children: [
                          e.jsxs("button", {
                            type: "button",
                            onClick: () => I(null),
                            className:
                              "flex flex-col items-center gap-2 w-20 lg:w-24 flex-shrink-0 cursor-pointer group",
                            children: [
                              e.jsx("div", {
                                className: `w-14 h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center bg-slate-100 border-2 shadow-card transition-all group-hover:scale-105 ${v ? "border-slate-100 hover:border-slate-300" : "border-role-purchaser scale-105 ring-4 ring-blue-100"}`,
                                children: e.jsx(ha, {
                                  className: `w-5 h-5 lg:w-6 lg:h-6 ${v ? "text-slate-500" : "text-role-purchaser"}`,
                                }),
                              }),
                              e.jsx("span", {
                                className: `text-[11px] lg:text-xs font-semibold text-center truncate w-full ${v ? "text-slate-500 group-hover:text-slate-800" : "text-role-purchaser font-bold"}`,
                                children: "All",
                              }),
                            ],
                          }),
                          u.map((S, T) => {
                            const D = v === S._id,
                              Q = ks(T),
                              G = es(S.logo);
                            return e.jsxs(
                              "button",
                              {
                                type: "button",
                                onClick: () => I(D ? null : S._id),
                                className: `flex flex-col items-center gap-2 w-20 lg:w-24 flex-shrink-0 transition-all cursor-pointer group ${D ? "scale-105" : ""}`,
                                children: [
                                  e.jsx("div", {
                                    className: `w-14 h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center border-2 shadow-card overflow-hidden transition-all group-hover:scale-105 ${D ? "border-role-purchaser ring-4 ring-blue-100" : "border-slate-100 hover:border-slate-300"}`,
                                    style: { backgroundColor: `${Q}15` },
                                    children: S.logo
                                      ? e.jsx("img", {
                                          src: G[0],
                                          alt: "",
                                          className:
                                            "w-full h-full object-cover",
                                          onError: (te) => {
                                            const ue = G.find(
                                              (le) =>
                                                le !== te.currentTarget.src,
                                            );
                                            ue && (te.currentTarget.src = ue);
                                          },
                                        })
                                      : e.jsx("span", {
                                          className:
                                            "text-xl lg:text-2xl font-bold",
                                          style: { color: Q },
                                          children: (S.name || "S")
                                            .charAt(0)
                                            .toUpperCase(),
                                        }),
                                  }),
                                  e.jsx("span", {
                                    className: `text-[11px] lg:text-xs font-semibold text-center truncate w-full ${D ? "text-role-purchaser font-bold" : "text-slate-500 group-hover:text-slate-800"}`,
                                    children: S.name,
                                  }),
                                ],
                              },
                              S._id || T,
                            );
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "flex items-center gap-2 mb-3 mt-4 lg:mt-6",
                    children: [
                      e.jsx(Te, {
                        className:
                          "w-[18px] h-[18px] lg:w-5 lg:h-5 text-role-purchaser",
                      }),
                      e.jsx("h2", {
                        className:
                          "text-base lg:text-lg font-extrabold text-slate-800",
                        children: "Search Medicines",
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "relative mb-6",
                    children: [
                      e.jsxs("div", {
                        className:
                          "flex items-center gap-2 bg-white rounded-2xl px-3.5 py-3 lg:px-4 lg:py-3.5 border border-slate-200 shadow-card",
                        children: [
                          e.jsx(Te, {
                            className:
                              "w-4 h-4 lg:w-5 lg:h-5 text-slate-400 flex-shrink-0",
                          }),
                          e.jsx("input", {
                            value: c,
                            onChange: (S) => y(S.target.value),
                            onFocus: () => c.length > 1 && _(!0),
                            placeholder: "Search by name or company...",
                            className:
                              "flex-1 min-w-0 text-sm lg:text-base outline-none bg-transparent text-slate-800 placeholder-slate-400",
                          }),
                          c.length > 0 &&
                            e.jsx("button", {
                              type: "button",
                              onClick: () => {
                                (g(""), _(!1));
                              },
                              className: "flex-shrink-0 cursor-pointer",
                              children: e.jsx(Ce, {
                                className:
                                  "w-4 h-4 lg:w-5 lg:h-5 text-slate-400",
                              }),
                            }),
                        ],
                      }),
                      z &&
                        k.length > 0 &&
                        e.jsx("div", {
                          className:
                            "absolute z-20 left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-200 shadow-card-lg overflow-hidden",
                          children: k.map((S, T) =>
                            e.jsxs(
                              "button",
                              {
                                type: "button",
                                onClick: () => $(S),
                                className:
                                  "w-full flex items-center gap-3 px-3.5 py-3 lg:px-4 lg:py-3.5 border-b border-slate-100 last:border-b-0 hover:bg-slate-50 text-left transition cursor-pointer",
                                children: [
                                  e.jsx(Te, {
                                    className:
                                      "w-3.5 h-3.5 text-slate-400 flex-shrink-0",
                                  }),
                                  e.jsxs("div", {
                                    className: "flex-1 min-w-0",
                                    children: [
                                      e.jsx("p", {
                                        className:
                                          "text-sm lg:text-base font-semibold text-slate-800 truncate",
                                        children: S.name,
                                      }),
                                      S.genericName &&
                                        e.jsx("p", {
                                          className:
                                            "text-xs text-slate-500 truncate",
                                          children: S.genericName,
                                        }),
                                    ],
                                  }),
                                  e.jsx(fa, {
                                    className:
                                      "w-3.5 h-3.5 text-slate-300 flex-shrink-0",
                                  }),
                                ],
                              },
                              S._id || T,
                            ),
                          ),
                        }),
                    ],
                  }),
                  b
                    ? e.jsx("div", {
                        className: "flex justify-center py-10",
                        children: e.jsx("div", {
                          className:
                            "w-6 h-6 border-2 border-role-purchaser border-t-transparent rounded-full animate-spin",
                        }),
                      })
                    : N.length === 0
                      ? e.jsxs("div", {
                          className:
                            "flex flex-col items-center gap-3 py-12 text-center bg-white rounded-2xl border border-slate-200",
                          children: [
                            e.jsx(Ye, {
                              className: "w-10 h-10 text-slate-300",
                            }),
                            e.jsx("p", {
                              className:
                                "text-slate-400 font-semibold text-[15px]",
                              children: c
                                ? "No medicines match your search"
                                : "No medicines available",
                            }),
                          ],
                        })
                      : e.jsx("div", {
                          className:
                            "grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-4",
                          children: N.map((S, T) =>
                            e.jsxs(
                              "button",
                              {
                                type: "button",
                                onClick: () => o(S),
                                className:
                                  "w-full flex items-center gap-3 bg-white rounded-2xl p-3.5 lg:p-4 border border-slate-200 shadow-card hover:shadow-card-lg transition text-left cursor-pointer",
                                children: [
                                  e.jsx("div", {
                                    className:
                                      "w-11 h-11 lg:w-12 lg:h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0",
                                    children: e.jsx(Ds, {
                                      className:
                                        "w-5 h-5 lg:w-6 lg:h-6 text-role-purchaser",
                                    }),
                                  }),
                                  e.jsxs("div", {
                                    className: "flex-1 min-w-0",
                                    children: [
                                      e.jsx("p", {
                                        className:
                                          "text-[15px] lg:text-base font-bold text-slate-800 truncate",
                                        children: S.name,
                                      }),
                                      e.jsx("p", {
                                        className:
                                          "text-xs text-slate-500 truncate mt-0.5",
                                        children: K(S),
                                      }),
                                    ],
                                  }),
                                  e.jsx("span", {
                                    className:
                                      "text-[10px] lg:text-xs font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-full flex-shrink-0",
                                    children: "Available",
                                  }),
                                ],
                              },
                              S._id || T,
                            ),
                          ),
                        }),
                ],
              }),
          ],
        }),
        C &&
          e.jsx("div", {
            className:
              "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 px-0 sm:px-4",
            onClick: L,
            children: e.jsxs("div", {
              className:
                "w-full sm:max-w-lg bg-white rounded-t-[2rem] sm:rounded-[2rem] max-h-[85vh] flex flex-col overflow-hidden",
              onClick: (S) => S.stopPropagation(),
              children: [
                e.jsxs("div", {
                  className:
                    "flex items-start justify-between gap-4 p-6 border-b border-slate-100 flex-shrink-0",
                  children: [
                    e.jsxs("div", {
                      className: "min-w-0",
                      children: [
                        e.jsx("h3", {
                          className:
                            "text-xl font-bold text-slate-800 truncate",
                          children: C == null ? void 0 : C.name,
                        }),
                        e.jsx("p", {
                          className: "text-sm text-slate-500 mt-1 truncate",
                          children:
                            (C == null ? void 0 : C.manufacturer) ||
                            ((O = C == null ? void 0 : C.company) == null
                              ? void 0
                              : O.name) ||
                            "Manufacturer Details",
                        }),
                      ],
                    }),
                    e.jsx("button", {
                      type: "button",
                      onClick: L,
                      className:
                        "p-2 bg-slate-100 rounded-xl hover:bg-slate-200 transition flex-shrink-0",
                      "aria-label": "Close",
                      children: e.jsx(Ce, {
                        className: "w-5 h-5 text-slate-500",
                      }),
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "p-6 overflow-y-auto",
                  children: [
                    e.jsxs("div", {
                      className:
                        "bg-blue-50 rounded-2xl p-4 mb-6 flex items-center gap-2",
                      children: [
                        e.jsx(rt, {
                          className:
                            "w-4 h-4 text-role-purchaser flex-shrink-0",
                        }),
                        e.jsxs("p", {
                          className: "text-sm",
                          children: [
                            e.jsx("span", {
                              className: "font-bold text-blue-900",
                              children: "Generic Name:",
                            }),
                            " ",
                            e.jsx("span", {
                              className: "text-role-purchaser",
                              children:
                                (C == null ? void 0 : C.genericName) || "N/A",
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsx("h4", {
                      className: "text-base font-extrabold text-slate-800 mb-4",
                      children: "Available at these Stockists",
                    }),
                    ie(C).length === 0
                      ? e.jsxs("div", {
                          className:
                            "flex flex-col items-center gap-3 py-8 bg-slate-50 rounded-2xl",
                          children: [
                            e.jsx(rt, { className: "w-6 h-6 text-slate-400" }),
                            e.jsx("p", {
                              className:
                                "text-sm text-slate-500 font-medium text-center px-6",
                              children:
                                "No stockist information specifically linked yet.",
                            }),
                          ],
                        })
                      : e.jsx("div", {
                          className: "space-y-3",
                          children: ie(C).map((S, T) => {
                            var Q, G;
                            const D = ks(T);
                            return e.jsxs(
                              "div",
                              {
                                className:
                                  "flex items-center gap-3 bg-white border border-slate-100 rounded-2xl p-3.5 shadow-card",
                                children: [
                                  e.jsx("div", {
                                    className:
                                      "w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0",
                                    style: { backgroundColor: `${D}15` },
                                    children: e.jsx("span", {
                                      className: "text-lg font-bold",
                                      style: { color: D },
                                      children: (S.name || "S")
                                        .charAt(0)
                                        .toUpperCase(),
                                    }),
                                  }),
                                  e.jsxs("div", {
                                    className: "flex-1 min-w-0",
                                    children: [
                                      e.jsx("p", {
                                        className:
                                          "text-[15px] font-bold text-slate-800 truncate",
                                        children: S.name,
                                      }),
                                      e.jsx("p", {
                                        className:
                                          "text-xs text-slate-500 truncate mt-0.5",
                                        children:
                                          typeof S.address == "string"
                                            ? S.address
                                            : ((Q = S.address) != null &&
                                                  Q.city) ||
                                                ((G = S.address) != null &&
                                                  G.street)
                                              ? `${S.address.street || ""}${S.address.city ? (S.address.street ? ", " : "") + S.address.city : ""}`
                                              : "Location unavailable",
                                      }),
                                    ],
                                  }),
                                  S.phone &&
                                    e.jsx("a", {
                                      href: `tel:${S.phone}`,
                                      className:
                                        "w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0 hover:bg-emerald-100 transition",
                                      "aria-label": `Call ${S.name}`,
                                      children: e.jsx(Pe, {
                                        className: "w-4 h-4 text-emerald-600",
                                      }),
                                    }),
                                ],
                              },
                              S._id || T,
                            );
                          }),
                        }),
                    e.jsx("button", {
                      type: "button",
                      onClick: L,
                      className:
                        "w-full mt-6 py-4 bg-slate-100 hover:bg-slate-200 rounded-2xl font-bold text-slate-600 transition",
                      children: "Close Details",
                    }),
                  ],
                }),
              ],
            }),
          }),
      ],
    });
  },
  Za = (s) => {
    if (!s) return null;
    try {
      if (s.startsWith("http")) return s;
    } catch {}
    const t = s.startsWith("/") ? s : `/${s}`;
    return `${pt}${t}`;
  };
function er({ staff: s, onOpen: t }) {
  const r = ne(),
    i = `${window.location.origin.replace(/\/+$/, "")}/staff/${s._id}`,
    n = Za(s.image),
    f = () => {
      if (t) return t(s);
      r(`/staff/${s._id}`);
    };
  return e.jsxs("div", {
    role: "button",
    tabIndex: 0,
    onClick: f,
    onKeyDown: (p) => {
      (p.key === "Enter" || p.key === " ") && f();
    },
    className:
      "bg-white rounded-2xl p-4 flex gap-4 items-center cursor-pointer border border-slate-100 shadow-card hover:shadow-card-lg hover:border-purple-200 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-role-staff",
    children: [
      e.jsxs("div", {
        className: "relative shrink-0",
        children: [
          n
            ? e.jsx("img", {
                src: n,
                alt: s.fullName,
                className: "w-16 h-16 rounded-xl object-cover",
              })
            : e.jsx(Pt, { name: s.fullName, size: 64 }),
          e.jsx("div", {
            className:
              "absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white",
          }),
        ],
      }),
      e.jsxs("div", {
        className: "flex-1 min-w-0",
        children: [
          e.jsx("div", {
            className: "font-semibold text-slate-800 truncate",
            children: s.fullName,
          }),
          e.jsx("div", {
            className: "text-sm text-slate-500 truncate",
            children: s.contact,
          }),
          e.jsx("div", {
            className: "text-xs text-slate-400 truncate",
            children: s.email,
          }),
        ],
      }),
      e.jsxs("div", {
        className: "flex flex-col items-center gap-2 shrink-0",
        onClick: (p) => p.stopPropagation(),
        children: [
          e.jsx("div", {
            className:
              "hidden sm:flex bg-white p-1 rounded-lg border border-slate-100",
            children: e.jsx(Us, { value: i, size: 56 }),
          }),
          e.jsx("div", {
            className: "text-xs font-medium text-emerald-600",
            children: "Active",
          }),
        ],
      }),
    ],
  });
}
const tr = (s) => {
    if (!s) return null;
    try {
      if (s.startsWith("http")) return s;
    } catch {}
    const t = s.startsWith("/") ? s : `/${s}`;
    return `${pt}${t}`;
  },
  sr = (s) => {
    if (!s) return "N/A";
    if (typeof s == "object") {
      const { street: t, city: r, state: l, pincode: i } = s;
      return [t, r, l, i].filter(Boolean).join(", ") || "N/A";
    }
    return s;
  };
function ar({ staff: s, onClose: t }) {
  const r = ne();
  if (!s) return null;
  const i = `${window.location.origin.replace(/\/+$/, "")}/staff/${s._id}`,
    n = tr(s.image),
    f = () => {
      (t(), r(`/staff/${s._id}`));
    };
  return e.jsx("div", {
    className:
      "fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50",
    onClick: t,
    children: e.jsxs("div", {
      className: "bg-white rounded-4xl shadow-card-lg p-6 w-full max-w-md",
      onClick: (p) => p.stopPropagation(),
      children: [
        e.jsxs("div", {
          className: "flex items-start gap-4 mb-4",
          children: [
            n
              ? e.jsx("img", {
                  src: n,
                  alt: s.fullName,
                  className:
                    "w-16 h-16 rounded-2xl object-cover bg-slate-100 shrink-0",
                })
              : e.jsx("div", {
                  className: "shrink-0",
                  children: e.jsx(Pt, { name: s.fullName, size: 64 }),
                }),
            e.jsxs("div", {
              className: "flex-1 min-w-0 pt-0.5",
              children: [
                e.jsx("h3", {
                  className: "font-extrabold text-slate-800 text-lg truncate",
                  children: s.fullName,
                }),
                e.jsx("p", {
                  className: "text-sm text-slate-500 font-semibold",
                  children: s.contact || "N/A",
                }),
                e.jsx("p", {
                  className: "text-xs text-slate-400 truncate",
                  children: s.email || "N/A",
                }),
              ],
            }),
            e.jsx("button", {
              onClick: t,
              className:
                "p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors shrink-0",
              "aria-label": "Close",
              children: e.jsx(Ce, { className: "w-5 h-5" }),
            }),
          ],
        }),
        e.jsxs("div", {
          className:
            "flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 mb-6",
          children: [
            e.jsx(Re, { className: "w-4 h-4 text-slate-400 shrink-0" }),
            e.jsx("p", {
              className: "text-xs text-slate-600 font-medium line-clamp-2",
              children: sr(s.address),
            }),
          ],
        }),
        e.jsxs("div", {
          className: "flex items-center justify-between gap-5",
          children: [
            e.jsx("div", {
              className:
                "p-2 bg-white rounded-2xl border border-slate-100 shadow-card shrink-0",
              children: e.jsx(Us, { value: i, size: 90 }),
            }),
            e.jsxs("div", {
              className: "flex-1",
              children: [
                e.jsxs("button", {
                  onClick: f,
                  className:
                    "w-full h-12 rounded-xl font-bold text-white bg-gradient-to-r from-role-staff-from to-role-staff-to hover:brightness-105 transition flex items-center justify-center gap-2 mb-2",
                  children: [
                    "Open Full Profile",
                    e.jsx(ga, { className: "w-4 h-4" }),
                  ],
                }),
                e.jsx("p", {
                  className:
                    "text-center text-[11px] text-slate-400 font-semibold",
                  children: "Scan to view profile",
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function rr() {
  const [s, t] = a.useState([]),
    [r, l] = a.useState(!0),
    [i, n] = a.useState(null),
    [f, p] = a.useState(""),
    [d, m] = a.useState(() => {
      try {
        const I = localStorage.getItem("user");
        return I ? JSON.parse(I) : null;
      } catch {
        return null;
      }
    }),
    j = ne(),
    x = He();
  a.useEffect(() => {
    let I = !0;
    return (
      (async () => {
        try {
          const C = be("token"),
            o = d && d.role === "stockist",
            c = X(o ? "/api/staff?stockist=me" : "/api/staff"),
            g = {};
          C && (g.headers = { Authorization: `Bearer ${C}` });
          const b = await fetch(c, g),
            h = await b.json().catch(() => []);
          if (!I) return;
          b.ok && Array.isArray(h)
            ? t(h)
            : b.ok && h && Array.isArray(h.data) && t(h.data);
        } catch (C) {
          console.error("Failed to load staff list", C);
        } finally {
          I && l(!1);
        }
      })(),
      () => {
        I = !1;
      }
    );
  }, [x.key, d]);
  const u = () => j("/adminCreateStaff"),
    w = d && (d.role === "stockist" || d.role === "admin"),
    v = s.filter(
      (I) =>
        I.fullName.toLowerCase().includes(f.toLowerCase()) ||
        I.contact.includes(f) ||
        I.email.toLowerCase().includes(f.toLowerCase()),
    );
  return e.jsx("div", {
    className:
      "min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-100 p-6",
    children: e.jsxs("div", {
      className: "max-w-6xl mx-auto",
      children: [
        e.jsxs("div", {
          className: "mb-8",
          children: [
            e.jsxs("div", {
              className:
                "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6",
              children: [
                e.jsxs("div", {
                  children: [
                    e.jsxs("div", {
                      className: "flex items-center gap-3 mb-1",
                      children: [
                        e.jsx("div", {
                          className:
                            "w-9 h-9 rounded-xl bg-gradient-to-br from-role-staff-from to-role-staff-to flex items-center justify-center shrink-0",
                          children: e.jsx(qe, {
                            className: "w-5 h-5 text-white",
                          }),
                        }),
                        e.jsx("h1", {
                          className:
                            "text-2xl sm:text-3xl font-extrabold text-slate-800",
                          children: "Staff Management",
                        }),
                      ],
                    }),
                    e.jsx("p", {
                      className: "text-slate-500 ml-12 text-sm",
                      children:
                        "Manage your team members and their information",
                    }),
                  ],
                }),
                w &&
                  e.jsxs("button", {
                    onClick: u,
                    className:
                      "px-5 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-role-staff-from to-role-staff-to hover:brightness-105 transition shadow-lg shadow-purple-200 flex items-center gap-2 shrink-0",
                    children: [
                      e.jsx(It, { className: "w-4 h-4" }),
                      "Add New Staff",
                    ],
                  }),
              ],
            }),
            e.jsxs("div", {
              className: "flex flex-col lg:flex-row gap-4",
              children: [
                e.jsx("div", {
                  className: "flex-1",
                  children: e.jsxs("div", {
                    className: "relative",
                    children: [
                      e.jsx(Te, {
                        className:
                          "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400",
                      }),
                      e.jsx("input", {
                        type: "text",
                        placeholder:
                          "Search staff by name, contact, or email...",
                        value: f,
                        onChange: (I) => p(I.target.value),
                        className:
                          "w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:border-role-staff focus:ring-4 focus:ring-purple-100 transition-all duration-200 outline-none shadow-card",
                      }),
                    ],
                  }),
                }),
                e.jsxs("div", {
                  className: "flex gap-4",
                  children: [
                    e.jsxs("div", {
                      className:
                        "bg-white rounded-2xl p-4 shadow-card border border-slate-100 min-w-[110px]",
                      children: [
                        e.jsx("div", {
                          className: "text-2xl font-extrabold text-role-staff",
                          children: s.length,
                        }),
                        e.jsx("div", {
                          className: "text-sm text-slate-500",
                          children: "Total Staff",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className:
                        "bg-white rounded-2xl p-4 shadow-card border border-slate-100 min-w-[110px]",
                      children: [
                        e.jsx("div", {
                          className: "text-2xl font-extrabold text-emerald-600",
                          children: s.length,
                        }),
                        e.jsx("div", {
                          className: "text-sm text-slate-500",
                          children: "Active",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        r &&
          e.jsx("div", {
            className: "flex items-center justify-center py-16",
            children: e.jsxs("div", {
              className: "text-center",
              children: [
                e.jsx("div", {
                  className:
                    "w-10 h-10 mx-auto mb-4 animate-spin rounded-full border-4 border-purple-200 border-t-role-staff",
                }),
                e.jsx("p", {
                  className: "text-slate-500",
                  children: "Loading staff members...",
                }),
              ],
            }),
          }),
        !r &&
          e.jsxs("div", {
            className: "space-y-4",
            children: [
              v.map((I) => e.jsx(er, { staff: I, onOpen: (C) => n(C) }, I._id)),
              !r &&
                v.length === 0 &&
                s.length > 0 &&
                e.jsxs("div", {
                  className: "text-center py-16",
                  children: [
                    e.jsx("div", {
                      className:
                        "w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-card",
                      children: e.jsx(Te, {
                        className: "w-8 h-8 text-slate-400",
                      }),
                    }),
                    e.jsx("h3", {
                      className: "text-lg font-semibold text-slate-800 mb-2",
                      children: "No staff found",
                    }),
                    e.jsx("p", {
                      className: "text-slate-500",
                      children: "Try adjusting your search criteria",
                    }),
                  ],
                }),
              !r &&
                s.length === 0 &&
                e.jsxs("div", {
                  className: "text-center py-16",
                  children: [
                    e.jsx("div", {
                      className:
                        "w-16 h-16 rounded-full bg-gradient-to-br from-role-staff-from to-role-staff-to flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-200",
                      children: e.jsx(qe, { className: "w-8 h-8 text-white" }),
                    }),
                    e.jsx("h3", {
                      className: "text-lg font-semibold text-slate-800 mb-2",
                      children: "No staff members yet",
                    }),
                    e.jsx("p", {
                      className: "text-slate-500 mb-6",
                      children: "Get started by adding your first staff member",
                    }),
                    w
                      ? e.jsxs("button", {
                          onClick: u,
                          className:
                            "px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-role-staff-from to-role-staff-to hover:brightness-105 transition inline-flex items-center gap-2 shadow-lg shadow-purple-200",
                          children: [
                            e.jsx(ns, { className: "w-4 h-4" }),
                            "Add First Staff Member",
                          ],
                        })
                      : e.jsx("div", {
                          className: "text-sm text-slate-500",
                          children: "Only stockists or admins can add staff.",
                        }),
                  ],
                }),
            ],
          }),
        !r &&
          s.length > 0 &&
          e.jsx("div", {
            className: "mt-8",
            children: e.jsxs("div", {
              className:
                "bg-white rounded-3xl p-6 shadow-card-lg border border-slate-100",
              children: [
                e.jsx("h3", {
                  className: "font-semibold text-slate-800 mb-4",
                  children: "Quick Actions",
                }),
                e.jsxs("div", {
                  className: "grid grid-cols-1 md:grid-cols-3 gap-4",
                  children: [
                    e.jsxs("button", {
                      className:
                        "p-4 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors duration-200 text-left",
                      children: [
                        e.jsx("div", {
                          className:
                            "w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mb-3",
                          children: e.jsx(pa, {
                            className: "w-4 h-4 text-role-staff",
                          }),
                        }),
                        e.jsx("h4", {
                          className: "font-medium text-slate-800",
                          children: "Export Staff List",
                        }),
                        e.jsx("p", {
                          className: "text-sm text-slate-500",
                          children: "Download staff data as CSV",
                        }),
                      ],
                    }),
                    e.jsxs("button", {
                      className:
                        "p-4 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors duration-200 text-left",
                      children: [
                        e.jsx("div", {
                          className:
                            "w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mb-3",
                          children: e.jsx(ba, {
                            className: "w-4 h-4 text-emerald-600",
                          }),
                        }),
                        e.jsx("h4", {
                          className: "font-medium text-slate-800",
                          children: "Staff Analytics",
                        }),
                        e.jsx("p", {
                          className: "text-sm text-slate-500",
                          children: "View performance metrics",
                        }),
                      ],
                    }),
                    e.jsxs("button", {
                      className:
                        "p-4 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors duration-200 text-left",
                      children: [
                        e.jsx("div", {
                          className:
                            "w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mb-3",
                          children: e.jsx(ja, {
                            className: "w-4 h-4 text-orange-600",
                          }),
                        }),
                        e.jsx("h4", {
                          className: "font-medium text-slate-800",
                          children: "Bulk Actions",
                        }),
                        e.jsx("p", {
                          className: "text-sm text-slate-500",
                          children: "Manage multiple staff",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
        i && e.jsx(ar, { staff: i, onClose: () => n(null) }),
      ],
    }),
  });
}
function lr() {
  const [s, t] = a.useState({
      fullName: "",
      contact: "",
      email: "",
      address: "",
      password: "",
      workForType: "stockist",
      workForName: "",
    }),
    [r, l] = a.useState(() => {
      try {
        const q = localStorage.getItem("user");
        return q ? JSON.parse(q) : null;
      } catch {
        return null;
      }
    }),
    [i, n] = a.useState(!1),
    [f, p] = a.useState(!1),
    [d, m] = a.useState({}),
    [j, x] = a.useState(null),
    [u, w] = a.useState(null),
    [v, I] = a.useState(null),
    [C, o] = a.useState(null),
    [c, g] = a.useState([]),
    [b, h] = a.useState(""),
    [k, E] = a.useState(!1),
    [z, _] = a.useState(""),
    [W, K] = a.useState(""),
    re = ne();
  rs.useEffect(() => {
    (async () => {
      try {
        const q = be("token") || localStorage.getItem("token");
        if (!q) return;
        n(!0);
        const V = await fetch(X("/api/auth/me"), {
            headers: { Authorization: `Bearer ${q}` },
          }),
          ae = await V.json().catch(() => ({}));
        try {
          m({
            tokenResolved: q,
            meStatus: V.status,
            meBody: ae,
            localUser: (() => {
              try {
                return JSON.parse(localStorage.getItem("user"));
              } catch {
                return null;
              }
            })(),
          });
        } catch {}
        if (V.ok && ae && ae.user) {
          try {
            localStorage.setItem("user", JSON.stringify(ae.user));
          } catch {}
          if ((l(ae.user), ae.user.role === "admin"))
            try {
              const pe = await fetch(X("/api/stockist?limit=1000")),
                F = await pe.json().catch(() => ({})),
                oe = (F && F.data) || [];
              pe.ok && Array.isArray(oe) && g(oe);
            } catch (pe) {
              console.error("Failed to load stockists", pe);
            }
        } else
          try {
            localStorage.removeItem("user");
          } catch {}
        (p(!0), n(!1));
      } catch (q) {
        (console.error("Failed to load profile on mount", q), p(!0), n(!1));
      }
    })();
  }, []);
  const ie = (q) => {
      const V = q.target.files && q.target.files[0];
      if (V) {
        x(V);
        try {
          I(URL.createObjectURL(V));
        } catch {
          I(null);
        }
      }
    },
    P = (q) => {
      const V = q.target.files && q.target.files[0];
      if (V) {
        w(V);
        try {
          o(URL.createObjectURL(V));
        } catch {
          o(null);
        }
      }
    },
    N = /^\d{10}$/,
    y = /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    $ = async (q) => {
      if ((q.preventDefault(), !j || !u))
        return alert("Please attach image and aadhar card.");
      const V = N.test(s.contact);
      _(V ? "" : "Enter a valid 10-digit phone number");
      const ae = !s.email || y.test(s.email);
      if ((K(ae ? "" : "Enter a valid email address"), !V || !ae)) return;
      if (!s.email) return alert("Email is required.");
      if (!s.password || s.password.length < 6)
        return alert("Password must be at least 6 characters.");
      const pe = r && (r.name || r.contactPerson),
        F = !te && !ue;
      if (te && !s.workForName.trim())
        return alert("Please enter the wholesaler or retailer name.");
      if (ue && !b)
        return alert(
          "Please select the stockist to assign this staff member to.",
        );
      E(!0);
      try {
        const oe = be("token") || localStorage.getItem("token"),
          de = new FormData();
        (de.append("fullName", s.fullName),
          de.append("contact", s.contact),
          de.append("email", s.email),
          de.append("address", s.address),
          de.append("password", s.password),
          te
            ? (de.append("workForType", s.workForType),
              de.append("workForName", s.workForName.trim()))
            : ue
              ? de.append("stockist", b)
              : F &&
                r &&
                r._id &&
                (de.append("workForType", "stockist"),
                de.append("workForId", String(r._id)),
                pe && de.append("workForName", pe)),
          de.append("image", j),
          de.append("aadharCard", u));
        const Ae = await fetch(
            X(te ? "/api/auth/staff-signup" : "/api/staff"),
            {
              method: "POST",
              body: de,
              headers: !te && oe ? { Authorization: `Bearer ${oe}` } : {},
            },
          ),
          $e = await Ae.json().catch(() => ({}));
        if (!Ae.ok) {
          const H = ($e && $e.message) || JSON.stringify($e) || Ae.statusText;
          throw new Error(H);
        }
        if (te) {
          const H = ($e && $e.user) || {};
          re(
            `/staff-verification?id=${encodeURIComponent(H._id || "")}&org=${encodeURIComponent(H.workForName || "")}`,
          );
        } else (alert("Staff created successfully!"), re(-1));
      } catch (oe) {
        alert(String(oe));
      } finally {
        E(!1);
      }
    },
    L =
      r ||
      d.localUser ||
      (function () {
        try {
          return JSON.parse(localStorage.getItem("user"));
        } catch {
          return null;
        }
      })(),
    A = (d && d.meBody) || null,
    R =
      (A && A.user && A.user.role) ||
      (A && A.user && A.user.roleType) ||
      (A && A.user && A.user.role_type) ||
      (A && A.role) ||
      (A && A.data && A.data.user && A.data.user.role) ||
      null,
    O = !!(be("token") || localStorage.getItem("token")),
    S = R ? String(R).toLowerCase() : null,
    T = L && L.role ? String(L.role).toLowerCase() : null,
    D =
      S &&
      (S === "stockist" ||
        S === "admin" ||
        S === "proprietor" ||
        S.includes("propriet")),
    G = !!((T && (T === "stockist" || T === "admin")) || D),
    te = !G,
    ue = (S || T) === "admin";
  typeof window < "u" &&
    (window.__staffAuthDebug = {
      localUser: L,
      meBody: A,
      meRole: R,
      hasToken: O,
      isAuthorized: G,
      attemptedProfile: f,
    });
  const le = e.jsxs("div", {
    className:
      "w-full max-w-2xl bg-white p-8 rounded-4xl shadow-card-lg border border-slate-100 text-center",
    children: [
      e.jsx("div", {
        className:
          "w-10 h-10 mx-auto mb-4 animate-spin rounded-full border-4 border-purple-200 border-t-role-staff",
      }),
      e.jsx("div", {
        className: "text-slate-500 font-medium",
        children: "Verifying session...",
      }),
    ],
  });
  return e.jsxs("div", {
    className:
      "min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-100 flex flex-col",
    children: [
      e.jsx("button", {
        onClick: () => re(-1),
        className:
          "m-4 w-12 h-12 rounded-full bg-white shadow-card flex items-center justify-center text-slate-800 hover:bg-slate-50 transition-colors",
        "aria-label": "Go back",
        children: e.jsx(Et, { className: "w-5 h-5" }),
      }),
      e.jsx("div", {
        className: "flex-1 flex items-start justify-center px-6 pb-10",
        children:
          i || (!f && !L && O)
            ? le
            : e.jsx("div", {
                className: "w-full max-w-2xl lg:max-w-4xl",
                children: e.jsxs("div", {
                  className:
                    "bg-white rounded-4xl shadow-card-lg p-6 sm:p-8 lg:p-12",
                  children: [
                    e.jsxs("div", {
                      className: "text-center mb-8 lg:mb-10",
                      children: [
                        e.jsx("div", {
                          className:
                            "w-16 h-16 rounded-2xl bg-gradient-to-br from-role-staff-from to-role-staff-to flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-200",
                          children: e.jsx(ns, {
                            className: "w-8 h-8 text-white",
                          }),
                        }),
                        e.jsx("h1", {
                          className:
                            "text-2xl sm:text-[28px] lg:text-3xl font-extrabold text-slate-800",
                          children: te
                            ? "Staff Registration"
                            : "Add Team Member",
                        }),
                        e.jsx("p", {
                          className: "text-sm text-slate-500 mt-2 px-4",
                          children: te
                            ? "Register as staff for a wholesaler or retailer. They will approve your request."
                            : "Add a new team member and assign them to a stockist.",
                        }),
                      ],
                    }),
                    e.jsxs("form", {
                      onSubmit: $,
                      className: "space-y-5 lg:space-y-6",
                      children: [
                        ue &&
                          e.jsxs("div", {
                            className: "w-full",
                            children: [
                              e.jsx("label", {
                                className:
                                  "block text-sm font-semibold text-slate-700 mb-1.5",
                                children: "Assign to Stockist",
                              }),
                              e.jsxs("div", {
                                className: "relative",
                                children: [
                                  e.jsx(Ge, {
                                    className:
                                      "absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none",
                                  }),
                                  e.jsxs("select", {
                                    className:
                                      "w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-role-staff transition-colors",
                                    value: b,
                                    onChange: (q) => h(q.target.value),
                                    children: [
                                      e.jsx("option", {
                                        value: "",
                                        children: "-- Select stockist --",
                                      }),
                                      c.map((q) =>
                                        e.jsx(
                                          "option",
                                          {
                                            value: q._id,
                                            children:
                                              q.name ||
                                              q.title ||
                                              q.companyName ||
                                              q.email,
                                          },
                                          q._id,
                                        ),
                                      ),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        te &&
                          e.jsxs("div", {
                            className:
                              "grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6",
                            children: [
                              e.jsxs("div", {
                                className: "w-full",
                                children: [
                                  e.jsx("label", {
                                    className:
                                      "block text-sm font-semibold text-slate-700 mb-1.5",
                                    children: "Work For",
                                  }),
                                  e.jsx("div", {
                                    className: "flex gap-2",
                                    children: [
                                      ["stockist", "Wholesaler"],
                                      ["medical", "Retailer"],
                                    ].map(([q, V]) =>
                                      e.jsx(
                                        "button",
                                        {
                                          type: "button",
                                          onClick: () =>
                                            t((ae) => ({
                                              ...ae,
                                              workForType: q,
                                            })),
                                          className: `flex-1 py-3 rounded-xl border font-semibold transition-colors ${s.workForType === q ? "bg-role-staff text-white border-transparent" : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-white"}`,
                                          children: V,
                                        },
                                        q,
                                      ),
                                    ),
                                  }),
                                ],
                              }),
                              e.jsx(ce, {
                                label: "Wholesaler / Retailer Name",
                                icon: Ge,
                                placeholder:
                                  "Enter wholesaler or retailer name",
                                value: s.workForName,
                                onChange: (q) =>
                                  t((V) => ({
                                    ...V,
                                    workForName: q.target.value,
                                  })),
                                required: !0,
                              }),
                            ],
                          }),
                        e.jsxs("div", {
                          className:
                            "grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6",
                          children: [
                            e.jsx(ce, {
                              label: "Full Name",
                              icon: Me,
                              placeholder: "Enter full name",
                              value: s.fullName,
                              onChange: (q) =>
                                t((V) => ({ ...V, fullName: q.target.value })),
                              required: !0,
                            }),
                            e.jsx(ce, {
                              label: "Contact Number",
                              icon: Pe,
                              type: "tel",
                              inputMode: "numeric",
                              maxLength: 10,
                              placeholder: "Enter 10-digit phone number",
                              value: s.contact,
                              error: z,
                              onChange: (q) => {
                                const V = q.target.value
                                  .replace(/\D/g, "")
                                  .slice(0, 10);
                                (t((ae) => ({ ...ae, contact: V })),
                                  z && _(""));
                              },
                              required: !0,
                            }),
                            e.jsx(ce, {
                              label: "Email Address",
                              icon: ze,
                              type: "email",
                              placeholder: "Enter email address",
                              value: s.email,
                              error: W,
                              onChange: (q) => {
                                (t((V) => ({ ...V, email: q.target.value })),
                                  W && K(""));
                              },
                            }),
                            e.jsx(ce, {
                              label: "Password",
                              icon: Be,
                              type: "password",
                              placeholder: "At least 6 characters",
                              value: s.password,
                              onChange: (q) =>
                                t((V) => ({ ...V, password: q.target.value })),
                              autoComplete: "new-password",
                              required: !0,
                            }),
                            e.jsx(ce, {
                              label: "Address",
                              icon: Re,
                              placeholder: "Enter full address",
                              value: s.address,
                              onChange: (q) =>
                                t((V) => ({ ...V, address: q.target.value })),
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className:
                            "grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 pt-2",
                          children: [
                            e.jsxs("div", {
                              children: [
                                e.jsx("label", {
                                  className:
                                    "block text-sm font-semibold text-slate-700 mb-1.5",
                                  children: "Profile Photo",
                                }),
                                e.jsxs("label", {
                                  className:
                                    "relative flex flex-col items-center justify-center h-28 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 hover:border-role-staff hover:bg-purple-50/40 transition-colors cursor-pointer overflow-hidden",
                                  children: [
                                    v
                                      ? e.jsx("img", {
                                          src: v,
                                          alt: "Profile preview",
                                          className:
                                            "absolute inset-0 w-full h-full object-cover",
                                        })
                                      : e.jsxs(e.Fragment, {
                                          children: [
                                            e.jsx(is, {
                                              className:
                                                "w-6 h-6 text-slate-400 mb-1",
                                            }),
                                            e.jsx("span", {
                                              className:
                                                "text-xs font-semibold text-slate-400",
                                              children: "Upload",
                                            }),
                                          ],
                                        }),
                                    e.jsx("input", {
                                      type: "file",
                                      accept: "image/*",
                                      onChange: ie,
                                      className: "hidden",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              children: [
                                e.jsx("label", {
                                  className:
                                    "block text-sm font-semibold text-slate-700 mb-1.5",
                                  children: "Aadhar Card",
                                }),
                                e.jsxs("label", {
                                  className:
                                    "relative flex flex-col items-center justify-center h-28 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 hover:border-role-staff hover:bg-purple-50/40 transition-colors cursor-pointer overflow-hidden",
                                  children: [
                                    C
                                      ? e.jsx("img", {
                                          src: C,
                                          alt: "Aadhar preview",
                                          className:
                                            "absolute inset-0 w-full h-full object-cover",
                                        })
                                      : e.jsxs(e.Fragment, {
                                          children: [
                                            e.jsx(At, {
                                              className:
                                                "w-6 h-6 text-slate-400 mb-1",
                                            }),
                                            e.jsx("span", {
                                              className:
                                                "text-xs font-semibold text-slate-400",
                                              children: "Upload",
                                            }),
                                          ],
                                        }),
                                    e.jsx("input", {
                                      type: "file",
                                      accept: "image/*",
                                      onChange: P,
                                      className: "hidden",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsx("div", {
                          className: "pt-4 lg:pt-6",
                          children: e.jsx("button", {
                            type: "submit",
                            disabled: k,
                            className:
                              "w-full py-4 rounded-2xl font-bold text-white shadow-lg shadow-purple-200 bg-gradient-to-r from-role-staff-from to-role-staff-to hover:brightness-105 transition disabled:opacity-60 flex items-center justify-center text-lg",
                            children: k
                              ? e.jsxs("span", {
                                  className:
                                    "flex items-center justify-center gap-2",
                                  children: [
                                    e.jsx("span", {
                                      className:
                                        "w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin",
                                    }),
                                    "Creating Staff...",
                                  ],
                                })
                              : e.jsxs("span", {
                                  className:
                                    "flex items-center justify-center gap-2",
                                  children: [
                                    "Create Staff Member",
                                    e.jsx(Tt, { className: "w-5 h-5" }),
                                  ],
                                }),
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
      }),
    ],
  });
}
function nr() {
  const { id: s } = Ft(),
    t = ne(),
    [r, l] = a.useState(null),
    [i, n] = a.useState(!0),
    [f, p] = a.useState(null),
    [d, m] = a.useState(() => {
      try {
        const o = localStorage.getItem("user");
        return o ? JSON.parse(o) : null;
      } catch {
        return null;
      }
    }),
    [j, x] = a.useState(null);
  (a.useEffect(() => {
    (async () => {
      try {
        if (!r) return;
        const o = r.stockist;
        if (o && typeof o == "object") {
          x(o.name || o.companyName || o.title || null);
          return;
        }
        if (o && typeof o == "string")
          try {
            const c = be("token") || localStorage.getItem("token"),
              g = await fetch(X(`/api/stockist/${o}`), {
                headers: c ? { Authorization: `Bearer ${c}` } : {},
              });
            if (g.ok) {
              const z = await g.json().catch(() => ({}));
              if (z && z.data) {
                x(z.data.name || z.data.companyName || z.data.title || null);
                return;
              }
            }
            const h = await (
                await fetch(X("/api/stockist?limit=1000"), {
                  headers: c ? { Authorization: `Bearer ${c}` } : {},
                })
              )
                .json()
                .catch(() => ({})),
              k = (h && h.data) || [],
              E = Array.isArray(k)
                ? k.find((z) => String(z._id) === String(o))
                : null;
            if (E) {
              x(E.name || E.companyName || E.title || null);
              return;
            }
          } catch {}
        x(
          d && (d.name || d.companyName || d.title)
            ? d.name || d.companyName || d.title
            : null,
        );
      } catch {}
    })();
  }, [r]),
    a.useEffect(() => {
      (async () => {
        if (!s) {
          (p("Staff id missing in route."), n(!1));
          return;
        }
        try {
          n(!0);
          const o = be("token") || localStorage.getItem("token"),
            c = await fetch(X(`/api/staff/${s}`), {
              headers: o ? { Authorization: `Bearer ${o}` } : {},
            }),
            g = await c.json().catch(() => ({}));
          c.ok
            ? l((g && g.data) || null)
            : (p((g && g.message) || "Failed to load staff."), l(null));
        } catch (o) {
          (p(String(o)), l(null));
        } finally {
          n(!1);
        }
      })();
    }, [s]));
  const u = (() => {
    if (!r || !r.address) return "N/A";
    if (typeof r.address == "object") {
      const { street: o, city: c, state: g, pincode: b } = r.address;
      return [o, c, g, b].filter(Boolean).join(", ") || "N/A";
    }
    return r.address;
  })();
  if (i)
    return e.jsx("div", {
      className:
        "min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-100",
      children: e.jsxs("div", {
        className:
          "w-full max-w-md bg-white p-8 rounded-4xl shadow-card-lg text-center",
        children: [
          e.jsx("div", {
            className:
              "w-10 h-10 mx-auto mb-4 animate-spin rounded-full border-4 border-purple-200 border-t-role-staff",
          }),
          e.jsx("div", {
            className: "text-slate-500 font-medium",
            children: "Loading staff details...",
          }),
        ],
      }),
    });
  if (f || !r)
    return e.jsx("div", {
      className:
        "min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-100",
      children: e.jsxs("div", {
        className:
          "w-full max-w-md bg-white p-8 rounded-4xl shadow-card-lg text-center",
        children: [
          e.jsx("div", {
            className: "text-red-600 font-semibold mb-4",
            children: f || "Staff not found.",
          }),
          e.jsx("button", {
            onClick: () => t(-1),
            className:
              "px-4 py-2.5 rounded-xl font-semibold text-white bg-gradient-to-r from-role-staff-from to-role-staff-to hover:brightness-105 transition",
            children: "Go Back",
          }),
        ],
      }),
    });
  const w = r.staffId || r.id || "N/A",
    v = (
      r.approvalStatus || (r.approved ? "approved" : "pending")
    ).toUpperCase(),
    I = `${r.workForType === "medical" ? "Medical" : "Stockist"} - ${r.workForName || "N/A"}`,
    C =
      r.joiningDate ||
      new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
  return e.jsx("div", {
    className:
      "min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-100 py-8 px-4 lg:py-12 lg:px-8",
    children: e.jsxs("div", {
      className: "max-w-2xl lg:max-w-5xl mx-auto",
      children: [
        e.jsx("button", {
          onClick: () => t(-1),
          className:
            "mb-4 lg:mb-6 w-11 h-11 rounded-full bg-white shadow-card flex items-center justify-center text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer",
          "aria-label": "Go back",
          children: e.jsx(Xe, { className: "w-5 h-5" }),
        }),
        e.jsxs("div", {
          className:
            "bg-white rounded-4xl shadow-card-lg overflow-hidden relative border border-slate-100",
          children: [
            e.jsx("div", {
              className:
                "absolute top-0 right-0 w-full h-32 lg:h-40 bg-gradient-to-br from-role-staff-from to-role-staff-to rounded-bl-full",
            }),
            e.jsx("div", {
              className:
                "absolute top-0 right-0 w-3/4 h-24 lg:h-32 bg-gradient-to-br from-role-staff-from to-role-staff-to opacity-80 rounded-bl-full",
            }),
            e.jsx("div", {
              className: "relative pt-6 px-8 pb-4 lg:pt-8 lg:px-12 lg:pb-6",
              children: e.jsxs("div", {
                className: "flex items-center gap-3 mb-8 lg:mb-12",
                children: [
                  e.jsx("div", {
                    className:
                      "w-12 h-12 lg:w-14 lg:h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center ring-2 ring-white/40",
                    children: e.jsx(Me, {
                      className: "w-6 h-6 lg:w-7 lg:h-7 text-white",
                    }),
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("h1", {
                        className:
                          "text-xl lg:text-2xl font-bold text-white drop-shadow-sm",
                        children: j || "MEDITRAP",
                      }),
                      e.jsx("p", {
                        className: "text-xs lg:text-sm text-white/80",
                        children: "Staff Management System",
                      }),
                    ],
                  }),
                ],
              }),
            }),
            e.jsx("div", {
              className: "relative px-8 pb-8 lg:px-12 lg:pb-12",
              children: e.jsxs("div", {
                className: "flex flex-col lg:flex-row lg:items-start lg:gap-12",
                children: [
                  e.jsxs("div", {
                    className:
                      "flex flex-col items-center text-center lg:w-80 lg:shrink-0",
                    children: [
                      e.jsxs("div", {
                        className: "relative -mt-2 mb-4 lg:mt-0 lg:mb-6",
                        children: [
                          e.jsx("div", {
                            className:
                              "w-32 h-32 lg:w-44 lg:h-44 rounded-full border-4 border-role-staff shadow-xl overflow-hidden bg-slate-100 ring-4 ring-purple-100",
                            children: e.jsx("img", {
                              src:
                                r.image ||
                                r.profileImageUrl ||
                                "https://via.placeholder.com/400",
                              alt: "Staff",
                              className: "w-full h-full object-cover",
                            }),
                          }),
                          e.jsx("div", {
                            className:
                              "absolute left-1/2 -translate-x-1/2 -bottom-4 bg-role-staff text-white px-4 py-1.5 rounded-full font-extrabold text-[11px] lg:text-xs tracking-wider shadow-lg whitespace-nowrap",
                            children: "STAFF ID CARD",
                          }),
                        ],
                      }),
                      e.jsx("h3", {
                        className:
                          "text-2xl lg:text-3xl font-extrabold text-purple-950 mt-4 mb-6 lg:mt-6 lg:mb-4",
                        children: r.fullName || r.name,
                      }),
                      e.jsx("div", {
                        className: "hidden lg:flex justify-center mt-4 w-full",
                        children: e.jsxs("div", {
                          className:
                            "bg-slate-50/80 p-4 rounded-2xl border border-slate-200/80 w-full",
                          children: [
                            e.jsx("div", {
                              className:
                                "flex gap-px h-14 items-end justify-center",
                              children: [
                                3, 7, 2, 8, 4, 9, 3, 5, 7, 2, 8, 4, 6, 3, 7, 2,
                                9, 4, 8, 3, 7, 2, 5, 8, 4, 9, 3, 6, 7, 2, 8, 5,
                              ].map((o, c) =>
                                e.jsx(
                                  "div",
                                  {
                                    className: "bg-slate-900 w-1",
                                    style: { height: `${o * 10}%` },
                                  },
                                  c,
                                ),
                              ),
                            }),
                            e.jsx("div", {
                              className:
                                "text-center text-xs text-slate-500 font-mono mt-2 tracking-widest font-semibold",
                              children: w !== "N/A" ? w : "000000000000",
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "w-full lg:flex-1 lg:mt-0",
                    children: [
                      e.jsxs("div", {
                        className:
                          "bg-slate-50/70 lg:bg-slate-50/90 rounded-2xl border border-slate-200/70 p-4 lg:p-6 shadow-xs",
                        children: [
                          e.jsx("h4", {
                            className:
                              "hidden lg:block text-xs font-bold uppercase tracking-wider text-purple-900/70 mb-3 border-b border-purple-100 pb-2",
                            children: "Staff Profile Credentials",
                          }),
                          e.jsxs("div", {
                            className:
                              "w-full space-y-3 lg:space-y-1 text-left",
                            children: [
                              e.jsx(at, { label: "Staff ID", value: w }),
                              e.jsx(at, { label: "Approval", value: v }),
                              e.jsx(at, { label: "Works For", value: I }),
                              e.jsx(at, { label: "Joining Date", value: C }),
                              e.jsx(at, {
                                label: "Contact",
                                value:
                                  r.contact || r.contactNo || r.phone || "N/A",
                              }),
                              e.jsx(at, {
                                label: "Email",
                                value: r.email || "N/A",
                                breakAll: !0,
                              }),
                              e.jsx(at, { label: "Address", value: u }),
                            ],
                          }),
                        ],
                      }),
                      e.jsx("div", {
                        className: "flex lg:hidden justify-center mt-8",
                        children: e.jsxs("div", {
                          className:
                            "bg-white p-4 rounded-xl border border-slate-100",
                          children: [
                            e.jsx("div", {
                              className: "flex gap-px h-16 items-end",
                              children: [
                                3, 7, 2, 8, 4, 9, 3, 5, 7, 2, 8, 4, 6, 3, 7, 2,
                                9, 4, 8, 3, 7, 2, 5, 8, 4, 9, 3, 6, 7, 2, 8, 5,
                              ].map((o, c) =>
                                e.jsx(
                                  "div",
                                  {
                                    className: "bg-slate-900 w-1",
                                    style: { height: `${o * 10}%` },
                                  },
                                  c,
                                ),
                              ),
                            }),
                            e.jsx("div", {
                              className:
                                "text-center text-xs text-slate-500 font-mono mt-1 tracking-widest",
                              children: w !== "N/A" ? w : "000000000000",
                            }),
                          ],
                        }),
                      }),
                      d && d.role === "admin"
                        ? e.jsxs("div", {
                            className:
                              "flex flex-col sm:flex-row gap-3 mt-6 lg:mt-8",
                            children: [
                              e.jsxs("button", {
                                onClick: () =>
                                  alert(
                                    "Feature coming soon: edit functionality will be available in the next update.",
                                  ),
                                className:
                                  "w-full sm:flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-role-staff-from to-role-staff-to hover:brightness-105 text-white rounded-xl font-semibold transition-all shadow-md hover:shadow-lg cursor-pointer",
                                children: [
                                  e.jsx(wa, { className: "w-4 h-4" }),
                                  "Edit Details",
                                ],
                              }),
                              e.jsxs("button", {
                                onClick: () =>
                                  alert(
                                    "Feature coming soon: delete functionality will be available in the next update.",
                                  ),
                                className:
                                  "w-full sm:flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl font-semibold transition-all shadow-md hover:shadow-lg cursor-pointer",
                                children: [
                                  e.jsx($t, { className: "w-4 h-4" }),
                                  "Delete Member",
                                ],
                              }),
                            ],
                          })
                        : e.jsx("div", {
                            className:
                              "text-center text-sm text-slate-500 bg-slate-50 p-3 rounded-xl mt-6 lg:mt-8 font-medium border border-slate-100",
                            children:
                              "Review staff profile in management dashboard",
                          }),
                    ],
                  }),
                ],
              }),
            }),
            e.jsx("div", {
              className:
                "absolute bottom-0 left-0 w-full h-24 bg-gradient-to-tl from-role-staff-from to-role-staff-to opacity-90 rounded-tr-full",
            }),
            e.jsx("div", {
              className:
                "absolute bottom-0 left-0 w-2/3 h-16 bg-gradient-to-tl from-role-staff-from to-role-staff-to rounded-tr-full",
            }),
            e.jsx("div", {
              className:
                "h-2 bg-gradient-to-r from-role-staff-from via-role-staff to-role-staff-from relative z-10",
            }),
          ],
        }),
        e.jsx("div", {
          className: "text-center mt-6 text-xs text-slate-400 italic",
          children: "Official Staff Identification Card",
        }),
      ],
    }),
  });
}
function at({ label: s, value: t, breakAll: r }) {
  const l = t === "APPROVED",
    i = t === "PENDING";
  return e.jsxs("div", {
    className:
      "flex items-start gap-2 lg:gap-4 py-1.5 lg:py-2.5 lg:border-b lg:border-slate-200/60 lg:last:border-none",
    children: [
      e.jsx("span", {
        className:
          "text-slate-500 font-semibold w-28 lg:w-36 shrink-0 text-sm lg:text-base",
        children: s,
      }),
      e.jsx("span", {
        className: "text-slate-300 font-semibold text-sm lg:text-base",
        children: ":",
      }),
      s === "Approval"
        ? e.jsx("span", {
            className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${l ? "bg-emerald-100 text-emerald-700 border border-emerald-200" : i ? "bg-amber-100 text-amber-700 border border-amber-200" : "bg-slate-100 text-slate-700"}`,
            children: t,
          })
        : e.jsx("span", {
            className: `text-slate-800 font-semibold text-sm lg:text-base ${r ? "break-all" : ""}`,
            children: t,
          }),
    ],
  });
}
const mt = "staff";
function ir() {
  const s = ne(),
    [t, r] = a.useState(""),
    [l, i] = a.useState(""),
    [n, f] = a.useState(!1),
    [p, d] = a.useState(""),
    [m, j] = a.useState(!1),
    [x, u] = a.useState(!1),
    [w, v] = a.useState(!1),
    [I, C] = a.useState(null);
  a.useEffect(() => {
    const c = Ht(mt);
    c && (r(c), u(!0));
  }, []);
  const o = async (c) => {
    if ((c.preventDefault(), !t || !l)) {
      d("Please fill in all fields");
      return;
    }
    (d(""), f(!0));
    try {
      const g = await jt("/auth/login", { email: t, password: l, role: mt });
      if (g.success === !1) {
        if (et(!1, g)) {
          (C(tt(g, { requestedRole: mt })), v(!0));
          return;
        }
        d(g.message || "Login failed");
        return;
      }
      (Wt(mt, t, x), Gt(g, { requestedRole: mt, navigate: s }));
    } catch (g) {
      if (g.body && et(!1, g.body)) {
        (C(tt(g.body, { requestedRole: mt })), v(!0));
        return;
      }
      d(g.message || "Login failed. Please try again.");
    } finally {
      f(!1);
    }
  };
  return e.jsxs("div", {
    className:
      "min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-100 flex flex-col",
    children: [
      e.jsx("button", {
        onClick: () => s(-1),
        className:
          "m-4 w-12 h-12 rounded-full bg-white shadow-card flex items-center justify-center text-slate-800 hover:bg-slate-50 transition-colors",
        "aria-label": "Go back",
        children: e.jsx(Et, { className: "w-5 h-5" }),
      }),
      e.jsx("div", {
        className: "flex-1 flex items-center justify-center px-6 pb-10",
        children: e.jsxs("div", {
          className: "w-full max-w-md",
          children: [
            e.jsx("div", {
              className: "flex justify-center mb-8",
              children: e.jsx(Nt, {
                className: "w-24 h-24",
                alt: "MedTrap Logo",
              }),
            }),
            e.jsxs("div", {
              className: "bg-white rounded-4xl shadow-card-lg p-8",
              children: [
                e.jsxs("div", {
                  className: "text-center mb-8",
                  children: [
                    e.jsx("h1", {
                      className:
                        "text-2xl sm:text-[28px] font-extrabold text-slate-800 mb-2",
                      children: "Staff Portal",
                    }),
                    e.jsx("p", {
                      className: "text-sm text-slate-500",
                      children: "Sign in to your MedTrap Staff account",
                    }),
                  ],
                }),
                p &&
                  e.jsx("div", {
                    className:
                      "bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm",
                    children: p,
                  }),
                e.jsxs("form", {
                  onSubmit: o,
                  className: "space-y-5",
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsx("label", {
                          className:
                            "block text-[13px] font-semibold text-slate-600 mb-2",
                          children: "Email Address",
                        }),
                        e.jsxs("div", {
                          className:
                            "flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4",
                          children: [
                            e.jsx(ze, {
                              className: "w-5 h-5 text-slate-400 shrink-0",
                            }),
                            e.jsx("input", {
                              type: "email",
                              value: t,
                              onChange: (c) => r(c.target.value),
                              placeholder: "Enter your email",
                              autoCapitalize: "none",
                              className:
                                "flex-1 h-[52px] bg-transparent outline-none text-slate-800 placeholder-slate-400",
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      children: [
                        e.jsx("label", {
                          className:
                            "block text-[13px] font-semibold text-slate-600 mb-2",
                          children: "Password",
                        }),
                        e.jsxs("div", {
                          className:
                            "flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4",
                          children: [
                            e.jsx(Be, {
                              className: "w-5 h-5 text-slate-400 shrink-0",
                            }),
                            e.jsx("input", {
                              type: m ? "text" : "password",
                              value: l,
                              onChange: (c) => i(c.target.value),
                              placeholder: "Enter your password",
                              className:
                                "flex-1 h-[52px] bg-transparent outline-none text-slate-800 placeholder-slate-400",
                            }),
                            e.jsx("button", {
                              type: "button",
                              onClick: () => j((c) => !c),
                              className: "text-slate-400 hover:text-slate-600",
                              children: m
                                ? e.jsx(wt, { className: "w-5 h-5" })
                                : e.jsx(it, { className: "w-5 h-5" }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "flex items-center justify-between pt-1",
                      children: [
                        e.jsxs("label", {
                          className: "flex items-center gap-2 cursor-pointer",
                          children: [
                            e.jsx("input", {
                              type: "checkbox",
                              checked: x,
                              onChange: (c) => u(c.target.checked),
                              className:
                                "w-4 h-4 rounded border-slate-300 text-role-staff focus:ring-role-staff",
                            }),
                            e.jsx("span", {
                              className: "text-sm text-slate-500",
                              children: "Remember me",
                            }),
                          ],
                        }),
                        e.jsx("button", {
                          type: "button",
                          onClick: () => s("/forgot-password"),
                          className:
                            "text-sm font-semibold text-role-staff hover:opacity-80",
                          children: "Forgot password?",
                        }),
                      ],
                    }),
                    e.jsx("button", {
                      type: "submit",
                      disabled: n,
                      className:
                        "w-full mt-2 py-4 rounded-2xl font-bold text-white shadow-lg bg-gradient-to-r from-role-staff-from to-role-staff-to hover:brightness-105 transition disabled:opacity-60",
                      children: n
                        ? e.jsxs("span", {
                            className: "flex items-center justify-center gap-2",
                            children: [
                              e.jsx("span", {
                                className:
                                  "w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin",
                              }),
                              "Signing in...",
                            ],
                          })
                        : "Sign In",
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "flex items-center gap-3 my-8",
                  children: [
                    e.jsx("div", { className: "flex-1 h-px bg-slate-100" }),
                    e.jsx("span", {
                      className: "text-xs text-slate-400",
                      children: "New to MedTrap Staff?",
                    }),
                    e.jsx("div", { className: "flex-1 h-px bg-slate-100" }),
                  ],
                }),
                e.jsx("div", {
                  className: "text-center",
                  children: e.jsx("button", {
                    onClick: () => s("/adminCreateStaff"),
                    className:
                      "text-sm font-bold text-role-staff hover:opacity-80",
                    children: "Create your account",
                  }),
                }),
              ],
            }),
            e.jsxs("div", {
              className:
                "flex items-center justify-center gap-1.5 mt-6 text-xs text-slate-400",
              children: [
                e.jsx(Ze, { className: "w-4 h-4 text-amber-500" }),
                "Protected by industry-standard security",
              ],
            }),
          ],
        }),
      }),
      e.jsx(Xt, {
        open: w,
        accountStatus: I,
        onGoToPayment: () => Vt(s, I),
        onClose: () => v(!1),
      }),
    ],
  });
}
function or() {
  const s = ne(),
    [t] = Ut(),
    r = t.get("id"),
    l = t.get("org"),
    [i, n] = a.useState("pending"),
    [f, p] = a.useState(!1),
    d = a.useCallback(async () => {
      if (r) {
        p(!0);
        try {
          const I = await fetch(X(`/api/auth/staff-status/${r}`)),
            C = await I.json().catch(() => ({}));
          I.ok && C.status && n(C.status);
        } catch {
        } finally {
          p(!1);
        }
      }
    }, [r]);
  a.useEffect(() => {
    d();
    const I = setInterval(d, 15e3);
    return () => clearInterval(I);
  }, [d]);
  const m = i === "approved",
    j = i === "declined",
    x = m ? De : j ? Lt : qt,
    u = m
      ? "bg-green-100 text-green-600"
      : j
        ? "bg-red-100 text-red-600"
        : "bg-amber-100 text-amber-600",
    w = m ? "Account approved" : j ? "Request declined" : "Under verification",
    v = m
      ? "Your organization has approved your account. You can log in now."
      : j
        ? "Your organization declined this request. Please contact them."
        : `Your account is under process. ${l || "Your organization"} needs to approve it before you can log in.`;
  return e.jsx("div", {
    className:
      "min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-100 p-4",
    children: e.jsxs("div", {
      className:
        "w-full max-w-md bg-white rounded-3xl shadow-xl p-8 text-center",
      children: [
        e.jsx("div", {
          className: `mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full ${u}`,
          children: e.jsx(x, { className: "h-10 w-10" }),
        }),
        e.jsx("h1", {
          className: "text-2xl font-bold text-slate-800 mb-2",
          children: w,
        }),
        e.jsx("p", { className: "text-slate-500 mb-6", children: v }),
        !m &&
          !j &&
          e.jsxs("button", {
            onClick: d,
            disabled: f,
            className:
              "mb-3 inline-flex items-center gap-2 text-sm font-semibold text-purple-600",
            children: [
              f && e.jsx(Ve, { className: "h-4 w-4 animate-spin" }),
              f ? "Checking…" : "Check status",
            ],
          }),
        e.jsx("button", {
          onClick: () => s("/staff-login"),
          className: `w-full rounded-xl py-3 font-semibold text-white ${m ? "bg-green-600" : "bg-purple-600"}`,
          children: m ? "Go to login" : "Back to login",
        }),
      ],
    }),
  });
}
function cr() {
  const [s, t] = a.useState([{ id: Date.now(), name: "", qty: 1 }]),
    [r, l] = a.useState([]),
    [i, n] = a.useState([]),
    [f, p] = a.useState(null),
    [d, m] = a.useState(null),
    [j, x] = a.useState({}),
    [u, w] = a.useState({}),
    [v, I] = a.useState(null),
    [C, o] = a.useState(null),
    [c, g] = a.useState(!1),
    [b, h] = a.useState(null),
    [k, E] = a.useState(null),
    z = "savedDemand",
    _ = (A) => {
      const R = (A || "").toString().trim().toLowerCase();
      if (R.length < 2) return [];
      const O = new Set(),
        S = [];
      for (const T of r || []) {
        const D = (
          (T == null ? void 0 : T.name) ||
          (T == null ? void 0 : T.medicineName) ||
          (T == null ? void 0 : T.title) ||
          ""
        )
          .toString()
          .trim();
        if (!D) continue;
        const Q = D.toLowerCase();
        if (
          !(!Q.includes(R) || O.has(Q)) &&
          (O.add(Q), S.push(D), S.length >= 5)
        )
          break;
      }
      return S;
    };
  a.useEffect(() => {
    (async () => {
      try {
        const [R, O] = await Promise.allSettled([
          Ne("/medicine?limit=1000"),
          Ne("/stockist?limit=1000"),
        ]);
        if (R.status === "fulfilled") {
          const S = R.value;
          l(Array.isArray(S) ? S : (S == null ? void 0 : S.data) || []);
        }
        if (O.status === "fulfilled") {
          const S = O.value;
          n(Array.isArray(S) ? S : (S == null ? void 0 : S.data) || []);
        }
      } catch (R) {
        console.warn("Could not fetch medicines/stockists", R);
      }
    })();
    try {
      const R = localStorage.getItem(z);
      if (R) {
        const O = JSON.parse(R);
        O &&
          O.groups &&
          (p(O.groups),
          m(O.demandId || null),
          x(O.groupIds || {}),
          w(O.sentGroups || {}));
      }
    } catch {}
  }, []);
  const W = (A, R) => {
      t((O) => O.map((S) => (S.id === A ? { ...S, ...R } : S)));
    },
    K = (A, R) =>
      t((O) =>
        O.map((S) =>
          S.id === A
            ? {
                ...S,
                qty: Math.min(9999, Math.max(1, (Number(S.qty) || 1) + R)),
              }
            : S,
        ),
      ),
    re = () =>
      t((A) => [...A, { id: Date.now() + Math.random(), name: "", qty: 1 }]),
    ie = (A) => t((R) => R.filter((O) => O.id !== A)),
    P = async () => {
      (g(!0), h(null));
      try {
        const A = {},
          R = {};
        (w({}), o(null));
        const O = await Ne("/demand/create", {
            method: "POST",
            body: JSON.stringify({
              items: s
                .filter((D) => D.name.trim())
                .map((D) => ({
                  name: D.name.trim(),
                  qty: Math.max(1, Number(D.qty) || 1),
                })),
            }),
          }),
          S = (O == null ? void 0 : O.data) || {},
          T = new Map(
            (S.inventory || []).map((D) => [
              String(D.requestedAs || D.medicineName || "")
                .trim()
                .toLowerCase(),
              D,
            ]),
          );
        for (const D of s) {
          const Q = T.get(D.name.trim().toLowerCase()),
            G = (Q == null ? void 0 : Q.stockists) || [];
          if (G.length === 0) {
            ((A.unmatched = A.unmatched || []), A.unmatched.push({ line: D }));
            continue;
          }
          for (const te of G) {
            const ue = te.name || te.id;
            (te.id && (R[ue] = te.id),
              (A[ue] = A[ue] || []),
              A[ue].push({
                line: D,
                medicine: { name: Q.medicineName, _id: Q.medicineId },
                available: !0,
                quantity: D.qty,
              }));
          }
        }
        (p(A), x(R), m(S.originalDemandId || null));
        try {
          localStorage.setItem(
            z,
            JSON.stringify({
              groups: A,
              demandId: S.originalDemandId || null,
              groupIds: R,
              sentGroups: {},
              createdAt: Date.now(),
            }),
          );
        } catch (D) {
          console.warn("Could not save demand to localStorage", D);
        }
      } catch (A) {
        (console.error(A), h("Could not create demand. See console."));
      } finally {
        g(!1);
      }
    },
    N = (A) => {
      try {
        const R = JSON.parse(localStorage.getItem(z) || "{}");
        localStorage.setItem(z, JSON.stringify({ ...R, sentGroups: A }));
      } catch {}
    },
    y = async (A) => {
      const R = j[A];
      if (!d || !R) {
        o("This demand can no longer be sent. Create it again.");
        return;
      }
      (I(A), o(null));
      try {
        (await Ne(`/demand/${d}/send`, {
          method: "POST",
          body: JSON.stringify({ stockistId: R }),
        }),
          w((O) => {
            const S = { ...O, [A]: !0 };
            return (N(S), S);
          }));
      } catch (O) {
        (O == null ? void 0 : O.status) === 409
          ? w((S) => {
              const T = { ...S, [A]: !0 };
              return (N(T), T);
            })
          : o((O == null ? void 0 : O.message) || "Could not send the demand.");
      } finally {
        I(null);
      }
    },
    $ = async () => {
      for (const A of Object.keys(f || {}))
        A === "unmatched" || u[A] || (await y(A));
    },
    L = s.filter((A) => A.name.trim()).length;
  return e.jsxs("div", {
    className: "min-h-screen bg-slate-50 font-sans",
    children: [
      e.jsx(Ee, {
        title: "Create Demand",
        subtitle: "Add medicines and quantity",
        right: e.jsx(ls, {
          to: "/instant-demand",
          className:
            "shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-50 text-sky-700 hover:bg-sky-100 transition-colors",
          children: "Quick lookup",
        }),
      }),
      e.jsxs("div", {
        className: "mx-auto max-w-2xl px-4 py-6 sm:py-10",
        children: [
          e.jsxs("div", {
            className:
              "mb-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6",
            children: [
              e.jsxs("div", {
                className: "mb-4 flex items-center justify-between",
                children: [
                  e.jsx("h2", {
                    className: "text-lg font-bold text-slate-900",
                    children: "Medicines",
                  }),
                  e.jsxs("span", {
                    className:
                      "rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-700",
                    children: [L, " item", L !== 1 ? "s" : ""],
                  }),
                ],
              }),
              e.jsx("div", {
                className: "space-y-3",
                children: s.map((A, R) => {
                  const O = k === A.id ? _(A.name) : [];
                  return e.jsxs(
                    "div",
                    {
                      className:
                        "rounded-2xl border border-slate-100 bg-slate-50 p-3",
                      children: [
                        e.jsxs("div", {
                          className: "mb-2 flex items-center justify-between",
                          children: [
                            e.jsxs("span", {
                              className:
                                "text-xs font-extrabold tracking-wide text-cyan-600",
                              children: ["ITEM ", R + 1],
                            }),
                            s.length > 1 &&
                              e.jsx("button", {
                                type: "button",
                                onClick: () => ie(A.id),
                                className:
                                  "rounded-full p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500",
                                title: "Remove item",
                                children: e.jsx($t, { size: 15 }),
                              }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "relative",
                          children: [
                            e.jsxs("div", {
                              className: `flex items-center gap-3 rounded-xl border-2 bg-white px-3 py-3 transition-colors ${k === A.id ? "border-cyan-400" : "border-slate-200"}`,
                              children: [
                                e.jsx(ve, { size: 22 }),
                                e.jsx("input", {
                                  value: A.name,
                                  onChange: (S) =>
                                    W(A.id, { name: S.target.value }),
                                  onFocus: () => E(A.id),
                                  onBlur: () => setTimeout(() => E(null), 150),
                                  placeholder: "Enter medicine name",
                                  className:
                                    "w-full bg-transparent text-slate-800 placeholder-slate-400 focus:outline-none",
                                  autoComplete: "off",
                                }),
                              ],
                            }),
                            O.length > 0 &&
                              e.jsx("div", {
                                className:
                                  "absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg",
                                children: O.map((S, T) =>
                                  e.jsxs(
                                    "button",
                                    {
                                      type: "button",
                                      onMouseDown: (D) => D.preventDefault(),
                                      onClick: () => {
                                        (W(A.id, { name: S }), E(null));
                                      },
                                      className: `flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-700 ${T !== O.length - 1 ? "border-b border-slate-100" : ""}`,
                                      children: [e.jsx(ve, { size: 20 }), S],
                                    },
                                    `${A.id}-${T}`,
                                  ),
                                ),
                              }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "mt-3 flex items-center justify-between",
                          children: [
                            e.jsx("span", {
                              className: "text-sm font-bold text-slate-600",
                              children: "Quantity",
                            }),
                            e.jsxs("div", {
                              className:
                                "flex items-center overflow-hidden rounded-xl border-2 border-slate-200 bg-white",
                              children: [
                                e.jsx("button", {
                                  type: "button",
                                  onClick: () => K(A.id, -1),
                                  className:
                                    "flex h-10 w-10 items-center justify-center bg-sky-100 text-sky-700 transition-colors hover:bg-sky-200",
                                  "aria-label": "Decrease quantity",
                                  children: e.jsx(Na, { size: 16 }),
                                }),
                                e.jsx("input", {
                                  type: "number",
                                  min: 1,
                                  value: A.qty,
                                  onChange: (S) =>
                                    W(A.id, {
                                      qty:
                                        S.target.value === ""
                                          ? ""
                                          : Number(S.target.value),
                                    }),
                                  onBlur: () =>
                                    W(A.id, {
                                      qty: Math.max(1, Number(A.qty) || 1),
                                    }),
                                  className:
                                    "h-10 w-16 bg-white text-center font-extrabold text-slate-900 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
                                }),
                                e.jsx("button", {
                                  type: "button",
                                  onClick: () => K(A.id, 1),
                                  className:
                                    "flex h-10 w-10 items-center justify-center bg-sky-100 text-sky-700 transition-colors hover:bg-sky-200",
                                  "aria-label": "Increase quantity",
                                  children: e.jsx(It, { size: 16 }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    },
                    A.id,
                  );
                }),
              }),
              e.jsxs("button", {
                type: "button",
                onClick: re,
                className:
                  "mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50 py-3 text-sm font-bold text-sky-700 transition-colors hover:bg-sky-100",
                children: [e.jsx(It, { size: 18 }), "Add another medicine"],
              }),
              b &&
                e.jsxs("div", {
                  className:
                    "mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-700",
                  children: [e.jsx(lt, { size: 16 }), b],
                }),
              e.jsx("button", {
                type: "button",
                onClick: P,
                disabled: c,
                className:
                  "mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 py-3.5 text-base font-extrabold text-white shadow-md transition hover:shadow-lg disabled:opacity-60",
                children: c
                  ? e.jsxs(e.Fragment, {
                      children: [
                        e.jsx("div", {
                          className:
                            "h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent",
                        }),
                        "Processing...",
                      ],
                    })
                  : e.jsxs(e.Fragment, {
                      children: [e.jsx(De, { size: 18 }), "Create Demand"],
                    }),
              }),
            ],
          }),
          f &&
            e.jsxs("div", {
              className:
                "rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6",
              children: [
                e.jsxs("div", {
                  className: "mb-4 flex items-center gap-3",
                  children: [
                    e.jsx("div", {
                      className:
                        "flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white",
                      children: e.jsx(De, { size: 20 }),
                    }),
                    e.jsx("h3", {
                      className: "flex-1 text-lg font-bold text-slate-900",
                      children: "Demand Preview",
                    }),
                    Object.keys(f).some((A) => A !== "unmatched" && !u[A]) &&
                      e.jsx("button", {
                        type: "button",
                        onClick: $,
                        disabled: !!v,
                        className:
                          "rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-bold text-white shadow hover:shadow-md disabled:opacity-60",
                        children: "Send to all",
                      }),
                  ],
                }),
                C &&
                  e.jsx("div", {
                    className:
                      "mb-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700",
                    children: C,
                  }),
                Object.keys(f).length === 0
                  ? e.jsxs("div", {
                      className: "py-10 text-center text-slate-500",
                      children: [
                        e.jsx(ve, {
                          size: 48,
                          className: "mx-auto mb-3 opacity-60",
                        }),
                        e.jsx("p", { children: "No results to display" }),
                      ],
                    })
                  : e.jsx("div", {
                      className: "space-y-4",
                      children: Object.entries(f).map(([A, R]) => {
                        var S;
                        const O =
                          A !== "unmatched"
                            ? (S = i.find(
                                (T) => T.name === A || T.title === A,
                              )) == null
                              ? void 0
                              : S.phone
                            : null;
                        return e.jsxs(
                          "div",
                          {
                            className: "rounded-2xl bg-slate-50 p-3",
                            children: [
                              e.jsxs("div", {
                                className: "mb-2 flex items-center gap-3",
                                children: [
                                  e.jsx("div", {
                                    className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${A === "unmatched" ? "bg-red-100 text-red-600" : "bg-sky-100 text-sky-700"}`,
                                    children:
                                      A === "unmatched"
                                        ? e.jsx(lt, { size: 16 })
                                        : String(A).charAt(0).toUpperCase(),
                                  }),
                                  e.jsxs("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                      e.jsx("div", {
                                        className:
                                          "truncate font-bold text-slate-900",
                                        children:
                                          A === "unmatched"
                                            ? "Not Available"
                                            : A,
                                      }),
                                      e.jsxs("div", {
                                        className: "text-xs text-slate-500",
                                        children: [
                                          R.length,
                                          " item",
                                          R.length !== 1 ? "s" : "",
                                        ],
                                      }),
                                    ],
                                  }),
                                  A !== "unmatched" &&
                                    (u[A]
                                      ? e.jsxs("span", {
                                          className:
                                            "flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-700",
                                          children: [
                                            e.jsx(De, { size: 13 }),
                                            " Sent",
                                          ],
                                        })
                                      : e.jsxs("button", {
                                          type: "button",
                                          onClick: () => y(A),
                                          disabled: v === A,
                                          className:
                                            "flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700 disabled:opacity-60",
                                          children: [
                                            e.jsx(Os, { size: 13 }),
                                            v === A ? "Sending..." : "Send",
                                          ],
                                        })),
                                  O &&
                                    e.jsxs("a", {
                                      href: `tel:${O}`,
                                      className:
                                        "flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-200",
                                      children: [e.jsx(Pe, { size: 13 }), O],
                                    }),
                                ],
                              }),
                              e.jsx("div", {
                                className: "space-y-2",
                                children: R.map((T, D) =>
                                  e.jsxs(
                                    "div",
                                    {
                                      className:
                                        "flex items-center gap-3 rounded-xl bg-white p-3",
                                      children: [
                                        e.jsx(ve, { size: 24 }),
                                        e.jsxs("div", {
                                          className: "min-w-0 flex-1",
                                          children: [
                                            e.jsx("div", {
                                              className:
                                                "truncate font-semibold text-slate-900",
                                              children: T.line.name,
                                            }),
                                            T.medicine &&
                                              e.jsxs("div", {
                                                className:
                                                  "truncate text-xs text-sky-600",
                                                children: [
                                                  "Matches:",
                                                  " ",
                                                  T.medicine.name ||
                                                    T.medicine.title ||
                                                    T.medicine.medicineName ||
                                                    T.medicine._id,
                                                ],
                                              }),
                                          ],
                                        }),
                                        e.jsxs("span", {
                                          className:
                                            "rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800",
                                          children: ["Qty: ", T.line.qty],
                                        }),
                                      ],
                                    },
                                    D,
                                  ),
                                ),
                              }),
                            ],
                          },
                          A,
                        );
                      }),
                    }),
              ],
            }),
        ],
      }),
    ],
  });
}
const xt = "stockist";
function dr() {
  const s = ne(),
    [t, r] = a.useState(""),
    [l, i] = a.useState(""),
    [n, f] = a.useState(!1),
    [p, d] = a.useState(""),
    [m, j] = a.useState(!1),
    [x, u] = a.useState(!1),
    [w, v] = a.useState(!1),
    [I, C] = a.useState(null);
  a.useEffect(() => {
    const c = Ht(xt);
    c && (r(c), j(!0));
  }, []);
  async function o(c) {
    (c.preventDefault(), d(""), f(!0));
    try {
      const g = await jt("/auth/login", { email: t, password: l, role: xt });
      if (g.success === !1) {
        if (et(!1, g)) {
          (C(tt(g, { requestedRole: xt })), v(!0));
          return;
        }
        d(g.message || "Login failed");
        return;
      }
      (Wt(xt, t, m), Gt(g, { requestedRole: xt, navigate: s }));
    } catch (g) {
      if (g.body && et(!1, g.body)) {
        (C(tt(g.body, { requestedRole: xt })), v(!0));
        return;
      }
      d((g && g.body && g.body.message) || g.message || "Network error");
    } finally {
      f(!1);
    }
  }
  return e.jsxs("div", {
    className:
      "min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4",
    children: [
      e.jsxs("div", {
        className: "w-full max-w-md",
        children: [
          e.jsx("div", {
            className: "text-center mb-8",
            children: e.jsx(Nt, {
              className: "w-20 h-20 mx-auto",
              alt: "MedTrap Logo",
            }),
          }),
          e.jsxs("div", {
            className: "bg-white rounded-3xl shadow-xl p-8 backdrop-blur-sm",
            children: [
              e.jsxs("div", {
                className: "text-center mb-6",
                children: [
                  e.jsx("h1", {
                    className: "text-2xl font-bold text-gray-800 mb-2",
                    children: "Welcome Back",
                  }),
                  e.jsx("p", {
                    className: "text-gray-600",
                    children: "Sign in to your MedTrap account",
                  }),
                ],
              }),
              p &&
                e.jsx("div", {
                  className:
                    "bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6",
                  children: p,
                }),
              e.jsxs("form", {
                onSubmit: o,
                className: "space-y-6",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("label", {
                        className:
                          "block text-sm font-medium text-gray-700 mb-2",
                        children: "Email Address",
                      }),
                      e.jsxs("div", {
                        className: "relative",
                        children: [
                          e.jsx(ze, {
                            className:
                              "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5",
                          }),
                          e.jsx("input", {
                            type: "email",
                            required: !0,
                            value: t,
                            onChange: (c) => r(c.target.value),
                            placeholder: "Enter your email address",
                            className:
                              "w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 bg-gray-50",
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("label", {
                        className:
                          "block text-sm font-medium text-gray-700 mb-2",
                        children: "Password",
                      }),
                      e.jsxs("div", {
                        className: "relative",
                        children: [
                          e.jsx(Be, {
                            className:
                              "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5",
                          }),
                          e.jsx("input", {
                            type: x ? "text" : "password",
                            required: !0,
                            value: l,
                            onChange: (c) => i(c.target.value),
                            placeholder: "Enter your password",
                            className:
                              "w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 bg-gray-50",
                          }),
                          e.jsx("button", {
                            type: "button",
                            onClick: () => u(!x),
                            className:
                              "absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors",
                            children: x
                              ? e.jsx(wt, { className: "w-5 h-5" })
                              : e.jsx(it, { className: "w-5 h-5" }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [
                      e.jsxs("label", {
                        className: "flex items-center",
                        children: [
                          e.jsx("input", {
                            type: "checkbox",
                            checked: m,
                            onChange: (c) => j(c.target.checked),
                            className:
                              "w-4 h-4 text-teal-600 bg-gray-100 border-gray-300 rounded focus:ring-teal-500 focus:ring-2",
                          }),
                          e.jsx("span", {
                            className: "ml-2 text-sm text-gray-600",
                            children: "Remember me",
                          }),
                        ],
                      }),
                      e.jsx("a", {
                        href: "/forgot-password",
                        className:
                          "text-sm text-teal-600 hover:text-teal-500 font-medium transition-colors",
                        children: "Forgot password?",
                      }),
                    ],
                  }),
                  e.jsx("button", {
                    type: "submit",
                    disabled: n,
                    className:
                      "w-full bg-gradient-to-r from-role-stockist-from to-role-stockist-to hover:brightness-105 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg",
                    children: n
                      ? e.jsxs("div", {
                          className: "flex items-center justify-center",
                          children: [
                            e.jsx("div", {
                              className:
                                "w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2",
                            }),
                            "Signing in...",
                          ],
                        })
                      : "Sign In",
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "relative my-8",
                children: [
                  e.jsx("div", {
                    className: "absolute inset-0 flex items-center",
                    children: e.jsx("div", {
                      className: "w-full border-t border-gray-200",
                    }),
                  }),
                  e.jsx("div", {
                    className: "relative flex justify-center text-sm",
                    children: e.jsx("span", {
                      className: "px-4 bg-white text-gray-500",
                      children: "New to MedTrap?",
                    }),
                  }),
                ],
              }),
              e.jsx("div", {
                className: "text-center",
                children: e.jsx("a", {
                  href: "/adminCreateStockist",
                  className:
                    "text-teal-600 hover:text-teal-500 font-semibold transition-colors",
                  children: "Create your account",
                }),
              }),
            ],
          }),
          e.jsx("div", {
            className: "text-center mt-6",
            children: e.jsxs("div", {
              className:
                "flex items-center justify-center text-sm text-gray-500",
              children: [
                e.jsx(Ze, { className: "w-4 h-4 text-amber-500 mr-1" }),
                "Protected by industry-standard security measures",
              ],
            }),
          }),
        ],
      }),
      e.jsx(Xt, {
        open: w,
        accountStatus: I,
        onGoToPayment: () => Vt(s, I),
        onClose: () => v(!1),
      }),
    ],
  });
}
function mr(s) {
  if (!s) return "—";
  try {
    const t = new Date(s);
    return isNaN(t.getTime())
      ? "—"
      : t.toLocaleDateString(void 0, {
          year: "numeric",
          month: "short",
          day: "2-digit",
        });
  } catch {
    return "—";
  }
}
function xr({ stockist: s, qrDataUrl: t }) {
  var f, p;
  const r = () => {
    const d = document.getElementById("id-card-print-area");
    if (!d) return window.print();
    const m = window.open("", "", "height=800,width=800");
    (m.document.write("<html><head><title>ID Card</title>"),
      document
        .querySelectorAll('link[rel="stylesheet"], style')
        .forEach((j) => {
          m.document.write(j.outerHTML);
        }),
      m.document.write(
        '</head><body style="background:white;margin:0;padding:0;">',
      ),
      m.document.write('<div id="print-root" style="margin:0;padding:0;">'),
      m.document.write(d.innerHTML),
      m.document.write("</div>"),
      m.document.write(
        "<script>window.onload = function() { setTimeout(function() { window.focus(); window.print(); window.close(); }, 300); };<\/script>",
      ),
      m.document.write("</body></html>"),
      m.document.close());
  };
  if (!s) return null;
  const l = s.contactPerson || s.name || "Authorized User",
    i = s._id ? String(s._id).slice(-8).toUpperCase() : "MT-88291",
    n = String(s.role || s.roleType || "STOCKIST")
      .toUpperCase()
      .replace("PROPRITER", "PROPRIETOR");
  return e.jsxs("div", {
    className: "w-full",
    children: [
      e.jsx("style", {
        children: `
        @media print {
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          @page { size: 53.98mm 85.6mm; orientation: portrait; margin: 0; }
          .print\\:hidden { display: none !important; }
          body.print-only-card { padding: 0 !important; margin: 0 !important; overflow: hidden !important; width: 53.98mm !important; height: 85.6mm !important; }
          #id-card-print-area, #id-card-print-area-desktop { width: 53.98mm; height: 85.6mm; margin: 0; padding: 0; }
          #id-card-print-area > div, #id-card-print-area-desktop > div { width: 100%; height: 100%; border-radius: 0 !important; box-shadow: none !important; border: none !important; page-break-inside: avoid; }
        }
      `,
      }),
      e.jsxs("div", {
        className: "block lg:hidden w-full py-6 flex flex-col items-center",
        children: [
          e.jsx("div", {
            id: "id-card-print-area",
            className: "w-full max-w-[320px]",
            children: e.jsxs("div", {
              className:
                "rounded-4xl bg-white border border-white/80 shadow-card-lg overflow-hidden",
              children: [
                e.jsxs("div", {
                  className:
                    "relative h-40 bg-gradient-to-br from-indigo-700 to-indigo-500 px-6 pt-6 overflow-hidden",
                  children: [
                    e.jsx("div", {
                      className:
                        "absolute -left-12 -top-5 w-48 h-48 rounded-full bg-white opacity-10",
                    }),
                    e.jsx("div", {
                      className:
                        "absolute -right-8 -bottom-3 w-48 h-48 rounded-full bg-white opacity-10",
                    }),
                    e.jsxs("div", {
                      className: "relative flex items-center justify-between",
                      children: [
                        e.jsxs("div", {
                          className: "flex items-center gap-2",
                          children: [
                            e.jsx("div", {
                              className:
                                "w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center",
                              children: e.jsx(kt, {
                                className: "w-4 h-4 text-white",
                              }),
                            }),
                            e.jsx("span", {
                              className:
                                "text-white font-black tracking-wider text-base",
                              children: "MEDITRAP",
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className:
                            "flex items-center gap-1.5 bg-white/20 rounded-full px-2.5 py-1",
                          children: [
                            e.jsx("span", {
                              className:
                                "w-1.5 h-1.5 rounded-full bg-green-400",
                            }),
                            e.jsx("span", {
                              className:
                                "text-white text-[10px] font-extrabold",
                              children: "VERIFIED",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "relative z-10 flex flex-col items-center -mt-16",
                  children: [
                    e.jsx("div", {
                      className:
                        "w-28 h-28 rounded-[2rem] border-[6px] border-white bg-white shadow-card-lg overflow-hidden flex items-center justify-center",
                      children: s.profileImageUrl
                        ? e.jsx("img", {
                            src: s.profileImageUrl,
                            alt: "Profile",
                            className: "w-full h-full object-cover",
                          })
                        : e.jsx(Pt, { name: l, size: 100 }),
                    }),
                    e.jsx("div", {
                      className:
                        "-mt-3 bg-indigo-950 text-white text-[10px] font-black tracking-wider px-3.5 py-1 rounded-xl shadow-card",
                      children: n,
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "px-6 pt-4 pb-6 flex flex-col items-center",
                  children: [
                    e.jsx("h2", {
                      className:
                        "text-xl font-black text-indigo-950 text-center truncate w-full",
                      children: l,
                    }),
                    e.jsxs("div", {
                      className: "flex items-center gap-1.5 mt-1 mb-5",
                      children: [
                        e.jsx("span", {
                          className: "text-xs font-bold text-slate-500",
                          children: "ID NO:",
                        }),
                        e.jsx("span", {
                          className:
                            "text-xs font-extrabold text-indigo-700 tracking-wide",
                          children: i,
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className:
                        "w-full grid grid-cols-3 gap-2 bg-slate-50 border border-slate-100 rounded-2xl py-4 px-2 mb-6",
                      children: [
                        e.jsxs("div", {
                          className:
                            "flex flex-col items-center gap-1 text-center px-1",
                          children: [
                            e.jsx(Me, {
                              className: "w-3.5 h-3.5 text-indigo-600",
                            }),
                            e.jsx("span", {
                              className:
                                "text-[11px] font-extrabold text-slate-800 truncate w-full",
                              children: s.contactPerson || s.fullName || l,
                            }),
                            e.jsx("span", {
                              className:
                                "text-[8px] font-bold text-slate-400 uppercase",
                              children: "Full Name",
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className:
                            "flex flex-col items-center gap-1 text-center px-1 border-x border-slate-200",
                          children: [
                            e.jsx(Mt, {
                              className: "w-3.5 h-3.5 text-indigo-600",
                            }),
                            e.jsx("span", {
                              className:
                                "text-[11px] font-extrabold text-slate-800 truncate w-full",
                              children:
                                s.name || s.companyName || s.firmName || "N/A",
                            }),
                            e.jsx("span", {
                              className:
                                "text-[8px] font-bold text-slate-400 uppercase",
                              children: "Firm Name",
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className:
                            "flex flex-col items-center gap-1 text-center px-1",
                          children: [
                            e.jsx(hs, {
                              className: "w-3.5 h-3.5 text-red-500",
                            }),
                            e.jsx("span", {
                              className:
                                "text-[11px] font-extrabold text-slate-800 truncate w-full",
                              children:
                                s.bloodGroup ||
                                s.blood ||
                                ((f = s.user) == null
                                  ? void 0
                                  : f.bloodGroup) ||
                                "O+",
                            }),
                            e.jsx("span", {
                              className:
                                "text-[8px] font-bold text-slate-400 uppercase",
                              children: "Blood",
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className: "w-full flex items-end justify-between",
                      children: [
                        e.jsxs("div", {
                          className: "flex flex-col items-center gap-2",
                          children: [
                            e.jsx("div", {
                              className:
                                "bg-white p-2 rounded-2xl border border-slate-200 shadow-card",
                              children: t
                                ? e.jsx("img", {
                                    src: t,
                                    alt: "QR Code",
                                    className: "w-[70px] h-[70px]",
                                  })
                                : e.jsx("div", {
                                    className:
                                      "w-[70px] h-[70px] flex items-center justify-center",
                                    children: e.jsx(fs, {
                                      className: "w-8 h-8 text-slate-200",
                                    }),
                                  }),
                            }),
                            e.jsx("span", {
                              className: "text-[9px] font-black text-slate-500",
                              children: "SCAN TO VERIFY",
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "flex flex-col items-center gap-1 mb-4",
                          children: [
                            e.jsx(kt, { className: "w-6 h-6 text-amber-500" }),
                            e.jsx("span", {
                              className:
                                "text-[9px] font-black text-amber-500 tracking-wide",
                              children: "AUTHENTIC",
                            }),
                          ],
                        }),
                      ],
                    }),
                    s.dob &&
                      e.jsxs("p", {
                        className:
                          "mt-4 text-[10px] text-slate-400 font-semibold",
                        children: ["DOB: ", mr(s.dob)],
                      }),
                  ],
                }),
              ],
            }),
          }),
          e.jsxs("button", {
            onClick: r,
            className:
              "print:hidden mt-4 w-full max-w-[280px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-role-stockist-from to-role-stockist-to text-white rounded-xl shadow-card-lg hover:brightness-105 transition-all font-bold text-sm",
            children: [e.jsx(gs, { className: "w-4 h-4" }), "Print ID Card"],
          }),
        ],
      }),
      e.jsx("div", {
        className: "hidden lg:block w-full max-w-3xl mx-auto py-8",
        children: e.jsx("div", {
          id: "id-card-print-area-desktop",
          className: "w-full",
          children: e.jsxs("div", {
            className:
              "rounded-[2.5rem] bg-white border border-slate-200/80 shadow-2xl overflow-hidden flex flex-row items-stretch min-h-[320px]",
            children: [
              e.jsxs("div", {
                className:
                  "w-[35%] bg-gradient-to-br from-indigo-700 via-indigo-800 to-purple-900 p-6 flex flex-col items-center justify-between relative overflow-hidden text-center shrink-0",
                children: [
                  e.jsx("div", {
                    className:
                      "absolute -left-10 -top-10 w-44 h-44 rounded-full bg-white/10 blur-xl pointer-events-none",
                  }),
                  e.jsx("div", {
                    className:
                      "absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-white/10 blur-xl pointer-events-none",
                  }),
                  e.jsxs("div", {
                    className:
                      "relative z-10 flex items-center justify-between w-full",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-center gap-2",
                        children: [
                          e.jsx("div", {
                            className:
                              "w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-md",
                            children: e.jsx(kt, {
                              className: "w-4 h-4 text-white",
                            }),
                          }),
                          e.jsx("span", {
                            className:
                              "text-white font-black tracking-wider text-sm",
                            children: "MEDITRAP",
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className:
                          "flex items-center gap-1.5 bg-white/20 backdrop-blur-md rounded-full px-2.5 py-1",
                        children: [
                          e.jsx("span", {
                            className:
                              "w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse",
                          }),
                          e.jsx("span", {
                            className: "text-white text-[10px] font-extrabold",
                            children: "VERIFIED",
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "relative z-10 my-4 flex flex-col items-center",
                    children: [
                      e.jsx("div", {
                        className:
                          "w-32 h-32 rounded-[2.25rem] border-4 border-white/90 bg-white shadow-2xl overflow-hidden flex items-center justify-center",
                        children: s.profileImageUrl
                          ? e.jsx("img", {
                              src: s.profileImageUrl,
                              alt: "Profile",
                              className: "w-full h-full object-cover",
                            })
                          : e.jsx(Pt, { name: l, size: 110 }),
                      }),
                      e.jsx("div", {
                        className:
                          "mt-3 bg-indigo-950/90 backdrop-blur-md text-white text-[11px] font-black tracking-widest px-4 py-1 rounded-xl border border-white/20 shadow-lg uppercase",
                        children: n,
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className:
                      "relative z-10 flex items-center gap-1.5 text-amber-300 font-extrabold text-[11px] tracking-wider",
                    children: [
                      e.jsx(kt, { className: "w-4 h-4 text-amber-400" }),
                      e.jsx("span", { children: "AUTHENTIC SEAL" }),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                className:
                  "flex-1 p-8 flex flex-col justify-between bg-gradient-to-br from-white via-slate-50/50 to-indigo-50/20",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsxs("div", {
                        className: "flex items-start justify-between gap-4",
                        children: [
                          e.jsxs("div", {
                            children: [
                              e.jsx("h2", {
                                className:
                                  "text-2xl font-black text-indigo-950 tracking-tight leading-tight",
                                children: l,
                              }),
                              e.jsx("p", {
                                className:
                                  "text-xs font-bold text-slate-500 mt-1",
                                children: "Authorized Healthcare Stockist",
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className:
                              "bg-indigo-50 border border-indigo-100 px-3.5 py-1.5 rounded-xl text-xs font-black text-indigo-700 tracking-wide shrink-0 shadow-sm",
                            children: ["ID: ", i],
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className:
                          "grid grid-cols-3 gap-3 bg-white border border-slate-200/70 shadow-sm rounded-2xl p-4 mt-5",
                        children: [
                          e.jsxs("div", {
                            className: "flex flex-col items-start gap-1",
                            children: [
                              e.jsxs("div", {
                                className:
                                  "flex items-center gap-1.5 text-indigo-600",
                                children: [
                                  e.jsx(Me, { className: "w-4 h-4" }),
                                  e.jsx("span", {
                                    className:
                                      "text-[10px] font-bold text-slate-400 uppercase",
                                    children: "Full Name",
                                  }),
                                ],
                              }),
                              e.jsx("span", {
                                className:
                                  "text-xs font-black text-slate-800 truncate w-full mt-0.5",
                                children: s.contactPerson || s.fullName || l,
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className:
                              "flex flex-col items-start gap-1 border-x border-slate-100 px-3",
                            children: [
                              e.jsxs("div", {
                                className:
                                  "flex items-center gap-1.5 text-indigo-600",
                                children: [
                                  e.jsx(Mt, { className: "w-4 h-4" }),
                                  e.jsx("span", {
                                    className:
                                      "text-[10px] font-bold text-slate-400 uppercase",
                                    children: "Firm Name",
                                  }),
                                ],
                              }),
                              e.jsx("span", {
                                className:
                                  "text-xs font-black text-slate-800 truncate w-full mt-0.5",
                                children:
                                  s.name ||
                                  s.companyName ||
                                  s.firmName ||
                                  "N/A",
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            className: "flex flex-col items-start gap-1 pl-1",
                            children: [
                              e.jsxs("div", {
                                className:
                                  "flex items-center gap-1.5 text-red-500",
                                children: [
                                  e.jsx(hs, { className: "w-4 h-4" }),
                                  e.jsx("span", {
                                    className:
                                      "text-[10px] font-bold text-slate-400 uppercase",
                                    children: "Blood Group",
                                  }),
                                ],
                              }),
                              e.jsx("span", {
                                className:
                                  "text-xs font-black text-slate-800 truncate w-full mt-0.5",
                                children:
                                  s.bloodGroup ||
                                  s.blood ||
                                  ((p = s.user) == null
                                    ? void 0
                                    : p.bloodGroup) ||
                                  "O+",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className:
                      "flex items-end justify-between mt-6 pt-4 border-t border-slate-200/60",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-center gap-4",
                        children: [
                          e.jsx("div", {
                            className:
                              "bg-white p-2 rounded-2xl border border-slate-200 shadow-md shrink-0",
                            children: t
                              ? e.jsx("img", {
                                  src: t,
                                  alt: "QR Code",
                                  className: "w-16 h-16",
                                })
                              : e.jsx("div", {
                                  className:
                                    "w-16 h-16 flex items-center justify-center",
                                  children: e.jsx(fs, {
                                    className: "w-8 h-8 text-slate-300",
                                  }),
                                }),
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("span", {
                                className:
                                  "block text-[10px] font-black tracking-wider text-slate-500 uppercase",
                                children: "Scan to Verify",
                              }),
                              e.jsx("span", {
                                className:
                                  "block text-[10px] font-semibold text-slate-400 mt-0.5",
                                children: "Digital Authentication",
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs("button", {
                        onClick: r,
                        className:
                          "print:hidden inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-gradient-to-r from-role-stockist-from to-role-stockist-to text-white rounded-xl shadow-lg hover:shadow-xl hover:brightness-105 transform hover:-translate-y-0.5 transition-all font-bold text-sm",
                        children: [
                          e.jsx(gs, { className: "w-4 h-4" }),
                          "Print ID Card",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
    ],
  });
}
const ur = rs.memo(({ request: s, onClose: t, onApprove: r }) => {
  var l, i, n, f, p;
  return s
    ? e.jsx("div", {
        className:
          "fixed inset-0 bg-black/40 flex items-center justify-center z-50",
        onClick: t,
        children: e.jsxs("div", {
          className: "bg-white rounded-lg p-6 max-w-md w-full",
          onClick: (d) => d.stopPropagation(),
          children: [
            e.jsxs("div", {
              className: "flex items-center gap-4",
              children: [
                (l = s.requesterDisplay) != null && l.photo
                  ? e.jsx("img", {
                      src: s.requesterDisplay.photo,
                      className: "w-20 h-20 rounded-full object-cover",
                      alt: "Requester",
                    })
                  : e.jsx("div", {
                      className:
                        "w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-xl font-semibold",
                      children: (
                        ((i = s.requesterDisplay) == null ? void 0 : i.name) ||
                        ((n = s.requester) == null ? void 0 : n.medicalName) ||
                        "?"
                      )
                        .slice(0, 2)
                        .toUpperCase(),
                    }),
                e.jsxs("div", {
                  children: [
                    e.jsx("div", {
                      className: "font-bold text-lg",
                      children:
                        ((f = s.requesterDisplay) == null ? void 0 : f.name) ||
                        ((p = s.requester) == null ? void 0 : p.medicalName),
                    }),
                    e.jsxs("div", {
                      className: "text-sm text-gray-500",
                      children: ["ID: ", s._id],
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "mt-4",
              children: [
                e.jsxs("p", {
                  className: "text-sm",
                  children: [
                    "Requested on: ",
                    new Date(s.createdAt).toLocaleString(),
                  ],
                }),
                s.kind === "staff"
                  ? e.jsxs("p", {
                      className: "text-sm mt-2",
                      children: [
                        "Staff approval request",
                        s.workForName ? ` — works for ${s.workForName}` : "",
                      ],
                    })
                  : e.jsxs("p", {
                      className: "text-sm mt-2",
                      children: ["Approvals: ", (s.approvals || []).length],
                    }),
              ],
            }),
            e.jsx("div", {
              className: "mt-4 flex justify-end",
              children: e.jsx("button", {
                onClick: () => {
                  (r(s._id, s.kind), t());
                },
                className: "px-4 py-2 bg-teal-500 text-white rounded",
                children: "Approve",
              }),
            }),
          ],
        }),
      })
    : null;
});
function hr() {
  const [s, t] = a.useState([]),
    [r, l] = a.useState(!0),
    [i, n] = a.useState(null),
    [f, p] = a.useState({}),
    [d, m] = a.useState(null),
    j = a.useCallback(async (x, u) => {
      var w, v, I;
      try {
        p((g) => ({ ...g, [x]: !0 }));
        const C = be("token") || localStorage.getItem("token"),
          o = C ? { Authorization: `Bearer ${C}` } : {};
        (w = (
          u === "staff"
            ? await gt.patch(X(`/api/staff/${x}/approve`), {}, { headers: o })
            : await gt.post(
                X(`/api/purchasing-card/approve/${x}`),
                {},
                { headers: o },
              )
        ).data) != null &&
          w.success &&
          t((g) => g.filter((b) => String(b._id) !== String(x)));
      } catch (C) {
        alert(
          ((I = (v = C.response) == null ? void 0 : v.data) == null
            ? void 0
            : I.message) ||
            C.message ||
            "Approval failed",
        );
      } finally {
        p((C) => ({ ...C, [x]: !1 }));
      }
    }, []);
  return (
    a.useEffect(() => {
      let x = !0;
      (async () => {
        var v, I, C;
        (l(!0), n(null));
        try {
          const o = be("token") || localStorage.getItem("token"),
            c = o ? { Authorization: `Bearer ${o}` } : {},
            [g, b] = await Promise.all([
              gt.get(X("/api/purchasing-card/requests"), { headers: c }),
              gt
                .get(X("/api/staff/approvals/pending"), { headers: c })
                .catch(() => ({ data: { data: [] } })),
            ]);
          let h = null;
          try {
            const _ = localStorage.getItem("user");
            if (_) {
              const W = JSON.parse(_ || "null"),
                K = W && W.user ? W.user : W;
              h =
                K && (K._id || K.id || K.userId)
                  ? K._id || K.id || K.userId
                  : null;
            }
          } catch {
            h = null;
          }
          let k = g.data.data || [];
          h &&
            (k = k.filter((_) => {
              try {
                return !Array.isArray(_.approvals) || _.approvals.length === 0
                  ? !0
                  : !_.approvals.some((W) => String(W.stockist) === String(h));
              } catch {
                return !0;
              }
            }));
          const z = [
            ...(((v = b.data) == null ? void 0 : v.data) || []).map((_) => ({
              _id: _._id,
              createdAt: _.createdAt,
              kind: "staff",
              workForName: _.workForName,
              requesterDisplay: {
                name: _.fullName || "Unknown Staff",
                photo: _.image || null,
              },
            })),
            ...k,
          ].sort((_, W) => new Date(W.createdAt) - new Date(_.createdAt));
          x && t(z);
        } catch (o) {
          x &&
            n(
              ((C = (I = o.response) == null ? void 0 : I.data) == null
                ? void 0
                : C.message) ||
                o.message ||
                "Failed to load requests",
            );
        } finally {
          x && l(!1);
        }
      })();
      let w = null;
      try {
        const v = be("token");
        v &&
          typeof window < "u" &&
          window.EventSource &&
          ((w = new EventSource(X(`/api/purchasing-card/stream?token=${v}`))),
          w.addEventListener("newRequest", (I) => {
            try {
              const C = JSON.parse(I.data);
              let o = null;
              try {
                const g = localStorage.getItem("user"),
                  b = g ? JSON.parse(g) : null,
                  h = b && b.user ? b.user : b;
                o =
                  h && (h._id || h.id || h.userId)
                    ? h._id || h.id || h.userId
                    : null;
              } catch {}
              (o &&
                Array.isArray(C.approvals) &&
                C.approvals.some((g) => String(g.stockist) === String(o))) ||
                t((g) =>
                  g.some((b) => String(b._id) === String(C._id))
                    ? g
                    : [C, ...g],
                );
            } catch (C) {
              console.warn("Failed to parse SSE newRequest", C);
            }
          }),
          (w.onerror = () => {
            try {
              w.close();
            } catch {}
          }));
      } catch {
        w = null;
      }
      return () => {
        if (((x = !1), w))
          try {
            w.close();
          } catch {}
      };
    }, []),
    r
      ? e.jsx("div", { children: "Loading approval requests..." })
      : i
        ? e.jsx("div", { className: "text-red-600", children: i })
        : !s || s.length === 0
          ? e.jsx("div", { children: "No pending requests" })
          : e.jsxs("div", {
              className: "space-y-4",
              children: [
                s.map((x) => {
                  var u, w, v, I, C, o, c;
                  return e.jsxs(
                    "div",
                    {
                      onClick: () => m(x),
                      className:
                        "p-4 border rounded-lg bg-white shadow-sm flex items-center justify-between cursor-pointer",
                      children: [
                        e.jsxs("div", {
                          className: "flex items-center gap-3",
                          children: [
                            (u = x.requesterDisplay) != null && u.photo
                              ? e.jsx("img", {
                                  src: x.requesterDisplay.photo,
                                  alt: "purchaser",
                                  className:
                                    "w-10 h-10 rounded-full object-cover",
                                })
                              : e.jsx("div", {
                                  className:
                                    "w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold",
                                  children: (
                                    (
                                      ((w = x.requesterDisplay) == null
                                        ? void 0
                                        : w.name) ||
                                      ((v = x.requester) == null
                                        ? void 0
                                        : v.medicalName) ||
                                      ((I = x.requester) == null
                                        ? void 0
                                        : I.email) ||
                                      "?"
                                    )
                                      .split(" ")
                                      .map((g) => g[0])
                                      .join("") || "?"
                                  )
                                    .slice(0, 2)
                                    .toUpperCase(),
                                }),
                            e.jsxs("div", {
                              children: [
                                e.jsx("div", {
                                  className: "font-semibold",
                                  children:
                                    ((C = x.requesterDisplay) == null
                                      ? void 0
                                      : C.name) ||
                                    ((o = x.requester) == null
                                      ? void 0
                                      : o.medicalName) ||
                                    ((c = x.requester) == null
                                      ? void 0
                                      : c.email) ||
                                    "Unknown",
                                }),
                                e.jsxs("div", {
                                  className: "text-sm text-gray-500",
                                  children: [
                                    "Requested on: ",
                                    new Date(x.createdAt).toLocaleString(),
                                  ],
                                }),
                                e.jsx("div", {
                                  className: "text-sm text-gray-600",
                                  children:
                                    x.kind === "staff"
                                      ? "Staff Approval"
                                      : "Purchase Card Approval",
                                }),
                                e.jsxs("div", {
                                  className: "text-xs text-gray-400",
                                  children: ["Request ID: ", x._id],
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsx("div", {
                          children: e.jsx("button", {
                            onClick: (g) => {
                              (g.stopPropagation(), j(x._id, x.kind));
                            },
                            disabled: f[x._id],
                            className:
                              "px-4 py-2 bg-teal-500 text-white rounded-lg",
                            children: f[x._id] ? "Approving..." : "Approve",
                          }),
                        }),
                      ],
                    },
                    x._id,
                  );
                }),
                e.jsx(ur, { request: d, onClose: () => m(null), onApprove: j }),
              ],
            })
  );
}
const Ss = {
    sent: { label: "New", cls: "bg-amber-100 text-amber-700" },
    accepted: { label: "Accepted", cls: "bg-emerald-100 text-emerald-700" },
    dispatched: { label: "Dispatched", cls: "bg-blue-100 text-blue-700" },
    completed: { label: "Completed", cls: "bg-indigo-100 text-indigo-700" },
    rejected: { label: "Rejected", cls: "bg-red-100 text-red-700" },
  },
  fr = (s) => {
    if (!s) return "";
    const t = new Date(s);
    return Number.isNaN(t.getTime()) ? "" : t.toLocaleString();
  };
function gr({ stockistId: s }) {
  const [t, r] = a.useState([]),
    [l, i] = a.useState(!0),
    [n, f] = a.useState(null),
    [p, d] = a.useState(""),
    m = a.useCallback(async () => {
      if (s) {
        d("");
        try {
          const x = await Ne(`/demand?stockistId=${s}`);
          r(Array.isArray(x == null ? void 0 : x.data) ? x.data : []);
        } catch (x) {
          d((x == null ? void 0 : x.message) || "Unable to load demands.");
        } finally {
          i(!1);
        }
      }
    }, [s]);
  a.useEffect(() => {
    (i(!0), m());
  }, [m]);
  const j = async (x, u) => {
    (f(x), d(""));
    try {
      (u === "dispatch"
        ? await Ne(`/demand/${x}/dispatch`, {
            method: "POST",
            body: JSON.stringify({}),
          })
        : await Ne(`/demand/${x}`, {
            method: "PATCH",
            body: JSON.stringify({ status: u }),
          }),
        await m());
    } catch (w) {
      d((w == null ? void 0 : w.message) || "Action failed.");
    } finally {
      f(null);
    }
  };
  return l
    ? e.jsx("div", {
        className: "flex justify-center py-12 text-violet-500",
        children: e.jsx(Ve, { className: "h-6 w-6 animate-spin" }),
      })
    : e.jsxs("div", {
        className: "space-y-4",
        children: [
          p &&
            e.jsx("p", {
              className: "text-center text-sm font-semibold text-red-600",
              children: p,
            }),
          t.length === 0
            ? e.jsxs("div", {
                className: "py-14 text-center text-slate-400",
                children: [
                  e.jsx(Ye, { className: "mx-auto mb-3 h-11 w-11 opacity-60" }),
                  e.jsx("p", {
                    className: "font-bold text-slate-600",
                    children: "No demands yet",
                  }),
                  e.jsx("p", {
                    className: "text-sm",
                    children:
                      "Demands sent by medical owners will show up here.",
                  }),
                ],
              })
            : t.map((x) => {
                const u = Ss[x.status] || Ss.sent,
                  w = n === x._id;
                return e.jsxs(
                  "div",
                  {
                    className:
                      "rounded-2xl border border-slate-100 bg-white p-4 shadow-sm",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-center gap-3",
                        children: [
                          e.jsx("div", {
                            className:
                              "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-violet-100 text-base font-extrabold text-violet-700",
                            children: String(x.purchaserName || "?")
                              .charAt(0)
                              .toUpperCase(),
                          }),
                          e.jsxs("div", {
                            className: "min-w-0 flex-1",
                            children: [
                              e.jsx("p", {
                                className: "truncate font-bold text-slate-900",
                                children: x.purchaserName || "Medical owner",
                              }),
                              e.jsx("p", {
                                className: "text-xs text-slate-400",
                                children: fr(x.sentAt || x.createdAt),
                              }),
                            ],
                          }),
                          e.jsx("span", {
                            className: `rounded-full px-3 py-1 text-xs font-bold ${u.cls}`,
                            children: u.label,
                          }),
                        ],
                      }),
                      e.jsx("div", {
                        className: "mt-3 space-y-2 rounded-xl bg-slate-50 p-3",
                        children: (x.items || []).map((v, I) =>
                          e.jsxs(
                            "div",
                            {
                              className: "flex items-center gap-3",
                              children: [
                                e.jsx(ve, { size: 22 }),
                                e.jsx("span", {
                                  className:
                                    "flex-1 text-sm font-semibold text-slate-800",
                                  children: v.name,
                                }),
                                e.jsxs("span", {
                                  className:
                                    "rounded-full bg-sky-100 px-3 py-0.5 text-xs font-bold text-sky-700",
                                  children: ["×", v.qty || 1],
                                }),
                              ],
                            },
                            `${v.name}-${I}`,
                          ),
                        ),
                      }),
                      x.ownerPhone &&
                        e.jsxs("a", {
                          href: `tel:${x.ownerPhone}`,
                          className:
                            "mt-3 inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1.5 text-sm font-bold text-sky-700 hover:bg-sky-200",
                          children: [e.jsx(Pe, { size: 14 }), x.ownerPhone],
                        }),
                      x.status === "sent" &&
                        e.jsxs("div", {
                          className: "mt-3 flex gap-3",
                          children: [
                            e.jsx("button", {
                              type: "button",
                              disabled: w,
                              onClick: () => j(x._id, "rejected"),
                              className:
                                "flex-1 rounded-xl bg-red-50 py-2.5 text-sm font-bold text-red-600 hover:bg-red-100 disabled:opacity-60",
                              children: "Reject",
                            }),
                            e.jsx("button", {
                              type: "button",
                              disabled: w,
                              onClick: () => j(x._id, "accepted"),
                              className:
                                "flex-1 rounded-xl bg-emerald-500 py-2.5 text-sm font-bold text-white hover:bg-emerald-600 disabled:opacity-60",
                              children: w ? "Please wait..." : "Accept",
                            }),
                          ],
                        }),
                      x.status === "accepted" &&
                        e.jsx("button", {
                          type: "button",
                          disabled: w,
                          onClick: () => j(x._id, "dispatch"),
                          className:
                            "mt-3 w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60",
                          children: w ? "Please wait..." : "Mark as Dispatched",
                        }),
                    ],
                  },
                  x._id,
                );
              }),
        ],
      });
}
const pr = ({ name: s, size: t = 48, className: r = "" }) => {
    const l =
        (s == null
          ? void 0
          : s
              .split(" ")
              .map((f) => f[0])
              .join("")
              .toUpperCase()
              .slice(0, 2)) || "?",
      i = [
        "from-violet-500 via-purple-500 to-fuchsia-500",
        "from-blue-500 via-cyan-500 to-teal-500",
        "from-pink-500 via-rose-500 to-red-500",
        "from-emerald-500 via-green-500 to-lime-500",
      ],
      n = (s == null ? void 0 : s.charCodeAt(0)) % i.length || 0;
    return e.jsx("div", {
      className: `rounded-2xl bg-gradient-to-br ${i[n]} flex items-center justify-center text-white font-bold shadow-xl ring-4 ring-white ${r}`,
      style: { width: t, height: t, fontSize: t / 2.5 },
      children: l,
    });
  },
  br = () =>
    e.jsxs("div", {
      className: "animate-pulse space-y-6 p-6",
      children: [
        e.jsxs("div", {
          className: "flex items-center space-x-4",
          children: [
            e.jsx("div", {
              className:
                "w-20 h-20 bg-gradient-to-br from-violet-200 to-purple-300 rounded-2xl",
            }),
            e.jsxs("div", {
              className: "space-y-3 flex-1",
              children: [
                e.jsx("div", {
                  className:
                    "h-8 bg-gradient-to-r from-violet-200 to-purple-300 rounded-xl w-56",
                }),
                e.jsx("div", {
                  className:
                    "h-5 bg-gradient-to-r from-violet-200 to-purple-300 rounded-lg w-40",
                }),
              ],
            }),
          ],
        }),
        e.jsx("div", {
          className:
            "h-56 bg-gradient-to-br from-blue-200 via-cyan-200 to-teal-200 rounded-3xl",
        }),
        e.jsx("div", {
          className: "grid grid-cols-1 md:grid-cols-3 gap-6",
          children: [...Array(3)].map((s, t) =>
            e.jsx(
              "div",
              {
                className:
                  "h-40 bg-gradient-to-br from-pink-200 via-rose-200 to-red-200 rounded-3xl",
              },
              t,
            ),
          ),
        }),
      ],
    }),
  jr = ({ error: s, onRetry: t }) =>
    e.jsxs("div", {
      className:
        "flex flex-col items-center justify-center p-10 bg-gradient-to-br from-white to-red-50 rounded-3xl shadow-2xl border-2 border-red-200",
      children: [
        e.jsx("div", {
          className:
            "w-20 h-20 rounded-3xl bg-gradient-to-br from-red-400 to-rose-500 flex items-center justify-center mb-5 shadow-lg",
          children: e.jsx(Qe, { className: "w-10 h-10 text-white" }),
        }),
        e.jsx("h3", {
          className: "text-xl font-black text-gray-900 mb-2",
          children: "Oops! Something Went Wrong",
        }),
        e.jsx("p", {
          className: "text-gray-600 text-center mb-5 text-sm max-w-sm",
          children: s,
        }),
        t &&
          e.jsx("button", {
            onClick: t,
            className:
              "px-8 py-3.5 bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 text-white rounded-2xl hover:shadow-2xl transform hover:scale-105 transition-all text-sm font-bold",
            children: "Try Again",
          }),
      ],
    }),
  wr = ({ company: s, productCount: t = 0 }) => {
    const r = () => {
      s != null &&
        s._id &&
        (window.location.href = `/company/${s._id}/products`);
    };
    return e.jsxs(_e.div, {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      whileHover: { scale: 1.02 },
      transition: { type: "spring", stiffness: 300, damping: 20 },
      className:
        "bg-gradient-to-br from-white to-orange-50 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-orange-100 group transform",
      children: [
        e.jsx("div", {
          className: "flex items-start justify-between mb-5",
          children: e.jsxs("div", {
            className: "flex items-center gap-4",
            children: [
              e.jsx("div", {
                className:
                  "w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 flex items-center justify-center shadow-xl group-hover:rotate-6 transition-transform",
                children: e.jsx(Ge, { className: "w-8 h-8 text-white" }),
              }),
              e.jsxs("div", {
                children: [
                  e.jsx("h3", {
                    className: "font-black text-gray-900 text-lg mb-1",
                    children: s.name,
                  }),
                  e.jsxs("p", {
                    className: "text-sm text-gray-600 font-semibold",
                    children: [t, " products"],
                  }),
                ],
              }),
            ],
          }),
        }),
        e.jsx("button", {
          onClick: r,
          className:
            "w-full py-3.5 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white rounded-2xl text-sm font-bold hover:shadow-xl transform hover:scale-105 transition-all",
          children: s != null && s._id ? "View Details →" : "No Details",
        }),
      ],
    });
  },
  Nr = ({ medicine: s }) => {
    var t;
    return e.jsxs(_e.div, {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      whileHover: { scale: 1.02 },
      transition: { type: "spring", stiffness: 300, damping: 20 },
      className:
        "bg-gradient-to-br from-white to-blue-50 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-blue-100 group transform",
      children: [
        e.jsx("div", {
          className: "flex items-start justify-between mb-4",
          children: e.jsxs("div", {
            className: "flex items-center gap-4",
            children: [
              e.jsx("div", {
                className:
                  "w-16 h-16 rounded-2xl bg-white ring-1 ring-sky-100 flex items-center justify-center shadow-xl group-hover:rotate-6 transition-transform",
                children: e.jsx(ve, { className: "w-8 h-8 text-white" }),
              }),
              e.jsxs("div", {
                className: "flex-1",
                children: [
                  e.jsx("h3", {
                    className: "font-black text-gray-900 text-lg mb-1",
                    children: s.name,
                  }),
                  e.jsx("p", {
                    className: "text-sm text-gray-600 font-semibold",
                    children:
                      ((t = s.company) == null ? void 0 : t.name) ||
                      s.companyName ||
                      "",
                  }),
                ],
              }),
            ],
          }),
        }),
        e.jsx("div", {
          className: "flex items-center justify-between",
          children: s.price
            ? e.jsx("div", {
                className:
                  "px-5 py-2.5 bg-gradient-to-r from-emerald-400 to-green-500 rounded-xl shadow-md",
                children: e.jsx("span", {
                  className: "text-white font-black text-base",
                  children: s.price,
                }),
              })
            : null,
        }),
      ],
    });
  },
  yr = ({ staff: s }) => {
    const t = () => {
      s != null && s._id && (window.location.href = `/staff/${s._id}`);
    };
    return e.jsxs("div", {
      className:
        "bg-gradient-to-br from-white to-purple-50 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-purple-100 group hover:scale-105 transform",
      children: [
        e.jsxs("div", {
          className: "flex items-center gap-4 mb-5",
          children: [
            e.jsx(pr, {
              name: s.fullName || s.name || "S",
              size: 64,
              className: "group-hover:scale-110 transition-transform",
            }),
            e.jsxs("div", {
              className: "flex-1",
              children: [
                e.jsx("h3", {
                  className: "font-black text-gray-900 text-lg mb-1",
                  children: s.fullName || s.name,
                }),
                e.jsx("p", {
                  className: "text-sm text-purple-600 font-bold",
                  children: s.role,
                }),
              ],
            }),
          ],
        }),
        e.jsx("div", {
          className:
            "text-sm text-gray-700 mb-4 font-semibold bg-white px-4 py-2 rounded-xl",
          children: s.phone || "No phone",
        }),
        e.jsx("button", {
          onClick: t,
          className:
            "w-full py-3.5 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 text-white rounded-2xl text-sm font-bold hover:shadow-xl transform hover:scale-105 transition-all",
          children: "View Profile →",
        }),
      ],
    });
  };
function vr() {
  const s = ne(),
    [t] = Ut(),
    r = t.get("id") || null,
    [l, i] = a.useState(!!be("token")),
    [n, f] = a.useState(null),
    [p, d] = a.useState([]),
    [m, j] = a.useState([]),
    [x, u] = a.useState([]),
    [w, v] = a.useState(!1),
    [I, C] = a.useState(""),
    [o, c] = a.useState("medicines"),
    [g, b] = a.useState(""),
    [h, k] = a.useState(!1),
    E = a.useMemo(
      () => ({ companies: p.length, medicines: m.length, staff: x.length }),
      [p.length, m.length, x.length],
    ),
    z = a.useMemo(
      () =>
        (n &&
          (n.medicalName ||
            n.contactPerson ||
            n.name ||
            n.companyName ||
            n.ownerName ||
            n.fullName ||
            n.email ||
            n.phone)) ||
        "Unnamed Stockist",
      [n],
    ),
    _ = a.useCallback(
      (L, A = ["name"]) => {
        if (!g) return L || [];
        const R = g.trim().toLowerCase();
        return (L || []).filter((O) =>
          A.some((S) =>
            String((O == null ? void 0 : O[S]) || "")
              .toLowerCase()
              .includes(R),
          ),
        );
      },
      [g],
    ),
    W = a.useMemo(
      () => ({
        companies: _(p, ["name"]),
        medicines: _(m, ["name"]),
        staff: _(x, ["fullName", "name"]),
        approvals: [],
      }),
      [p, m, x, _],
    ),
    K = (L, A) => {
      if (!L) return !1;
      const R = [];
      try {
        (Array.isArray(L.stockists) && R.push(...L.stockists),
          L.stockist && R.push(L.stockist),
          L.stockistId && R.push(L.stockistId),
          L.seller && R.push(L.seller),
          L.sellerId && R.push(L.sellerId),
          L.vendor && R.push(L.vendor),
          L.vendorId && R.push(L.vendorId),
          L.supplier && R.push(L.supplier),
          L.supplierId && R.push(L.supplierId));
      } catch {}
      return R.some((O) => {
        const S =
          (O == null ? void 0 : O._id) || (O == null ? void 0 : O.id) || O;
        return String(S) === String(A);
      });
    },
    re = a.useCallback(async () => {
      (v(!0), C(""));
      try {
        const L = be("token"),
          A = L ? { Authorization: `Bearer ${L}` } : {};
        let R = null;
        try {
          R =
            typeof window < "u"
              ? JSON.parse(localStorage.getItem("user") || "null")
              : null;
        } catch {}
        R && R.user && (R = R.user);
        const O = [];
        (r && r !== "me" && O.push(r),
          R &&
            [R._id, R.id, R.userId]
              .filter(Boolean)
              .forEach((H) => O.push(String(H))));
        let S = [];
        if (O.length > 0)
          for (const H of O)
            try {
              const U = await (
                await fetch(X(`/api/stockist/${H}`), { headers: A })
              )
                .json()
                .catch(() => ({}));
              if (U && U.data) {
                S = [U.data];
                break;
              }
            } catch {}
        if (S.length === 0) {
          const M = await (
            await fetch(X("/api/stockist?limit=1000"), { headers: A })
          )
            .json()
            .catch(() => ({}));
          S = (M == null ? void 0 : M.data) || [];
        }
        let T = null;
        const D = new Set(),
          Q = new Set(),
          G = new Set();
        R &&
          ([R._id, R.id, R == null ? void 0 : R.userId]
            .filter(Boolean)
            .forEach((H) => D.add(String(H))),
          (R.email ? [R.email] : [])
            .filter(Boolean)
            .forEach((H) => Q.add(String(H).toLowerCase())),
          (R.phone ? [R.phone] : [])
            .filter(Boolean)
            .forEach((H) => G.add(String(H))));
        const te = (H) => {
          var Y;
          if ((H._id && D.has(String(H._id))) || (H.id && D.has(String(H.id))))
            return !0;
          const M = [
            H.email,
            H.ownerEmail,
            (Y = H.user) == null ? void 0 : Y.email,
          ];
          for (const Z of M.filter(Boolean))
            if (Q.has(String(Z).toLowerCase())) return !0;
          const U = [H.phone, H.contactPhone, H.mobile];
          for (const Z of U.filter(Boolean)) if (G.has(String(Z))) return !0;
          return !1;
        };
        if (
          (r && r !== "me"
            ? (T = S.find(
                (H) =>
                  String(H._id) === String(r) || String(H.id) === String(r),
              ))
            : (R && (T = S.find((H) => te(H))),
              !T && S.length > 0 && (T = S[0])),
          !T &&
            R &&
            (R.medicalName ||
              R.druglicenseNo ||
              R.ownerName ||
              R.companyName) &&
            (T = R),
          !T)
        )
          throw new Error("Stockist not found");
        f(T);
        const [ue, le, q] = await Promise.all([
            fetch(X("/api/company?limit=1000"), { headers: A }),
            fetch(X("/api/medicine?limit=1000"), { headers: A }),
            fetch(X(`/api/staff?stockist=${T._id}`), { headers: A }),
          ]),
          [V, ae, pe] = await Promise.all([
            ue.json().catch(() => ({})),
            le.json().catch(() => ({})),
            q.json().catch(() => ({})),
          ]),
          F = (V == null ? void 0 : V.data) || [],
          oe = (ae == null ? void 0 : ae.data) || [],
          de = (pe == null ? void 0 : pe.data) || [],
          Ae = F.filter((H) => {
            try {
              return Array.isArray(H.stockists)
                ? H.stockists.some(
                    (U) =>
                      String((U == null ? void 0 : U._id) || U) ===
                      String(T._id),
                  )
                : [
                    H.stockist,
                    H.stockistId,
                    H.seller,
                    H.sellerId,
                    H.vendor,
                    H.vendorId,
                    H.supplier,
                    H.supplierId,
                  ].some(
                    (U) => U && String(U._id || U.id || U) === String(T._id),
                  );
            } catch {
              return !1;
            }
          }),
          $e = oe.filter((H) => K(H, T._id));
        (d(Ae), j($e), u(de));
      } catch (L) {
        (console.error("Error loading stockist data:", L),
          C(L.message || "Failed to load data"));
      } finally {
        v(!1);
      }
    }, [r]);
  (a.useEffect(() => {
    re();
  }, [re]),
    a.useEffect(() => {
      const L = () => i(!!be("token")),
        A = (S) => {
          (S.key === "token" || S.key === null) && L();
        },
        R = () => L();
      (window.addEventListener("storage", A),
        window.addEventListener("focus", R));
      const O = setInterval(L, 1e3);
      return () => {
        (window.removeEventListener("storage", A),
          window.removeEventListener("focus", R),
          clearInterval(O));
      };
    }, []));
  const ie = () => {
      (k(!0), setTimeout(() => k(!1), 1e3), window.location.reload());
    },
    P = () => {
      Yt(s);
    },
    N = a.useMemo(() => {
      if (!(n != null && n._id)) return null;
      const L = `${window.location.origin}/stockist/${n._id}`;
      return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(L)}`;
    }, [n]),
    y = [
      {
        key: "demands",
        label: "Demands",
        icon: Ye,
        color: "text-rose-600",
        bgColor: "bg-gradient-to-br from-rose-50 to-red-50",
        activeColor: "bg-gradient-to-r from-rose-500 via-red-500 to-orange-500",
        hoverEffect: "hover:shadow-rose-200",
      },
      {
        key: "medicines",
        label: "Medicines",
        icon: ve,
        color: "text-blue-600",
        bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
        activeColor: "bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500",
        hoverEffect: "hover:shadow-blue-200",
      },
      {
        key: "companies",
        label: "Companies",
        icon: Ge,
        color: "text-orange-600",
        bgColor: "bg-gradient-to-br from-orange-50 to-amber-50",
        activeColor:
          "bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500",
        hoverEffect: "hover:shadow-orange-200",
      },
      {
        key: "staff",
        label: "Staff",
        icon: qe,
        color: "text-purple-600",
        bgColor: "bg-gradient-to-br from-purple-50 to-fuchsia-50",
        activeColor:
          "bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500",
        hoverEffect: "hover:shadow-purple-200",
      },
      {
        key: "approvals",
        label: "Approvals",
        icon: nt,
        color: "text-emerald-600",
        bgColor: "bg-gradient-to-br from-emerald-50 to-green-50",
        activeColor:
          "bg-gradient-to-r from-emerald-500 via-green-500 to-lime-500",
        hoverEffect: "hover:shadow-emerald-200",
      },
    ],
    $ = () => {
      if (o === "demands")
        return e.jsx(gr, { stockistId: n == null ? void 0 : n._id });
      if (o === "approvals")
        return e.jsx("div", {
          className: "grid grid-cols-1 gap-4",
          children: e.jsx(hr, {}),
        });
      const L = W[o];
      if (!L || L.length === 0)
        return e.jsxs("div", {
          className:
            "flex flex-col items-center justify-center p-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 rounded-3xl border-2 border-dashed border-gray-300",
          children: [
            e.jsxs("div", {
              className:
                "w-24 h-24 bg-gradient-to-br from-white to-gray-100 rounded-3xl flex items-center justify-center mb-6 shadow-xl",
              children: [
                o === "companies" &&
                  e.jsx(Ge, { className: "w-12 h-12 text-gray-400" }),
                o === "medicines" &&
                  e.jsx(ve, { className: "w-12 h-12 text-gray-400" }),
                o === "staff" &&
                  e.jsx(qe, { className: "w-12 h-12 text-gray-400" }),
              ],
            }),
            e.jsxs("h3", {
              className: "text-xl font-black text-gray-900 mb-2",
              children: ["No ", o, " found"],
            }),
            e.jsx("p", {
              className: "text-gray-500 text-center text-sm max-w-md",
              children: g
                ? `No ${o} match your search criteria.`
                : `No ${o} available at the moment.`,
            }),
          ],
        });
      const A = (function () {
        const R = new Map();
        try {
          (m || []).forEach((O) => {
            var T, D;
            const S =
              ((T = O.company) == null ? void 0 : T._id) ||
              ((D = O.company) == null ? void 0 : D.id) ||
              O.company;
            if (S) {
              const Q = String(S);
              R.set(Q, (R.get(Q) || 0) + 1);
            } else if (O.companyName) {
              const Q = `name:${String(O.companyName).toLowerCase()}`;
              R.set(Q, (R.get(Q) || 0) + 1);
            }
          });
        } catch {}
        return R;
      })();
      return e.jsxs("div", {
        className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6",
        children: [
          o === "companies" &&
            L.map((R) => {
              const O = R._id || R.id,
                S = `name:${(R.name || "").toLowerCase()}`,
                T = O ? A.get(String(O)) || 0 : A.get(S) || 0;
              return e.jsx(
                wr,
                { company: R, productCount: T },
                R._id || R.id || R.name,
              );
            }),
          o === "medicines" &&
            L.map((R) => e.jsx(Nr, { medicine: R }, R._id || R.id || R.name)),
          o === "staff" &&
            L.map((R) => e.jsx(yr, { staff: R }, R._id || R.id || R.fullName)),
        ],
      });
    };
  return w
    ? e.jsx("div", {
        className:
          "min-h-screen p-4 lg:p-8 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50",
        children: e.jsx("div", {
          className: "max-w-7xl mx-auto",
          children: e.jsx(br, {}),
        }),
      })
    : I
      ? e.jsx("div", {
          className:
            "min-h-screen p-4 lg:p-8 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 flex items-center justify-center",
          children: e.jsx("div", {
            className: "max-w-md w-full",
            children: e.jsx(jr, { error: I, onRetry: ie }),
          }),
        })
      : l
        ? e.jsx("div", {
            className:
              "min-h-screen p-2 lg:p-8 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 overflow-x-hidden",
            style: { touchAction: "pan-y" },
            children: e.jsxs("div", {
              className: "max-w-7xl mx-auto",
              children: [
                e.jsx("div", {
                  className:
                    "bg-gradient-to-br from-white to-violet-50 rounded-3xl shadow-2xl p-8 border-2 border-violet-100",
                  children: e.jsxs("div", {
                    className: "flex items-center ",
                    children: [
                      e.jsxs("div", {
                        className: "flex-1",
                        children: [
                          e.jsx("h1", {
                            className:
                              "text-2xl font-black bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent mb-1",
                            children: z,
                          }),
                          e.jsx("p", {
                            className: "text-base text-gray-700 font-bold",
                            children:
                              (n == null ? void 0 : n.email) ||
                              (n == null ? void 0 : n.contactPerson) ||
                              "—",
                          }),
                          (n == null ? void 0 : n.location) &&
                            e.jsxs("p", {
                              className:
                                "text-sm text-gray-500 mt-1 font-semibold",
                              children: ["📍 ", n.location],
                            }),
                        ],
                      }),
                      e.jsxs("div", {
                        className: "ml-auto flex items-center gap-3",
                        children: [
                          e.jsxs("button", {
                            onClick: () => s("/profile"),
                            className:
                              "inline-flex items-center justify-center gap-2 w-12 h-12 md:w-auto md:h-auto md:px-4 md:py-2 bg-gradient-to-r from-sky-500 to-cyan-500 text-white rounded-2xl text-sm font-bold hover:shadow-2xl transform hover:scale-105 transition-all",
                            "aria-label": "Profile",
                            children: [
                              e.jsx(Me, { className: "w-5 h-5 md:w-4 md:h-4" }),
                              e.jsx("span", {
                                className: "hidden md:inline",
                                children: "Profile",
                              }),
                            ],
                          }),
                          e.jsx("button", {
                            onClick: P,
                            className:
                              "hidden md:inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-2xl text-sm font-bold hover:shadow-2xl transform hover:scale-105 transition-all",
                            children: "Logout",
                          }),
                          e.jsx("button", {
                            onClick: P,
                            className:
                              "md:hidden w-12 h-12 rounded-2xl bg-gradient-to-r from-red-500 to-rose-500 flex items-center justify-center text-white hover:shadow-2xl transition-all",
                            "aria-label": "Logout",
                            children: e.jsx("svg", {
                              className: "w-5 h-5",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              children: e.jsx("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: 2,
                                d: "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h5a2 2 0 012 2v1",
                              }),
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                e.jsx(_e.div, {
                  initial: { opacity: 0, y: 8 },
                  animate: { opacity: 1, y: 0 },
                  whileHover: { scale: 1.01 },
                  transition: { type: "spring", stiffness: 300, damping: 22 },
                  children: e.jsx(xr, {
                    stockist: n && {
                      ...n,
                      contactPerson: n.contactPerson || n.medicalName || z,
                    },
                    qrDataUrl: N,
                    onPrint: () => window.print(),
                  }),
                }),
                e.jsxs("div", {
                  className: "grid grid-cols-2 md:grid-cols-3 gap-4 px-4 py-3",
                  children: [
                    e.jsxs("div", {
                      className:
                        "bg-gradient-to-br from-white to-orange-50 rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-orange-100 group",
                      children: [
                        e.jsx("div", {
                          className:
                            "w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-500 flex items-center justify-center shadow-xl mb-4 group-hover:rotate-6 transition-transform",
                          children: e.jsx(Ge, {
                            className: "w-7 h-7 text-white",
                          }),
                        }),
                        e.jsx("div", {
                          className:
                            "text-3xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-1",
                          children: E.companies,
                        }),
                        e.jsx("div", {
                          className:
                            "text-sm text-gray-600 font-bold uppercase tracking-wide",
                          children: "Companies",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className:
                        "bg-gradient-to-br from-white to-blue-50 rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-blue-100 group",
                      children: [
                        e.jsx("div", {
                          className:
                            "w-14 h-14 rounded-2xl bg-white ring-1 ring-sky-100 flex items-center justify-center shadow-xl mb-4 group-hover:rotate-6 transition-transform",
                          children: e.jsx(ve, {
                            className: "w-7 h-7 text-white",
                          }),
                        }),
                        e.jsx("div", {
                          className:
                            "text-3xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-1",
                          children: E.medicines,
                        }),
                        e.jsx("div", {
                          className:
                            "text-sm text-gray-600 font-bold uppercase tracking-wide",
                          children: "Medicines",
                        }),
                      ],
                    }),
                    e.jsxs("div", {
                      className:
                        "bg-gradient-to-br from-white to-purple-50 rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-purple-100 group",
                      children: [
                        e.jsx("div", {
                          className:
                            "w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 via-fuchsia-500 to-pink-500 flex items-center justify-center shadow-xl mb-4 group-hover:rotate-6 transition-transform",
                          children: e.jsx(qe, {
                            className: "w-7 h-7 text-white",
                          }),
                        }),
                        e.jsx("div", {
                          className:
                            "text-3xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-1",
                          children: E.staff,
                        }),
                        e.jsx("div", {
                          className:
                            "text-sm text-gray-600 font-bold uppercase tracking-wide",
                          children: "Staff Members",
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className:
                    "bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl border-2 border-gray-100",
                  children: [
                    e.jsx("div", {
                      className: "p-6 border-b-2 border-gray-100",
                      children: e.jsxs("div", {
                        className:
                          "flex flex-col lg:flex-row lg:items-center justify-between gap-5",
                        children: [
                          e.jsx("div", {
                            className: "flex gap-2 flex-wrap py-2",
                            children: y.map(
                              ({
                                key: L,
                                label: A,
                                icon: R,
                                color: O,
                                bgColor: S,
                                activeColor: T,
                              }) => {
                                var D, Q;
                                return e.jsxs(
                                  "button",
                                  {
                                    onClick: () => c(L),
                                    className: `flex items-center gap-2 px-4 py-2.5 rounded-full transition-all whitespace-nowrap text-sm ${o === L ? `${T} text-white` : `${S} ${O}`}`,
                                    children: [
                                      e.jsx(R, {
                                        className: `w-4 h-4 ${R === ve ? "bg-white rounded-full p-px" : ""}`,
                                      }),
                                      e.jsx("span", {
                                        className: "font-medium",
                                        children: A,
                                      }),
                                      ((D = W[L]) == null ? void 0 : D.length) >
                                        0 &&
                                        e.jsx("span", {
                                          className: `text-xs px-2 py-0.5 rounded-full ${o === L ? "bg-white/20 text-white" : "bg-white text-gray-600"}`,
                                          children:
                                            (Q = W[L]) == null
                                              ? void 0
                                              : Q.length,
                                        }),
                                    ],
                                  },
                                  L,
                                );
                              },
                            ),
                          }),
                          e.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [
                              e.jsxs("div", {
                                className: "relative flex-1 lg:flex-none",
                                children: [
                                  e.jsx(Te, {
                                    className:
                                      "absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400",
                                    size: 20,
                                  }),
                                  e.jsx("input", {
                                    type: "text",
                                    placeholder: `Search ${o}...`,
                                    value: g,
                                    onChange: (L) => b(L.target.value),
                                    className:
                                      "pl-12 pr-5 py-3.5 border-2 border-gray-200 bg-white rounded-2xl focus:ring-4 focus:ring-violet-200 focus:border-violet-400 outline-none transition-all w-full lg:w-80 text-sm font-semibold shadow-sm",
                                  }),
                                ],
                              }),
                              e.jsxs("button", {
                                onClick: () => s("/adminCreateStaff"),
                                className:
                                  "hidden md:inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 text-white rounded-2xl text-sm font-bold hover:shadow-2xl transform hover:scale-105 transition-all",
                                children: [
                                  e.jsx(qe, { className: "w-5 h-5" }),
                                  "Add Staff",
                                ],
                              }),
                              e.jsx("button", {
                                onClick: () => s("/adminCreateStaff"),
                                className:
                                  "md:hidden w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white hover:shadow-2xl transition-all",
                                "aria-label": "Add staff",
                                children: e.jsx(qe, { className: "w-5 h-5" }),
                              }),
                              e.jsx("button", {
                                onClick: ie,
                                className:
                                  "w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center hover:shadow-xl transition-all hover:scale-110 transform",
                                children: e.jsx(Ve, {
                                  size: 22,
                                  className: `text-gray-700 ${h ? "animate-spin" : ""}`,
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    e.jsx("div", { className: "p-8", children: $() }),
                  ],
                }),
              ],
            }),
          })
        : e.jsx("div", {
            className:
              "min-h-screen p-4 lg:p-8 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 flex items-center justify-center",
            children: e.jsx("div", {
              className: "max-w-md w-full",
              children: e.jsxs("div", {
                className:
                  "p-8 bg-white rounded-3xl shadow-2xl border-2 border-gray-100 text-center",
                children: [
                  e.jsx("h3", {
                    className: "text-xl font-black text-gray-900 mb-3",
                    children: "You're logged out",
                  }),
                  e.jsx("p", {
                    className: "text-sm text-gray-600 mb-6",
                    children: "To view this page please sign in again.",
                  }),
                  e.jsx("button", {
                    onClick: () => {
                      try {
                        s("/stockist-login");
                      } catch {
                        window.location.href = "/stockist-login";
                      }
                    },
                    className:
                      "w-full py-3.5 bg-gradient-to-r from-cyan-400 to-cyan-500 text-white rounded-2xl font-bold shadow-lg hover:shadow-2xl",
                    children: "Go to Login",
                  }),
                ],
              }),
            }),
          });
}
function kr() {
  const [s] = Ut(),
    t = ne(),
    r = s.get("id"),
    [l, i] = a.useState(""),
    [n, f] = a.useState(!1),
    [p, d] = a.useState(""),
    [m, j] = a.useState(null),
    x = async (u) => {
      (u && u.preventDefault(), f(!0), d(""));
      try {
        const w = await fetch(X("/api/stockist/verify-password"), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: r, password: l }),
          }),
          v = await w.json().catch(() => ({}));
        if (!w.ok) throw new Error(v.message || "Invalid");
        j(v.data);
      } catch (w) {
        d(String(w.message || w));
      } finally {
        f(!1);
      }
    };
  if (m) {
    const u = m.address || {};
    return e.jsx("div", {
      className:
        "min-h-screen p-6 bg-slate-50 flex items-center justify-center",
      children: e.jsxs("div", {
        className: "bg-white rounded-xl shadow p-6 w-full max-w-md",
        children: [
          e.jsxs("div", {
            className: "flex items-center gap-4",
            children: [
              e.jsx("img", {
                src: m.profileImageUrl || "/vite.svg",
                alt: "profile",
                className: "w-20 h-20 rounded-full object-cover",
              }),
              e.jsxs("div", {
                children: [
                  e.jsx("h2", {
                    className: "text-xl font-bold",
                    children: m.name,
                  }),
                  e.jsx("div", {
                    className: "text-sm text-gray-600",
                    children: m.roleType,
                  }),
                  e.jsx("div", {
                    className: "text-sm text-gray-600",
                    children: m.firmName,
                  }),
                ],
              }),
            ],
          }),
          e.jsxs("div", {
            className: "mt-4 grid grid-cols-1 gap-2",
            children: [
              e.jsxs("div", {
                children: [
                  e.jsx("strong", { children: "Address:" }),
                  " ",
                  u.street || "",
                  " ",
                  u.city || "",
                  " ",
                  u.state || "",
                  " ",
                  u.pincode || "",
                ],
              }),
              e.jsxs("div", {
                children: [
                  e.jsx("strong", { children: "Blood Group:" }),
                  " ",
                  m.bloodGroup || "N/A",
                ],
              }),
              e.jsxs("div", {
                children: [
                  e.jsx("strong", { children: "CNTX Number:" }),
                  " ",
                  m.cntxNumber || "N/A",
                ],
              }),
              e.jsxs("div", {
                children: [
                  e.jsx("strong", { children: "Phone:" }),
                  " ",
                  m.phone || "N/A",
                ],
              }),
              e.jsxs("div", {
                children: [
                  e.jsx("strong", { children: "Email:" }),
                  " ",
                  m.email || "N/A",
                ],
              }),
            ],
          }),
          e.jsx("div", {
            className: "mt-6 flex gap-2",
            children: e.jsx("button", {
              className: "px-4 py-2 bg-blue-600 text-white rounded",
              onClick: () => t(-1),
              children: "Close",
            }),
          }),
        ],
      }),
    });
  }
  return e.jsx("div", {
    className: "min-h-screen p-6 bg-slate-50 flex items-center justify-center",
    children: e.jsxs("form", {
      onSubmit: x,
      className: "bg-white rounded-xl shadow p-6 w-full max-w-md",
      children: [
        e.jsx("h2", {
          className: "text-lg font-bold mb-2",
          children: "Verify to view details",
        }),
        e.jsx("p", {
          className: "text-sm text-gray-600 mb-4",
          children: "Enter stockist password to view full details.",
        }),
        e.jsx("input", {
          type: "password",
          value: l,
          onChange: (u) => i(u.target.value),
          placeholder: "Stockist password",
          className: "w-full rounded-xl border px-4 py-3 mb-3",
        }),
        p && e.jsx("div", { className: "text-red-500 mb-2", children: p }),
        e.jsxs("div", {
          className: "flex gap-2",
          children: [
            e.jsx("button", {
              type: "submit",
              disabled: n,
              className: "px-4 py-2 bg-blue-600 text-white rounded",
              children: n ? "Verifying..." : "Verify",
            }),
            e.jsx("button", {
              type: "button",
              onClick: () => t(-1),
              className: "px-4 py-2 border rounded",
              children: "Cancel",
            }),
          ],
        }),
      ],
    }),
  });
}
const Sr = () => {
  const s = ne(),
    [t, r] = a.useState(!0),
    [l, i] = a.useState(
      "Thanks for registering. Your documents are under verification. We will notify you once your account is approved.",
    );
  return (
    a.useEffect(() => {
      let n = null;
      try {
        n = localStorage.getItem("pendingStockistId");
      } catch {
        n = null;
      }
      if (!n) {
        r(!1);
        return;
      }
      let f = !1;
      const p = async () => {
        try {
          const d = await fetch(X(`/api/auth/status/${n}`)),
            m = await d.json().catch(() => ({}));
          if (d.ok && m && m.data) {
            const j = String(m.data.status || "").toLowerCase();
            if (m.data.approved === !0 || j === "approved") {
              try {
                localStorage.removeItem("pendingStockistId");
              } catch {}
              s("/stockist-login", { replace: !0 });
              return;
            } else if (m.data.declined || j === "declined") {
              (i("Document verification failed"), r(!1));
              return;
            }
          }
        } catch {}
        f || setTimeout(p, 3e3);
      };
      return (
        p(),
        () => {
          f = !0;
        }
      );
    }, [s]),
    e.jsx("div", {
      className: "min-h-screen flex items-center justify-center p-6",
      children: e.jsxs("div", {
        className:
          "max-w-md w-full bg-white p-6 rounded-xl shadow-lg text-center",
        children: [
          e.jsx("h1", {
            className: "text-2xl font-bold mb-4",
            children:
              l === "Document verification failed"
                ? "Verification Failed"
                : "Documents under verification",
          }),
          e.jsx("p", { className: "text-gray-600 mb-4", children: l }),
          l !== "Document verification failed" &&
            e.jsx("p", {
              className: "text-sm text-gray-400",
              children:
                "You can close this page and wait for an email or login later.",
            }),
        ],
      }),
    })
  );
};
function Cr() {
  const [s, t] = a.useState(""),
    [r, l] = a.useState(null),
    [i, n] = a.useState(!1),
    f = ne(),
    p = async (d) => {
      if ((d && d.preventDefault(), !s))
        return l({ ok: !1, msg: "Please enter a valid email." });
      (n(!0), l(null));
      try {
        const m = await fetch(X("/api/auth/forgot-password"), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: s }),
          }),
          j = await m.json().catch(() => ({}));
        if (m.ok) {
          const x =
              (j == null ? void 0 : j.message) ||
              "If an account exists, a reset email has been sent.",
            u = (j == null ? void 0 : j.debug) || null;
          l({ ok: !0, msg: x, debug: u });
        } else {
          const x =
            (j == null ? void 0 : j.message) ||
            "Something went wrong. Please try again.";
          l({ ok: !1, msg: x });
        }
      } catch {
        l({ ok: !1, msg: "Network error. Please try again." });
      } finally {
        n(!1);
      }
    };
  return e.jsx("div", {
    className:
      "min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 flex items-center justify-center p-4",
    children: e.jsxs("div", {
      className: "w-full max-w-md",
      children: [
        e.jsxs("div", {
          className: "text-center mb-8",
          children: [
            e.jsx("div", {
              className:
                "inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl mb-4 shadow-lg",
              children: e.jsx(Ze, { className: "w-8 h-8 text-white" }),
            }),
            e.jsx("h1", {
              className: "text-2xl font-bold text-gray-800 mb-2",
              children: "Forgot Password?",
            }),
            e.jsx("p", {
              className: "text-gray-600 text-sm",
              children: "Don't worry — we'll help you reset it.",
            }),
          ],
        }),
        e.jsxs("div", {
          className:
            "bg-white rounded-3xl shadow-xl p-8 backdrop-blur-sm border border-white/50",
          children: [
            e.jsxs("div", {
              className: "mb-6",
              children: [
                e.jsx("h2", {
                  className: "text-lg font-semibold text-gray-800 mb-2",
                  children: "Reset Your Password",
                }),
                e.jsx("p", {
                  className: "text-sm text-gray-600",
                  children:
                    "Enter your email address and we'll send you a secure link to reset your password.",
                }),
              ],
            }),
            e.jsxs("form", {
              onSubmit: p,
              className: "space-y-6",
              children: [
                e.jsxs("div", {
                  className: "space-y-2",
                  children: [
                    e.jsx("label", {
                      className: "block text-sm font-medium text-gray-700",
                      children: "Email Address",
                    }),
                    e.jsxs("div", {
                      className: "relative",
                      children: [
                        e.jsx(ze, {
                          className:
                            "absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400",
                        }),
                        e.jsx("input", {
                          type: "email",
                          value: s,
                          onChange: (d) => t(d.target.value),
                          placeholder: "Enter your email address",
                          className:
                            "w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-400",
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsx("button", {
                  type: "submit",
                  disabled: i || !s,
                  className:
                    "w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 disabled:from-gray-300 disabled:to-gray-400 text-white font-semibold py-4 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 shadow-lg disabled:shadow-none",
                  children: i
                    ? e.jsxs("div", {
                        className: "flex items-center justify-center space-x-2",
                        children: [
                          e.jsx("div", {
                            className:
                              "w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin",
                          }),
                          e.jsx("span", { children: "Sending Reset Link..." }),
                        ],
                      })
                    : "Send Reset Link",
                }),
                r &&
                  e.jsxs("div", {
                    className: `flex items-start space-x-3 p-4 rounded-2xl ${r.ok ? "bg-emerald-50 border border-emerald-200" : "bg-red-50 border border-red-200"}`,
                    children: [
                      r.ok
                        ? e.jsx(Ke, {
                            className:
                              "w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0",
                          })
                        : e.jsx(Qe, {
                            className:
                              "w-5 h-5 text-red-600 mt-0.5 flex-shrink-0",
                          }),
                      e.jsxs("div", {
                        children: [
                          e.jsx("p", {
                            className: `text-sm ${r.ok ? "text-emerald-800" : "text-red-800"}`,
                            children: r.msg,
                          }),
                          r.debug &&
                            e.jsxs("div", {
                              className: "mt-2 text-sm",
                              children: [
                                r.debug.resetUrl &&
                                  e.jsx("p", {
                                    children: e.jsx("a", {
                                      href: r.debug.resetUrl,
                                      className:
                                        "text-teal-600 hover:underline",
                                      target: "_blank",
                                      rel: "noreferrer",
                                      children: "Open reset link",
                                    }),
                                  }),
                                r.debug.previewUrl &&
                                  e.jsx("p", {
                                    children: e.jsx("a", {
                                      href: r.debug.previewUrl,
                                      className:
                                        "text-teal-600 hover:underline",
                                      target: "_blank",
                                      rel: "noreferrer",
                                      children: "Open mail preview",
                                    }),
                                  }),
                              ],
                            }),
                        ],
                      }),
                    ],
                  }),
                e.jsx("div", {
                  className: "text-center pt-4 border-t border-gray-100",
                  children: e.jsxs("button", {
                    type: "button",
                    onClick: () => f("/login"),
                    className:
                      "inline-flex items-center space-x-2 text-sm text-gray-600 hover:text-teal-600 transition-colors duration-200",
                    children: [
                      e.jsx(Et, { className: "w-4 h-4" }),
                      e.jsx("span", { children: "Back to Login" }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
        e.jsx("div", {
          className: "text-center mt-6",
          children: e.jsx("p", {
            className: "text-xs text-gray-500",
            children: "Need help? Contact our support team",
          }),
        }),
      ],
    }),
  });
}
function Ar() {
  const [s] = Ut(),
    t = ne(),
    r = s.get("token") || "",
    l = s.get("email") || "",
    [i, n] = a.useState(""),
    [f, p] = a.useState(""),
    [d, m] = a.useState(!1),
    [j, x] = a.useState(null),
    [u, w] = a.useState(!1),
    [v, I] = a.useState(0),
    [C, o] = a.useState([]);
  a.useEffect(() => {
    const h = [];
    let k = 0;
    (i.length >= 8
      ? (k += 25)
      : i.length > 0 && h.push("At least 8 characters"),
      /[A-Z]/.test(i)
        ? (k += 25)
        : i.length > 0 && h.push("One uppercase letter"),
      /[a-z]/.test(i)
        ? (k += 25)
        : i.length > 0 && h.push("One lowercase letter"),
      /[0-9]/.test(i) ? (k += 25) : i.length > 0 && h.push("One number"),
      I(k),
      o(h));
  }, [i]);
  const c = async () => {
      if (v < 100)
        return x({ ok: !1, msg: "Please meet all password requirements" });
      if (!r || !l)
        return x({
          ok: !1,
          msg: "Missing reset token or email. Use the link from your email.",
        });
      if (i !== f) return x({ ok: !1, msg: "Passwords do not match." });
      (w(!0), x(null));
      try {
        const h = await fetch(X("/api/auth/reset-password"), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token: r, email: l, newPassword: i }),
          }),
          k = await h.json().catch(() => ({}));
        h.ok
          ? (x({
              ok: !0,
              msg:
                (k == null ? void 0 : k.message) ||
                "Password updated successfully. Redirecting to login...",
            }),
            setTimeout(() => t("/login"), 1500))
          : x({
              ok: !1,
              msg:
                (k == null ? void 0 : k.message) || "Failed to reset password",
            });
      } catch {
        x({ ok: !1, msg: "Network error. Please try again." });
      } finally {
        w(!1);
      }
    },
    g = () =>
      v >= 75
        ? "bg-emerald-500"
        : v >= 50
          ? "bg-yellow-500"
          : v >= 25
            ? "bg-orange-500"
            : "bg-red-500",
    b = () =>
      v >= 75 ? "Strong" : v >= 50 ? "Good" : v >= 25 ? "Fair" : "Weak";
  return e.jsx("div", {
    className:
      "min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 flex items-center justify-center p-4",
    children: e.jsxs("div", {
      className: "w-full max-w-md",
      children: [
        e.jsxs("div", {
          className: "text-center mb-8",
          children: [
            e.jsx("div", {
              className:
                "inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl mb-4 shadow-lg",
              children: e.jsx(Ze, { className: "w-8 h-8 text-white" }),
            }),
            e.jsx("h1", {
              className: "text-2xl font-bold text-gray-800 mb-2",
              children: "Reset Password",
            }),
            e.jsx("p", {
              className: "text-gray-600 text-sm",
              children: "Create a new secure password",
            }),
          ],
        }),
        e.jsxs("div", {
          className:
            "bg-white rounded-3xl shadow-xl p-8 backdrop-blur-sm border border-white/50",
          children: [
            e.jsxs("div", {
              className: "mb-6",
              children: [
                e.jsx("h2", {
                  className: "text-lg font-semibold text-gray-800 mb-2",
                  children: "Set New Password",
                }),
                e.jsxs("p", {
                  className: "text-sm text-gray-600",
                  children: [
                    "Creating a new password for ",
                    e.jsx("span", {
                      className: "font-medium text-teal-600",
                      children: l,
                    }),
                  ],
                }),
              ],
            }),
            e.jsxs("div", {
              className: "space-y-6",
              children: [
                e.jsxs("div", {
                  className: "space-y-2",
                  children: [
                    e.jsx("label", {
                      className: "block text-sm font-medium text-gray-700",
                      children: "New Password",
                    }),
                    e.jsxs("div", {
                      className: "relative",
                      children: [
                        e.jsx(Be, {
                          className:
                            "absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400",
                        }),
                        e.jsx("input", {
                          type: d ? "text" : "password",
                          value: i,
                          onChange: (h) => n(h.target.value),
                          placeholder: "Enter your new password",
                          className:
                            "w-full pl-12 pr-12 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-400",
                        }),
                        e.jsx("button", {
                          type: "button",
                          onClick: () => m(!d),
                          className:
                            "absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600",
                          children: d
                            ? e.jsx(wt, { className: "w-5 h-5" })
                            : e.jsx(it, { className: "w-5 h-5" }),
                        }),
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "space-y-2",
                  children: [
                    e.jsx("label", {
                      className: "block text-sm font-medium text-gray-700",
                      children: "Confirm Password",
                    }),
                    e.jsx("div", {
                      className: "relative",
                      children: e.jsx("input", {
                        type: d ? "text" : "password",
                        value: f,
                        onChange: (h) => p(h.target.value),
                        placeholder: "Re-enter new password",
                        className:
                          "w-full pl-4 pr-12 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-400",
                      }),
                    }),
                  ],
                }),
                i &&
                  e.jsxs("div", {
                    className: "space-y-3",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-center justify-between",
                        children: [
                          e.jsx("span", {
                            className: "text-sm font-medium text-gray-700",
                            children: "Password Strength",
                          }),
                          e.jsx("span", {
                            className: `text-sm font-medium ${v >= 75 ? "text-emerald-600" : v >= 50 ? "text-yellow-600" : v >= 25 ? "text-orange-600" : "text-red-600"}`,
                            children: b(),
                          }),
                        ],
                      }),
                      e.jsx("div", {
                        className:
                          "h-2 bg-gray-200 rounded-full overflow-hidden",
                        children: e.jsx("div", {
                          className: `h-full ${g()} transition-all duration-300`,
                          style: { width: `${v}%` },
                        }),
                      }),
                      e.jsx("div", {
                        className: "space-y-2",
                        children: [
                          { text: "At least 8 characters", met: i.length >= 8 },
                          {
                            text: "One uppercase letter",
                            met: /[A-Z]/.test(i),
                          },
                          {
                            text: "One lowercase letter",
                            met: /[a-z]/.test(i),
                          },
                          { text: "One number", met: /[0-9]/.test(i) },
                        ].map((h, k) =>
                          e.jsxs(
                            "div",
                            {
                              className: "flex items-center space-x-2",
                              children: [
                                e.jsx("div", {
                                  className: `w-4 h-4 rounded-full flex items-center justify-center ${h.met ? "bg-emerald-100" : "bg-gray-100"}`,
                                  children:
                                    h.met &&
                                    e.jsx(ot, {
                                      className: "w-3 h-3 text-emerald-600",
                                    }),
                                }),
                                e.jsx("span", {
                                  className: `text-xs ${h.met ? "text-emerald-600" : "text-gray-500"}`,
                                  children: h.text,
                                }),
                              ],
                            },
                            k,
                          ),
                        ),
                      }),
                    ],
                  }),
                e.jsx("button", {
                  onClick: c,
                  disabled: u || v < 100,
                  className:
                    "w-full bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 disabled:from-gray-300 disabled:to-gray-400 text-white font-semibold py-4 rounded-2xl transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 shadow-lg disabled:shadow-none",
                  children: u
                    ? e.jsxs("div", {
                        className: "flex items-center justify-center space-x-2",
                        children: [
                          e.jsx("div", {
                            className:
                              "w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin",
                          }),
                          e.jsx("span", { children: "Resetting Password..." }),
                        ],
                      })
                    : "Reset Password",
                }),
                j &&
                  e.jsxs("div", {
                    className: `flex items-start space-x-3 p-4 rounded-2xl ${j.ok ? "bg-emerald-50 border border-emerald-200" : "bg-red-50 border border-red-200"}`,
                    children: [
                      j.ok
                        ? e.jsx(Ke, {
                            className:
                              "w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0",
                          })
                        : e.jsx(Qe, {
                            className:
                              "w-5 h-5 text-red-600 mt-0.5 flex-shrink-0",
                          }),
                      e.jsx("p", {
                        className: `text-sm ${j.ok ? "text-emerald-800" : "text-red-800"}`,
                        children: j.msg,
                      }),
                    ],
                  }),
              ],
            }),
          ],
        }),
        e.jsx("div", {
          className:
            "bg-white/50 backdrop-blur-sm rounded-2xl p-4 mt-6 border border-white/50",
          children: e.jsxs("div", {
            className: "flex items-start space-x-3",
            children: [
              e.jsx(Ze, {
                className: "w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0",
              }),
              e.jsxs("div", {
                children: [
                  e.jsx("p", {
                    className: "text-sm font-medium text-gray-800 mb-1",
                    children: "Security Tip",
                  }),
                  e.jsx("p", {
                    className: "text-xs text-gray-600",
                    children:
                      "Use a unique password that you haven't used elsewhere. Consider using a password manager to generate and store secure passwords.",
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    }),
  });
}
function Ir() {
  const s = ne(),
    [t, r] = a.useState({
      fullName: "",
      address: "",
      contactNo: "",
      email: "",
      password: "",
      confirmPassword: "",
      aadharImage: null,
      photo: null,
    }),
    [l, i] = a.useState({ aadharImage: null, photo: null }),
    [n, f] = a.useState({}),
    [p, d] = a.useState(!1),
    [m, j] = a.useState(null),
    [x, u] = a.useState(null),
    [w, v] = a.useState(0),
    [I, C] = a.useState([]),
    [o, c] = a.useState([]),
    [g, b] = a.useState(!1),
    [h, k] = a.useState(""),
    [E, z] = a.useState(!1),
    _ = (N) => {
      const { name: y, value: $ } = N.target;
      (r((L) => ({ ...L, [y]: $ })), n[y] && f((L) => ({ ...L, [y]: "" })));
    },
    W = (N, y) => {
      const $ = N.target.files[0];
      if ($) {
        if (!$.type.startsWith("image/")) {
          f((A) => ({ ...A, [y]: "Please upload a valid image file" }));
          return;
        }
        if ($.size > 5 * 1024 * 1024) {
          f((A) => ({ ...A, [y]: "File size should be less than 5MB" }));
          return;
        }
        r((A) => ({ ...A, [y]: $ }));
        const L = new FileReader();
        ((L.onloadend = () => {
          i((A) => ({ ...A, [y]: L.result }));
        }),
          L.readAsDataURL($),
          n[y] && f((A) => ({ ...A, [y]: "" })));
      }
    },
    K = () => {
      const N = {};
      return (
        t.fullName.trim()
          ? t.fullName.trim().length < 3 &&
            (N.fullName = "Name must be at least 3 characters")
          : (N.fullName = "Full name is required"),
        t.address.trim()
          ? t.address.trim().length < 10 &&
            (N.address = "Please enter a complete address")
          : (N.address = "Address is required"),
        t.contactNo.trim()
          ? /^[6-9]\d{9}$/.test(t.contactNo.trim()) ||
            (N.contactNo = "Please enter a valid 10-digit mobile number")
          : (N.contactNo = "Contact number is required"),
        !t.email || !t.email.trim()
          ? (N.email = "Email is required")
          : /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(t.email.trim()) ||
            (N.email = "Please enter a valid email address"),
        !t.password || !t.password.trim()
          ? (N.password = "Password is required")
          : t.password.length < 6 &&
            (N.password = "Password must be at least 6 characters"),
        t.password !== t.confirmPassword &&
          (N.confirmPassword = "Passwords do not match"),
        t.aadharImage || (N.aadharImage = "Aadhar card image is required"),
        t.photo || (N.photo = "Photo is required"),
        f(N),
        Object.keys(N).length === 0
      );
    },
    re = async () => {
      var N, y, $, L, A, R, O;
      if (!K()) {
        v((S) => S + 1);
        return;
      }
      if (!Array.isArray(o) || o.length < 3) {
        (f((S) => ({
          ...S,
          stockists: "Please select at least 3 stockists to notify",
        })),
          v((S) => S + 1));
        return;
      }
      (d(!0), j(null));
      try {
        const S = t.aadharImage,
          T = t.photo;
        if (!S || !S.type || !S.type.startsWith("image/")) {
          (u("Please upload a valid aadhar image (JPG/PNG)"),
            j("error"),
            d(!1));
          return;
        }
        if (!T || !T.type || !T.type.startsWith("image/")) {
          (u("Please upload a valid personal photo (JPG/PNG)"),
            j("error"),
            d(!1));
          return;
        }
        const D = new FormData();
        (D.append("fullName", t.fullName.trim()),
          D.append("address", t.address.trim()),
          D.append("email", t.email.trim()),
          D.append("password", t.password || ""),
          D.append("contactNo", t.contactNo.trim()),
          D.append("aadharImage", S),
          D.append("personalPhoto", T));
        const Q = (le, q) => {
          try {
            (le && (localStorage.setItem("token", le), Gs("token", le, 7)),
              q && localStorage.setItem("refreshToken", q));
          } catch {}
        };
        let G;
        try {
          ((G = await Js("/api/auth/purchaser-signup", D, {
            credentials: "omit",
          })),
            Q(
              (G == null ? void 0 : G.accessToken) ||
                (G == null ? void 0 : G.token),
              G == null ? void 0 : G.refreshToken,
            ));
        } catch (le) {
          if ((le == null ? void 0 : le.status) !== 409) throw le;
          let q = null;
          try {
            const V = await jt("/api/purchaser/login", {
              email: t.email.trim(),
              password: t.password || "",
            });
            q = (V == null ? void 0 : V.data) || null;
          } catch {}
          if (!(q != null && q.accessToken)) {
            const V = new Error(
              "Email already registered. Please login from purchaser login.",
            );
            throw ((V.field = "email"), V);
          }
          (Q(q.accessToken, q.refreshToken), (G = { purchaser: q.purchaser }));
        }
        try {
          G &&
            G.purchaser &&
            G.purchaser._id &&
            localStorage.setItem("pendingPurchaserId", G.purchaser._id);
        } catch {}
        const te = localStorage.getItem("token"),
          ue = await jt(
            "/api/purchasing-card/request",
            {
              stockistIds: o,
              purchaserId:
                ((N = G.purchaser) == null ? void 0 : N._id) ||
                ((y = G.data) == null ? void 0 : y._id),
              requester: { fullName: t.fullName, email: t.email },
              purchaserData: {
                fullName: t.fullName,
                address: t.address,
                contactNo: t.contactNo,
                email: t.email,
                aadharImage:
                  (($ = G.purchaser) == null ? void 0 : $.aadharImage) ||
                  ((L = G.data) == null ? void 0 : L.aadharImage),
                photo:
                  ((A = G.purchaser) == null ? void 0 : A.photo) ||
                  ((R = G.data) == null ? void 0 : R.photo) ||
                  ((O = G.purchaser) == null ? void 0 : O.personalPhoto),
              },
            },
            {
              headers: te ? { Authorization: `Bearer ${te}` } : {},
              credentials: "omit",
            },
          );
        try {
          ue &&
            ue.requestId &&
            localStorage.setItem("pendingPurchasingRequestId", ue.requestId);
        } catch {}
        try {
          s("/purchasermiddle");
        } catch {}
        (j("success"),
          r({
            fullName: "",
            address: "",
            contactNo: "",
            email: "",
            password: "",
            confirmPassword: "",
            aadharImage: null,
            photo: null,
          }),
          i({ aadharImage: null, photo: null }),
          c([]));
      } catch (S) {
        const T = (S && S.body && S.body.message) || S.message || null;
        T
          ? ((S.field === "email" ||
              /email.*already|already.*regist/i.test(T)) &&
              f((D) => ({ ...D, email: "This email is already registered" })),
            u(T),
            j("error"))
          : (u("Something went wrong. Please try again."), j("error"));
      } finally {
        (d(!1), v((S) => S + 1));
      }
    };
  (a.useEffect(() => {
    try {
      console.debug("Resolved API base:", X("/"));
    } catch {}
    (async () => {
      b(!0);
      try {
        const $ = await (await fetch(X("/api/stockist?limit=1000"))).json();
        C($.data || []);
      } catch (y) {
        console.warn("Failed to load stockists", y.message);
      } finally {
        b(!1);
      }
    })();
  }, []),
    a.useEffect(() => {
      if (!w) return;
      const y = [
          "fullName",
          "address",
          "contactNo",
          "email",
          "password",
          "confirmPassword",
          "aadharImage",
          "photo",
          "stockists",
        ].find((L) => n[L]),
        $ = y
          ? document.querySelector(`[data-field="${y}"]`) ||
            document.querySelector(`[name="${y}"]`)
          : document.querySelector('[data-field="submit-error"]');
      $ &&
        ($.scrollIntoView({ behavior: "smooth", block: "center" }),
        y && typeof $.focus == "function" && $.focus({ preventScroll: !0 }));
    }, [w]));
  const ie = (N) => {
      (c((y) => (y.includes(N) ? y.filter(($) => $ !== N) : [...y, N])),
        f((y) => ({ ...y, stockists: "" })));
    },
    P =
      !!x &&
      (x.toLowerCase().includes("already registered") ||
        x.toLowerCase().includes("already exist"));
  return e.jsxs("div", {
    className: "min-h-screen bg-slate-50 pb-10",
    children: [
      e.jsx(Ee, {
        title: "Purchaser Registration",
        subtitle: "Complete your profile to get started",
        role: "purchaser",
        onBack: () => s("/purchaserLogin"),
      }),
      e.jsxs("div", {
        className: "max-w-md mx-auto px-4 pt-6",
        children: [
          e.jsx("div", {
            className: "flex justify-center mb-6",
            children: e.jsx("img", {
              src: "/final-logo.png",
              alt: "Medi-Trap Logo",
              className: "h-14 w-auto",
            }),
          }),
          m === "success" &&
            e.jsx(xe, {
              padding: "p-4",
              className: "mb-4 border-l-4 border-green-500",
              children: e.jsxs("div", {
                className: "flex items-start gap-3",
                children: [
                  e.jsx(Ke, {
                    className: "w-5 h-5 text-green-500 mt-0.5 flex-shrink-0",
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("h3", {
                        className: "font-semibold text-slate-800 text-sm",
                        children: "Success!",
                      }),
                      e.jsx("p", {
                        className: "text-xs text-slate-600 mt-1",
                        children: "Registration completed successfully",
                      }),
                    ],
                  }),
                ],
              }),
            }),
          m === "error" &&
            e.jsx(xe, {
              padding: "p-4",
              className: "mb-4 border-l-4 border-red-500",
              "data-field": "submit-error",
              children: e.jsxs("div", {
                className: "flex items-start gap-3",
                children: [
                  e.jsx(Qe, {
                    className: "w-5 h-5 text-red-500 mt-0.5 flex-shrink-0",
                  }),
                  e.jsxs("div", {
                    className: "flex-1",
                    children: [
                      e.jsx("h3", {
                        className: "font-semibold text-slate-800 text-sm",
                        children: "Error",
                      }),
                      e.jsx("p", {
                        className: "text-xs text-slate-600 mt-1",
                        children:
                          x || "Something went wrong. Please try again.",
                      }),
                      P &&
                        e.jsxs("button", {
                          type: "button",
                          onClick: () => s("/purchaserLogin"),
                          className:
                            "mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-role-purchaser hover:underline",
                          children: [
                            "Login to existing account",
                            e.jsx(Tt, { className: "w-3.5 h-3.5" }),
                          ],
                        }),
                    ],
                  }),
                ],
              }),
            }),
          m === "route-missing" &&
            e.jsx(xe, {
              padding: "p-4",
              className: "mb-4 border-l-4 border-yellow-500",
              children: e.jsxs("div", {
                className: "flex items-start gap-3",
                children: [
                  e.jsx(Qe, {
                    className: "w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0",
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("h3", {
                        className: "font-semibold text-slate-800 text-sm",
                        children: "Unavailable",
                      }),
                      e.jsx("p", {
                        className: "text-xs text-slate-600 mt-1",
                        children: x,
                      }),
                    ],
                  }),
                ],
              }),
            }),
          e.jsxs(xe, {
            padding: "p-6",
            className: "rounded-4xl space-y-5",
            children: [
              e.jsx(ce, {
                label: "Full Name",
                icon: Me,
                name: "fullName",
                value: t.fullName,
                onChange: _,
                placeholder: "Enter your full name",
                error: n.fullName,
              }),
              e.jsxs("div", {
                children: [
                  e.jsx("label", {
                    className:
                      "block text-sm font-semibold text-slate-700 mb-1.5",
                    children: "Address",
                  }),
                  e.jsxs("div", {
                    className: "relative",
                    children: [
                      e.jsx(Re, {
                        className:
                          "absolute left-3.5 top-3.5 w-5 h-5 text-slate-400",
                      }),
                      e.jsx("textarea", {
                        name: "address",
                        value: t.address,
                        onChange: _,
                        rows: "3",
                        className: `w-full pl-11 pr-4 py-3 rounded-xl border ${n.address ? "border-red-300 focus:ring-red-500" : "border-slate-200 focus:ring-blue-500"} bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-colors resize-none text-sm`,
                        placeholder: "Enter your complete address",
                      }),
                    ],
                  }),
                  n.address &&
                    e.jsx("p", {
                      className: "mt-1 text-xs text-red-500",
                      children: n.address,
                    }),
                ],
              }),
              e.jsx(ce, {
                label: "Contact Number",
                icon: Pe,
                type: "tel",
                name: "contactNo",
                value: t.contactNo,
                onChange: _,
                maxLength: "10",
                placeholder: "10-digit mobile number",
                error: n.contactNo,
              }),
              e.jsx(ce, {
                label: "Email Address",
                icon: ze,
                type: "email",
                name: "email",
                value: t.email,
                onChange: _,
                placeholder: "your.email@example.com",
                error: n.email,
              }),
              e.jsxs("div", {
                className: "grid grid-cols-2 gap-3",
                children: [
                  e.jsx(ce, {
                    label: "Password",
                    icon: Be,
                    type: "password",
                    name: "password",
                    value: t.password,
                    onChange: _,
                    placeholder: "••••••",
                    error: n.password,
                  }),
                  e.jsx(ce, {
                    label: "Confirm",
                    icon: Be,
                    type: "password",
                    name: "confirmPassword",
                    value: t.confirmPassword,
                    onChange: _,
                    placeholder: "••••••",
                    error: n.confirmPassword,
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "grid grid-cols-2 gap-3",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("label", {
                        className:
                          "block text-sm font-semibold text-slate-700 mb-1.5",
                        children: "Aadhar Card",
                      }),
                      e.jsx("div", {
                        "data-field": "aadharImage",
                        className: `relative bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-3xl overflow-hidden ${n.aadharImage ? "ring-2 ring-red-300" : ""}`,
                        children: l.aadharImage
                          ? e.jsxs("div", {
                              className: "relative aspect-square",
                              children: [
                                e.jsx("img", {
                                  src: l.aadharImage,
                                  alt: "Aadhar",
                                  className: "w-full h-full object-cover",
                                }),
                                e.jsx("button", {
                                  type: "button",
                                  onClick: () => {
                                    (r((N) => ({ ...N, aadharImage: null })),
                                      i((N) => ({ ...N, aadharImage: null })));
                                  },
                                  className:
                                    "absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition",
                                  children: e.jsx(Ce, { className: "w-4 h-4" }),
                                }),
                              ],
                            })
                          : e.jsxs("label", {
                              htmlFor: "aadharImage",
                              className: "cursor-pointer block aspect-square",
                              children: [
                                e.jsxs("div", {
                                  className:
                                    "flex flex-col items-center justify-center h-full p-4",
                                  children: [
                                    e.jsx(ss, {
                                      className: "w-8 h-8 text-white mb-2",
                                    }),
                                    e.jsx("span", {
                                      className:
                                        "text-xs text-white font-medium text-center",
                                      children: "Upload Aadhar",
                                    }),
                                  ],
                                }),
                                e.jsx("input", {
                                  type: "file",
                                  accept: "image/*",
                                  onChange: (N) => W(N, "aadharImage"),
                                  className: "hidden",
                                  id: "aadharImage",
                                }),
                              ],
                            }),
                      }),
                      n.aadharImage &&
                        e.jsx("p", {
                          className: "mt-1 text-xs text-red-500",
                          children: n.aadharImage,
                        }),
                    ],
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("label", {
                        className:
                          "block text-sm font-semibold text-slate-700 mb-1.5",
                        children: "Your Photo",
                      }),
                      e.jsx("div", {
                        "data-field": "photo",
                        className: `relative bg-gradient-to-br from-orange-400 to-red-500 rounded-3xl overflow-hidden ${n.photo ? "ring-2 ring-red-300" : ""}`,
                        children: l.photo
                          ? e.jsxs("div", {
                              className: "relative aspect-square",
                              children: [
                                e.jsx("img", {
                                  src: l.photo,
                                  alt: "Photo",
                                  className: "w-full h-full object-cover",
                                }),
                                e.jsx("button", {
                                  type: "button",
                                  onClick: () => {
                                    (r((N) => ({ ...N, photo: null })),
                                      i((N) => ({ ...N, photo: null })));
                                  },
                                  className:
                                    "absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition",
                                  children: e.jsx(Ce, { className: "w-4 h-4" }),
                                }),
                              ],
                            })
                          : e.jsxs("label", {
                              htmlFor: "photo",
                              className: "cursor-pointer block aspect-square",
                              children: [
                                e.jsxs("div", {
                                  className:
                                    "flex flex-col items-center justify-center h-full p-4",
                                  children: [
                                    e.jsx(is, {
                                      className: "w-8 h-8 text-white mb-2",
                                    }),
                                    e.jsx("span", {
                                      className:
                                        "text-xs text-white font-medium text-center",
                                      children: "Upload Photo",
                                    }),
                                  ],
                                }),
                                e.jsx("input", {
                                  type: "file",
                                  accept: "image/*",
                                  onChange: (N) => W(N, "photo"),
                                  className: "hidden",
                                  id: "photo",
                                }),
                              ],
                            }),
                      }),
                      n.photo &&
                        e.jsx("p", {
                          className: "mt-1 text-xs text-red-500",
                          children: n.photo,
                        }),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                children: [
                  e.jsx("label", {
                    className:
                      "block text-sm font-semibold text-slate-700 mb-1.5",
                    children: "Select Stockists (min. 3)",
                  }),
                  o.length > 0 &&
                    e.jsx("div", {
                      className: "flex flex-wrap gap-2 mb-3",
                      children: o.map((N) => {
                        const y = I.find((L) => L._id === N) || {},
                          $ = y.contactPerson || y.name || N;
                        return e.jsxs(
                          "span",
                          {
                            className:
                              "inline-flex items-center gap-1.5 bg-blue-50 text-role-purchaser px-3 py-1.5 rounded-full text-xs font-medium",
                            children: [
                              $,
                              e.jsx("button", {
                                type: "button",
                                onClick: () => ie(N),
                                className:
                                  "hover:bg-blue-200/60 rounded-full p-0.5 transition",
                                children: e.jsx(Ce, { className: "w-3 h-3" }),
                              }),
                            ],
                          },
                          N,
                        );
                      }),
                    }),
                  e.jsxs("div", {
                    className: "relative",
                    children: [
                      e.jsx("div", {
                        className: "absolute left-3 top-1/2 -translate-y-1/2",
                        children: e.jsx(Te, {
                          className: "w-4 h-4 text-slate-400",
                        }),
                      }),
                      e.jsx("input", {
                        type: "text",
                        value: h,
                        onChange: (N) => {
                          (k(N.target.value), z(!0));
                        },
                        onFocus: () => z(!0),
                        placeholder: "Search by name, email or phone",
                        "data-field": "stockists",
                        className: `w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:bg-white transition-colors text-sm ${n.stockists ? "border-red-300 focus:ring-red-500" : "border-slate-200 focus:ring-blue-500"}`,
                      }),
                      E &&
                        e.jsxs("div", {
                          className:
                            "absolute z-20 left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-card-lg max-h-48 overflow-auto",
                          children: [
                            g
                              ? e.jsx("div", {
                                  className:
                                    "p-4 text-sm text-slate-500 text-center",
                                  children: "Loading...",
                                })
                              : I.filter((N) => {
                                  const y = h.trim().toLowerCase();
                                  if (!y) return !0;
                                  const $ = (
                                      N.contactPerson ||
                                      N.name ||
                                      ""
                                    ).toLowerCase(),
                                    L = (N.email || "").toLowerCase(),
                                    A = (N.phone || "").toLowerCase();
                                  return (
                                    $.includes(y) ||
                                    L.includes(y) ||
                                    A.includes(y)
                                  );
                                }).map((N) => {
                                  const y = N._id,
                                    $ = N.contactPerson || N.name || y,
                                    L = o.includes(y);
                                  return e.jsxs(
                                    "button",
                                    {
                                      type: "button",
                                      onClick: () => {
                                        (L || ie(y), k(""), z(!1));
                                      },
                                      className: `w-full text-left px-4 py-3 hover:bg-slate-50 transition flex items-center justify-between gap-2 ${L ? "bg-blue-50/60" : ""}`,
                                      children: [
                                        e.jsxs("div", {
                                          className: "min-w-0",
                                          children: [
                                            e.jsx("div", {
                                              className:
                                                "text-sm font-medium text-slate-800 truncate",
                                              children: $,
                                            }),
                                            e.jsx("div", {
                                              className:
                                                "text-xs text-slate-500 truncate",
                                              children: N.email || N.phone,
                                            }),
                                          ],
                                        }),
                                        L &&
                                          e.jsx(Ke, {
                                            className:
                                              "w-4 h-4 text-role-purchaser flex-shrink-0",
                                          }),
                                      ],
                                    },
                                    y,
                                  );
                                }),
                            I.length === 0 &&
                              !g &&
                              e.jsx("div", {
                                className:
                                  "p-4 text-sm text-slate-500 text-center",
                                children: "No stockists found",
                              }),
                          ],
                        }),
                    ],
                  }),
                  n.stockists &&
                    e.jsx("p", {
                      className: "mt-1.5 ml-1 text-xs text-red-500",
                      children: n.stockists,
                    }),
                ],
              }),
              e.jsx(Ue, {
                type: "button",
                onClick: re,
                disabled: p,
                variant: "purchaser",
                className: `w-full py-3.5 text-base ${p ? "opacity-60 pointer-events-none hover:scale-100" : ""}`,
                children: p ? "Submitting..." : "Complete Registration",
              }),
              e.jsxs("div", {
                className: "pt-2 text-center",
                children: [
                  e.jsx("p", {
                    className: "text-sm text-slate-600 mb-1",
                    children: "Already have an account?",
                  }),
                  e.jsx("button", {
                    type: "button",
                    onClick: () => s("/purchaserLogin"),
                    className:
                      "text-role-purchaser hover:brightness-90 font-semibold text-sm transition",
                    children: "Sign In Here",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const Pr = () => {
    const [s, t] = a.useState([]),
      [r, l] = a.useState(!1),
      [i, n] = a.useState(null),
      [f, p] = a.useState({}),
      [d, m] = a.useState({}),
      j = "admin_approved_stockists",
      x = async () => {
        (l(!0), n(null));
        try {
          const o =
              window.location.hostname === "localhost" ||
              window.location.hostname.startsWith("127."),
            g = ((E) => {
              const z = E.startsWith("/api")
                ? E
                : E.startsWith("/")
                  ? `/api${E}`
                  : `/api/${E}`;
              return o ? z : X(z);
            })("/stockist?limit=1000");
          console.debug("AdminPage: fetchStockists ->", g);
          const b = await fetch(g, {
              headers: (() => {
                const E = be("token") || localStorage.getItem("token");
                return E ? { Authorization: `Bearer ${E}` } : {};
              })(),
              credentials: "include",
            }),
            h = await b.json();
          if (
            (console.debug("AdminPage: fetchStockists response ->", {
              url: g,
              status: b.status,
              count: (h.data || []).length,
            }),
            !b.ok)
          )
            throw new Error(h.message || "Failed to load stockists");
          let k = h.data || [];
          try {
            const E = localStorage.getItem(j);
            if (E) {
              const z = JSON.parse(E);
              Array.isArray(z) &&
                z.length &&
                (k = k.map((_) =>
                  z.includes(_._id)
                    ? { ..._, approved: !0, status: "approved" }
                    : _,
                ));
            }
          } catch (E) {
            console.warn("Failed to read approved IDs from localStorage", E);
          }
          t(k);
        } catch (o) {
          n(o.message || String(o));
        } finally {
          l(!1);
        }
      };
    a.useEffect(() => {
      x();
    }, []);
    const u = !1,
      [w, v] = a.useState("");
    a.useEffect(() => {}, [u]);
    const I = async (o) => {
        p((c) => ({ ...c, [o]: !0 }));
        try {
          const c =
            window.location.hostname === "localhost" ||
            window.location.hostname.startsWith("127.");
          let g = null;
          if (c) {
            const b = (() => {
                try {
                  return localStorage.getItem("token") || be("token");
                } catch {
                  try {
                    return be("token");
                  } catch {
                    return null;
                  }
                }
              })(),
              h = {
                ...(b ? { Authorization: `Bearer ${b}` } : {}),
                "Content-Type": "application/json",
              },
              k = `/api/stockist/${o}/approve`;
            console.debug("AdminPage: approve (local) ->", {
              approveUrl: k,
              headers: h,
            });
            const E = await fetch(k, {
                method: "PATCH",
                headers: h,
                credentials: "include",
              }),
              z = await E.text(),
              _ = z ? JSON.parse(z) : null;
            if (!E.ok)
              throw new Error(
                (_ == null ? void 0 : _.message) ||
                  `Request failed ${E.status}`,
              );
            g = _;
          } else {
            const b = `/stockist/${o}/approve`;
            g = await We(b, { method: "PATCH", headers: {} });
          }
          t((b) =>
            b.map((h) => {
              var k;
              return h._id === o
                ? {
                    ...h,
                    approved: !0,
                    approvedAt: (k = g.data) == null ? void 0 : k.approvedAt,
                  }
                : h;
            }),
          );
          try {
            const b = localStorage.getItem(j),
              h = b ? JSON.parse(b) : [];
            h.includes(o) ||
              (h.push(o), localStorage.setItem(j, JSON.stringify(h)));
          } catch (b) {
            console.warn("Failed to persist approved id", b);
          }
          await x();
        } catch (c) {
          alert(c.message || String(c));
        } finally {
          p((c) => ({ ...c, [o]: !1 }));
        }
      },
      C = async (o) => {
        m((c) => ({ ...c, [o]: !0 }));
        try {
          if (
            window.location.hostname === "localhost" ||
            window.location.hostname.startsWith("127.")
          ) {
            const g = (() => {
                try {
                  return localStorage.getItem("token") || be("token");
                } catch {
                  try {
                    return be("token");
                  } catch {
                    return null;
                  }
                }
              })(),
              b = {
                ...(g ? { Authorization: `Bearer ${g}` } : {}),
                "Content-Type": "application/json",
              },
              h = `/api/stockist/${o}/decline`;
            console.debug("AdminPage: decline (local) ->", {
              declineUrl: h,
              headers: b,
            });
            const k = await fetch(h, {
                method: "PATCH",
                headers: b,
                credentials: "include",
              }),
              E = await k.text(),
              z = E ? JSON.parse(E) : null;
            if (!k.ok)
              throw new Error(
                (z == null ? void 0 : z.message) ||
                  `Request failed ${k.status}`,
              );
          } else {
            const g = `/stockist/${o}/decline`;
            await We(g, { method: "PATCH", headers: {} });
          }
          t((g) => g.filter((b) => b._id !== o));
          try {
            const g = localStorage.getItem(j),
              h = (g ? JSON.parse(g) : []).filter((k) => k !== o);
            localStorage.setItem(j, JSON.stringify(h));
          } catch (g) {
            console.warn("Failed to remove declined id from localStorage", g);
          }
        } catch (c) {
          alert(c.message || String(c));
        } finally {
          m((c) => ({ ...c, [o]: !1 }));
        }
      };
    return e.jsxs("div", {
      className: "min-h-screen bg-slate-50",
      children: [
        e.jsx(Ee, {
          title: "Stockists (Admin)",
          subtitle: "Verify and approve supplier applications",
          role: "slate",
          showBack: !0,
          right: e.jsx("button", {
            onClick: x,
            className: "p-2 rounded-full hover:bg-white/15 transition-colors",
            "aria-label": "Refresh",
            children: e.jsx(Jt, { className: "w-5 h-5" }),
          }),
        }),
        e.jsxs("div", {
          className: "max-w-2xl mx-auto p-4 sm:p-6",
          children: [
            u,
            r &&
              e.jsx("div", {
                className: "flex justify-center py-6",
                children: e.jsx("div", {
                  className:
                    "w-8 h-8 border-2 border-role-stockist/30 border-t-role-stockist rounded-full animate-spin",
                }),
              }),
            i &&
              e.jsx("div", {
                className: "mb-4 text-sm text-red-600 text-center",
                children: i,
              }),
            e.jsx("div", {
              className: "space-y-3 pb-10",
              children: s.map((o) => {
                const c = o.profileImageUrl || o.licenseImageUrl || null,
                  g = !!o.approved,
                  b = o.status === "processing";
                return e.jsxs(
                  xe,
                  {
                    padding: "p-4",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-start gap-4",
                        children: [
                          c
                            ? e.jsx("img", {
                                src: c,
                                alt: o.name || "stockist",
                                className: `w-16 h-16 rounded-xl object-cover shrink-0 ${g ? "opacity-50" : ""}`,
                              })
                            : e.jsx("div", {
                                className: `w-16 h-16 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 ${g ? "opacity-50" : ""}`,
                                children: e.jsx(nt, {
                                  className: "w-6 h-6 text-slate-400",
                                }),
                              }),
                          e.jsxs("div", {
                            className: "flex-1 min-w-0",
                            children: [
                              e.jsx("div", {
                                className: "font-bold text-slate-800 truncate",
                                children: o.title || o.name || o.companyName,
                              }),
                              e.jsx("div", {
                                className: "text-sm text-slate-500 truncate",
                                children: o.email || o.phone,
                              }),
                              g &&
                                e.jsxs("div", {
                                  className:
                                    "flex items-center gap-1 mt-1 text-emerald-600 text-xs font-semibold",
                                  children: [
                                    e.jsx(nt, { className: "w-3.5 h-3.5" }),
                                    "Approved",
                                  ],
                                }),
                            ],
                          }),
                          g &&
                            e.jsx("span", {
                              className:
                                "shrink-0 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide bg-emerald-50 text-emerald-600",
                              children: "Approved",
                            }),
                        ],
                      }),
                      b &&
                        e.jsxs("div", {
                          className: "flex gap-2 justify-end mt-3",
                          children: [
                            e.jsx(Ue, {
                              variant: "stockist",
                              className: "min-w-[100px]",
                              onClick: () => I(o._id),
                              disabled: f[o._id],
                              children: f[o._id] ? "Approving..." : "Approve",
                            }),
                            e.jsx(Ue, {
                              variant: "danger",
                              className: "min-w-[100px]",
                              onClick: () => C(o._id),
                              disabled: d[o._id],
                              children: d[o._id] ? "Declining..." : "Decline",
                            }),
                          ],
                        }),
                    ],
                  },
                  o._id,
                );
              }),
            }),
          ],
        }),
      ],
    });
  },
  Er = () => {
    const s = ne(),
      [t, r] = a.useState(!0),
      [l, i] = a.useState(
        "Thanks for registering. Your documents are under verification. We will notify you once your account is approved.",
      );
    a.useEffect(() => {
      let f = null,
        p = null;
      try {
        f = localStorage.getItem("pendingStockistId");
      } catch {
        f = null;
      }
      try {
        p = localStorage.getItem("pendingUserId");
      } catch {
        p = null;
      }
      if (!f && !p) {
        r(!1);
        return;
      }
      let d = !1;
      const m = async () => {
        try {
          const j = (x) => X(x);
          if (f) {
            const x = await fetch(j(`/api/stockist/${f}`), {
                credentials: "include",
              }),
              u = await x.json().catch(() => ({}));
            if (x.ok && u && u.data) {
              if (u.data.approved) {
                try {
                  localStorage.removeItem("pendingStockistId");
                } catch {}
                s("/stockist-login");
                return;
              } else if (u.data.declined) {
                (i("Document verification failed"), r(!1));
                return;
              }
            }
          } else if (p) {
            const x = await fetch(j(`/api/user/${p}`), {
                credentials: "include",
              }),
              u = await x.json().catch(() => ({}));
            if (x.ok && u && u.data) {
              if (u.data.approved) {
                try {
                  localStorage.removeItem("pendingUserId");
                } catch {}
                s("/login");
                return;
              } else if (u.data.declined) {
                (i("Document verification failed"), r(!1));
                return;
              }
            }
          }
        } catch {}
        d || setTimeout(m, 3e3);
      };
      return (
        m(),
        () => {
          d = !0;
        }
      );
    }, [s]);
    const n = l === "Document verification failed";
    return e.jsxs("div", {
      className: "min-h-screen bg-gradient-to-br from-orange-50 to-red-50",
      children: [
        e.jsx(Ee, {
          title: "Account Verification",
          role: "medical",
          showBack: !1,
        }),
        e.jsx("div", {
          className: "flex items-center justify-center p-6 py-12",
          children: e.jsxs(xe, {
            padding: "p-8",
            elevated: !0,
            className:
              "max-w-md w-full rounded-4xl flex flex-col items-center text-center",
            children: [
              t
                ? e.jsx("div", {
                    className:
                      "w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center mb-6",
                    children: e.jsx("div", {
                      className:
                        "w-10 h-10 border-4 border-role-medical/20 border-t-role-medical rounded-full animate-spin",
                    }),
                  })
                : n
                  ? e.jsx("div", {
                      className:
                        "w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mb-6",
                      children: e.jsx(Lt, {
                        className: "w-12 h-12 text-red-500",
                      }),
                    })
                  : e.jsx("div", {
                      className:
                        "w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-6",
                      children: e.jsx(rt, {
                        className: "w-12 h-12 text-emerald-500",
                      }),
                    }),
              e.jsx("h1", {
                className: "text-xl font-bold text-slate-800 mb-4",
                children: n
                  ? "Verification Failed"
                  : "Documents under verification",
              }),
              e.jsx("p", {
                className: "text-slate-600 mb-4 leading-relaxed",
                children: l,
              }),
              !n &&
                e.jsx("p", {
                  className: "text-sm text-slate-400 mb-8 leading-relaxed",
                  children:
                    "You can safely close this screen. Check back later to see if you have been approved.",
                }),
              e.jsx(Ue, {
                variant: "default",
                onClick: () => s("/"),
                className: "w-full justify-center",
                children: "Return to Main Screen",
              }),
            ],
          }),
        }),
      ],
    });
  },
  $r = () => {
    ne();
    const [s, t] = a.useState([]),
      [r, l] = a.useState(!1),
      [i, n] = a.useState(null),
      [f, p] = a.useState({}),
      [d, m] = a.useState({}),
      j = "admin_approved_users",
      x = async () => {
        (l(!0), n(null));
        try {
          let c = await fetch(((h) => X(h))("/api/user?limit=200"), {
              headers: (() => {
                const h = be("token") || localStorage.getItem("token");
                return h ? { Authorization: `Bearer ${h}` } : {};
              })(),
              credentials: "include",
            }),
            g = {};
          try {
            g = await c.json();
          } catch {
            g = {};
          }
          if (c.status === 404 && typeof window < "u") {
            const h = "https://api.medi-trap.com",
              z = `${(/^https?:\/\/(localhost|127(?:\.0\.0\.1)?)(:?\d*)?/i.test(h) ? h : "https://api.medi-trap.com").replace(/\/+$/, "")}/api/user`;
            try {
              ((c = await fetch(z, {
                headers: (() => {
                  const _ = be("token") || localStorage.getItem("token");
                  return _ ? { Authorization: `Bearer ${_}` } : {};
                })(),
                credentials: "include",
              })),
                (g = await c.json().catch(() => ({}))));
            } catch {}
          }
          if (!c.ok)
            throw new Error(g.message || `Failed to load users (${c.status})`);
          let b = g.data || [];
          try {
            const h = localStorage.getItem(j);
            if (h) {
              const k = JSON.parse(h);
              Array.isArray(k) &&
                k.length &&
                (b = b.map((E) =>
                  k.includes(E._id)
                    ? { ...E, approved: !0, status: "approved" }
                    : E,
                ));
            }
          } catch (h) {
            console.warn("Failed to read approved IDs from localStorage", h);
          }
          t(b);
        } catch (o) {
          n(o.message || String(o));
        } finally {
          l(!1);
        }
      };
    a.useEffect(() => {
      x();
    }, []);
    const u = !1,
      [w, v] = a.useState("");
    a.useEffect(() => {}, [u]);
    const I = async (o) => {
        p((c) => ({ ...c, [o]: !0 }));
        try {
          let c = be("token");
          !c &&
            typeof localStorage < "u" &&
            (c = localStorage.getItem("token"));
          const g = { "Content-Type": "application/json" };
          c && (g.Authorization = `Bearer ${c}`);
          const h = ((_) => X(_))(`/api/user/${o}/approve`),
            E = await fetch(h, {
              method: "PATCH",
              headers: { ...g, ...{} },
              credentials: "include",
            }),
            z = await E.json();
          if (!E.ok) {
            const _ =
              (z == null ? void 0 : z.message) ||
              `Approval failed (${E.status})`;
            throw new Error(_);
          }
          t((_) =>
            _.map((W) => {
              var K;
              return W._id === o
                ? {
                    ...W,
                    approved: !0,
                    approvedAt: (K = z.data) == null ? void 0 : K.approvedAt,
                  }
                : W;
            }),
          );
          try {
            const _ = localStorage.getItem(j),
              W = _ ? JSON.parse(_) : [];
            W.includes(o) ||
              (W.push(o), localStorage.setItem(j, JSON.stringify(W)));
          } catch (_) {
            console.warn("Failed to persist approved id", _);
          }
          await x();
        } catch (c) {
          alert(c.message || String(c));
        } finally {
          p((c) => ({ ...c, [o]: !1 }));
        }
      },
      C = async (o) => {
        m((c) => ({ ...c, [o]: !0 }));
        try {
          let c = be("token");
          !c &&
            typeof localStorage < "u" &&
            (c = localStorage.getItem("token"));
          const g = { "Content-Type": "application/json" };
          c && (g.Authorization = `Bearer ${c}`);
          const h = ((_) => X(_))(`/api/user/${o}/decline`),
            E = await fetch(h, {
              method: "PATCH",
              headers: { ...g, ...{} },
              credentials: "include",
            }),
            z = await E.json();
          if (!E.ok) {
            const _ =
              (z == null ? void 0 : z.message) ||
              `Decline failed (${E.status})`;
            throw new Error(_);
          }
          t((_) => _.filter((W) => W._id !== o));
          try {
            const _ = localStorage.getItem(j),
              K = (_ ? JSON.parse(_) : []).filter((re) => re !== o);
            localStorage.setItem(j, JSON.stringify(K));
          } catch (_) {
            console.warn("Failed to remove declined id from localStorage", _);
          }
        } catch (c) {
          alert(c.message || String(c));
        } finally {
          m((c) => ({ ...c, [o]: !1 }));
        }
      };
    return e.jsxs("div", {
      className: "min-h-screen bg-slate-50",
      children: [
        e.jsx(Ee, {
          title: "Purchasers (Admin)",
          subtitle: "Approve or decline purchaser registrations",
          role: "slate",
          showBack: !0,
          right: e.jsx("button", {
            onClick: x,
            className: "p-2 rounded-full hover:bg-white/15 transition-colors",
            "aria-label": "Refresh",
            children: e.jsx(Jt, { className: "w-5 h-5" }),
          }),
        }),
        e.jsxs("div", {
          className: "max-w-2xl mx-auto p-4 sm:p-6",
          children: [
            u,
            r &&
              e.jsx("div", {
                className: "flex justify-center py-6",
                children: e.jsx("div", {
                  className:
                    "w-8 h-8 border-2 border-role-purchaser/30 border-t-role-purchaser rounded-full animate-spin",
                }),
              }),
            i &&
              e.jsx("div", {
                className: "mb-4 text-sm text-red-600 text-center",
                children: i,
              }),
            e.jsx("div", {
              className: "space-y-3 pb-10",
              children: s.map((o) => {
                const c = o.profileImageUrl || o.licenseImageUrl || null,
                  g = !!(o.approved || o.isVerified),
                  b = !g && !o.declined;
                return e.jsxs(
                  xe,
                  {
                    padding: "p-4",
                    children: [
                      e.jsxs("div", {
                        className: "flex items-start gap-4",
                        children: [
                          c
                            ? e.jsx("img", {
                                src: c,
                                alt: o.medicalName || o.name || "user",
                                className: `w-16 h-16 rounded-xl object-cover shrink-0 ${g ? "opacity-50" : ""}`,
                              })
                            : e.jsx("div", {
                                className: `w-16 h-16 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 ${g ? "opacity-50" : ""}`,
                                children: e.jsx(Me, {
                                  className: "w-6 h-6 text-slate-400",
                                }),
                              }),
                          e.jsxs("div", {
                            className: "flex-1 min-w-0",
                            children: [
                              e.jsx("div", {
                                className: "font-bold text-slate-800 truncate",
                                children:
                                  o.medicalName ||
                                  o.title ||
                                  o.name ||
                                  o.companyName ||
                                  "Unnamed retailer",
                              }),
                              e.jsxs("div", {
                                className: "text-sm text-slate-500 truncate",
                                children: [
                                  o.ownerName ? `${o.ownerName} · ` : "",
                                  o.email || o.phone,
                                ],
                              }),
                              g &&
                                e.jsxs("div", {
                                  className:
                                    "flex items-center gap-1 mt-1 text-emerald-600 text-xs font-semibold",
                                  children: [
                                    e.jsx(ot, { className: "w-3.5 h-3.5" }),
                                    "Approved",
                                  ],
                                }),
                            ],
                          }),
                          e.jsx("span", {
                            className: `shrink-0 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide ${g ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400"}`,
                            children: g ? "Approved" : "Pending",
                          }),
                        ],
                      }),
                      b &&
                        e.jsxs("div", {
                          className: "flex gap-2 justify-end mt-3",
                          children: [
                            e.jsx(Ue, {
                              variant: "purchaser",
                              className: "min-w-[100px]",
                              onClick: () => I(o._id),
                              disabled: f[o._id],
                              children: f[o._id] ? "Approving..." : "Approve",
                            }),
                            e.jsx(Ue, {
                              variant: "danger",
                              className: "min-w-[100px]",
                              onClick: () => C(o._id),
                              disabled: d[o._id],
                              children: d[o._id] ? "Declining..." : "Decline",
                            }),
                          ],
                        }),
                    ],
                  },
                  o._id,
                );
              }),
            }),
          ],
        }),
      ],
    });
  },
  Cs = () =>
    e.jsx("div", {
      className: "min-h-screen bg-gray-50 flex items-center justify-center",
      children: e.jsxs("div", {
        className: "max-w-4xl mx-auto p-8 bg-white rounded-lg shadow-lg",
        children: [
          e.jsx("h1", {
            className: "text-3xl font-bold text-gray-900 mb-6",
            children: "Privacy Policy",
          }),
          e.jsx("p", {
            className: "text-gray-700 mb-4",
            children:
              "This Privacy Policy explains how Medi-trap collects, uses, and protects your personal information.",
          }),
          e.jsxs("div", {
            className: "space-y-4",
            children: [
              e.jsxs("div", {
                children: [
                  e.jsx("h2", {
                    className: "text-xl font-semibold text-gray-900",
                    children: "Information We Collect",
                  }),
                  e.jsx("p", {
                    className: "text-gray-600",
                    children:
                      "We collect information you provide when creating an account, signing in, placing requests, or contacting support.",
                  }),
                ],
              }),
              e.jsxs("div", {
                children: [
                  e.jsx("h2", {
                    className: "text-xl font-semibold text-gray-900",
                    children: "How We Use Your Data",
                  }),
                  e.jsx("p", {
                    className: "text-gray-600",
                    children:
                      "We use your information to deliver the service, manage your account, and improve the platform.",
                  }),
                ],
              }),
            ],
          }),
          e.jsx("div", {
            className: "mt-8",
            children: e.jsx(ls, {
              to: "/",
              className:
                "inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700",
              children: "Return to Home",
            }),
          }),
        ],
      }),
    }),
  ut = "purchaser",
  Lr = () => {
    const s = ne(),
      [t, r] = a.useState(""),
      [l, i] = a.useState(""),
      [n, f] = a.useState(""),
      [p, d] = a.useState(!1),
      [m, j] = a.useState(!1),
      [x, u] = a.useState(!1),
      [w, v] = a.useState(null);
    a.useEffect(() => {
      const C = Ht(ut);
      C && (r(C), j(!0));
    }, []);
    const I = async (C) => {
      if ((C.preventDefault(), !t || !l)) {
        f("Email and password are required.");
        return;
      }
      f("");
      try {
        const o = await jt("/auth/login", { email: t, password: l, role: ut });
        if (o.success === !1) {
          if (et(!1, o)) {
            (v(tt(o, { requestedRole: ut })), u(!0));
            return;
          }
          f(o.message || "Login failed");
          return;
        }
        (Wt(ut, t, m), Gt(o, { requestedRole: ut, navigate: s }));
      } catch (o) {
        if (o.body && et(!1, o.body)) {
          (v(tt(o.body, { requestedRole: ut })), u(!0));
          return;
        }
        o && o.body && o.body.message
          ? f(o.body.message)
          : f(o.message || "Login failed. Please try again.");
      }
    };
    return e.jsxs("div", {
      className:
        "min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center px-4 py-8",
      children: [
        e.jsx("div", {
          className: "max-w-md w-full",
          children: e.jsxs("div", {
            className: "bg-white rounded-3xl shadow-lg p-8 mb-6",
            children: [
              e.jsxs("div", {
                className: "flex flex-col items-center mb-6",
                children: [
                  e.jsx(Nt, { className: "w-20 h-20", alt: "MedTrap Logo" }),
                  e.jsx("h1", {
                    className: "text-2xl font-bold text-gray-800",
                    children: "Welcome Back",
                  }),
                  e.jsx("p", {
                    className: "text-sm text-gray-500 mt-1",
                    children: "Sign in to your purchaser account",
                  }),
                ],
              }),
              n &&
                e.jsxs("div", {
                  className:
                    "bg-red-50 border border-red-200 rounded-2xl p-4 mb-6 flex items-start gap-3",
                  children: [
                    e.jsx(Qe, {
                      className: "w-5 h-5 text-red-500 flex-shrink-0 mt-0.5",
                    }),
                    e.jsxs("div", {
                      children: [
                        e.jsx("p", {
                          className: "text-red-700 text-sm font-medium",
                          children: "Error",
                        }),
                        e.jsx("p", {
                          className: "text-red-600 text-xs mt-1",
                          children: n,
                        }),
                      ],
                    }),
                  ],
                }),
              e.jsxs("form", {
                onSubmit: I,
                className: "space-y-5",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsxs("label", {
                        className:
                          "flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2",
                        children: [
                          e.jsx(ze, { className: "w-4 h-4 text-blue-500" }),
                          "Email Address",
                        ],
                      }),
                      e.jsxs("div", {
                        className: "relative",
                        children: [
                          e.jsx("input", {
                            type: "email",
                            value: t,
                            onChange: (C) => r(C.target.value),
                            placeholder: "Enter your email",
                            required: !0,
                            className:
                              "w-full px-4 py-3.5 pl-11 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-400 focus:border-transparent transition bg-gray-50 text-gray-800 placeholder-gray-400",
                          }),
                          e.jsx(ze, {
                            className:
                              "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400",
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsxs("label", {
                        className:
                          "flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2",
                        children: [
                          e.jsx(Be, { className: "w-4 h-4 text-blue-500" }),
                          "Password",
                        ],
                      }),
                      e.jsxs("div", {
                        className: "relative",
                        children: [
                          e.jsx("input", {
                            type: p ? "text" : "password",
                            value: l,
                            onChange: (C) => i(C.target.value),
                            placeholder: "Enter your password",
                            required: !0,
                            className:
                              "w-full px-4 py-3.5 pl-11 pr-11 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-400 focus:border-transparent transition bg-gray-50 text-gray-800 placeholder-gray-400",
                          }),
                          e.jsx(Be, {
                            className:
                              "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400",
                          }),
                          e.jsx("button", {
                            type: "button",
                            onClick: () => d(!p),
                            className:
                              "absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition",
                            children: p
                              ? e.jsx(wt, { className: "w-4 h-4" })
                              : e.jsx(it, { className: "w-4 h-4" }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "flex items-center justify-between text-sm",
                    children: [
                      e.jsxs("label", {
                        className: "flex items-center gap-2 cursor-pointer",
                        children: [
                          e.jsx("input", {
                            type: "checkbox",
                            checked: m,
                            onChange: (C) => j(C.target.checked),
                            className:
                              "w-4 h-4 rounded border-gray-300 text-blue-500 focus:ring-2 focus:ring-blue-400",
                          }),
                          e.jsx("span", {
                            className: "text-gray-600",
                            children: "Remember me",
                          }),
                        ],
                      }),
                      e.jsx("button", {
                        type: "button",
                        onClick: () => s("/forgot-password"),
                        className:
                          "text-blue-500 hover:text-blue-600 font-medium transition",
                        children: "Forgot Password?",
                      }),
                    ],
                  }),
                  e.jsx("button", {
                    type: "submit",
                    className:
                      "w-full py-4 rounded-2xl font-semibold text-white transition shadow-lg bg-gradient-to-r from-role-purchaser-from to-role-purchaser-to hover:brightness-105 active:scale-[0.98] mt-6",
                    children: "Sign In",
                  }),
                ],
              }),
              e.jsx("div", {
                className: "text-center mt-6",
                children: e.jsxs("p", {
                  className: "text-sm text-gray-600",
                  children: [
                    "Don't have an account?",
                    " ",
                    e.jsx("button", {
                      type: "button",
                      onClick: () => s("/purchaser-signup"),
                      className:
                        "text-blue-500 hover:text-blue-600 font-semibold transition",
                      children: "Sign Up",
                    }),
                  ],
                }),
              }),
            ],
          }),
        }),
        e.jsx(Xt, {
          open: x,
          accountStatus: w,
          onGoToPayment: () => Vt(s, w),
          onClose: () => u(!1),
        }),
      ],
    });
  },
  Rr = () => {
    const s = ne(),
      [t, r] = a.useState(!0),
      [l, i] = a.useState(0),
      [n, f] = a.useState(
        "Thanks for registering. Your documents are under verification. We will notify you once your account is approved.",
      );
    a.useEffect(() => {
      let d = null,
        m = null;
      try {
        ((d = localStorage.getItem("pendingPurchaserId")),
          (m = localStorage.getItem("pendingPurchasingRequestId")));
      } catch {
        d = m = null;
      }
      if (!d && !m) {
        r(!1);
        return;
      }
      const j = (w) => typeof w == "string" && /^[0-9a-fA-F]{24}$/.test(w);
      let x = !1;
      const u = async () => {
        try {
          if (d)
            if (j(d)) {
              const w = await fetch(X(`/api/purchaser/${d}`)),
                v = await w.text().catch(() => "");
              let I = {};
              try {
                I = v ? JSON.parse(v) : {};
              } catch {
                console.warn("Failed parsing purchaser response text", v);
              }
              if (
                !w.ok &&
                (console.warn("Purchaser fetch returned non-OK", w.status, I),
                w.status === 404)
              ) {
                try {
                  localStorage.removeItem("pendingPurchaserId");
                } catch {}
                (f("Verification record not found. Please contact support."),
                  r(!1));
                return;
              }
              if (w.ok && I && I.data) {
                if (I.data.approved) {
                  try {
                    localStorage.removeItem("pendingPurchaserId");
                  } catch {}
                  s("/purchaserLogin");
                  return;
                } else if (I.data.declined) {
                  (f("Document verification failed"), r(!1));
                  return;
                }
              }
            } else {
              console.warn(
                "Stored pendingPurchaserId does not look like an ObjectId:",
                d,
              );
              try {
                localStorage.removeItem("pendingPurchaserId");
              } catch {}
            }
          if (m)
            if (j(m)) {
              const w = await fetch(X(`/api/purchasing-card/status/${m}`)),
                v = await w.text().catch(() => "");
              let I = {};
              try {
                I = v ? JSON.parse(v) : {};
              } catch {
                console.warn("Failed parsing purchasing-card status text", v);
              }
              if (
                !w.ok &&
                (console.warn(
                  "Purchasing-card status returned non-OK",
                  w.status,
                  I,
                ),
                w.status === 404)
              ) {
                try {
                  const C = localStorage.getItem("pendingPurchaserId");
                  if (C && j(C)) {
                    const o = await fetch(X(`/api/purchaser/${C}`));
                    if (o.ok) {
                      const c = await o.text().catch(() => "");
                      let g = {};
                      try {
                        g = c ? JSON.parse(c) : {};
                      } catch {}
                      if (g && g.data && g.data.approved) {
                        try {
                          localStorage.removeItem("pendingPurchasingRequestId");
                        } catch {}
                        try {
                          localStorage.removeItem("pendingPurchaserId");
                        } catch {}
                        (r(!1), s("/purchaserLogin", { replace: !0 }));
                        return;
                      }
                    }
                  }
                } catch (C) {
                  console.warn(
                    "Fallback purchaser check failed:",
                    C && C.message,
                  );
                }
                try {
                  localStorage.removeItem("pendingPurchasingRequestId");
                } catch {}
                (f("Verification record not found. Please contact support."),
                  r(!1));
                return;
              }
              if (w.ok && I && I.data) {
                const C = I.data.approvals || 0;
                if ((i(C), I.data.status === "approved")) {
                  try {
                    localStorage.removeItem("pendingPurchasingRequestId");
                  } catch {}
                  s("/purchaserLogin");
                  return;
                }
              }
            } else {
              console.warn(
                "Stored pendingPurchasingRequestId does not look like an ObjectId:",
                m,
              );
              try {
                localStorage.removeItem("pendingPurchasingRequestId");
              } catch {}
            }
        } catch {}
        x || setTimeout(u, 3e3);
      };
      return (
        u(),
        () => {
          x = !0;
        }
      );
    }, [s]);
    const p =
      n === "Document verification failed" ||
      n === "Verification record not found. Please contact support.";
    return e.jsx("div", {
      className:
        "min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100",
      children: e.jsxs("div", {
        className:
          "w-full max-w-md bg-white/90 backdrop-blur-sm rounded-4xl shadow-card-lg border border-white/60 p-8 text-center",
        children: [
          e.jsx("div", {
            className: `w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center ${p ? "bg-gradient-to-br from-red-100 to-red-200" : "bg-gradient-to-br from-teal-50 to-teal-100"}`,
            children: p
              ? e.jsx(Lt, { className: "w-10 h-10 text-red-500" })
              : e.jsx(Ze, { className: "w-10 h-10 text-teal-600" }),
          }),
          e.jsx("h1", {
            className: `text-xl font-bold mb-4 ${p ? "text-red-700" : "text-slate-800"}`,
            children: p ? "Verification Failed" : "Awaiting Stockist Approval",
          }),
          e.jsx("p", {
            className: "text-slate-500 text-[15px] leading-relaxed mb-8",
            children: n,
          }),
          !p &&
            e.jsxs("div", {
              className:
                "flex flex-wrap items-center justify-center gap-2 mb-6",
              children: [
                [0, 1, 2].map((d) =>
                  e.jsx(
                    "div",
                    {
                      className: `w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${d < l ? "bg-teal-600 border-teal-600" : "bg-slate-200 border-slate-300"}`,
                      children:
                        d < l &&
                        e.jsx(ot, { className: "w-3.5 h-3.5 text-white" }),
                    },
                    d,
                  ),
                ),
                e.jsxs("p", {
                  className:
                    "w-full text-center text-sm font-semibold text-slate-500 mt-1",
                  children: [l, " of 3 stockists approved"],
                }),
              ],
            }),
          t &&
            !p &&
            e.jsxs("div", {
              className: "flex flex-col items-center gap-3",
              children: [
                e.jsx("div", {
                  className:
                    "w-7 h-7 border-2 border-teal-600 border-t-transparent rounded-full animate-spin",
                }),
                e.jsx("p", {
                  className: "text-xs font-medium text-slate-400",
                  children: "Checking status...",
                }),
              ],
            }),
          !p &&
            e.jsxs("div", {
              className:
                "mt-10 flex items-start gap-2.5 bg-slate-50 rounded-2xl p-4 text-left",
              children: [
                e.jsx(rt, {
                  className: "w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0",
                }),
                e.jsx("p", {
                  className: "flex-1 text-xs text-slate-500 italic",
                  children:
                    "You can close this page and come back. We'll unlock your account once all 3 stockists approve.",
                }),
              ],
            }),
          p &&
            e.jsx("button", {
              type: "button",
              onClick: () => s("/purchaser-signup"),
              className:
                "mt-5 bg-red-700 hover:bg-red-800 text-white font-bold py-3 px-6 rounded-xl transition",
              children: "Back to Signup",
            }),
        ],
      }),
    });
  };
function As({ children: s }) {
  if (!!(be("token") || localStorage.getItem("token"))) {
    let r = null,
      l = null;
    try {
      const n = localStorage.getItem("user"),
        f = n ? JSON.parse(n) : null,
        p = f && f.user ? f.user : f;
      ((r = (p && p.role) || localStorage.getItem("role")),
        (l = p && (p._id || p.id)));
    } catch {}
    const i = r ? cs(r, l) : "/dashboard";
    return e.jsx(bt, { to: i === "/" ? "/dashboard" : i, replace: !0 });
  }
  return s;
}
function _r() {
  const s = ne(),
    [t, r] = a.useState("pending"),
    l = a.useRef(document.hidden),
    i = a.useRef(!1);
  (a.useEffect(() => {
    const f = () => {
        l.current = document.hidden;
      },
      p = () => {
        l.current = !1;
      };
    return (
      document.addEventListener("visibilitychange", f),
      window.addEventListener("focus", p),
      () => {
        (document.removeEventListener("visibilitychange", f),
          window.removeEventListener("focus", p));
      }
    );
  }, []),
    a.useEffect(() => {
      const f = async () => {
        if (!(l.current || i.current))
          try {
            const d = await Ne("/auth/me"),
              m = d.user || d;
            d.accountStatus === "active"
              ? ((i.current = !0),
                r("active"),
                setTimeout(() => {
                  const j = cs(m.role, m._id || m.id);
                  s(j, { replace: !0 });
                }, 1800))
              : d.accountStatus === "rejected" &&
                ((i.current = !0), r("rejected"));
          } catch {}
      };
      f();
      const p = setInterval(f, 6e3);
      return () => clearInterval(p);
    }, [s]));
  const n = () => {
    Yt(s);
  };
  return e.jsx("div", {
    className:
      "min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-blue-50 via-white to-green-50",
    children: e.jsxs("div", {
      className:
        "max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center",
      children: [
        t === "pending" &&
          e.jsxs(e.Fragment, {
            children: [
              e.jsx(Ve, {
                className: "w-12 h-12 text-blue-500 animate-spin mx-auto mb-4",
              }),
              e.jsx("h1", {
                className: "text-xl font-bold text-slate-800 mb-2",
                children: "Awaiting Admin Verification",
              }),
              e.jsx("p", {
                className: "text-sm text-slate-500",
                children:
                  "We're checking your payment status. This page will update automatically.",
              }),
            ],
          }),
        t === "active" &&
          e.jsxs(e.Fragment, {
            children: [
              e.jsx(De, { className: "w-12 h-12 text-green-500 mx-auto mb-4" }),
              e.jsx("h1", {
                className: "text-xl font-bold text-slate-800 mb-2",
                children: "Account Activated",
              }),
              e.jsx("p", {
                className: "text-sm text-slate-500",
                children: "Redirecting you now...",
              }),
            ],
          }),
        t === "rejected" &&
          e.jsxs(e.Fragment, {
            children: [
              e.jsx(Lt, { className: "w-12 h-12 text-red-500 mx-auto mb-4" }),
              e.jsx("h1", {
                className: "text-xl font-bold text-slate-800 mb-2",
                children: "Payment Rejected",
              }),
              e.jsx("p", {
                className: "text-sm text-slate-500 mb-6",
                children:
                  "Your payment could not be verified. Please contact support or try again.",
              }),
              e.jsx("button", {
                onClick: n,
                className:
                  "w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:brightness-105 transition",
                children: "Back to Home",
              }),
            ],
          }),
      ],
    }),
  });
}
const Is = {
  title: "",
  description: "",
  status: "draft",
  image: null,
  stockists: [],
};
function Tr() {
  const [s, t] = a.useState([]),
    [r, l] = a.useState(Is),
    [i, n] = a.useState(null),
    [f, p] = a.useState(""),
    [d, m] = a.useState(!0),
    [j, x] = a.useState(!1),
    [u, w] = a.useState(""),
    [v, I] = a.useState([]),
    [C, o] = a.useState(""),
    [c, g] = a.useState(!0),
    b = async () => {
      try {
        (m(!0), w(""));
        const y = await Ne("/ads");
        t(y.data || []);
      } catch (y) {
        w(y.message || "Could not load advertisements.");
      } finally {
        m(!1);
      }
    };
  a.useEffect(() => {
    (b(),
      (async () => {
        try {
          const y = await Ne("/stockist?limit=1000");
          I(y.data || []);
        } catch (y) {
          w(y.message || "Could not load stockists.");
        } finally {
          g(!1);
        }
      })());
  }, []);
  const h = a.useMemo(
      () => ({
        released: s.filter((y) => y.status === "released"),
        draft: s.filter((y) => y.status === "draft"),
        paused: s.filter((y) => y.status === "paused"),
      }),
      [s],
    ),
    k = (y) => y.name || y.contactPerson || y.companyName || "Unnamed stockist",
    E = v.filter((y) => r.stockists.includes(String(y._id))),
    z = v.filter((y) => k(y).toLowerCase().includes(C.toLowerCase())),
    _ = () => {
      (l(Is), n(null), p(""), o(""));
    },
    W = (y) => {
      var L;
      const $ = ((L = y.target.files) == null ? void 0 : L[0]) || null;
      (l((A) => ({ ...A, image: $ })), p($ ? URL.createObjectURL($) : ""));
    },
    K = (y) => {
      const $ = String(y);
      l((L) => ({
        ...L,
        stockists: L.stockists.includes($)
          ? L.stockists.filter((A) => A !== $)
          : [...L.stockists, $],
      }));
    },
    re = async (y) => {
      if ((y.preventDefault(), !i && !r.image)) {
        w("Ad image is required.");
        return;
      }
      if (!r.stockists.length) {
        w("Select at least one stockist.");
        return;
      }
      try {
        if ((x(!0), w(""), i))
          await We(`/ads/${i}`, {
            method: "PUT",
            body: JSON.stringify({
              title: r.title,
              description: r.description,
              status: r.status,
              stockists: r.stockists,
            }),
          });
        else {
          const $ = new FormData();
          ($.append("image", r.image),
            $.append("title", r.title),
            $.append("description", r.description),
            $.append("status", r.status),
            $.append("stockists", JSON.stringify(r.stockists)),
            await Js("/ads", $, {
              headers: {
                Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
              },
            }));
        }
        (_(), await b());
      } catch ($) {
        w($.message || "Could not save advertisement.");
      } finally {
        x(!1);
      }
    },
    ie = async (y, $) => {
      try {
        (await We(`/ads/${y}/${$ === "released" ? "release" : "pause"}`, {
          method: "PATCH",
        }),
          await b());
      } catch (L) {
        w(L.message || "Could not update advertisement.");
      }
    },
    P = (y) => {
      (n(y._id),
        l({
          title: y.title,
          description: y.description,
          status: y.status,
          image: null,
          stockists: (y.stockists || []).map(($) => $._id || $),
        }),
        p(y.image),
        window.scrollTo({ top: 0, behavior: "smooth" }));
    },
    N = async (y) => {
      if (window.confirm("Delete this advertisement?"))
        try {
          (await We(`/ads/${y}`, { method: "DELETE" }), await b());
        } catch ($) {
          w($.message || "Could not delete advertisement.");
        }
    };
  return e.jsxs("div", {
    className: "min-h-screen bg-slate-50",
    children: [
      e.jsx(Ee, {
        title: "Ads Management",
        subtitle: "Create and manage advertisements",
        role: "slate",
        showBack: !0,
      }),
      e.jsxs("main", {
        className: "max-w-6xl mx-auto p-5 md:p-8 space-y-6",
        children: [
          e.jsxs(xe, {
            children: [
              e.jsxs("div", {
                className: "flex items-center justify-between gap-3 mb-5",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("h2", {
                        className: "text-lg font-bold text-slate-800",
                        children: i
                          ? "Edit Advertisement"
                          : "Create Advertisement",
                      }),
                      e.jsx("p", {
                        className: "text-sm text-slate-500",
                        children: "Released ads appear to eligible users.",
                      }),
                    ],
                  }),
                  i &&
                    e.jsx("button", {
                      type: "button",
                      onClick: _,
                      className: "text-sm text-slate-500 hover:text-slate-800",
                      children: "Cancel edit",
                    }),
                ],
              }),
              e.jsxs("form", {
                onSubmit: re,
                className: "grid md:grid-cols-[180px_1fr] gap-5",
                children: [
                  e.jsxs("label", {
                    className:
                      "border-2 border-dashed border-slate-200 rounded-xl min-h-40 flex items-center justify-center cursor-pointer overflow-hidden bg-slate-50",
                    children: [
                      f
                        ? e.jsx("img", {
                            src: f,
                            alt: "Ad preview",
                            className: "w-full h-full min-h-40 object-cover",
                          })
                        : e.jsxs("span", {
                            className: "text-center text-sm text-slate-500",
                            children: [
                              e.jsx(ya, { className: "mx-auto mb-2" }),
                              "Choose image",
                            ],
                          }),
                      e.jsx("input", {
                        type: "file",
                        accept: "image/jpeg,image/png,image/webp",
                        className: "hidden",
                        onChange: W,
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "space-y-4",
                    children: [
                      e.jsx("input", {
                        required: !0,
                        maxLength: 200,
                        value: r.title,
                        onChange: (y) => l({ ...r, title: y.target.value }),
                        placeholder: "Ad title",
                        className:
                          "w-full rounded-lg border border-slate-200 px-4 py-3",
                      }),
                      e.jsx("textarea", {
                        required: !0,
                        maxLength: 2e3,
                        value: r.description,
                        onChange: (y) =>
                          l({ ...r, description: y.target.value }),
                        placeholder: "Ad description",
                        rows: 4,
                        className:
                          "w-full rounded-lg border border-slate-200 px-4 py-3 resize-y",
                      }),
                      e.jsxs("div", {
                        className: "rounded-xl border border-slate-200 p-3",
                        children: [
                          e.jsx("label", {
                            className:
                              "block text-sm font-semibold text-slate-700 mb-2",
                            children: "Available at Stockists",
                          }),
                          e.jsxs("div", {
                            className: "relative",
                            children: [
                              e.jsx(Te, {
                                className:
                                  "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400",
                              }),
                              e.jsx("input", {
                                value: C,
                                onChange: (y) => o(y.target.value),
                                placeholder: "Search stockist...",
                                className:
                                  "w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-sm",
                              }),
                            ],
                          }),
                          e.jsx("div", {
                            className:
                              "mt-2 max-h-36 overflow-y-auto space-y-1",
                            children: c
                              ? e.jsx("p", {
                                  className: "text-xs text-slate-500 py-2",
                                  children: "Loading stockists...",
                                })
                              : z.length === 0
                                ? e.jsx("p", {
                                    className: "text-xs text-slate-500 py-2",
                                    children: "No stockists found.",
                                  })
                                : z.map((y) =>
                                    e.jsxs(
                                      "label",
                                      {
                                        className:
                                          "flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-slate-50 text-sm text-slate-700",
                                        children: [
                                          e.jsx("input", {
                                            type: "checkbox",
                                            checked: r.stockists.includes(
                                              String(y._id),
                                            ),
                                            onChange: () => K(y._id),
                                          }),
                                          k(y),
                                        ],
                                      },
                                      y._id,
                                    ),
                                  ),
                          }),
                          e.jsxs("div", {
                            className: "flex flex-wrap gap-2 mt-3",
                            children: [
                              E.map((y) =>
                                e.jsxs(
                                  "span",
                                  {
                                    className:
                                      "inline-flex items-center gap-1 rounded-full bg-cyan-50 px-2.5 py-1 text-xs text-cyan-800",
                                    children: [
                                      k(y),
                                      e.jsx("button", {
                                        type: "button",
                                        onClick: () => K(y._id),
                                        "aria-label": `Remove ${k(y)}`,
                                        children: e.jsx(Ce, { size: 13 }),
                                      }),
                                    ],
                                  },
                                  y._id,
                                ),
                              ),
                              e.jsxs("span", {
                                className: "text-xs text-slate-400 py-1",
                                children: ["Selected: ", r.stockists.length],
                              }),
                            ],
                          }),
                        ],
                      }),
                      e.jsxs("div", {
                        className: "flex flex-wrap items-center gap-3",
                        children: [
                          e.jsxs("select", {
                            value: r.status,
                            onChange: (y) =>
                              l({ ...r, status: y.target.value }),
                            className:
                              "rounded-lg border border-slate-200 px-3 py-2",
                            children: [
                              e.jsx("option", {
                                value: "draft",
                                children: "Draft",
                              }),
                              e.jsx("option", {
                                value: "released",
                                children: "Released",
                              }),
                              e.jsx("option", {
                                value: "paused",
                                children: "Paused",
                              }),
                            ],
                          }),
                          e.jsx("button", {
                            disabled: j,
                            className:
                              "rounded-lg bg-slate-900 text-white px-5 py-2.5 disabled:opacity-50",
                            children: j
                              ? "Saving..."
                              : i
                                ? "Save Changes"
                                : r.status === "released"
                                  ? "Release Ad"
                                  : "Save Draft",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              u &&
                e.jsx("p", {
                  className: "mt-4 text-sm text-red-600",
                  children: u,
                }),
            ],
          }),
          d
            ? e.jsx(xe, {
                children: e.jsx("p", {
                  className: "text-slate-500",
                  children: "Loading advertisements...",
                }),
              })
            : s.length === 0
              ? e.jsx(xe, {
                  children: e.jsx("p", {
                    className: "text-slate-500",
                    children: "No advertisements yet.",
                  }),
                })
              : ["released", "draft", "paused"].map((y) =>
                  e.jsxs(
                    "section",
                    {
                      children: [
                        e.jsxs("h2", {
                          className:
                            "text-sm font-bold uppercase tracking-wide text-slate-500 mb-3",
                          children: [y, " ads (", h[y].length, ")"],
                        }),
                        e.jsx("div", {
                          className: "grid md:grid-cols-2 gap-4",
                          children: h[y].map(($) =>
                            e.jsxs(
                              xe,
                              {
                                padding: "p-4",
                                className: "flex gap-4",
                                children: [
                                  e.jsx("img", {
                                    src: $.image,
                                    alt: "",
                                    className:
                                      "w-24 h-24 rounded-lg object-cover bg-slate-100",
                                  }),
                                  e.jsxs("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                      e.jsxs("div", {
                                        className: "flex justify-between gap-2",
                                        children: [
                                          e.jsx("h3", {
                                            className:
                                              "font-bold text-slate-800 truncate",
                                            children: $.title,
                                          }),
                                          e.jsx("span", {
                                            className:
                                              "text-xs capitalize px-2 py-1 rounded-full bg-slate-100 text-slate-600",
                                            children: $.status,
                                          }),
                                        ],
                                      }),
                                      e.jsx("p", {
                                        className:
                                          "text-sm text-slate-500 line-clamp-2 mt-1",
                                        children: $.description,
                                      }),
                                      e.jsxs("p", {
                                        className:
                                          "text-xs text-slate-500 mt-2",
                                        children: [
                                          "Stockists:",
                                          " ",
                                          ($.stockists || [])
                                            .slice(0, 2)
                                            .map(
                                              (L) =>
                                                L.name ||
                                                L.contactPerson ||
                                                "Stockist",
                                            )
                                            .join(", ") || "None",
                                          ($.stockists || []).length > 2 &&
                                            ` +${$.stockists.length - 2} more`,
                                        ],
                                      }),
                                      e.jsx("p", {
                                        className:
                                          "text-xs text-slate-400 mt-2",
                                        children: new Date(
                                          $.createdAt,
                                        ).toLocaleDateString(),
                                      }),
                                      e.jsxs("div", {
                                        className: "flex gap-2 mt-3",
                                        children: [
                                          e.jsx("button", {
                                            title:
                                              $.status === "released"
                                                ? "Pause"
                                                : "Release",
                                            onClick: () =>
                                              ie(
                                                $._id,
                                                $.status === "released"
                                                  ? "paused"
                                                  : "released",
                                              ),
                                            className:
                                              "p-2 rounded-md bg-slate-100 text-slate-700",
                                            children:
                                              $.status === "released"
                                                ? e.jsx(Fs, { size: 16 })
                                                : e.jsx(qs, { size: 16 }),
                                          }),
                                          e.jsx("button", {
                                            title: "Edit",
                                            onClick: () => P($),
                                            className:
                                              "p-2 rounded-md bg-slate-100 text-slate-700",
                                            children: e.jsx(Bs, { size: 16 }),
                                          }),
                                          e.jsx("button", {
                                            title: "Delete",
                                            onClick: () => N($._id),
                                            className:
                                              "p-2 rounded-md bg-red-50 text-red-600",
                                            children: e.jsx($t, { size: 16 }),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              $._id,
                            ),
                          ),
                        }),
                      ],
                    },
                    y,
                  ),
                ),
        ],
      }),
    ],
  });
}
const Mr = {
  medicalowner: "medical_owner",
  medicalretailer: "medical_owner",
  medical: "medical_owner",
  retailer: "medical_owner",
  user: "user",
  stockist: "stockist",
  purchaser: "purchaser",
  staff: "staff",
  admin: "admin",
};
function Hs(s) {
  const t = String(s || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  return Mr[t] || t;
}
function Ot(s) {
  return ["medical_owner", "user", "stockist", "purchaser", "staff"].includes(
    Hs(s),
  );
}
const Ps = 5,
  Dr = 2 * 60 * 60 * 1e3,
  Ws = "meditrap_ad_cooldowns_";
function zr(s) {
  return String(
    (s == null ? void 0 : s._id) ||
      (s == null ? void 0 : s.id) ||
      (s == null ? void 0 : s.email) ||
      "unknown",
  ).trim();
}
function Ys(s) {
  try {
    const t = localStorage.getItem(`${Ws}${s}`),
      r = t ? JSON.parse(t) : {};
    return r && typeof r == "object" ? r : {};
  } catch {
    return {};
  }
}
function Or(s, t) {
  const r = Ys(s);
  ((r[t] = Date.now()), localStorage.setItem(`${Ws}${s}`, JSON.stringify(r)));
}
function Fr() {
  const s = He(),
    [t, r] = a.useState(null),
    [l, i] = a.useState(!1),
    [n, f] = a.useState(0),
    [p, d] = a.useState(!1),
    m = a.useRef(null);
  (a.useEffect(() => {
    let u = !0;
    return (
      (async () => {
        try {
          const v = JSON.parse(localStorage.getItem("user") || "null");
          if (!Ot(v == null ? void 0 : v.role)) return;
          const I = zr(v),
            C = Ys(I),
            o = localStorage.getItem("token"),
            c = await fetch(X("/ads/active"), {
              headers: o ? { Authorization: `Bearer ${o}` } : {},
            });
          if (!c.ok) return;
          const b = ((await c.json()).data || []).filter((h) => {
            const k = Number(C[h._id]);
            return !k || Number.isNaN(k) || Date.now() - k >= Dr;
          });
          if (u && !m.current && b.length) {
            const h = b[0];
            (r(h), (m.current = { ad: h, userKey: I }), i(!1), f(0), d(!1));
          }
        } catch (v) {
          console.warn("Ads are unavailable:", v.message);
        }
      })(),
      () => {
        u = !1;
      }
    );
  }, [s.pathname]),
    a.useEffect(() => {
      if (!t) return;
      const u = window.setInterval(() => {
        f((w) => (w + 1 >= Ps && i(!0), w + 1));
      }, 1e3);
      return () => window.clearInterval(u);
    }, [t]));
  const j = () => {
    var w;
    if (!t || !l) return;
    const u = m.current;
    (((w = u == null ? void 0 : u.ad) == null ? void 0 : w._id) === t._id &&
      Or(u.userKey, t._id),
      (m.current = null),
      r(null));
  };
  if (!t) return null;
  const x = Math.max(0, Ps - n);
  return e.jsx("div", {
    className:
      "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Advertisement",
    children: e.jsxs("div", {
      className:
        "relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl safe-area-inset-bottom",
      children: [
        e.jsxs("div", {
          className:
            "relative h-60 bg-gradient-to-br from-slate-900 to-cyan-800",
          children: [
            p || !t.image
              ? e.jsx("div", {
                  className:
                    "flex h-full items-center justify-center text-sm text-white/60",
                  children: "Image unavailable",
                })
              : e.jsx("img", {
                  src: t.image,
                  alt: t.title,
                  onError: () => d(!0),
                  className: "h-full w-full object-cover",
                }),
            e.jsx("div", {
              className:
                "absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent",
            }),
            e.jsx("button", {
              type: "button",
              onClick: j,
              disabled: !l,
              "aria-label": "Close advertisement",
              className:
                "absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-sm font-bold text-slate-800 shadow disabled:cursor-not-allowed",
              children: l ? e.jsx(Ce, { size: 18 }) : x,
            }),
            e.jsx("h2", {
              className:
                "absolute inset-x-5 bottom-4 text-2xl font-bold leading-snug text-white drop-shadow",
              children: t.title,
            }),
          ],
        }),
        e.jsxs("div", {
          className: "p-6",
          children: [
            e.jsx("p", {
              className:
                "max-h-40 overflow-y-auto whitespace-pre-wrap text-[15px] leading-7 text-slate-600",
              children: t.description,
            }),
            (t.stockists || []).length > 0 &&
              e.jsxs("div", {
                className: "mt-5",
                children: [
                  e.jsxs("p", {
                    className:
                      "flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700",
                    children: [
                      e.jsx(Re, { size: 14, className: "text-cyan-600" }),
                      "Available at",
                    ],
                  }),
                  e.jsx("div", {
                    className: "mt-2 flex flex-wrap gap-2",
                    children: t.stockists.map((u) =>
                      e.jsx(
                        "span",
                        {
                          className:
                            "rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-sm font-medium text-cyan-800",
                          children: u.name || u.contactPerson || "Stockist",
                        },
                        u._id || u,
                      ),
                    ),
                  }),
                ],
              }),
            e.jsx("button", {
              type: "button",
              onClick: j,
              disabled: !l,
              className:
                "mt-6 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-semibold text-white shadow-md transition enabled:hover:shadow-lg disabled:from-slate-300 disabled:to-slate-400",
              children: l ? "Continue" : `You can close in ${x}s`,
            }),
          ],
        }),
      ],
    }),
  });
}
const qr = 3 * 60 * 60 * 1e3,
  Xs = "meditrap_announcement_cooldowns_",
  Br = (s) =>
    String(
      (s == null ? void 0 : s._id) ||
        (s == null ? void 0 : s.id) ||
        (s == null ? void 0 : s.email) ||
        "unknown",
    );
function Ks(s) {
  try {
    const t = JSON.parse(localStorage.getItem(`${Xs}${s}`) || "{}");
    return t && typeof t == "object" ? t : {};
  } catch {
    return {};
  }
}
function Ur(s, t) {
  const r = Ks(s);
  ((r[t] = Date.now()), localStorage.setItem(`${Xs}${s}`, JSON.stringify(r)));
}
function Jr() {
  const s = He(),
    [t, r] = a.useState(null),
    l = a.useRef(null);
  a.useEffect(() => {
    let n = !0;
    return (
      (async () => {
        try {
          const p = JSON.parse(localStorage.getItem("user") || "null");
          if (!Ot(p == null ? void 0 : p.role)) return;
          const d = Br(p),
            m = Ks(d),
            j = localStorage.getItem("token"),
            x = await fetch(X("/announcements/active"), {
              headers: j ? { Authorization: `Bearer ${j}` } : {},
            });
          if (!x.ok) return;
          const w = ((await x.json()).data || []).find((v) => {
            const I = Number(m[v._id]);
            return !I || Number.isNaN(I) || Date.now() - I >= qr;
          });
          n && w && !l.current && ((l.current = { id: w._id, key: d }), r(w));
        } catch (p) {
          console.warn("Announcements are unavailable:", p.message);
        }
      })(),
      () => {
        n = !1;
      }
    );
  }, [s.pathname]);
  const i = () => {
    !t ||
      !l.current ||
      (Ur(l.current.key, l.current.id), (l.current = null), r(null));
  };
  return t
    ? e.jsx("div", {
        className:
          "fixed inset-0 z-[55] flex items-center justify-center bg-slate-950/45 p-4",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Announcement",
        children: e.jsxs("div", {
          className:
            "relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl",
          children: [
            e.jsxs("div", {
              className:
                "relative bg-gradient-to-br from-slate-900 via-cyan-800 to-blue-600 px-6 pb-8 pt-6 text-white",
              children: [
                e.jsx("button", {
                  type: "button",
                  onClick: i,
                  "aria-label": "Close announcement",
                  className:
                    "absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25",
                  children: e.jsx(Ce, { size: 18 }),
                }),
                e.jsx("div", {
                  className:
                    "flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 shadow-lg backdrop-blur",
                  children: e.jsx(St, { size: 26 }),
                }),
                e.jsx("p", {
                  className:
                    "mt-4 text-xs font-bold uppercase tracking-widest text-cyan-200",
                  children: "Announcement",
                }),
                e.jsx("h2", {
                  className: "mt-1 pr-8 text-2xl font-bold leading-snug",
                  children: t.title,
                }),
              ],
            }),
            e.jsxs("div", {
              className: "-mt-4 rounded-t-3xl bg-white px-6 pb-6 pt-6",
              children: [
                e.jsx("p", {
                  className:
                    "max-h-64 overflow-y-auto whitespace-pre-wrap text-[15px] leading-7 text-slate-700",
                  children: t.message,
                }),
                e.jsx("button", {
                  type: "button",
                  onClick: i,
                  className:
                    "mt-6 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg",
                  children: "Got it",
                }),
              ],
            }),
          ],
        }),
      })
    : null;
}
const Qs = [
    { value: "medical_owner", label: "Medical Retailer" },
    { value: "stockist", label: "Stockist" },
    { value: "purchaser", label: "Purchaser" },
    { value: "staff", label: "Staff" },
  ],
  Zs = Qs.map((s) => s.value),
  Es = { title: "", message: "", status: "draft", targetRoles: Zs };
function Gr() {
  const [s, t] = a.useState([]),
    [r, l] = a.useState(Es),
    [i, n] = a.useState(null),
    [f, p] = a.useState(!0),
    [d, m] = a.useState(!1),
    [j, x] = a.useState(""),
    u = async () => {
      try {
        (p(!0), x(""));
        const b = await Ne("/announcements");
        t(b.data || []);
      } catch (b) {
        x(b.message || "Could not load announcements.");
      } finally {
        p(!1);
      }
    };
  a.useEffect(() => {
    u();
  }, []);
  const w = a.useMemo(
      () => ({
        released: s.filter((b) => b.status === "released"),
        draft: s.filter((b) => b.status === "draft"),
        paused: s.filter((b) => b.status === "paused"),
      }),
      [s],
    ),
    v = () => {
      (l(Es), n(null));
    },
    I = (b) =>
      l((h) => ({
        ...h,
        targetRoles: h.targetRoles.includes(b)
          ? h.targetRoles.filter((k) => k !== b)
          : [...h.targetRoles, b],
      })),
    C = async (b) => {
      if ((b.preventDefault(), !r.targetRoles.length)) {
        x("Select at least one target role.");
        return;
      }
      try {
        (m(!0), x(""));
        const h = { method: i ? "PUT" : "POST", body: JSON.stringify(r) };
        (await We(i ? `/announcements/${i}` : "/announcements", h),
          v(),
          await u());
      } catch (h) {
        x(h.message || "Could not save announcement.");
      } finally {
        m(!1);
      }
    },
    o = (b) => {
      (n(b._id),
        l({
          title: b.title,
          message: b.message,
          status: b.status,
          targetRoles: b.targetRoles || Zs,
        }),
        window.scrollTo({ top: 0, behavior: "smooth" }));
    },
    c = async (b, h) => {
      try {
        (await We(
          `/announcements/${b}/${h === "released" ? "release" : "pause"}`,
          { method: "PATCH" },
        ),
          await u());
      } catch (k) {
        x(k.message || "Could not update announcement.");
      }
    },
    g = async (b) => {
      if (window.confirm("Delete this announcement?"))
        try {
          (await We(`/announcements/${b}`, { method: "DELETE" }), await u());
        } catch (h) {
          x(h.message || "Could not delete announcement.");
        }
    };
  return e.jsxs("div", {
    className: "min-h-screen bg-slate-50",
    children: [
      e.jsx(Ee, {
        title: "Announcements",
        subtitle: "Create and manage announcements",
        role: "slate",
        showBack: !0,
      }),
      e.jsxs("main", {
        className: "mx-auto max-w-6xl space-y-6 p-5 md:p-8",
        children: [
          e.jsxs(xe, {
            children: [
              e.jsxs("div", {
                className: "mb-5 flex items-center justify-between gap-3",
                children: [
                  e.jsxs("div", {
                    children: [
                      e.jsx("h2", {
                        className: "text-lg font-bold text-slate-800",
                        children: i
                          ? "Edit Announcement"
                          : "Create Announcement",
                      }),
                      e.jsx("p", {
                        className: "text-sm text-slate-500",
                        children:
                          "Released announcements appear to selected roles.",
                      }),
                    ],
                  }),
                  i &&
                    e.jsx("button", {
                      type: "button",
                      onClick: v,
                      className: "text-sm text-slate-500",
                      children: "Cancel edit",
                    }),
                ],
              }),
              e.jsxs("form", {
                onSubmit: C,
                className: "space-y-4",
                children: [
                  e.jsx("input", {
                    required: !0,
                    maxLength: 200,
                    value: r.title,
                    onChange: (b) => l({ ...r, title: b.target.value }),
                    placeholder: "Announcement title",
                    className:
                      "w-full rounded-lg border border-slate-200 px-4 py-3",
                  }),
                  e.jsx("textarea", {
                    required: !0,
                    maxLength: 2e3,
                    rows: 4,
                    value: r.message,
                    onChange: (b) => l({ ...r, message: b.target.value }),
                    placeholder: "Message / description",
                    className:
                      "w-full resize-y rounded-lg border border-slate-200 px-4 py-3",
                  }),
                  e.jsxs("div", {
                    children: [
                      e.jsx("p", {
                        className: "mb-2 text-sm font-semibold text-slate-700",
                        children: "Target Roles",
                      }),
                      e.jsx("div", {
                        className: "grid gap-2 sm:grid-cols-2",
                        children: Qs.map((b) =>
                          e.jsxs(
                            "label",
                            {
                              className:
                                "flex items-center gap-2 rounded-lg border border-slate-100 px-3 py-2 text-sm text-slate-700",
                              children: [
                                e.jsx("input", {
                                  type: "checkbox",
                                  checked: r.targetRoles.includes(b.value),
                                  onChange: () => I(b.value),
                                }),
                                b.label,
                              ],
                            },
                            b.value,
                          ),
                        ),
                      }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "flex flex-wrap items-center gap-3",
                    children: [
                      e.jsxs("select", {
                        value: r.status,
                        onChange: (b) => l({ ...r, status: b.target.value }),
                        className:
                          "rounded-lg border border-slate-200 px-3 py-2",
                        children: [
                          e.jsx("option", {
                            value: "draft",
                            children: "Draft",
                          }),
                          e.jsx("option", {
                            value: "released",
                            children: "Released",
                          }),
                          e.jsx("option", {
                            value: "paused",
                            children: "Paused",
                          }),
                        ],
                      }),
                      e.jsx("button", {
                        disabled: d,
                        className:
                          "rounded-lg bg-slate-900 px-5 py-2.5 text-white disabled:opacity-50",
                        children: d
                          ? "Saving..."
                          : r.status === "released"
                            ? "Release Announcement"
                            : "Save Draft",
                      }),
                    ],
                  }),
                ],
              }),
              j &&
                e.jsx("p", {
                  className: "mt-4 text-sm text-red-600",
                  children: j,
                }),
            ],
          }),
          f
            ? e.jsx(xe, {
                children: e.jsx("p", {
                  className: "text-slate-500",
                  children: "Loading announcements...",
                }),
              })
            : s.length === 0
              ? e.jsx(xe, {
                  children: e.jsx("p", {
                    className: "text-slate-500",
                    children: "No announcements yet.",
                  }),
                })
              : ["released", "draft", "paused"].map((b) =>
                  e.jsxs(
                    "section",
                    {
                      children: [
                        e.jsxs("h2", {
                          className:
                            "mb-3 text-sm font-bold uppercase tracking-wide text-slate-500",
                          children: [b, " announcements (", w[b].length, ")"],
                        }),
                        e.jsx("div", {
                          className: "grid gap-4 md:grid-cols-2",
                          children: w[b].map((h) =>
                            e.jsxs(
                              xe,
                              {
                                padding: "p-4",
                                children: [
                                  e.jsxs("div", {
                                    className:
                                      "flex items-start justify-between gap-3",
                                    children: [
                                      e.jsx("h3", {
                                        className: "font-bold text-slate-800",
                                        children: h.title,
                                      }),
                                      e.jsx("span", {
                                        className:
                                          "rounded-full bg-slate-100 px-2 py-1 text-xs capitalize text-slate-600",
                                        children: h.status,
                                      }),
                                    ],
                                  }),
                                  e.jsx("p", {
                                    className:
                                      "mt-2 line-clamp-3 text-sm text-slate-500",
                                    children: h.message,
                                  }),
                                  e.jsxs("p", {
                                    className: "mt-2 text-xs text-slate-400",
                                    children: [
                                      "Created ",
                                      new Date(
                                        h.createdAt,
                                      ).toLocaleDateString(),
                                      h.releasedAt
                                        ? ` · Released ${new Date(h.releasedAt).toLocaleDateString()}`
                                        : "",
                                    ],
                                  }),
                                  e.jsxs("div", {
                                    className: "mt-3 flex gap-2",
                                    children: [
                                      e.jsx("button", {
                                        title:
                                          h.status === "released"
                                            ? "Pause"
                                            : "Release",
                                        onClick: () =>
                                          c(
                                            h._id,
                                            h.status === "released"
                                              ? "paused"
                                              : "released",
                                          ),
                                        className:
                                          "rounded-md bg-slate-100 p-2 text-slate-700",
                                        children:
                                          h.status === "released"
                                            ? e.jsx(Fs, { size: 16 })
                                            : e.jsx(qs, { size: 16 }),
                                      }),
                                      e.jsx("button", {
                                        title: "Edit",
                                        onClick: () => o(h),
                                        className:
                                          "rounded-md bg-slate-100 p-2 text-slate-700",
                                        children: e.jsx(Bs, { size: 16 }),
                                      }),
                                      e.jsx("button", {
                                        title: "Delete",
                                        onClick: () => g(h._id),
                                        className:
                                          "rounded-md bg-red-50 p-2 text-red-600",
                                        children: e.jsx($t, { size: 16 }),
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              h._id,
                            ),
                          ),
                        }),
                      ],
                    },
                    b,
                  ),
                ),
        ],
      }),
    ],
  });
}
function Vr() {
  const s = ne(),
    t = He(),
    [r, l] = a.useState(0);
  if (
    (a.useEffect(() => {
      let i = !0;
      return (
        (async () => {
          try {
            const f = JSON.parse(localStorage.getItem("user") || "null");
            if (!Ot(f == null ? void 0 : f.role)) return;
            const p = localStorage.getItem("token"),
              d = await fetch(X("/announcements/unread-count"), {
                headers: p ? { Authorization: `Bearer ${p}` } : {},
              });
            if (!d.ok) return;
            const m = await d.json();
            i && l(Number(m.count) || 0);
          } catch (f) {
            console.warn("Announcement count unavailable:", f.message);
          }
        })(),
        () => {
          i = !1;
        }
      );
    }, [t.pathname]),
    t.pathname.startsWith("/announcement"))
  )
    return null;
  try {
    const i = JSON.parse(localStorage.getItem("user") || "null");
    if (!Ot(i == null ? void 0 : i.role)) return null;
  } catch {
    return null;
  }
  return e.jsxs("button", {
    type: "button",
    onClick: () => s("/announcement"),
    "aria-label": "Announcements",
    className:
      "fixed right-5 top-5 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/30 transition hover:scale-105 hover:shadow-xl",
    children: [
      e.jsxs("span", {
        className: "relative",
        children: [
          e.jsx(Bt, { size: 18, className: r > 0 ? "animate-pulse" : "" }),
          r > 0 &&
            e.jsx("span", {
              className:
                "absolute -right-3 -top-3 min-w-5 rounded-full bg-rose-500 px-1.5 py-0.5 text-center text-[10px] font-bold leading-4 text-white ring-2 ring-white",
              children: r > 99 ? "99+" : r,
            }),
        ],
      }),
      e.jsx("span", {
        className: "hidden sm:inline",
        children: "Announcements",
      }),
    ],
  });
}
const Hr = 3e4,
  Wr = () => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  },
  ea = (s = []) =>
    s
      .slice(0, 3)
      .map((t) => `${t.name} ×${t.qty || 1}`)
      .join(", ") + (s.length > 3 ? ` +${s.length - 3} more` : ""),
  Yr = (s) => {
    const t = [];
    for (const r of s)
      for (const l of r.supplierDemands || []) {
        const i = l.stockistName || "A stockist",
          n = ea(l.items);
        (l.acceptedAt &&
          ["accepted", "dispatched", "completed"].includes(l.status) &&
          t.push({
            key: `${l._id}:accepted`,
            kind: "accepted",
            title: `${i} accepted your demand`,
            sub: n,
            at: l.acceptedAt,
          }),
          l.dispatchedAt &&
            ["dispatched", "completed"].includes(l.status) &&
            t.push({
              key: `${l._id}:dispatched`,
              kind: "dispatched",
              title: `${i} dispatched your order`,
              sub: n,
              at: l.dispatchedAt,
            }));
      }
    return t;
  },
  Xr = (s) =>
    s
      .filter((t) => t.status === "sent")
      .map((t) => ({
        key: `${t._id}:sent`,
        kind: "new",
        title: `New demand from ${t.purchaserName || "a medical owner"}`,
        sub: ea(t.items),
        at: t.sentAt || t.createdAt,
      })),
  $s = {
    accepted: { Icon: De, cls: "bg-emerald-100 text-emerald-600" },
    dispatched: { Icon: va, cls: "bg-blue-100 text-blue-600" },
    new: { Icon: Ye, cls: "bg-amber-100 text-amber-600" },
  };
function Kr() {
  const s = He(),
    t = Wr(),
    r = Hs(t == null ? void 0 : t.role),
    l = (t == null ? void 0 : t._id) || (t == null ? void 0 : t.id),
    i = r === "stockist",
    f = !!l && (i || r === "medical_owner" || r === "user"),
    p = `demand_notif_read_${r}_${l}`,
    [d, m] = a.useState([]),
    [j, x] = a.useState([]),
    [u, w] = a.useState(!1);
  (a.useEffect(() => {
    w(!1);
  }, [s.pathname]),
    a.useEffect(() => {
      if (f)
        try {
          x(JSON.parse(localStorage.getItem(p) || "[]"));
        } catch {
          x([]);
        }
    }, [f, p]));
  const v = a.useCallback(async () => {
    try {
      const o = await Ne(
          i
            ? `/demand?stockistId=${encodeURIComponent(l)}`
            : `/demand?ownerId=${encodeURIComponent(l)}`,
        ),
        c = Array.isArray(o == null ? void 0 : o.data) ? o.data : [],
        g = i ? Xr(c) : Yr(c);
      (g.sort((b, h) => new Date(h.at) - new Date(b.at)), m(g.slice(0, 30)));
    } catch {}
  }, [i, l]);
  a.useEffect(() => {
    if (!f) return;
    v();
    const o = window.setInterval(() => {
      document.hidden || v();
    }, Hr);
    return () => window.clearInterval(o);
  }, [f, v]);
  const I = a.useMemo(() => d.filter((o) => !j.includes(o.key)).length, [d, j]);
  if (!f) return null;
  const C = () => {
    const o = [...new Set([...j, ...d.map((c) => c.key)])];
    x(o);
    try {
      localStorage.setItem(p, JSON.stringify(o));
    } catch {}
  };
  return e.jsxs("div", {
    className: "fixed right-[4.5rem] top-5 z-40 sm:right-[13rem]",
    children: [
      e.jsxs("button", {
        type: "button",
        onClick: () => {
          (w((o) => !o), u || v());
        },
        "aria-label": "Demand notifications",
        className:
          "relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg ring-1 ring-slate-200 transition hover:scale-105",
        children: [
          e.jsx(Ye, { size: 18 }),
          I > 0 &&
            e.jsx("span", {
              className:
                "absolute -right-1.5 -top-1.5 min-w-5 rounded-full bg-rose-500 px-1.5 py-0.5 text-center text-[10px] font-bold leading-4 text-white ring-2 ring-white",
              children: I > 99 ? "99+" : I,
            }),
        ],
      }),
      u &&
        e.jsxs("div", {
          className:
            "absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl",
          children: [
            e.jsxs("div", {
              className:
                "flex items-center justify-between bg-gradient-to-r from-slate-900 to-cyan-800 px-4 py-3 text-white",
              children: [
                e.jsxs("div", {
                  className: "flex items-center gap-2 font-bold",
                  children: [e.jsx(Bt, { size: 16 }), " Demand updates"],
                }),
                e.jsxs("div", {
                  className: "flex items-center gap-2",
                  children: [
                    I > 0 &&
                      e.jsx("button", {
                        type: "button",
                        onClick: C,
                        className:
                          "text-xs font-semibold text-cyan-200 hover:text-white",
                        children: "Mark all read",
                      }),
                    e.jsx("button", {
                      type: "button",
                      onClick: () => w(!1),
                      "aria-label": "Close",
                      className: "rounded-full p-1 hover:bg-white/15",
                      children: e.jsx(Ce, { size: 16 }),
                    }),
                  ],
                }),
              ],
            }),
            e.jsx("div", {
              className: "max-h-96 overflow-y-auto",
              children:
                d.length === 0
                  ? e.jsx("p", {
                      className: "px-4 py-8 text-center text-sm text-slate-400",
                      children: "No updates yet",
                    })
                  : d.map((o) => {
                      const { Icon: c, cls: g } = $s[o.kind] || $s.new,
                        b = !j.includes(o.key);
                      return e.jsxs(
                        "div",
                        {
                          className: `flex gap-3 border-b border-slate-50 px-4 py-3 ${b ? "bg-cyan-50/60" : ""}`,
                          children: [
                            e.jsx("div", {
                              className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${g}`,
                              children: e.jsx(c, { size: 17 }),
                            }),
                            e.jsxs("div", {
                              className: "min-w-0 flex-1",
                              children: [
                                e.jsx("p", {
                                  className: "text-sm font-bold text-slate-900",
                                  children: o.title,
                                }),
                                e.jsx("p", {
                                  className: "truncate text-xs text-slate-500",
                                  children: o.sub,
                                }),
                                e.jsx("p", {
                                  className:
                                    "mt-0.5 text-[11px] text-slate-400",
                                  children: new Date(o.at).toLocaleString(),
                                }),
                              ],
                            }),
                            b &&
                              e.jsx("span", {
                                className:
                                  "mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-500",
                              }),
                          ],
                        },
                        o.key,
                      );
                    }),
            }),
          ],
        }),
    ],
  });
}
function Qr() {
  const s = ne(),
    [t, r] = a.useState([]),
    [l, i] = a.useState(!0),
    [n, f] = a.useState(""),
    [p, d] = a.useState(null),
    m = async () => {
      try {
        (i(!0), f(""));
        const u = await Ne("/announcements");
        r(u.data || []);
      } catch (u) {
        f(u.message || "Unable to load announcements.");
      } finally {
        i(!1);
      }
    };
  a.useEffect(() => {
    m();
  }, []);
  const j = t.filter((u) => !u.isRead).length,
    x = async (u) => {
      if ((d(u), !u.isRead))
        try {
          (await We(`/announcements/${u._id}/read`, { method: "POST" }),
            r((w) =>
              w.map((v) => (v._id === u._id ? { ...v, isRead: !0 } : v)),
            ));
        } catch (w) {
          f(w.message || "Unable to mark announcement as read.");
        }
    };
  return e.jsxs("div", {
    className: "min-h-screen bg-slate-50",
    children: [
      e.jsxs("header", {
        className:
          "relative overflow-hidden bg-gradient-to-br from-slate-900 via-cyan-800 to-blue-600 px-5 pb-10 pt-6 text-white",
        children: [
          e.jsx("div", {
            className:
              "pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10",
          }),
          e.jsx("div", {
            className:
              "pointer-events-none absolute -bottom-12 left-1/3 h-32 w-32 rounded-full bg-cyan-300/10",
          }),
          e.jsxs("div", {
            className: "relative mx-auto flex max-w-3xl items-center gap-3",
            children: [
              e.jsx("button", {
                type: "button",
                onClick: () => s(-1),
                "aria-label": "Go back",
                className: "rounded-full bg-white/15 p-2 hover:bg-white/25",
                children: e.jsx(Xe, { size: 20 }),
              }),
              e.jsxs("div", {
                className: "min-w-0 flex-1",
                children: [
                  e.jsx("h1", {
                    className: "text-xl font-bold",
                    children: "Announcements",
                  }),
                  e.jsx("p", {
                    className: "text-xs text-cyan-100",
                    children:
                      j > 0
                        ? `${j} unread update${j === 1 ? "" : "s"}`
                        : "You're all caught up",
                  }),
                ],
              }),
              e.jsx("div", {
                className:
                  "flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 shadow-lg backdrop-blur",
                children: e.jsx(St, { size: 24 }),
              }),
            ],
          }),
        ],
      }),
      e.jsx("main", {
        className:
          "relative z-10 mx-auto -mt-5 max-w-3xl space-y-4 px-5 pb-10 md:px-8",
        children: l
          ? e.jsx(xe, {
              children: e.jsx("p", {
                className: "text-slate-500",
                children: "Loading announcements...",
              }),
            })
          : n
            ? e.jsxs(xe, {
                children: [
                  e.jsx("p", {
                    className: "text-sm text-red-600",
                    children: "Unable to load announcements",
                  }),
                  e.jsxs("button", {
                    type: "button",
                    onClick: m,
                    className:
                      "mt-3 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white",
                    children: [e.jsx(Jt, { size: 15 }), "Retry"],
                  }),
                ],
              })
            : t.length === 0
              ? e.jsx(xe, {
                  children: e.jsxs("div", {
                    className: "flex items-center gap-3 text-slate-500",
                    children: [
                      e.jsx(Bt, { size: 20 }),
                      e.jsx("p", { children: "No announcements available" }),
                    ],
                  }),
                })
              : t.map((u) =>
                  e.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => x(u),
                      className: "group block w-full text-left",
                      children: e.jsxs("div", {
                        className: `relative overflow-hidden rounded-2xl border p-5 shadow-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-lg ${u.isRead ? "border-slate-100 bg-white" : "border-cyan-200 bg-gradient-to-br from-cyan-50 via-white to-sky-50"}`,
                        children: [
                          !u.isRead &&
                            e.jsx("span", {
                              className:
                                "absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-cyan-400 to-blue-600",
                            }),
                          e.jsxs("div", {
                            className: "flex items-start gap-4",
                            children: [
                              e.jsx("div", {
                                className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-md ${u.isRead ? "bg-gradient-to-br from-cyan-100 to-sky-200 text-cyan-700" : "bg-gradient-to-br from-cyan-500 to-blue-600 text-white"}`,
                                children: e.jsx(St, { size: 22 }),
                              }),
                              e.jsxs("div", {
                                className: "min-w-0 flex-1",
                                children: [
                                  e.jsxs("div", {
                                    className:
                                      "flex flex-wrap items-center gap-2",
                                    children: [
                                      e.jsx("h2", {
                                        className: `text-base text-slate-900 ${u.isRead ? "font-semibold" : "font-bold"}`,
                                        children: u.title,
                                      }),
                                      !u.isRead &&
                                        e.jsx("span", {
                                          className:
                                            "rounded-full bg-cyan-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white",
                                          children: "New",
                                        }),
                                    ],
                                  }),
                                  e.jsx("p", {
                                    className:
                                      "mt-1.5 line-clamp-2 whitespace-pre-wrap text-sm leading-6 text-slate-600",
                                    children: u.message,
                                  }),
                                  e.jsx("p", {
                                    className:
                                      "mt-3 text-xs font-medium text-slate-400",
                                    children: new Date(
                                      u.releasedAt || u.createdAt,
                                    ).toLocaleDateString(void 0, {
                                      day: "numeric",
                                      month: "short",
                                      year: "numeric",
                                    }),
                                  }),
                                ],
                              }),
                              e.jsx(Ct, {
                                size: 20,
                                className:
                                  "mt-3 shrink-0 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-cyan-600",
                              }),
                            ],
                          }),
                        ],
                      }),
                    },
                    u._id,
                  ),
                ),
      }),
      p &&
        e.jsx("div", {
          className:
            "fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/45 p-4",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": "Announcement details",
          onClick: () => d(null),
          children: e.jsxs("div", {
            className:
              "relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl",
            onClick: (u) => u.stopPropagation(),
            children: [
              e.jsxs("div", {
                className:
                  "relative bg-gradient-to-br from-slate-900 via-cyan-800 to-blue-600 px-6 pb-8 pt-6 text-white",
                children: [
                  e.jsx("button", {
                    type: "button",
                    onClick: () => d(null),
                    "aria-label": "Close announcement details",
                    className:
                      "absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25",
                    children: e.jsx(Ce, { size: 18 }),
                  }),
                  e.jsx("div", {
                    className:
                      "flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 shadow-lg backdrop-blur",
                    children: e.jsx(St, { size: 26 }),
                  }),
                  e.jsx("p", {
                    className:
                      "mt-4 text-xs font-bold uppercase tracking-widest text-cyan-200",
                    children: "Announcement",
                  }),
                  e.jsx("h2", {
                    className: "mt-1 pr-8 text-2xl font-bold leading-snug",
                    children: p.title,
                  }),
                  e.jsxs("span", {
                    className:
                      "mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium",
                    children: [
                      e.jsx(qt, { size: 12 }),
                      new Date(p.releasedAt || p.createdAt).toLocaleString(
                        void 0,
                        { dateStyle: "medium", timeStyle: "short" },
                      ),
                    ],
                  }),
                ],
              }),
              e.jsxs("div", {
                className: "-mt-4 rounded-t-3xl bg-white px-6 pb-6 pt-6",
                children: [
                  e.jsx("p", {
                    className:
                      "max-h-72 overflow-y-auto whitespace-pre-wrap text-[15px] leading-7 text-slate-700",
                    children: p.message,
                  }),
                  e.jsx("button", {
                    type: "button",
                    onClick: () => d(null),
                    className:
                      "mt-6 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg",
                    children: "Got it",
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}
function Zr() {
  const s = ne(),
    [t, r] = a.useState([]),
    [l, i] = a.useState(!0),
    [n, f] = a.useState(null),
    p = a.useCallback(async () => {
      (i(!0), f(null));
      try {
        const d = await Ne("/purchaser");
        r(Array.isArray(d == null ? void 0 : d.data) ? d.data : []);
      } catch (d) {
        f(
          d.status === 403
            ? "Access denied. Open this screen with an admin account."
            : d.message || "Failed to load purchasers",
        );
      } finally {
        i(!1);
      }
    }, []);
  return (
    a.useEffect(() => {
      p();
    }, [p]),
    e.jsxs("div", {
      className: "min-h-screen bg-slate-50",
      children: [
        e.jsx(Ee, {
          title: "Purchaser Management",
          subtitle: "All registered purchasers",
          role: "purchaser",
          showBack: !0,
          right: e.jsx("button", {
            onClick: p,
            className: "p-2 rounded-full hover:bg-white/15 transition-colors",
            "aria-label": "Refresh",
            children: e.jsx(Jt, { className: "w-5 h-5" }),
          }),
        }),
        e.jsxs("div", {
          className: "max-w-2xl mx-auto p-4 sm:p-6",
          children: [
            l &&
              e.jsx("div", {
                className: "flex justify-center py-6",
                children: e.jsx("div", {
                  className:
                    "w-8 h-8 border-2 border-role-purchaser/30 border-t-role-purchaser rounded-full animate-spin",
                }),
              }),
            n &&
              e.jsx("div", {
                className: "mb-4 text-sm text-red-600 text-center",
                children: n,
              }),
            !l &&
              !n &&
              t.length === 0 &&
              e.jsxs("div", {
                className: "flex flex-col items-center py-16 text-slate-400",
                children: [
                  e.jsx(Ye, { className: "w-12 h-12 mb-3" }),
                  e.jsx("p", {
                    className: "font-semibold",
                    children: "No purchasers found",
                  }),
                ],
              }),
            e.jsx("div", {
              className: "space-y-3 pb-10",
              children: t.map((d) => {
                const m = !!(d.approved || d.verified),
                  j = d.photo || d.aadharImage;
                return e.jsx(
                  xe,
                  {
                    padding: "p-4",
                    onClick: () => s(`/purchaser/${d._id}`),
                    className:
                      "cursor-pointer transition-transform hover:scale-[1.01] active:scale-[0.99]",
                    children: e.jsxs("div", {
                      className: "flex items-center gap-4",
                      children: [
                        j
                          ? e.jsx("img", {
                              src: j,
                              alt: d.fullName || "purchaser",
                              className: `w-14 h-14 rounded-xl object-cover shrink-0 ${m ? "opacity-50" : ""}`,
                            })
                          : e.jsx("div", {
                              className:
                                "w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center shrink-0",
                              children: e.jsx(Me, {
                                className: "w-6 h-6 text-slate-400",
                              }),
                            }),
                        e.jsxs("div", {
                          className: "flex-1 min-w-0",
                          children: [
                            e.jsx("div", {
                              className: "font-bold text-slate-800 truncate",
                              children: d.fullName || "Unnamed purchaser",
                            }),
                            e.jsx("div", {
                              className: "text-sm text-slate-500 truncate",
                              children: d.email || d.contactNo,
                            }),
                            m &&
                              e.jsxs("div", {
                                className:
                                  "flex items-center gap-1 mt-1 text-emerald-600 text-xs font-semibold",
                                children: [
                                  e.jsx(ot, { className: "w-3.5 h-3.5" }),
                                  "Approved",
                                ],
                              }),
                          ],
                        }),
                        e.jsx("span", {
                          className: `shrink-0 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide ${m ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400"}`,
                          children: m ? "Approved" : "Pending",
                        }),
                      ],
                    }),
                  },
                  d._id,
                );
              }),
            }),
          ],
        }),
      ],
    })
  );
}
function el() {
  const [s, t] = a.useState(""),
    [r, l] = a.useState(!1),
    [i, n] = a.useState(!1),
    [f, p] = a.useState([]),
    [d, m] = a.useState(null),
    [j, x] = a.useState(""),
    [u, w] = a.useState(null),
    v = () => {
      (t(""), n(!1), p([]), m(null), w(null));
    },
    I = async (C) => {
      C == null || C.preventDefault();
      const o = s.trim();
      if (!o) {
        w("Please enter a medicine name.");
        return;
      }
      (l(!0), n(!1), p([]), w(null));
      try {
        const c = await fetch(
            X(`/api/stockist/by-medicine?name=${encodeURIComponent(o)}`),
          ),
          g = await c.json().catch(() => ({}));
        if (!c.ok) throw new Error(g.message || "Search failed");
        (p(Array.isArray(g.data) ? g.data : []),
          m(g.matchType || null),
          x(o),
          n(!0));
      } catch (c) {
        w(c.message || "Failed to search. Please check your connection.");
      } finally {
        l(!1);
      }
    };
  return e.jsxs("div", {
    className: "min-h-screen bg-slate-50",
    children: [
      e.jsx(Ee, {
        title: "Medicine Demand Check",
        role: "medical",
        showBack: !0,
      }),
      e.jsxs("div", {
        className: "max-w-2xl mx-auto p-4 sm:p-6 space-y-4",
        children: [
          e.jsxs("div", {
            className:
              "flex items-center gap-4 rounded-2xl p-5 text-white bg-gradient-to-r from-sky-500 to-cyan-500",
            children: [
              e.jsx(ka, { className: "w-7 h-7 shrink-0" }),
              e.jsxs("div", {
                children: [
                  e.jsx("div", {
                    className: "font-bold",
                    children: "Instant Lookup",
                  }),
                  e.jsx("div", {
                    className: "text-sm text-white/85",
                    children:
                      "Find which stockists carry a medicine — instantly, no data saved.",
                  }),
                ],
              }),
            ],
          }),
          e.jsx(xe, {
            children: e.jsxs("form", {
              onSubmit: I,
              children: [
                e.jsx("label", {
                  htmlFor: "instant-demand-name",
                  className:
                    "block text-[11px] font-bold tracking-wider text-slate-500 mb-2",
                  children: "MEDICINE NAME",
                }),
                e.jsxs("div", {
                  className:
                    "flex items-center gap-2 bg-slate-50 border-2 border-slate-200 rounded-xl px-4 h-14 focus-within:border-sky-400",
                  children: [
                    e.jsx(Te, { className: "w-5 h-5 text-slate-400 shrink-0" }),
                    e.jsx("input", {
                      id: "instant-demand-name",
                      value: s,
                      onChange: (C) => t(C.target.value),
                      placeholder: "e.g. Paracetamol, Nadomac...",
                      autoComplete: "off",
                      className:
                        "flex-1 bg-transparent outline-none text-slate-800 placeholder-slate-400",
                    }),
                    s &&
                      e.jsx("button", {
                        type: "button",
                        onClick: v,
                        "aria-label": "Clear",
                        className: "text-slate-300 hover:text-slate-500",
                        children: e.jsx(Ce, { className: "w-5 h-5" }),
                      }),
                  ],
                }),
                e.jsx("button", {
                  type: "submit",
                  disabled: r,
                  className:
                    "mt-4 w-full h-12 rounded-xl font-bold text-white bg-gradient-to-r from-sky-500 to-cyan-500 hover:brightness-105 transition disabled:opacity-70 flex items-center justify-center gap-2",
                  children: r
                    ? e.jsx("span", {
                        className:
                          "w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin",
                      })
                    : e.jsxs(e.Fragment, {
                        children: [
                          e.jsx(Te, { className: "w-5 h-5" }),
                          "Create Demand",
                        ],
                      }),
                }),
              ],
            }),
          }),
          u &&
            e.jsx("div", {
              className: "text-sm text-red-600 text-center",
              role: "alert",
              children: u,
            }),
          i &&
            !r &&
            e.jsxs("div", {
              className: "space-y-3 pb-10",
              children: [
                f.length > 0 &&
                  e.jsxs("div", {
                    className:
                      "flex items-center gap-2 text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3",
                    children: [
                      e.jsx(De, { className: "w-4 h-4 shrink-0" }),
                      d === "general"
                        ? `No stockist lists "${j}" in inventory. Showing ${f.length} approved stockist${f.length > 1 ? "s" : ""} you can ask.`
                        : `Found ${f.length} stockist${f.length > 1 ? "s" : ""} carrying "${j}"`,
                    ],
                  }),
                f.length === 0
                  ? e.jsxs("div", {
                      className:
                        "flex flex-col items-center text-center py-12 text-slate-400",
                      children: [
                        e.jsx(Ye, { className: "w-10 h-10 mb-3" }),
                        e.jsx("p", {
                          className: "font-semibold text-slate-600",
                          children: "No stockist available for this medicine.",
                        }),
                        e.jsx("p", {
                          className: "text-sm mt-1",
                          children:
                            "Ask your admin to add inventory details to registered stockists.",
                        }),
                      ],
                    })
                  : f.map((C, o) => {
                      var b, h;
                      const c = C.phone || C.contactNo || C.cntxNumber,
                        g = [
                          (b = C.address) == null ? void 0 : b.city,
                          (h = C.address) == null ? void 0 : h.state,
                        ]
                          .filter(Boolean)
                          .join(", ");
                      return e.jsx(
                        xe,
                        {
                          padding: "p-4",
                          children: e.jsxs("div", {
                            className: "flex items-center gap-4",
                            children: [
                              e.jsx("div", {
                                className:
                                  "w-12 h-12 rounded-full bg-sky-100 text-sky-700 font-bold flex items-center justify-center shrink-0",
                                children: (C.name || "S")
                                  .charAt(0)
                                  .toUpperCase(),
                              }),
                              e.jsxs("div", {
                                className: "flex-1 min-w-0",
                                children: [
                                  e.jsx("div", {
                                    className:
                                      "font-bold text-slate-800 truncate",
                                    children:
                                      C.name ||
                                      C.contactPerson ||
                                      "Unnamed Stockist",
                                  }),
                                  e.jsxs("div", {
                                    className:
                                      "flex items-center gap-1 text-sm text-slate-500",
                                    children: [
                                      e.jsx(Pe, { className: "w-3 h-3" }),
                                      c || "No contact listed",
                                    ],
                                  }),
                                  g &&
                                    e.jsxs("div", {
                                      className:
                                        "flex items-center gap-1 text-xs text-slate-400",
                                      children: [
                                        e.jsx(Re, { className: "w-3 h-3" }),
                                        g,
                                      ],
                                    }),
                                ],
                              }),
                              c &&
                                e.jsx("a", {
                                  href: `tel:${c}`,
                                  "aria-label": `Call ${C.name || "stockist"}`,
                                  className:
                                    "w-10 h-10 rounded-full bg-sky-50 text-sky-600 hover:bg-sky-100 flex items-center justify-center shrink-0",
                                  children: e.jsx(Pe, { className: "w-5 h-5" }),
                                }),
                            ],
                          }),
                        },
                        C._id || o,
                      );
                    }),
              ],
            }),
        ],
      }),
    ],
  });
}
const Ls = {
  pending: "bg-amber-100 text-amber-800",
  accepted: "bg-sky-100 text-sky-800",
  completed: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-slate-200 text-slate-600",
};
function ts() {
  return {
    id: Date.now() + Math.random(),
    name: "",
    quantity: 1,
    description: "",
  };
}
function tl() {
  const s = ne(),
    [t, r] = a.useState([ts()]),
    [l, i] = a.useState(""),
    [n, f] = a.useState(!1),
    [p, d] = a.useState([]),
    [m, j] = a.useState(null);
  a.useEffect(() => {
    (async () => {
      try {
        const N = await Ne("/medicine?limit=1000");
        d(Array.isArray(N) ? N : (N == null ? void 0 : N.data) || []);
      } catch {}
    })();
  }, []);
  const x = (N) => {
      const y = String(N || "")
        .trim()
        .toLowerCase();
      if (y.length < 2) return [];
      const $ = new Set(),
        L = [];
      for (const A of p) {
        const R = String(
            (A == null ? void 0 : A.name) ||
              (A == null ? void 0 : A.medicineName) ||
              (A == null ? void 0 : A.title) ||
              "",
          ).trim(),
          O = R.toLowerCase();
        if (
          !(!R || !O.includes(y) || $.has(O)) &&
          ($.add(O), L.push(R), L.length >= 5)
        )
          break;
      }
      return L;
    },
    [u, w] = a.useState(null),
    [v, I] = a.useState([]),
    [C, o] = a.useState(!0),
    [c, g] = a.useState(null),
    [b, h] = a.useState(null),
    [k, E] = a.useState(null),
    z = a.useRef(document.hidden),
    _ = a.useCallback(async () => {
      try {
        const N = await Ne("/urgent-request/mine");
        I((N == null ? void 0 : N.data) || []);
      } catch (N) {
        g((y) => {
          var $;
          return (
            y ||
            (($ = N.body) == null ? void 0 : $.message) ||
            N.message ||
            "Could not load your requests."
          );
        });
      } finally {
        o(!1);
      }
    }, []);
  (a.useEffect(() => {
    const N = () => {
      z.current = document.hidden;
    };
    return (
      document.addEventListener("visibilitychange", N),
      window.addEventListener("focus", N),
      () => {
        (document.removeEventListener("visibilitychange", N),
          window.removeEventListener("focus", N));
      }
    );
  }, []),
    a.useEffect(() => {
      _();
      const N = setInterval(() => {
        z.current || _();
      }, 5e3);
      return () => clearInterval(N);
    }, [_]));
  const W = (N, y) => r(($) => $.map((L) => (L.id === N ? { ...L, ...y } : L))),
    K = () => r((N) => [...N, ts()]),
    re = (N) => r((y) => y.filter(($) => $.id !== N)),
    ie = async () => {
      var y;
      w(null);
      const N = t
        .map(($) => ({
          name: ($.name || "").trim(),
          quantity: Math.max(1, Number($.quantity) || 1),
          description: ($.description || "").trim() || void 0,
        }))
        .filter(($) => $.name);
      if (N.length === 0) {
        w("Add at least one medicine name.");
        return;
      }
      f(!0);
      try {
        (await Ne("/urgent-request/create", {
          method: "POST",
          body: JSON.stringify({ items: N, urgencyNote: l.trim() || void 0 }),
        }),
          r([ts()]),
          i(""),
          await _());
      } catch ($) {
        w(
          ((y = $.body) == null ? void 0 : y.message) ||
            $.message ||
            "Could not send the urgent request.",
        );
      } finally {
        f(!1);
      }
    },
    P = async (N) => {
      var y;
      h(N);
      try {
        (await Ne(`/urgent-request/${N}/cancel`, {
          method: "POST",
          body: JSON.stringify({}),
        }),
          E(null),
          await _());
      } catch ($) {
        g(
          ((y = $.body) == null ? void 0 : y.message) ||
            $.message ||
            "Could not cancel the request.",
        );
      } finally {
        h(null);
      }
    };
  return e.jsxs("div", {
    className: "min-h-screen bg-slate-50 font-sans",
    children: [
      e.jsx(Ee, {
        title: "Urgent Request",
        subtitle: "Broadcast an urgent need to every purchaser",
        role: "medical",
      }),
      e.jsxs("div", {
        className: "container mx-auto max-w-2xl px-4 py-8 sm:py-12",
        children: [
          e.jsxs(xe, {
            padding: "p-6 sm:p-8",
            elevated: !0,
            className: "mb-8 rounded-4xl",
            children: [
              e.jsx("h2", {
                className: "text-2xl font-semibold text-slate-800 mb-6",
                children: "What do you need?",
              }),
              e.jsx("div", {
                className: "space-y-4 mb-6",
                children: t.map((N, y) =>
                  e.jsxs(
                    "div",
                    {
                      className:
                        "relative p-3 bg-slate-50 rounded-xl border border-slate-200",
                      children: [
                        e.jsxs("div", {
                          className: "flex items-center gap-3 mb-2",
                          children: [
                            e.jsx("div", {
                              className:
                                "flex-shrink-0 w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-sm font-bold text-slate-600",
                              children: y + 1,
                            }),
                            e.jsxs("div", {
                              className: "relative flex-1",
                              children: [
                                e.jsx("input", {
                                  value: N.name,
                                  onChange: ($) =>
                                    W(N.id, { name: $.target.value }),
                                  onFocus: () => j(N.id),
                                  onBlur: () => setTimeout(() => j(null), 150),
                                  placeholder: "Medicine name...",
                                  autoComplete: "off",
                                  className:
                                    "w-full bg-transparent text-slate-800 placeholder-slate-400 focus:outline-none",
                                }),
                                m === N.id &&
                                  x(N.name).length > 0 &&
                                  e.jsx("div", {
                                    className:
                                      "absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg",
                                    children: x(N.name).map(($) =>
                                      e.jsxs(
                                        "button",
                                        {
                                          type: "button",
                                          onMouseDown: (L) =>
                                            L.preventDefault(),
                                          onClick: () => {
                                            (W(N.id, { name: $ }), j(null));
                                          },
                                          className:
                                            "flex w-full items-center gap-3 border-b border-slate-100 px-3 py-2.5 text-left text-sm font-medium text-slate-700 last:border-b-0 hover:bg-sky-50 hover:text-sky-700",
                                          children: [
                                            e.jsx(ve, { size: 20 }),
                                            $,
                                          ],
                                        },
                                        $,
                                      ),
                                    ),
                                  }),
                              ],
                            }),
                            e.jsx("input", {
                              type: "number",
                              min: 1,
                              value: N.quantity,
                              onChange: ($) =>
                                W(N.id, {
                                  quantity: Math.max(
                                    1,
                                    Number($.target.value) || 1,
                                  ),
                                }),
                              className:
                                "w-20 px-3 py-2 border border-slate-300 rounded-lg text-center bg-white outline-none focus:ring-2 focus:ring-sky-500",
                            }),
                            t.length > 1 &&
                              e.jsx("button", {
                                onClick: () => re(N.id),
                                className:
                                  "p-2 text-slate-400 hover:bg-orange-100 hover:text-orange-500 rounded-full transition-colors",
                                title: "Remove item",
                                children: e.jsx($t, { size: 18 }),
                              }),
                          ],
                        }),
                        e.jsx("input", {
                          value: N.description,
                          onChange: ($) =>
                            W(N.id, { description: $.target.value }),
                          placeholder: "Notes (optional)",
                          className:
                            "w-full ml-11 bg-transparent text-sm text-slate-600 placeholder-slate-400 focus:outline-none",
                        }),
                      ],
                    },
                    N.id,
                  ),
                ),
              }),
              e.jsxs("button", {
                onClick: K,
                className:
                  "flex items-center gap-2 px-4 py-2 mb-6 border-2 border-dashed border-slate-300 hover:border-sky-500 hover:bg-sky-50 text-slate-600 hover:text-sky-600 rounded-lg font-semibold transition-colors",
                children: [e.jsx(It, { size: 18 }), " Add Item"],
              }),
              e.jsx("textarea", {
                value: l,
                onChange: (N) => i(N.target.value),
                placeholder:
                  "Urgency note (optional) — e.g. patient waiting, needed within the hour",
                rows: 2,
                className:
                  "w-full px-4 py-3 mb-6 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500",
              }),
              u &&
                e.jsxs("div", {
                  className:
                    "bg-orange-100 border-l-4 border-orange-500 rounded-r-lg p-4 mb-4 flex items-center gap-3",
                  children: [
                    e.jsx(lt, { className: "text-orange-500", size: 20 }),
                    e.jsx("div", {
                      className: "text-orange-800 font-medium",
                      children: u,
                    }),
                  ],
                }),
              e.jsx("button", {
                onClick: ie,
                disabled: n,
                className:
                  "w-full flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white rounded-lg font-semibold transition-colors shadow-sm disabled:opacity-50",
                children: n
                  ? e.jsxs(e.Fragment, {
                      children: [
                        e.jsx(Ve, { className: "animate-spin", size: 18 }),
                        " Sending...",
                      ],
                    })
                  : "Broadcast Urgent Request",
              }),
            ],
          }),
          e.jsx("h3", {
            className: "text-xl font-semibold text-slate-800 mb-4",
            children: "My Requests",
          }),
          c &&
            e.jsxs("div", {
              className:
                "bg-orange-100 border-l-4 border-orange-500 rounded-r-lg p-4 mb-4 flex items-center gap-3",
              children: [
                e.jsx(lt, { className: "text-orange-500", size: 20 }),
                e.jsx("div", {
                  className: "text-orange-800 font-medium",
                  children: c,
                }),
              ],
            }),
          C
            ? e.jsx("div", {
                className: "flex justify-center py-12",
                children: e.jsx(Ve, {
                  className: "animate-spin text-slate-400",
                  size: 32,
                }),
              })
            : v.length === 0
              ? e.jsx(xe, {
                  padding: "p-8",
                  className: "text-center text-slate-500",
                  children: "No requests yet.",
                })
              : e.jsx("div", {
                  className: "space-y-4",
                  children: v.map((N) =>
                    e.jsxs(
                      xe,
                      {
                        padding: "p-5",
                        elevated: !0,
                        className: "rounded-2xl",
                        children: [
                          e.jsxs("div", {
                            className: "flex items-center justify-between mb-3",
                            children: [
                              e.jsxs("span", {
                                className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase ${Ls[N.status] || Ls.pending}`,
                                children: [
                                  N.status === "pending" &&
                                    e.jsx(qt, { size: 12 }),
                                  N.status === "accepted" &&
                                    e.jsx(De, { size: 12 }),
                                  N.status === "cancelled" &&
                                    e.jsx(Lt, { size: 12 }),
                                  N.status,
                                ],
                              }),
                              e.jsx("span", {
                                className: "text-xs text-slate-400",
                                children: N.createdAt
                                  ? new Date(N.createdAt).toLocaleString()
                                  : "",
                              }),
                            ],
                          }),
                          e.jsx("div", {
                            className: "space-y-1 mb-3",
                            children: (N.items || []).map((y, $) =>
                              e.jsxs(
                                "div",
                                {
                                  className: "text-sm text-slate-700",
                                  children: [
                                    e.jsx("span", {
                                      className: "font-medium",
                                      children: y.name,
                                    }),
                                    " × ",
                                    y.quantity,
                                    y.description
                                      ? e.jsxs("span", {
                                          className: "text-slate-400",
                                          children: [" — ", y.description],
                                        })
                                      : null,
                                  ],
                                },
                                $,
                              ),
                            ),
                          }),
                          N.urgencyNote &&
                            e.jsx("div", {
                              className:
                                "text-sm text-amber-700 bg-amber-50 rounded-lg px-3 py-2 mb-3",
                              children: N.urgencyNote,
                            }),
                          N.status === "pending" &&
                            (k === N._id
                              ? e.jsxs("div", {
                                  className: "flex items-center gap-2",
                                  children: [
                                    e.jsx("span", {
                                      className: "text-sm text-slate-600",
                                      children: "Cancel this request?",
                                    }),
                                    e.jsx("button", {
                                      onClick: () => P(N._id),
                                      disabled: b === N._id,
                                      className:
                                        "px-3 py-1.5 rounded-lg bg-red-500 text-white text-sm font-semibold disabled:opacity-50",
                                      children:
                                        b === N._id
                                          ? "Cancelling..."
                                          : "Yes, cancel",
                                    }),
                                    e.jsx("button", {
                                      onClick: () => E(null),
                                      className:
                                        "px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-sm font-semibold",
                                      children: "Keep it",
                                    }),
                                  ],
                                })
                              : e.jsx("button", {
                                  onClick: () => E(N._id),
                                  className:
                                    "px-3 py-1.5 rounded-lg border border-slate-300 text-slate-600 text-sm font-semibold hover:bg-slate-50",
                                  children: "Cancel",
                                })),
                          N.status === "accepted" &&
                            e.jsxs("div", {
                              className: "flex flex-wrap items-center gap-3",
                              children: [
                                e.jsxs("div", {
                                  className: "text-sm text-slate-700",
                                  children: [
                                    "Accepted by ",
                                    e.jsx("span", {
                                      className: "font-semibold",
                                      children:
                                        N.purchaserName || "a purchaser",
                                    }),
                                  ],
                                }),
                                N.purchaserPhone &&
                                  e.jsxs("a", {
                                    href: `tel:${N.purchaserPhone}`,
                                    className:
                                      "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-100 text-sky-700 text-sm font-semibold hover:bg-sky-200",
                                    children: [
                                      e.jsx(Pe, { size: 14 }),
                                      " Call",
                                    ],
                                  }),
                                e.jsxs("button", {
                                  onClick: () =>
                                    s(`/urgent-request-chat/${N._id}`),
                                  className:
                                    "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-white text-sm font-semibold hover:bg-slate-900",
                                  children: [e.jsx(os, { size: 14 }), " Chat"],
                                }),
                              ],
                            }),
                        ],
                      },
                      N._id,
                    ),
                  ),
                }),
        ],
      }),
    ],
  });
}
function sl() {
  const s = ne(),
    [t, r] = a.useState("pending"),
    [l, i] = a.useState([]),
    [n, f] = a.useState([]),
    [p, d] = a.useState(!0),
    [m, j] = a.useState(null),
    [x, u] = a.useState(null),
    [w, v] = a.useState({}),
    I = a.useRef(document.hidden),
    C = a.useCallback(async () => {
      try {
        const c = await Ne("/urgent-request/dashboard");
        (i((c == null ? void 0 : c.pending) || []),
          f((c == null ? void 0 : c.accepted) || []));
      } catch (c) {
        j((g) => {
          var b;
          return (
            g ||
            ((b = c.body) == null ? void 0 : b.message) ||
            c.message ||
            "Could not load urgent requests."
          );
        });
      } finally {
        d(!1);
      }
    }, []);
  (a.useEffect(() => {
    const c = () => {
      I.current = document.hidden;
    };
    return (
      document.addEventListener("visibilitychange", c),
      window.addEventListener("focus", c),
      () => {
        (document.removeEventListener("visibilitychange", c),
          window.removeEventListener("focus", c));
      }
    );
  }, []),
    a.useEffect(() => {
      C();
      const c = setInterval(() => {
        I.current || C();
      }, 5e3);
      return () => clearInterval(c);
    }, [C]));
  const o = async (c) => {
    (u(c), v((g) => ({ ...g, [c]: null })));
    try {
      (await Ne(`/urgent-request/${c}/accept`, { method: "POST" }),
        r("accepted"),
        await C());
    } catch (g) {
      g.status === 409
        ? (v((b) => ({
            ...b,
            [c]: {
              kind: "lost",
              text: "Too slow — someone else already accepted this.",
            },
          })),
          i((b) => b.filter((h) => h._id !== c)))
        : v((b) => {
            var h;
            return {
              ...b,
              [c]: {
                kind: "error",
                text:
                  ((h = g.body) == null ? void 0 : h.message) ||
                  g.message ||
                  "Could not accept. Try again.",
              },
            };
          });
    } finally {
      u(null);
    }
  };
  return e.jsxs("div", {
    className: "min-h-screen bg-slate-50 font-sans",
    children: [
      e.jsx(Ee, {
        title: "Urgent Requests",
        subtitle: "Medicine needed urgently by medical owners",
        role: "purchaser",
      }),
      e.jsxs("div", {
        className: "container mx-auto max-w-2xl px-4 py-8 sm:py-12",
        children: [
          e.jsx("div", {
            className: "flex gap-2 mb-6 bg-slate-200 rounded-xl p-1",
            children: ["pending", "accepted"].map((c) =>
              e.jsx(
                "button",
                {
                  onClick: () => r(c),
                  className: `flex-1 py-2.5 rounded-lg font-semibold text-sm transition-colors ${t === c ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"}`,
                  children: c === "pending" ? "Pending" : "My Accepted",
                },
                c,
              ),
            ),
          }),
          m &&
            e.jsxs("div", {
              className:
                "bg-orange-100 border-l-4 border-orange-500 rounded-r-lg p-4 mb-6 flex items-center gap-3",
              children: [
                e.jsx(lt, { className: "text-orange-500", size: 20 }),
                e.jsx("div", {
                  className: "text-orange-800 font-medium",
                  children: m,
                }),
              ],
            }),
          p
            ? e.jsx("div", {
                className: "flex justify-center py-12",
                children: e.jsx(Ve, {
                  className: "animate-spin text-slate-400",
                  size: 32,
                }),
              })
            : t === "pending"
              ? l.length === 0
                ? e.jsxs(xe, {
                    padding: "p-8",
                    className: "text-center text-slate-500",
                    children: [
                      e.jsx(Ye, {
                        className: "mx-auto mb-3 opacity-40",
                        size: 40,
                      }),
                      "No requests yet.",
                    ],
                  })
                : e.jsx("div", {
                    className: "space-y-4",
                    children: l.map((c) => {
                      const g = w[c._id];
                      return e.jsxs(
                        xe,
                        {
                          padding: "p-5",
                          elevated: !0,
                          className: "rounded-2xl",
                          children: [
                            e.jsxs("div", {
                              className:
                                "flex items-center justify-between mb-3",
                              children: [
                                e.jsx("span", {
                                  className:
                                    "text-sm font-semibold text-slate-700",
                                  children: c.createdByName || "Medical owner",
                                }),
                                e.jsx("span", {
                                  className: "text-xs text-slate-400",
                                  children: c.createdAt
                                    ? new Date(c.createdAt).toLocaleString()
                                    : "",
                                }),
                              ],
                            }),
                            e.jsx("div", {
                              className: "space-y-1 mb-3",
                              children: (c.items || []).map((b, h) =>
                                e.jsxs(
                                  "div",
                                  {
                                    className: "text-sm text-slate-700",
                                    children: [
                                      e.jsx("span", {
                                        className: "font-medium",
                                        children: b.name,
                                      }),
                                      " × ",
                                      b.quantity,
                                      b.description
                                        ? e.jsxs("span", {
                                            className: "text-slate-400",
                                            children: [" — ", b.description],
                                          })
                                        : null,
                                    ],
                                  },
                                  h,
                                ),
                              ),
                            }),
                            c.urgencyNote &&
                              e.jsx("div", {
                                className:
                                  "text-sm text-amber-700 bg-amber-50 rounded-lg px-3 py-2 mb-3",
                                children: c.urgencyNote,
                              }),
                            g &&
                              e.jsx("div", {
                                className: `text-sm rounded-lg px-3 py-2 mb-3 ${g.kind === "lost" ? "bg-slate-100 text-slate-600" : "bg-orange-100 text-orange-800"}`,
                                children: g.text,
                              }),
                            e.jsx("button", {
                              onClick: () => o(c._id),
                              disabled: x === c._id,
                              className:
                                "w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50",
                              children:
                                x === c._id
                                  ? e.jsxs(e.Fragment, {
                                      children: [
                                        e.jsx(Ve, {
                                          className: "animate-spin",
                                          size: 16,
                                        }),
                                        " Accepting...",
                                      ],
                                    })
                                  : e.jsxs(e.Fragment, {
                                      children: [
                                        e.jsx(De, { size: 16 }),
                                        " Accept",
                                      ],
                                    }),
                            }),
                          ],
                        },
                        c._id,
                      );
                    }),
                  })
              : n.length === 0
                ? e.jsxs(xe, {
                    padding: "p-8",
                    className: "text-center text-slate-500",
                    children: [
                      e.jsx(Ye, {
                        className: "mx-auto mb-3 opacity-40",
                        size: 40,
                      }),
                      "No accepted requests yet.",
                    ],
                  })
                : e.jsx("div", {
                    className: "space-y-4",
                    children: n.map((c) =>
                      e.jsxs(
                        xe,
                        {
                          padding: "p-5",
                          elevated: !0,
                          className: "rounded-2xl",
                          children: [
                            e.jsxs("div", {
                              className:
                                "flex items-center justify-between mb-3",
                              children: [
                                e.jsx("span", {
                                  className:
                                    "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase bg-sky-100 text-sky-800",
                                  children: c.status,
                                }),
                                e.jsx("span", {
                                  className: "text-xs text-slate-400",
                                  children: c.createdAt
                                    ? new Date(c.createdAt).toLocaleString()
                                    : "",
                                }),
                              ],
                            }),
                            e.jsx("div", {
                              className: "space-y-1 mb-3",
                              children: (c.items || []).map((g, b) =>
                                e.jsxs(
                                  "div",
                                  {
                                    className: "text-sm text-slate-700",
                                    children: [
                                      e.jsx("span", {
                                        className: "font-medium",
                                        children: g.name,
                                      }),
                                      " × ",
                                      g.quantity,
                                    ],
                                  },
                                  b,
                                ),
                              ),
                            }),
                            e.jsxs("div", {
                              className: "flex flex-wrap items-center gap-3",
                              children: [
                                e.jsxs("div", {
                                  className: "text-sm text-slate-700",
                                  children: [
                                    "Owner: ",
                                    e.jsx("span", {
                                      className: "font-semibold",
                                      children: c.ownerName || "Medical owner",
                                    }),
                                  ],
                                }),
                                c.ownerPhone &&
                                  e.jsxs("a", {
                                    href: `tel:${c.ownerPhone}`,
                                    className:
                                      "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-100 text-sky-700 text-sm font-semibold hover:bg-sky-200",
                                    children: [
                                      e.jsx(Pe, { size: 14 }),
                                      " Call",
                                    ],
                                  }),
                                e.jsxs("button", {
                                  onClick: () =>
                                    s(`/urgent-request-chat/${c._id}`),
                                  className:
                                    "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-white text-sm font-semibold hover:bg-slate-900",
                                  children: [e.jsx(os, { size: 14 }), " Chat"],
                                }),
                              ],
                            }),
                          ],
                        },
                        c._id,
                      ),
                    ),
                  }),
        ],
      }),
    ],
  });
}
function al() {
  const { id: s } = Ft(),
    t = (() => {
      try {
        return JSON.parse(localStorage.getItem("user") || "null");
      } catch {
        return null;
      }
    })(),
    r = String(
      (t == null ? void 0 : t._id) || (t == null ? void 0 : t.id) || "",
    ),
    [l, i] = a.useState([]),
    [n, f] = a.useState(!0),
    [p, d] = a.useState(null),
    [m, j] = a.useState(""),
    [x, u] = a.useState(!1),
    w = a.useRef(document.hidden),
    v = a.useRef(null),
    I = a.useCallback(async () => {
      try {
        const c = await Ne(`/urgent-request/${s}/messages?markRead=1`);
        (i((c == null ? void 0 : c.data) || []), d(null));
      } catch (c) {
        d((g) => {
          var b;
          return (
            g ||
            ((b = c.body) == null ? void 0 : b.message) ||
            c.message ||
            "Could not load messages."
          );
        });
      } finally {
        f(!1);
      }
    }, [s]);
  (a.useEffect(() => {
    const c = () => {
      w.current = document.hidden;
    };
    return (
      document.addEventListener("visibilitychange", c),
      window.addEventListener("focus", c),
      () => {
        (document.removeEventListener("visibilitychange", c),
          window.removeEventListener("focus", c));
      }
    );
  }, []),
    a.useEffect(() => {
      I();
      const c = setInterval(() => {
        w.current || I();
      }, 5e3);
      return () => clearInterval(c);
    }, [I]),
    a.useEffect(() => {
      var c;
      (c = v.current) == null || c.scrollIntoView({ behavior: "smooth" });
    }, [l]));
  const C = async () => {
      var g;
      const c = m.trim();
      if (!(!c || x)) {
        u(!0);
        try {
          (await Ne(`/urgent-request/${s}/messages`, {
            method: "POST",
            body: JSON.stringify({ text: c }),
          }),
            j(""),
            await I());
        } catch (b) {
          d(
            ((g = b.body) == null ? void 0 : g.message) ||
              b.message ||
              "Could not send message.",
          );
        } finally {
          u(!1);
        }
      }
    },
    o = (c) =>
      c.senderRole === "system"
        ? "center"
        : String(c.senderId) === r
          ? "right"
          : "left";
  return e.jsxs("div", {
    className: "min-h-screen bg-slate-50 font-sans flex flex-col",
    children: [
      e.jsx(Ee, {
        title: "Chat",
        subtitle: "Urgent request conversation",
        role: "slate",
      }),
      e.jsx("div", {
        className: "flex-1 container mx-auto max-w-2xl px-4 py-6 flex flex-col",
        children: n
          ? e.jsx("div", {
              className: "flex-1 flex justify-center items-center",
              children: e.jsx(Ve, {
                className: "animate-spin text-slate-400",
                size: 32,
              }),
            })
          : p
            ? e.jsxs("div", {
                className:
                  "flex-1 flex flex-col items-center justify-center text-center px-6",
                children: [
                  e.jsx(lt, { className: "text-orange-400 mb-3", size: 40 }),
                  e.jsx("p", {
                    className: "text-slate-600 font-medium",
                    children: p,
                  }),
                ],
              })
            : e.jsxs(e.Fragment, {
                children: [
                  e.jsxs("div", {
                    className: "flex-1 overflow-y-auto space-y-3 mb-4",
                    children: [
                      l.length === 0
                        ? e.jsxs("div", {
                            className:
                              "flex-1 flex flex-col items-center justify-center text-center py-16 text-slate-400",
                            children: [
                              e.jsx(os, {
                                className: "mb-3 opacity-40",
                                size: 40,
                              }),
                              e.jsx("p", {
                                children: "No messages yet — say hello",
                              }),
                            ],
                          })
                        : l.map((c) => {
                            var h;
                            const g = o(c);
                            if (g === "center")
                              return e.jsx(
                                "div",
                                {
                                  className: "text-center",
                                  children: e.jsx("span", {
                                    className:
                                      "text-xs text-slate-400 bg-slate-100 rounded-full px-3 py-1",
                                    children: c.text,
                                  }),
                                },
                                c._id,
                              );
                            const b = g === "right";
                            return e.jsx(
                              "div",
                              {
                                className: `flex ${b ? "justify-end" : "justify-start"}`,
                                children: e.jsxs("div", {
                                  className: `max-w-[75%] rounded-2xl px-4 py-2.5 ${b ? "bg-sky-500 text-white" : "bg-white border border-slate-200 text-slate-800"}`,
                                  children: [
                                    !b &&
                                      e.jsx("div", {
                                        className:
                                          "text-xs font-semibold mb-0.5 text-slate-500",
                                        children: c.senderName,
                                      }),
                                    e.jsx("div", {
                                      className: "text-sm",
                                      children: c.text,
                                    }),
                                    e.jsxs("div", {
                                      className: `flex items-center gap-1 mt-1 text-[10px] ${b ? "text-sky-100" : "text-slate-400"}`,
                                      children: [
                                        e.jsx("span", {
                                          children: c.createdAt
                                            ? new Date(
                                                c.createdAt,
                                              ).toLocaleTimeString()
                                            : "",
                                        }),
                                        b &&
                                          (((h = c.readBy) == null
                                            ? void 0
                                            : h.length) > 0
                                            ? e.jsx(Sa, { size: 12 })
                                            : c.deliveredAt
                                              ? e.jsx(ot, { size: 12 })
                                              : null),
                                      ],
                                    }),
                                  ],
                                }),
                              },
                              c._id,
                            );
                          }),
                      e.jsx("div", { ref: v }),
                    ],
                  }),
                  e.jsxs("div", {
                    className: "flex items-center gap-2",
                    children: [
                      e.jsx("input", {
                        value: m,
                        onChange: (c) => j(c.target.value),
                        onKeyDown: (c) => {
                          c.key === "Enter" && C();
                        },
                        placeholder: "Type a message...",
                        className:
                          "flex-1 px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500",
                      }),
                      e.jsx("button", {
                        onClick: C,
                        disabled: x || !m.trim(),
                        className:
                          "p-3 rounded-xl bg-sky-500 text-white disabled:opacity-50 hover:bg-sky-600 transition-colors",
                        children: x
                          ? e.jsx(Ve, { className: "animate-spin", size: 20 })
                          : e.jsx(Os, { size: 20 }),
                      }),
                    ],
                  }),
                ],
              }),
      }),
    ],
  });
}
const rl = () => {
    try {
      const s = localStorage.getItem("user"),
        t = s ? JSON.parse(s) : null;
      return t && t.user ? t.user : t;
    } catch {
      return null;
    }
  },
  ta = () => !!(be("token") || localStorage.getItem("token")),
  sa = (s) =>
    String(s || "")
      .toLowerCase()
      .trim(),
  ll = () => {
    const s = rl();
    return sa((s && s.role) || localStorage.getItem("role"));
  };
function nl({ children: s }) {
  const t = He();
  return ta()
    ? s
    : e.jsx(bt, { to: "/", replace: !0, state: { from: t.pathname } });
}
function aa({ roles: s, children: t }) {
  const r = He();
  return ta()
    ? s.map(sa).includes(ll())
      ? t
      : e.jsx(bt, { to: "/", replace: !0 })
    : e.jsx(bt, { to: "/", replace: !0, state: { from: r.pathname } });
}
const ht = (s) => e.jsx(aa, { roles: ["admin"], children: s }),
  ft = (s) => e.jsx(nl, { children: s }),
  il = () =>
    e.jsxs("div", {
      className: "",
      children: [
        e.jsxs(Ca, {
          children: [
            e.jsx(se, { path: "/", element: e.jsx(Oa, {}) }),
            e.jsx(se, { path: "/dashboard", element: ft(e.jsx(Da, {})) }),
            e.jsx(se, {
              path: "/login",
              element: e.jsx(As, { children: e.jsx(qa, {}) }),
            }),
            e.jsx(se, { path: "/forgot-password", element: e.jsx(Cr, {}) }),
            e.jsx(se, { path: "/reset-password", element: e.jsx(Ar, {}) }),
            e.jsx(se, {
              path: "/signup",
              element: e.jsx(As, { children: e.jsx(Ba, {}) }),
            }),
            e.jsx(se, { path: "/CompanyResult", element: e.jsx(Ua, {}) }),
            e.jsx(se, {
              path: "/company/:id/products",
              element: e.jsx(Ja, {}),
            }),
            e.jsx(se, { path: "/MedicineRes", element: e.jsx(Ga, {}) }),
            e.jsx(se, { path: "/profile", element: ft(e.jsx(Va, {})) }),
            e.jsx(se, { path: "/adminpanel", element: ht(e.jsx(Wa, {})) }),
            e.jsx(se, { path: "/admin/ads", element: ht(e.jsx(Tr, {})) }),
            e.jsx(se, {
              path: "/admin/announcements",
              element: ht(e.jsx(Gr, {})),
            }),
            e.jsx(se, { path: "/announcement", element: ft(e.jsx(Qr, {})) }),
            e.jsx(se, { path: "/adminCreateStockist", element: e.jsx(Ya, {}) }),
            e.jsx(se, { path: "/stockist-login", element: e.jsx(dr, {}) }),
            e.jsx(se, { path: "/stockist-outcode", element: e.jsx(vr, {}) }),
            e.jsx(se, { path: "/stockist-card", element: e.jsx(kr, {}) }),
            e.jsx(se, {
              path: "/stockist/verification",
              element: e.jsx(Sr, {}),
            }),
            e.jsx(se, { path: "/adminCreateCompany", element: e.jsx(Xa, {}) }),
            e.jsx(se, { path: "/adminCreateMedicine", element: e.jsx(Ka, {}) }),
            e.jsx(se, { path: "/adminCreateStaff", element: e.jsx(lr, {}) }),
            e.jsx(se, { path: "/staff-login", element: e.jsx(ir, {}) }),
            e.jsx(se, { path: "/staff-verification", element: e.jsx(or, {}) }),
            e.jsx(se, { path: "/staffs", element: e.jsx(rr, {}) }),
            e.jsx(se, { path: "/staff/:id", element: e.jsx(nr, {}) }),
            e.jsx(se, {
              path: "/staff/create",
              element: e.jsx(bt, { to: "/adminCreateStaff", replace: !0 }),
            }),
            e.jsx(se, { path: "/purchaser-signup", element: e.jsx(Ir, {}) }),
            e.jsx(se, { path: "/purchaser/:id", element: e.jsx(Qa, {}) }),
            e.jsx(se, { path: "/demand", element: e.jsx(cr, {}) }),
            e.jsx(se, { path: "/admin/stockists", element: ht(e.jsx(Pr, {})) }),
            e.jsx(se, {
              path: "/admin/purchasers",
              element: ht(e.jsx(Zr, {})),
            }),
            e.jsx(se, { path: "/instant-demand", element: ft(e.jsx(el, {})) }),
            e.jsx(se, {
              path: "/MedicalOwner/urgent-request",
              element: ft(e.jsx(tl, {})),
            }),
            e.jsx(se, {
              path: "/purchaser/urgent-requests",
              element: e.jsx(aa, {
                roles: ["purchaser"],
                children: e.jsx(sl, {}),
              }),
            }),
            e.jsx(se, {
              path: "/urgent-request-chat/:id",
              element: ft(e.jsx(al, {})),
            }),
            e.jsx(se, { path: "/medical-middle", element: e.jsx(Er, {}) }),
            e.jsx(se, { path: "/user-admin", element: ht(e.jsx($r, {})) }),
            e.jsx(se, { path: "/purchaserLogin", element: e.jsx(Lr, {}) }),
            e.jsx(se, { path: "/purchasermiddle", element: e.jsx(Rr, {}) }),
            e.jsx(se, { path: "/payment-pending", element: e.jsx(_r, {}) }),
            e.jsx(se, { path: "/privacy-policy", element: e.jsx(Cs, {}) }),
            e.jsx(se, { path: "/privacy-policy/*", element: e.jsx(Cs, {}) }),
            e.jsx(se, {
              path: "*",
              element: e.jsx(bt, { to: "/", replace: !0 }),
            }),
          ],
        }),
        e.jsx(Fr, {}),
        e.jsx(Jr, {}),
        e.jsx(Vr, {}),
        e.jsx(Kr, {}),
      ],
    });
Aa.createRoot(document.getElementById("root")).render(
  e.jsx(Ia, { children: e.jsx(il, {}) }),
);
