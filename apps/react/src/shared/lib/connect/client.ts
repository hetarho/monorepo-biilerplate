import { createConnectTransport } from "@connectrpc/connect-web";

const API_GATEWAY_URL =
  import.meta.env.VITE_API_GATEWAY_URL || "http://localhost:3001";

export const transport = createConnectTransport({
  baseUrl: API_GATEWAY_URL,
  fetch: (input, init) => fetch(input, { ...init, credentials: "include" }),
});
