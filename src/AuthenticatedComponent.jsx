import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import * as paths from '../src/util/router/paths';

const AuthenticatedComponent = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  if (!isAuthenticated) {
    // Redirige al login si no está autenticado
    return <Navigate to={paths.PATH_LOGIN} replace />;
  }

  // Renderiza las rutas hijas definidas en App.jsx
  return <Outlet />;
};

export default AuthenticatedComponent;