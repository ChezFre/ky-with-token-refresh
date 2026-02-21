import { Suspense, useState } from "react";
import { useRandomJoke } from "../api/use-random-joke.query";
import { Joke } from "./joke";
import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { ErrorBoundary } from "react-error-boundary";

const InnerJokes = ({ amount }: { amount: number }) => {
  const { data, refetch } = useRandomJoke(amount);

  if (!data) return null;

  return (
    <>
      <dl>
        {data.map(({ id, setup, punchline }) => (
          <Joke key={id} setup={setup} punchline={punchline} />
        ))}
      </dl>
      <button onClick={() => refetch()}>Refresh jokes</button>
    </>
  );
};

export const Jokes = () => {
  const [amount, setAmount] = useState(1);

  return (
    <>
      <select
        value={amount}
        onChange={(event) => {
          const { value } = event.currentTarget;
          document.startViewTransition(() => {
            setAmount(parseInt(value, 10));
          });
        }}
      >
        {[...new Array(10)].map((_, index) => (
          <option key={index} value={index + 1}>
            {index + 1}
          </option>
        ))}
      </select>

      <h1>{amount} jokes</h1>

      <QueryErrorResetBoundary>
        {({ reset }) => (
          <ErrorBoundary
            onReset={reset}
            fallbackRender={({ resetErrorBoundary, error }) => (
              <>
                <div>There was an error!</div>
                <div>
                  {error &&
                  typeof error === "object" &&
                  "message" in error &&
                  typeof error.message === "string"
                    ? error.message
                    : "Unknown error"}
                </div>
                <button onClick={resetErrorBoundary}>Try again</button>
              </>
            )}
          >
            <Suspense fallback={<div>loading…</div>}>
              <InnerJokes amount={amount} />
            </Suspense>
          </ErrorBoundary>
        )}
      </QueryErrorResetBoundary>
    </>
  );
};
