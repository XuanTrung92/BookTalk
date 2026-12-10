import { apiClient } from "./client";
import type { RegisterRequest, RegisterResponse } from "@/types/auth";

async function registerAccount(
  payload: RegisterRequest,
): Promise<RegisterResponse> {
  const response = await apiClient.post<RegisterResponse>(
    "/auth/register",
    payload,
  );

  return response.data;
}

export { registerAccount };
