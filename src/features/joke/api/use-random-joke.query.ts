import { useSuspenseQuery } from "@tanstack/react-query";
import { getRandom } from "../api/joke.service";

export const useRandomJoke = (amount = 1) => {
  const joke = useSuspenseQuery({
    queryKey: ["random", { amount }],
    queryFn: () => getRandom(amount),
    gcTime: Infinity,
    staleTime: Infinity,
    retry: false,
  });

  return joke;
};
