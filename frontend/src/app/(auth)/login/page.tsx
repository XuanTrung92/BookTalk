import type { Metadata } from "next";
import LoginForm from "@/features/auth/components/LoginForm";

export const metadata: Metadata = {
  title: "Đăng nhập | BookTalk",
};

function LoginPage() {
  return <LoginForm />;
}

export default LoginPage;
