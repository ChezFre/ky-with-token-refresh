const KEY = "token";

let token = localStorage.getItem(KEY) || "";

export function getToken() {
  return token;
}

export function setToken(newToken: string | null) {
  token = newToken ?? "";

  if (newToken) {
    localStorage.setItem(KEY, newToken);
  } else {
    localStorage.removeItem(KEY);
  }
}
