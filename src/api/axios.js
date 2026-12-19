import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 25000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) config.headers.Authorization = `Bearer ${token}`;

  // Let the browser set the multipart boundary for file uploads.
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  }

  return config;
});

// Shop Wi-Fi and mobile data drop out for a second at a time. A failed READ is
// retried a couple of times. Writes (sales, payments) are NEVER retried here:
// the POS handles those explicitly with idempotency keys.
const RETRYABLE_STATUS = new Set([502, 503, 504]);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    const status = error.response?.status;
    const isRead = config?.method === "get";

    if (config && isRead && (!error.response || RETRYABLE_STATUS.has(status)) && (config.__retries || 0) < 2) {
      config.__retries = (config.__retries || 0) + 1;
      await wait(500 * 2 ** (config.__retries - 1));

      return api(config);
    }

    return handleError(error);
  }
);

function handleError(error) {
    const status = error.response?.status;
    const code = error.response?.data?.code;

    if (status === 401) {
      localStorage.removeItem("accessToken");
      window.dispatchEvent(new Event("auth:expired"));
    }

    // An admin just approved/suspended this business, or the plan changed.
    // Tell the app to reload what it knows.
    if (code === "BUSINESS_NOT_APPROVED") {
      window.dispatchEvent(new Event("business:approval-changed"));
    }

    if (code === "PLAN_UPGRADE_REQUIRED" || code === "PLAN_LIMIT_REACHED") {
      window.dispatchEvent(new CustomEvent("plan:blocked", { detail: error.response.data }));
    }

    return Promise.reject(error);
}

export default api;
