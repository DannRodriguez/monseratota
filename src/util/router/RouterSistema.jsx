import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Dashboard from '../../components/dashboard/Dashboard';
import Sales from '../../components/sales/Sales';
import * as paths from './paths';

function RouterSistema() {
  return (
    <Routes>
        <Route
        path={paths.PATH_DASHBOARD}
        element={<Dashboard />}
      />
      
      <Route
      path={paths.PATH_SALES}
      element={<Sales />}
      />

      
    </Routes>
  );
}
export default RouterSistema;
