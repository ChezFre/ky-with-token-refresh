import type { KyRequest } from "ky";
import { getToken } from "./token";
import { doRefreshToken, isRefreshing } from "./do-refresh-token";

export const setAuthHeaders = async (
  request: KyRequest,
): Promise<Request | Response | void> => {
  if (isRefreshing()) {
    console.log("Waiting for ongoing token refresh to complete...");
    await doRefreshToken();
  }
  request.headers.set("Authorization", `Bearer ${getToken()}`);
  return request;
};
