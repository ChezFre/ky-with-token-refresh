import type { KyRequest } from "ky";
import { getToken } from "./token";

export const setAuthHeaders = (
  request: KyRequest,
): Request | Response | void => {
  request.headers.set("Authorization", `Bearer ${getToken()}`);
  return request;
};
