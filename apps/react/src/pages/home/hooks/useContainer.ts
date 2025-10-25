import { useMyEntity } from "@/entities";

export function useContainer() {
  const {
    data: myEntityData,
    isLoading: myEntityLoading,
    isError: myEntityError,
  } = useMyEntity("1");

  return {
    myEntityData,
    myEntityLoading,
    myEntityError,
  };
}
