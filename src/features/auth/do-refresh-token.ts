import ky from "ky";
import { setToken } from "./token";

let refreshPromise: null | Promise<void> = null;

export async function doRefreshToken() {
  if (refreshPromise) return refreshPromise;

  // refreshPromise = new Promise<string>((resolve) => {
  //   setTimeout(() => {
  //     const newToken = "new-token-" + Math.random().toString(16).slice(2);
  //     resolve(newToken);
  //   }, 1000);
  // })
  //   .then((token) => {
  //     setToken(token);
  //   })
  //   .finally(() => {
  //     refreshPromise = null;
  //   });

  refreshPromise = ky
    .post("https://example.com/auth/refresh")
    .json<{ token: string }>()
    .then(({ token }) => {
      setToken(token);
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}
