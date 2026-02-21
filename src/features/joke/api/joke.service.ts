import { api } from "../../api/api";
import { jokesScheme, jokeTypeScheme } from "../types/joke.type";

const jokeApi = api.extend({
  prefixUrl: "https://official-joke-api.appspot.com/",
});

export const getRandom = async (amount = 2) => {
  const result = await jokeApi.get(`jokes/random/${amount}`).json();
  const typedResult = jokesScheme.parse(result);
  // await new Promise((resolve) => setTimeout(resolve, 50_000));
  return typedResult;
};

export const getTypes = async () => {
  const result = await jokeApi.get(`types`).json();
  const typedResult = jokeTypeScheme.parse(result);
  return typedResult;
};
