interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

interface RegisterResponse {
  id: string;
  username: string;
  email: string;
}

interface RegisterFormData extends RegisterRequest {
  confirmPassword: string;
}

export type { RegisterRequest, RegisterResponse, RegisterFormData };
