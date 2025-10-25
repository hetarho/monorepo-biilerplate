import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Code, ConnectError } from "@connectrpc/connect";

// Create a query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes
      refetchOnWindowFocus: false, // Prevent automatic refetch on window focus
      refetchOnReconnect: false, // Prevent automatic refetch on network reconnect
      retry: (failureCount, error) => {
        if (
          error instanceof ConnectError &&
          error.code === Code.Unauthenticated
        ) {
          return false;
        }

        // Don't retry on AbortError (signal aborted)
        if (error instanceof Error && error.name === "AbortError") {
          return false;
        }

        return failureCount < 3;
      },
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    },
  },
});

export function TanstackQueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
