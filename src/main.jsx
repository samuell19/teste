import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import Pedido from "./Pedido.jsx";
import "./styles.css";

const Page = location.pathname.replace(/\/$/, "") === "/pedido" ? Pedido : App;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Page />
  </React.StrictMode>,
);
