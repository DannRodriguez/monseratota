import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';

import AuthScreen from './components/authScreen/AuthScreen';
import AuthenticatedComponent from './AuthenticatedComponent';
import RouterSistema from './util/router/RouterSistema'; // <--- Importa tu RouterSistema aquí
import * as paths from '../src/util/router/paths';

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Ruta pública */}
        <Route path={paths.PATH_LOGIN} element={<AuthScreen />} />

        {/* Rutas protegidas agrupadas */}
        <Route element={<AuthenticatedComponent />}>
          {/* Aquí cargamos todas las rutas internas de golpe usando /* */}
          <Route path="/*" element={<RouterSistema />} />
        </Route>

        {/* Ruta por defecto para URLs no encontradas */}
        <Route path="*" element={<Navigate to={paths.PATH_LOGIN} replace />} />
      </Routes>
    </div>
  );
}

export default App;