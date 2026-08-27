import { refreshAccessToken } from "./apiClient";

let refreshTimer = null;

export const startTokenRefresh = () => {
  stopTokenRefresh();

  refreshTimer = setInterval(async () => {
    try {
      await refreshAccessToken();

      console.log("Access token renovado automáticamente");
    } catch (error) {
      console.error("No se pudo renovar el token");
      stopTokenRefresh();
    }
  }, 50 * 1000);
};

export const stopTokenRefresh = () => {
  if (refreshTimer) {
    clearInterval(refreshTimer);
    refreshTimer = null;
  }
};
