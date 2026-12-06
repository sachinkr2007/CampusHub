// ==========================================
// Centralized API Configuration for CampusHub
// ==========================================
// Supports local development and production deployments (Vercel, Render, Netlify, etc.)

const rawApiUrl =
  (import.meta.env.VITE_API_URL || "").trim() || "http://localhost:5000/api";

const trimmedApiUrl = rawApiUrl.replace(/\/+$/, "");

// Ensure API_BASE_URL always includes the /api prefix even if VITE_API_URL
// was configured as only the backend origin (e.g. https://app.onrender.com).
export const API_BASE_URL = trimmedApiUrl.endsWith("/api")
  ? trimmedApiUrl
  : `${trimmedApiUrl}/api`;

/**
 * Safely parse a Fetch API response as JSON, throwing a clear error if the
 * server returned HTML or non-JSON content (e.g. 404/502 error pages).
 */
export async function parseJsonResponse(response) {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    throw new Error(
      `Server returned an invalid response (HTTP ${response.status}). Please verify the backend API URL and try again.`
    );
  }
}

export default API_BASE_URL;
