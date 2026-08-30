import axios from "axios";

// Relative path: works with the Vite dev proxy and with nginx serving the
// built frontend + reverse-proxying /api on the same production origin.
const baseURL = import.meta.env.VITE_API_BASE_URL || "/api";

export function getCookie(name) {
  const match = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return match ? decodeURIComponent(match[1]) : null;
}

const apiClient = axios.create({
  baseURL,
  withCredentials: true, // send the HttpOnly access_token cookie
});

// Double-submit CSRF pattern: echo the non-HttpOnly csrf_token cookie back
// as a header on every state-changing request. The backend rejects the
// request if the header is missing or does not match the cookie.
apiClient.interceptors.request.use((config) => {
  const method = (config.method || "get").toLowerCase();
  if (["post", "put", "patch", "delete"].includes(method)) {
    const csrfToken = getCookie("csrf_token");
    if (csrfToken) {
      config.headers["X-CSRF-Token"] = csrfToken;
    }
  }
  return config;
});

export default apiClient;
