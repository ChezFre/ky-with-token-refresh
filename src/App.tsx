import { QueryClientProvider } from "@tanstack/react-query";
import { Jokes } from "./features/joke/components/jokes";
import { queryClient } from "./query-client";

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Jokes />
    </QueryClientProvider>
  );
}
