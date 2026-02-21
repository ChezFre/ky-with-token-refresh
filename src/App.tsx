import { QueryClientProvider } from "@tanstack/react-query";
import { Jokes } from "./features/joke/components/jokes";
import { queryClient } from "./query-client";
import { setToken } from "./features/auth/token";
import { Types } from "./features/joke/components/types";
import { useEffect, useState } from "react";

export default function App() {
  const [showTypes, setShowTypes] = useState(false);

  useEffect(() => {
    if (showTypes) return;
    const timeout = setTimeout(() => {
      setShowTypes(true);
    }, 2_000);
    return () => {
      clearTimeout(timeout);
    };
  }, [showTypes]);

  return (
    <QueryClientProvider client={queryClient}>
      {showTypes && <Types />}
      <Jokes />
      <button
        onClick={() => {
          setToken(null);
        }}
      >
        Create invalid token
      </button>
      <button
        onClick={() => {
          queryClient.invalidateQueries();
        }}
      >
        Clear all queries
      </button>
      <button
        onClick={() => {
          setShowTypes(false);
          setToken(null);
          queryClient.invalidateQueries();
        }}
      >
        Retry invalid flow
      </button>
    </QueryClientProvider>
  );
}
