import { useSuspenseQuery } from "@tanstack/react-query";
import { getTypes } from "../api/joke.service";

export const useTypes = () => {
  const types = useSuspenseQuery({
    queryKey: ["types"],
    queryFn: getTypes,
    retry: false,
  });

  return types;
};
