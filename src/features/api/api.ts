import ky from "ky";
import { doRefreshToken } from "../auth/do-refresh-token";
import { setAuthHeaders } from "../auth/set-auth-header";
import { getToken } from "../auth/token";

const HTTP_UNAUTHORIZED = 401 as const;

export const api = ky.create({
  hooks: {
    beforeRequest: [setAuthHeaders],
    afterResponse: [
      async (request, _options, response, state) => {
        // Only refresh on first 401, not on subsequent retries
        if (response.status === HTTP_UNAUTHORIZED && state.retryCount === 0) {
          await doRefreshToken();
          const token = getToken();

          const headers = new Headers(request.headers);
          headers.set("Authorization", `Bearer ${token}`);

          return ky.retry({
            request: new Request(request, { headers }),
            code: "TOKEN_REFRESHED",
          });
        }
      },
    ],
  },
});
