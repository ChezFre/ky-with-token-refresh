const KEY = "token";

let token = localStorage.getItem(KEY) || "";

export function getToken() {
  return token;
}

export function setToken(newToken: string) {
  token = newToken;
  localStorage.setItem(KEY, newToken);
}
