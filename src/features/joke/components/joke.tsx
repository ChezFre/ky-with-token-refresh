import type { joke } from "../types/joke.type";

export const Joke = ({
  setup,
  punchline,
}: Pick<joke, "setup" | "punchline">) => {
  return (
    <>
      <dt>{setup}</dt>
      <dd>{punchline}</dd>
    </>
  );
};
