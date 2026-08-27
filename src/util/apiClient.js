import axios from "axios";
import { store } from "../redux/store";
import { setCredentials, logout } from "../redux/auth/authSlice";

const apiClient = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

let refreshPromise = null;

export const refreshAccessToken = async () => {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = axios
    .post(
      "http://localhost:8080/auth/refresh",
      {},
      {
        withCredentials: true,
      },
    )
    .then((response) => {
      const data = response.data;

      store.dispatch(
        setCredentials({
          username: data.username,
          role: data.role.role,
          roleId: data.role.roles_id,
          token: data.token,
        }),
      );

      return data;
    })
    .catch((error) => {
      store.dispatch(logout());
      throw error;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
};

apiClient.interceptors.request.use(
  (config) => {
    if (config.skipAuth) {
      delete config.skipAuth;
      return config;
    }

    const state = store.getState();
    const token = state.auth?.token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!error.response) {
      return Promise.reject(error);
    }

    const status = error.response.status;

    if (
      status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/auth/refresh") &&
      !originalRequest.url.includes("/auth/login")
    ) {
      originalRequest._retry = true;

      try {
        const data = await refreshAccessToken();

        originalRequest.headers.Authorization = `Bearer ${data.token}`;

        return apiClient(originalRequest);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default apiClient;
