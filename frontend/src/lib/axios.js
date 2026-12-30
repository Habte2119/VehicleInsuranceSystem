import axios from "axios";
//frontend send HTTP requests to the backend.
const api = axios.create({ //creates a customized Axios instance.
  //reuse api in other files instead of configuring Axios every time.
  baseURL: import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:3000/api" : "/api"),
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",//The data I am sending is in JSON format.
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const resolveAssetUrl = (url) => {
  if (!url) return "";
  if (/^(https?:|data:|blob:)/i.test(url)) return url;
  const normalizedPath = url.startsWith("/") ? url : `/${url}`;
  const baseUrl = api.defaults.baseURL || "";
  const origin = baseUrl.replace(/\/api\/?$/, "");
  return `${origin}${normalizedPath}`;
};

export default api;
