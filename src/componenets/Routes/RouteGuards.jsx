import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getCookie } from "../utils/cookies";

// Client-side route guards. These are a UX layer only — the backend
// (authenticate / isAdmin middleware in monster) is still the real gate and
// rejects unauthorized API calls regardless of what the UI renders.

const readStoredUser = () => {
  try {
    const raw = localStorage.getItem("user");
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && parsed.user ? parsed.user : parsed;
  } catch (e) {
    return null;
  }
};

const hasToken = () =>
  Boolean(getCookie("token") || localStorage.getItem("token"));

const normalizeRole = (role) =>
  String(role || "")
    .toLowerCase()
    .trim();

export const getStoredRole = () => {
  const user = readStoredUser();
  return normalizeRole((user && user.role) || localStorage.getItem("role"));
};

// Requires a session token; otherwise sends the visitor to the role selector
// (the same entry point Nebula uses when there is no session).
export function RequireAuth({ children }) {
  const location = useLocation();
  if (!hasToken()) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }
  return children;
}

// Requires a session AND one of the given roles (compared case-insensitively
// against the role the backend returned at login).
export function RequireRole({ roles, children }) {
  const location = useLocation();
  if (!hasToken()) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }
  const allowed = roles.map(normalizeRole);
  if (!allowed.includes(getStoredRole())) {
    return <Navigate to="/" replace />;
  }
  return children;
}
