import type { Metadata } from "next";
import RegisterForm from "@/features/auth/components/RegisterForm";

export const metadata: Metadata = {
  title: "Đăng ký | BookTalk",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
