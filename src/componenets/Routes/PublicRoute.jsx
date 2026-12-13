import React from "react";
import { Navigate } from "react-router-dom";
import { getCookie } from "../utils/cookies";
import getHomeRouteForRole from "../utils/getHomeRouteForRole";

// Redirects an already-authenticated user away from public-only pages
// (Login/Signup) to the home route for THEIR role (not always /dashboard).
export default function PublicRoute({ children }) {
  const isAuthenticated = Boolean(
    getCookie("token") || localStorage.getItem("token")
  );
  if (isAuthenticated) {
    let role = null;
    let uid = null;
    try {
      const raw = localStorage.getItem("user");
      const parsed = raw ? JSON.parse(raw) : null;
      const user = parsed && parsed.user ? parsed.user : parsed;
      role = (user && user.role) || localStorage.getItem("role");
      uid = user && (user._id || user.id);
    } catch (e) {}
    // Unknown role -> keep the previous behaviour (/dashboard).
    const dest = role ? getHomeRouteForRole(role, uid) : "/dashboard";
    return <Navigate to={dest === "/" ? "/dashboard" : dest} replace />;
  }
  return children;
}
