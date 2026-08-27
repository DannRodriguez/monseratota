import React from "react";
import { Button, message } from "antd";
import { useDispatch } from "react-redux";

import apiClient from "../../util/apiClient";
import { logout } from "../../redux/auth/authSlice";
import { stopTokenRefresh } from "../../util/tokenRefresh";

const LogoutButton = () => {

  const dispatch = useDispatch();
  const [messageApi, contextHolder] = message.useMessage();

  const handleLogout = async () => {

    try {

      await apiClient.post("/auth/logout");

      messageApi.success("Sesión cerrada correctamente");

    } catch (error) {

      console.error("Error al cerrar sesión:", error);

    } finally {

      stopTokenRefresh();

      dispatch(logout());
    }
  };

  return (
    <>
      {contextHolder}

      <Button
        type="primary"
        onClick={handleLogout}
      >
        Cerrar Sesión
      </Button>
    </>
  );
};

export default LogoutButton;