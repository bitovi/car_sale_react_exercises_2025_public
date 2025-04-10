import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./shared";
import { BrowserRouter } from "react-router";
import { server } from "./mocks/server";
import "./index.css";
import "./main.scss";

server.listen();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
