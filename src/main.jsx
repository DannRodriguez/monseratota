import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { BrowserRouter } from "react-router-dom";
import { store, persistor } from "./redux/store";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./index.css";
import AuthScreen from "./components/authScreen/AuthScreen.jsx";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
           <App />
        </BrowserRouter>
      </PersistGate>
    </Provider>
  </StrictMode>
);