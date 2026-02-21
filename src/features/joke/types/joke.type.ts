import z from "zod";

export const jokeScheme = z.object({
  id: z.number(),
  type: z.string(),
  setup: z.string(),
  punchline: z.string(),
});

export type joke = z.infer<typeof jokeScheme>;

export const jokesScheme = z.array(jokeScheme);

export type jokes = z.infer<typeof jokesScheme>;

export const jokeTypeScheme = z.array(z.string());

export type jokeType = z.infer<typeof jokeTypeScheme>;
