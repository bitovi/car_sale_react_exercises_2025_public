import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./shared";
import { BrowserRouter } from "react-router";
import { worker } from "./mocks/browser";
import "./index.css";
import "./main.scss";

worker.start();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
