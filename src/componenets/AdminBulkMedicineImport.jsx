import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Store,
  Building2,
  FileSpreadsheet,
  Search,
  Plus,
  UploadCloud,
  Download,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  RotateCcw,
  History,
  X,
} from "lucide-react";
import PageHeader from "./ui/PageHeader";
import Card from "./ui/Card";
import Input from "./ui/Input";
import Btn from "./stockistComponents/Btn";
import { fetchJson, uploadForm, downloadFile } from "./config/api";

const BASE = "/api/admin/medicine-import";
const MAX_BYTES = 15 * 1024 * 1024;
const ACCEPT = ".xlsx,.xls,.csv";

const useDebounced = (value, ms = 300) => {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
};

const StepTitle = ({ n, icon: Icon, title, done, active }) => (
  <div className="flex items-center gap-3 mb-4">
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-colors ${
        done
          ? "bg-emerald-500 text-white"
          : active
            ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white"
            : "bg-slate-200 text-slate-500"
      }`}
    >
      {done ? <CheckCircle2 size={18} /> : n}
    </div>
    <Icon size={18} className="text-slate-500" />
    <h3 className="text-base font-semibold text-slate-800">{title}</h3>
  </div>
);

const Stat = ({ label, value, tone = "slate" }) => {
  const tones = {
    slate: "bg-slate-50 text-slate-800",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-700",
    blue: "bg-blue-50 text-blue-700",
  };
  return (
    <div className={`rounded-xl p-3 text-center ${tones[tone]}`}>
      <div className="text-xl font-bold">{Number(value || 0).toLocaleString()}</div>
      <div className="text-xs font-medium opacity-80">{label}</div>
    </div>
  );
};

const errMsg = (e) => e?.body?.message || e?.message || "Something went wrong";

export default function AdminBulkMedicineImport() {
  // Step 1
  const [stockistQuery, setStockistQuery] = useState("");
  const debouncedStockistQuery = useDebounced(stockistQuery);
  const [stockists, setStockists] = useState([]);
  const [stockistsLoading, setStockistsLoading] = useState(false);
  const [stockist, setStockist] = useState(null);
  // Step 2
  const [companyQuery, setCompanyQuery] = useState("");
  const [companies, setCompanies] = useState([]);
  const [companiesLoading, setCompaniesLoading] = useState(false);
  const [company, setCompany] = useState(null);
  const [newCompany, setNewCompany] = useState("");
  const [creatingCompany, setCreatingCompany] = useState(false);
  // Step 3/4
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [preview, setPreview] = useState(null);
  // Step 5/6
  const [importId, setImportId] = useState(null);
  const [job, setJob] = useState(null);
  const [starting, setStarting] = useState(false);
  // misc
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);
  const fileInput = useRef(null);
  const previewRef = useRef(null);

  const running = job?.status === "running";
  const finished = job && ["completed", "completed_with_errors", "failed"].includes(job.status);
  const polling = !!importId && !!job && !finished;

  const loadHistory = useCallback(async () => {
    try {
      const res = await fetchJson(`${BASE}?limit=10`);
      setHistory(res?.data || []);
    } catch {
      /* history is non-critical */
    }
  }, []);
  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  // Step 1: searchable stockist list (server-side search, debounced)
  useEffect(() => {
    let alive = true;
    setStockistsLoading(true);
    fetchJson(`${BASE}/stockists?limit=30&q=${encodeURIComponent(debouncedStockistQuery)}`)
      .then((res) => alive && setStockists(res?.data || []))
      .catch((e) => alive && setError(errMsg(e)))
      .finally(() => alive && setStockistsLoading(false));
    return () => {
      alive = false;
    };
  }, [debouncedStockistQuery]);

  // Step 2: companies of the selected stockist
  const debouncedCompanyQuery = useDebounced(companyQuery);
  useEffect(() => {
    if (!stockist) return;
    let alive = true;
    setCompaniesLoading(true);
    fetchJson(
      `${BASE}/stockists/${stockist._id}/companies?q=${encodeURIComponent(debouncedCompanyQuery)}`,
    )
      .then((res) => alive && setCompanies(res?.data || []))
      .catch((e) => alive && setError(errMsg(e)))
      .finally(() => alive && setCompaniesLoading(false));
    return () => {
      alive = false;
    };
  }, [stockist, debouncedCompanyQuery]);

  const resetFromUpload = () => {
    setFile(null);
    setPreview(null);
    setImportId(null);
    setJob(null);
  };

  const pickStockist = (s) => {
    // Changing stockist invalidates everything downstream.
    setStockist(s);
    setCompany(null);
    setCompanies([]);
    setCompanyQuery("");
    setNewCompany("");
    resetFromUpload();
    setError("");
  };

  const pickCompany = (c) => {
    setCompany(c);
    resetFromUpload();
    setError("");
  };

  const createCompany = async () => {
    if (!stockist || newCompany.trim().length < 2) return;
    setCreatingCompany(true);
    setError("");
    try {
      const res = await fetchJson(`${BASE}/stockists/${stockist._id}/companies`, {
        method: "POST",
        body: JSON.stringify({ name: newCompany.trim() }),
      });
      setNewCompany("");
      setCompanies((prev) =>
        prev.some((c) => c._id === res.data._id) ? prev : [res.data, ...prev],
      );
      pickCompany(res.data);
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setCreatingCompany(false);
    }
  };

  const acceptFile = (f) => {
    setError("");
    if (!f) return;
    if (!/\.(xlsx|xls|csv)$/i.test(f.name)) {
      setError("Unsupported file type. Please choose an .xlsx, .xls or .csv file.");
      return;
    }
    if (f.size > MAX_BYTES) {
      setError("File is too large. The limit is 15 MB.");
      return;
    }
    setFile(f);
    setPreview(null);
    setImportId(null);
    setJob(null);
  };

  const runPreview = async () => {
    if (!file || !stockist || !company) return;
    setPreviewing(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("stockistId", stockist._id);
      fd.append("companyId", company._id);
      fd.append("file", file);
      const res = await uploadForm(`${BASE}/upload`, fd);
      setPreview(res.data);
      setImportId(res.data.importId);
      setTimeout(() => previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch (e) {
      setPreview(null);
      setError(errMsg(e));
    } finally {
      setPreviewing(false);
    }
  };

  const startImport = async () => {
    if (!importId) return;
    setStarting(true);
    setError("");
    try {
      await fetchJson(`${BASE}/${importId}/start`, { method: "POST" });
      setJob({ status: "running", progress: { percent: 0 }, result: {} });
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setStarting(false);
    }
  };

  const retryImport = async () => {
    setError("");
    try {
      await fetchJson(`${BASE}/${importId}/retry`, { method: "POST" });
      setJob((j) => ({ ...j, status: "running" }));
    } catch (e) {
      setError(errMsg(e));
    }
  };

  // Step 5: poll progress while running
  useEffect(() => {
    if (!polling) return undefined;
    let alive = true;
    const tick = async () => {
      try {
        const res = await fetchJson(`${BASE}/${importId}`);
        if (!alive) return;
        setJob(res.data);
        if (["completed", "completed_with_errors", "failed"].includes(res.data.status)) {
          loadHistory();
        }
      } catch (e) {
        if (alive) setError(errMsg(e));
      }
    };
    tick();
    const t = setInterval(tick, 1500);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, [polling, importId, loadHistory]);

  const downloadErrors = (id, label) =>
    downloadFile(`${BASE}/${id}/errors.csv`, `import-errors-${label || id}.csv`).catch((e) =>
      setError(errMsg(e)),
    );

  // Start (or retry) a job that was previewed/failed earlier, e.g. after a page refresh.
  const resumeFromHistory = async (h) => {
    setError("");
    try {
      await fetchJson(`${BASE}/${h.importId}/${h.status === "failed" ? "retry" : "start"}`, { method: "POST" });
      setImportId(h.importId);
      setPreview(null);
      setJob({ status: "running", progress: { percent: 0 }, result: {}, stockist: h.stockist, company: h.company });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setError(errMsg(e));
    }
  };

  const startOver = () => {
    resetFromUpload();
    setError("");
  };

  const s = preview?.summary;
  const r = job?.result || {};
  const canImport = preview && s?.validRecords > 0 && !job;

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <PageHeader
        title="Bulk Medicine Import"
        subtitle="Import medicines from Excel for a stockist's company"
        role="slate"
        showBack
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertTriangle size={18} className="shrink-0 mt-0.5" />
            <span className="flex-1">{error}</span>
            <button onClick={() => setError("")} aria-label="Dismiss">
              <X size={16} />
            </button>
          </div>
        )}

        {/* Step 1 */}
        <Card>
          <StepTitle n={1} icon={Store} title="Select Stockist" done={!!stockist} active={!stockist} />
          {stockist ? (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-3">
              <div className="min-w-0">
                <div className="font-semibold text-slate-800 truncate">{stockist.name}</div>
                <div className="text-xs text-slate-500 truncate">
                  {stockist.phone || "No mobile"} · ID: {stockist.licenseNumber || String(stockist._id).slice(-8)}
                </div>
              </div>
              <button
                className="text-xs font-bold text-blue-600 hover:text-blue-700 shrink-0 disabled:opacity-40"
                onClick={() => pickStockist(null)}
                disabled={running}
              >
                Change
              </button>
            </div>
          ) : (
            <>
              <Input
                icon={Search}
                placeholder="Search by name, mobile, email or license no."
                value={stockistQuery}
                onChange={(e) => setStockistQuery(e.target.value)}
              />
              <div className="mt-3 max-h-64 overflow-y-auto space-y-2">
                {stockistsLoading && (
                  <div className="flex justify-center py-4 text-slate-400">
                    <Loader2 className="animate-spin" size={20} />
                  </div>
                )}
                {!stockistsLoading && stockists.length === 0 && (
                  <p className="text-sm text-slate-500 text-center py-4">No stockists found.</p>
                )}
                {stockists.map((st) => (
                  <button
                    key={st._id}
                    type="button"
                    onClick={() => pickStockist(st)}
                    className="w-full text-left rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 p-3 transition-colors"
                  >
                    <div className="font-semibold text-sm text-slate-800">{st.name}</div>
                    <div className="text-xs text-slate-500">
                      {st.phone || "No mobile"} · ID: {st.licenseNumber || String(st._id).slice(-8)}
                      {st.address?.city ? ` · ${st.address.city}` : ""}
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </Card>

        {/* Step 2 */}
        {stockist && (
          <Card>
            <StepTitle n={2} icon={Building2} title="Select Company" done={!!company} active={!company} />
            {company ? (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-3">
                <div className="font-semibold text-slate-800 truncate">{company.name}</div>
                <button
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 shrink-0 disabled:opacity-40"
                  onClick={() => pickCompany(null)}
                  disabled={running}
                >
                  Change
                </button>
              </div>
            ) : (
              <>
                <Input
                  icon={Search}
                  placeholder="Search all companies"
                  value={companyQuery}
                  onChange={(e) => setCompanyQuery(e.target.value)}
                />
                <div className="mt-3 max-h-56 overflow-y-auto space-y-2">
                  {companiesLoading && (
                    <div className="flex justify-center py-4 text-slate-400">
                      <Loader2 className="animate-spin" size={20} />
                    </div>
                  )}
                  {!companiesLoading && companies.length === 0 && (
                    <p className="text-sm text-slate-500 text-center py-3">
                      No companies found. Create one below.
                    </p>
                  )}
                  {companies.map((c) => (
                    <button
                      key={c._id}
                      type="button"
                      onClick={() => pickCompany(c)}
                      className="w-full text-left rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 p-3 text-sm font-semibold text-slate-800 transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="truncate">{c.name}</span>
                      <span
                        className={`text-[10px] font-bold uppercase shrink-0 px-2 py-0.5 rounded-full ${
                          c.linked === false ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {c.linked === false ? "Will be linked" : "Linked"}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-600 mb-2">
                    Company not listed? Create it (or link an existing one by name)
                  </p>
                  <div className="flex gap-2">
                    <Input
                      containerClassName="flex-1"
                      placeholder="New company name"
                      value={newCompany}
                      onChange={(e) => setNewCompany(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && createCompany()}
                    />
                    <Btn
                      variant="primary"
                      type="button"
                      onClick={createCompany}
                      disabled={creatingCompany || newCompany.trim().length < 2}
                      className="shrink-0 disabled:opacity-50"
                    >
                      {creatingCompany ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
                      Add
                    </Btn>
                  </div>
                </div>
              </>
            )}
          </Card>
        )}

        {/* Step 3 */}
        {stockist && company && (
          <Card>
            <StepTitle n={3} icon={FileSpreadsheet} title="Upload Excel" done={!!file} active={!file} />
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                if (!running) acceptFile(e.dataTransfer.files?.[0]);
              }}
              onClick={() => !running && fileInput.current?.click()}
              className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-200 ${
                dragOver
                  ? "border-blue-500 bg-blue-50 scale-[1.01]"
                  : "border-slate-300 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/40"
              }`}
            >
              <UploadCloud className="mx-auto mb-2 text-blue-500" size={36} />
              {file ? (
                <>
                  <p className="font-semibold text-slate-800">{file.name}</p>
                  <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB · click to replace</p>
                </>
              ) : (
                <>
                  <p className="font-semibold text-slate-700">Drag &amp; drop your file here</p>
                  <p className="text-xs text-slate-500">or click to browse · XLSX, XLS, CSV · max 15 MB</p>
                </>
              )}
              <input
                ref={fileInput}
                type="file"
                accept={ACCEPT}
                className="hidden"
                onChange={(e) => {
                  acceptFile(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </div>
            <div className="flex flex-wrap gap-3 mt-4">
              <Btn type="button" onClick={() => downloadFile(`${BASE}/template?format=xlsx`, "medicine-import-template.xlsx").catch((e) => setError(errMsg(e)))}>
                <Download size={16} /> Template (.xlsx)
              </Btn>
              <Btn type="button" onClick={() => downloadFile(`${BASE}/template?format=csv`, "medicine-import-template.csv").catch((e) => setError(errMsg(e)))}>
                <Download size={16} /> Template (.csv)
              </Btn>
              <Btn
                variant="primary"
                type="button"
                onClick={runPreview}
                disabled={!file || previewing || running}
                className="ml-auto disabled:opacity-50"
              >
                {previewing ? <Loader2 size={16} className="animate-spin" /> : null}
                {previewing ? "Validating…" : "Validate & Preview"}
              </Btn>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              Columns: <b>Medicine Name*</b>, Generic Name, Manufacturer, Category, Price. Only the name is required.
            </p>
          </Card>
        )}

        {/* Step 4 */}
        {preview && (
          <Card ref={previewRef}>
            <StepTitle n={4} icon={FileSpreadsheet} title="Preview" done={!!job} active={!job} />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Stat label="Total rows" value={s.totalRows} />
              <Stat label="Valid records" value={s.validRecords} tone="green" />
              <Stat label="Duplicates" value={s.duplicateRecords} tone="amber" />
              <Stat label="Invalid" value={s.invalidRecords} tone="red" />
            </div>
            {!job && (
              <Btn
                variant="success"
                type="button"
                onClick={startImport}
                disabled={!canImport || starting}
                className="w-full mt-4 py-3.5 text-base disabled:opacity-50"
              >
                {starting ? <Loader2 size={18} className="animate-spin" /> : <CheckCircle2 size={18} />}
                Import {s.validRecords.toLocaleString()} medicines
              </Btn>
            )}
            <p className="text-xs text-slate-500 mt-3">
              {s.willCreate.toLocaleString()} new · {s.willLinkExisting.toLocaleString()} existing medicines will be
              added to this stockist · {s.alreadyInInventory.toLocaleString()} already in this stockist&apos;s
              inventory · {s.duplicatesInFile.toLocaleString()} repeated inside the file.
            </p>

            {preview.notice && (
              <p className="mt-3 rounded-xl bg-blue-50 border border-blue-200 p-3 text-xs text-blue-800">
                {preview.notice}
              </p>
            )}

            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                  <tr>
                    {["Row", "Medicine", "Generic", "Manufacturer", "Category", "Price"].map((h) => (
                      <th key={h} className="px-3 py-2 text-left font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {preview.records.map((m) => (
                    <tr key={m.row}>
                      <td className="px-3 py-2 text-slate-400">{m.row}</td>
                      <td className="px-3 py-2 font-medium text-slate-800">{m.name}</td>
                      <td className="px-3 py-2 text-slate-600">{m.genericName || "—"}</td>
                      <td className="px-3 py-2 text-slate-600">{m.manufacturer || "—"}</td>
                      <td className="px-3 py-2 text-slate-600">{m.category || "—"}</td>
                      <td className="px-3 py-2 text-slate-600">{m.price ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-400 mt-2">Showing the first {preview.records.length} valid records.</p>

            {preview.errors?.length > 0 && (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-amber-800">
                    {s.invalidRecords + s.duplicatesInFile} row(s) will be skipped
                  </span>
                  <button
                    className="text-xs font-bold text-amber-800 underline"
                    onClick={() => downloadErrors(importId)}
                  >
                    Download error report
                  </button>
                </div>
                <ul className="text-xs text-amber-900 space-y-1 max-h-32 overflow-y-auto">
                  {preview.errors.slice(0, 10).map((e, i) => (
                    <li key={i}>
                      Row {e.row}: {e.message}
                      {e.name ? ` (${e.name})` : ""}
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </Card>
        )}

        {/* Step 5/6 */}
        {job && (
          <Card>
            <StepTitle
              n={finished ? 6 : 5}
              icon={finished ? CheckCircle2 : Loader2}
              title={finished ? "Result" : "Importing…"}
              done={finished && job.status !== "failed"}
              active={!finished}
            />
            <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  job.status === "failed" ? "bg-red-500" : "bg-gradient-to-r from-blue-500 to-emerald-500"
                }`}
                style={{ width: `${job.progress?.percent ?? 0}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-500 mt-1 mb-4">
              <span>{job.progress?.percent ?? 0}%</span>
              <span>
                {(job.progress?.processedRows ?? 0).toLocaleString()} /{" "}
                {(job.progress?.totalToProcess ?? 0).toLocaleString()} rows
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Stat label="Imported" value={r.imported} tone="green" />
              <Stat label="Newly created" value={r.created} tone="blue" />
              <Stat label="Duplicates skipped" value={r.duplicatesSkipped} tone="amber" />
              <Stat label="Failed" value={r.failed} tone="red" />
            </div>

            {job.status === "failed" && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                The import stopped: {job.failureReason || "unknown error"}. Progress is saved — retrying continues
                where it stopped without creating duplicates.
              </div>
            )}
            {finished && (
              <div className="mt-5 flex flex-wrap gap-3 justify-end">
                {job.status === "failed" && (
                  <Btn type="button" variant="primary" onClick={retryImport}>
                    <RotateCcw size={16} /> Retry
                  </Btn>
                )}
                {(job.errorCount > 0 || r.failed > 0 || r.duplicatesSkipped > 0) && (
                  <Btn type="button" onClick={() => downloadErrors(importId)}>
                    <Download size={16} /> Error report
                  </Btn>
                )}
                {job.status !== "failed" && (
                  <Btn type="button" variant="primary" onClick={startOver}>
                    Import another file
                  </Btn>
                )}
              </div>
            )}
          </Card>
        )}

        {/* History */}
        <Card>
          <div className="flex items-center gap-3 mb-3">
            <History size={18} className="text-slate-500" />
            <h3 className="text-base font-semibold text-slate-800">Import history</h3>
            <button className="ml-auto text-xs font-bold text-blue-600" onClick={loadHistory}>
              Refresh
            </button>
          </div>
          {history.length === 0 ? (
            <p className="text-sm text-slate-500">No imports yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="text-xs uppercase text-slate-500">
                  <tr>
                    {["Date", "Stockist / Company", "File", "Imported", "Skipped", "Failed", "Status", ""].map((h) => (
                      <th key={h} className="px-2 py-2 text-left font-semibold whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.map((h) => (
                    <tr key={h.importId}>
                      <td className="px-2 py-2 whitespace-nowrap text-slate-500">
                        {h.createdAt ? new Date(h.createdAt).toLocaleString() : "—"}
                      </td>
                      <td className="px-2 py-2">
                        <div className="font-medium text-slate-800">{h.stockist?.name}</div>
                        <div className="text-xs text-slate-500">{h.company?.name}</div>
                      </td>
                      <td className="px-2 py-2 text-slate-600 max-w-[140px] truncate">{h.fileName}</td>
                      <td className="px-2 py-2 text-emerald-700 font-semibold">{h.result?.imported ?? 0}</td>
                      <td className="px-2 py-2 text-amber-700">{h.result?.duplicatesSkipped ?? 0}</td>
                      <td className="px-2 py-2 text-red-700">{h.result?.failed ?? 0}</td>
                      <td className="px-2 py-2 whitespace-nowrap text-xs">{String(h.status).replace(/_/g, " ")}</td>
                      <td className="px-2 py-2">
                        {(h.status === "previewed" || h.status === "failed") && (
                          <button
                            className="text-xs font-bold text-emerald-700 underline mr-2"
                            onClick={() => resumeFromHistory(h)}
                          >
                            {h.status === "failed" ? "Retry" : "Import"}
                          </button>
                        )}
                        {h.errorCount > 0 && (
                          <button
                            className="text-xs font-bold text-blue-600 underline"
                            onClick={() => downloadErrors(h.importId)}
                          >
                            Errors
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
