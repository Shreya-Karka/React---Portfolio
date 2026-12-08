import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css"; // global tokens + base styles first, so component modules can override them
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
