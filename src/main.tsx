import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./shared";
import { BrowserRouter } from "react-router";
import { worker } from "./mocks/browser";

worker
  .start({
    onUnhandledRequest: "bypass",
  })
  .then(() =>
    createRoot(document.getElementById("root")!).render(
      <StrictMode>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </StrictMode>
    )
  );
