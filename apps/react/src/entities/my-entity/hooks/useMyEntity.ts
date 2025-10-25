import { method } from "@/shared";
import { useQuery } from "@connectrpc/connect-query";

export function useMyEntity(id: string) {
  return useQuery(
    method,
    {
      id,
    },
    {
      enabled: !!id,
    }
  );
}
