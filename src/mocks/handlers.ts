import { http, HttpResponse } from "msw";
import { ten_jokes } from "./joke";
import { shuffleArray } from "../utils/shuffle";
import { types } from "./types";

function base(endpoint: string) {
  return "https://official-joke-api.appspot.com/" + endpoint;
}

export const handlers = [
  http.get(base("*"), ({ request }) => {
    if (request.headers.get("Authorization") !== "Bearer valid-token") {
      return HttpResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }),
  http.get(base("jokes/random/:amount"), ({ params }) => {
    console.log("Received request for", params.amount, "jokes");
    return HttpResponse.json(
      shuffleArray(ten_jokes).slice(0, Number(params.amount)),
    );
  }),
  http.get(base("types"), () => {
    return HttpResponse.json(types);
  }),
  http.post(base("auth/refresh"), async () => {
    await new Promise((resolve) => setTimeout(resolve, 4_000));
    return HttpResponse.json({ token: "valid-token" });
  }),
];
