import React from "react";
import { createRoot } from "react-dom/client";
import BarGame from "./BarGame.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BarGame />
  </React.StrictMode>,
);
