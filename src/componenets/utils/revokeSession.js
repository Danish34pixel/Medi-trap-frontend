import { apiUrl } from "../config/api";

// Ends the server session. Resolves false only when the server may still
// consider it active (network failure or server error).
export async function revokeServerSession({ accessToken, refreshToken }) {
  if (!accessToken && !refreshToken) return true;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(apiUrl("/api/auth/logout"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
      body: JSON.stringify(refreshToken ? { refreshToken } : {}),
      keepalive: true, // survives the tab being closed
      signal: controller.signal,
    });
    // 401: neither token is usable any more.
    return res.ok || res.status === 401;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
