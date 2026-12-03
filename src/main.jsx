import React from "react";
import { createRoot } from "react-dom/client";
import Pedido from "./Pedido.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Pedido />
  </React.StrictMode>,
);
