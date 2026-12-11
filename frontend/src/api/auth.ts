import { apiClient } from "./client";
import type {
  LoginRequest,
  RegisterRequest,
  RegisterResponse,
} from "@/types/auth";

async function registerAccount(
  payload: RegisterRequest,
): Promise<RegisterResponse> {
  const response = await apiClient.post<RegisterResponse>(
    "/auth/register",
    payload,
  );

  return response.data;
}

async function loginAccount(payload: LoginRequest): Promise<void> {
  await apiClient.post("/auth/login", payload);
}

export { registerAccount, loginAccount };
