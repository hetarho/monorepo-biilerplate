import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Home } from "./pages";
import { TransportProvider } from "@connectrpc/connect-query";
import { transport } from "@/shared";
import { TanstackQueryProvider } from "./app/providers/TanstackQueryProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TanstackQueryProvider>
      <TransportProvider transport={transport}>
        <Home />
      </TransportProvider>
    </TanstackQueryProvider>
  </StrictMode>
);
