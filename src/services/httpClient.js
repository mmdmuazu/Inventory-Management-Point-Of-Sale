const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";
const DEFAULT_TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT_MS || 15000);
const DEFAULT_RETRY_COUNT = Number(import.meta.env.VITE_API_RETRY_COUNT || 2);
const DEFAULT_RETRY_DELAY_MS = Number(
  import.meta.env.VITE_API_RETRY_DELAY_MS || 500,

);

const buildUrl = (endpoint) => {
  if (!endpoint.startsWith("/")) {
    endpoint = `/${endpoint}`;
  }
  return `${API_BASE_URL}${endpoint}`;
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const parseResponse = async (response) => {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return response.json();
  }
  if (response.status === 204) {
    return null;
  }
  return response.text();
};

const createTimeoutSignal = (timeoutMs) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return { signal: controller.signal, clear: () => clearTimeout(timer) };
};

const shouldRetry = (error, response, attempt, maxAttempts) => {
  if (attempt >= maxAttempts) {
    return false;
  }

  if (error && error.name === "AbortError") {
    return true;
  }

  if (!response) {
    return true;
  }

  return response.status >= 500 && response.status < 600;
};

const request = async (endpoint, options = {}) => {
  const url = buildUrl(endpoint);
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const token = localStorage.getItem("token");
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  let attempt = 0;
  let lastError;
  let response = null;

  while (attempt <= DEFAULT_RETRY_COUNT) {
    const { signal, clear } = createTimeoutSignal(DEFAULT_TIMEOUT);
    try {
      const fetchOptions = {
        ...config,
        signal,
      };
      response = await fetch(url, fetchOptions);

      if (!response.ok) {
        const errorPayload = await parseResponse(response).catch(() => ({}));
        const message =
          errorPayload?.message ||
          `Request failed with status ${response.status}`;
        const error = new Error(message);
        error.status = response.status;
        throw error;
      }

      return await parseResponse(response);
    } catch (error) {
      lastError = error;
      clear();
      const retry = shouldRetry(error, response, attempt, DEFAULT_RETRY_COUNT);
      if (!retry) {
        throw error;
      }
      attempt += 1;
      await sleep(DEFAULT_RETRY_DELAY_MS * attempt);
    }
  }

  throw lastError;
};

export default {
  request,
};
