import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// @ts-ignore - CSS imports are handled by the build toolchain
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
