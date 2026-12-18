import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Home,
  User,
  MapPin,
  Mail,
  Phone,
  Shield,
  Lock,
  UploadCloud,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { apiUrl } from "../config/api";
import { persistAuthState } from "../utils/authFlow";
import { setCookie, getCookie } from "../utils/cookies";
import Card from "../ui/Card";
import Input from "../ui/Input";
import PageHeader from "../ui/PageHeader";
import Btn from "../stockistComponents/Btn";

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    medicalName: "",
    ownerName: "",
    address: "",
    email: "",
    contactNo: "",
    drugLicenseNo: "",
    password: "",
    drugLicenseImage: null,
  });
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [errors, setErrors] = useState({});
  const [scrollTick, setScrollTick] = useState(0);

  const ERROR_ORDER = [
    "medicalName",
    "ownerName",
    "address",
    "email",
    "contactNo",
    "drugLicenseNo",
    "drugLicenseImage",
    "password",
  ];

  // Scroll to (and focus) the first field that has an error.
  useEffect(() => {
    if (!scrollTick) return;
    const key = ERROR_ORDER.find((k) => errors[k]);
    if (!key) {
      document
        .querySelector('[data-field="submit-error"]')
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const target =
      document.querySelector(`[data-field="${key}"]`) ||
      document.querySelector(`[name="${key}"]`);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    if (typeof target.focus === "function") target.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollTick]);

  const validate = () => {
    const e = {};
    const t = (v) => String(v || "").trim();
    if (t(form.medicalName).length < 2)
      e.medicalName = t(form.medicalName) ? "Store name is too short" : "Store name is required";
    if (t(form.ownerName).length < 2)
      e.ownerName = t(form.ownerName) ? "Owner name is too short" : "Owner name is required";
    if (t(form.address).length < 5)
      e.address = t(form.address) ? "Enter the complete address" : "Address is required";
    if (!t(form.email)) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t(form.email)))
      e.email = "Enter a valid email address";
    const phoneLen = t(form.contactNo).length;
    if (!phoneLen) e.contactNo = "Contact number is required";
    else if (phoneLen < 7 || phoneLen > 20)
      e.contactNo = "Enter a valid phone number (7-20 characters)";
    const lic = t(form.drugLicenseNo).length;
    if (!lic) e.drugLicenseNo = "Drug license number is required";
    else if (lic < 4) e.drugLicenseNo = "Enter a valid drug license number";
    if (!form.drugLicenseImage) e.drugLicenseImage = "Drug license image is required";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 8)
      e.password = "Password must be at least 8 characters";
    return e;
  };

  // Purely visual: build/revoke an object URL so the drug license image can
  // be previewed like Nebula's MedicalSignup picker, without touching the
  // underlying File object that gets appended to FormData on submit.
  useEffect(() => {
    if (!form.drugLicenseImage) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(form.drugLicenseImage);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [form.drugLicenseImage]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (message) setMessage("");
    if (name === "drugLicenseImage") {
      setForm((prev) => ({ ...prev, drugLicenseImage: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setForm((prev) => ({
        ...prev,
        drugLicenseImage: e.dataTransfer.files[0],
      }));
      setErrors((prev) => ({ ...prev, drugLicenseImage: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setMessage("");
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setScrollTick((n) => n + 1);
      return;
    }
    setIsLoading(true);
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value !== null && value !== undefined) formData.append(key, value);
    });
    try {
      const response = await fetch(apiUrl(`/api/auth/signup`), {
        method: "POST",
        body: formData,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const err = new Error(data.message || "Registration failed");
        err.body = data;
        throw err;
      }
      if (data.success) {
        setMessage("Registration successful! Choose a plan to activate your account.");
        // Keep the session so the plan/payment page can create an order.
        persistAuthState({
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          user: data.user,
          role: data.user?.role || "medical_owner",
        });
        // Persist pending user id so verification/approval flows can pick it up
        try {
          const id = data.user?._id || data.user?.id || null;
          if (id) localStorage.setItem("pendingUserId", String(id));
        } catch (e) {}
        setTimeout(() => navigate("/SubscriptionPlans"), 1200);
      } else {
        throw new Error("Invalid response format from server");
      }
    } catch (err) {
      const msg = String(err.message || "");
      const lower = msg.toLowerCase();
      const next = {};
      if (lower.includes("email") && lower.includes("already")) {
        next.email = "This email is already registered";
      } else if (lower.includes("license") && lower.includes("already")) {
        next.drugLicenseNo = "This drug license number is already registered";
      } else if (
        (lower.includes("phone") || lower.includes("contact")) &&
        lower.includes("already")
      ) {
        next.contactNo = "This contact number is already registered";
      }
      // Messages from a 400 validation response, e.g. "Password must be at least 8 characters".
      const list = Array.isArray(err.body?.errors) ? err.body.errors : [];
      for (const item of list) {
        const text = typeof item === "string" ? item : item?.message;
        if (/password/i.test(text || "")) next.password = text;
        else if (/email/i.test(text || "")) next.email = text;
      }
      if (Object.keys(next).length > 0) {
        setErrors((prev) => ({ ...prev, ...next }));
        setScrollTick((n) => n + 1);
      } else {
        setMessage(msg || "Registration failed. Please try again.");
        setScrollTick((n) => n + 1);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <PageHeader
        title="Create Account"
        subtitle="Register your medical store"
        role="medical"
      />

      <div className="max-w-md w-full mx-auto px-4 py-8">
        {/* Registration Form */}
        <Card padding="p-6" elevated className="rounded-4xl">
          <Input
            icon={Home}
            label="Medical Store Name"
            name="medicalName"
            placeholder="Enter store name"
            value={form.medicalName}
            onChange={handleChange}
            error={errors.medicalName}
            containerClassName="mb-4"
          />
          <Input
            icon={User}
            label="Owner Name"
            name="ownerName"
            placeholder="Enter owner's name"
            value={form.ownerName}
            onChange={handleChange}
            error={errors.ownerName}
            containerClassName="mb-4"
          />
          <Input
            icon={MapPin}
            label="Address"
            name="address"
            placeholder="Complete address"
            value={form.address}
            onChange={handleChange}
            error={errors.address}
            containerClassName="mb-4"
          />
          <Input
            icon={Mail}
            label="Email Address"
            name="email"
            type="email"
            placeholder="your@email.com"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            containerClassName="mb-4"
          />
          <Input
            icon={Phone}
            label="Contact Number"
            name="contactNo"
            type="tel"
            placeholder="Phone number"
            value={form.contactNo}
            onChange={handleChange}
            error={errors.contactNo}
            containerClassName="mb-4"
          />
          <Input
            icon={Shield}
            label="Drug License Number"
            name="drugLicenseNo"
            placeholder="License number"
            value={form.drugLicenseNo}
            onChange={handleChange}
            error={errors.drugLicenseNo}
            containerClassName="mb-4"
          />

          {/* Image Picker — mirrors Nebula's preview-with-checkmark-overlay pattern */}
          <div className="mb-4" data-field="drugLicenseImage">
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Drug License Image
            </label>
            <div
              className={`relative border-2 border-dashed rounded-2xl text-center transition-all overflow-hidden ${
                previewUrl
                  ? "border-slate-200"
                  : dragActive
                  ? "border-role-medical bg-orange-50"
                  : "border-slate-200 hover:border-role-medical/60"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                name="drugLicenseImage"
                type="file"
                accept="image/*"
                onChange={handleChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              {previewUrl ? (
                <div className="relative h-36">
                  <img
                    src={previewUrl}
                    alt="Drug license preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center gap-1">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    <span className="text-sm font-bold text-emerald-600">
                      License Selected
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center bg-slate-50 py-8 px-4">
                  <UploadCloud className="w-9 h-9 text-slate-400 mb-2" />
                  <p className="text-sm text-slate-500">
                    <span className="font-medium text-role-medical">
                      Tap to upload
                    </span>{" "}
                    or drag and drop
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    PNG, JPG, GIF up to 10MB
                  </p>
                </div>
              )}
            </div>
            {errors.drugLicenseImage && (
              <p className="mt-1 text-xs text-red-500">{errors.drugLicenseImage}</p>
            )}
          </div>

          <Input
            icon={Lock}
            label="Password"
            name="password"
            type="password"
            placeholder="Create password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            containerClassName="mb-5"
          />

          <Btn
            type="button"
            variant="medical"
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full py-3.5 disabled:opacity-60 disabled:hover:scale-100 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating Account...
              </>
            ) : (
              "Create Account"
            )}
          </Btn>

          {message && (
            <div
              data-field="submit-error"
              className={`mt-4 flex items-center gap-2 p-4 rounded-xl ${
                message.includes("successful")
                  ? "bg-green-50 border border-green-200"
                  : "bg-red-50 border border-red-200"
              }`}
            >
              {message.includes("successful") ? (
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
              )}
              <span
                className={`text-sm font-medium ${
                  message.includes("successful")
                    ? "text-green-700"
                    : "text-red-700"
                }`}
              >
                {message}
              </span>
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="font-semibold text-role-medical hover:brightness-90 transition-colors"
              >
                Sign in
              </button>
            </p>
          </div>
        </Card>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-xs text-slate-500">
            By registering, you agree to our{" "}
            <a
              href="#"
              className="text-role-medical hover:brightness-90 font-medium"
            >
              Terms of Service
            </a>{" "}
            and{" "}
            <Link
              to="/privacy-policy"
              className="text-role-medical hover:brightness-90 font-medium"
            >
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
