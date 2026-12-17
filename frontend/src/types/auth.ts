interface RegisterRequest {
  displayName: string;
  email: string;
  password: string;
}

interface UserProfileSummary {
  displayName: string;
  avatarUrl: string | null;
  bio: string | null;
}

interface RegisterResponse {
  id: string;
  email: string;
  role: "USER" | "ADMIN";
  createdAt: string;
  profile: UserProfileSummary | null;
}

interface RegisterFormData extends RegisterRequest {
  confirmPassword: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

export type {
  RegisterRequest,
  UserProfileSummary,
  RegisterResponse,
  RegisterFormData,
  LoginRequest,
};
