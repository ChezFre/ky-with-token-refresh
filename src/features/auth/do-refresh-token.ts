import ky from "ky";
import { setToken } from "./token";

let refreshPromise: null | Promise<void> = null;

export async function doRefreshToken() {
  if (refreshPromise) return refreshPromise;

  refreshPromise = ky
    .post("auth/refresh", {
      prefixUrl: "https://official-joke-api.appspot.com/",
    })
    .json<{ token: string }>()
    .then(({ token }) => {
      setToken(token);
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}

export const isRefreshing = () => !!refreshPromise;
