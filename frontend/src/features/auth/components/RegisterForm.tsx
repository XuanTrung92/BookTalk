"use client";
import Link from "next/link";
import { useState } from "react";
import { registerFormClasses } from "@/common/styles/RegisterForm.styles";
import type { RegisterFormData } from "@/types/auth";
import { registerAccount } from "@/api/auth";
export default function RegisterForm() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [form, setForm] = useState<RegisterFormData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  async function handleSubmit() {
    if (isLoading) {
      return;
    }

    setIsError(false);

    const trimmedUsername = username.trim();
    const trimmedEmail = email.trim();

    if (!trimmedUsername || !trimmedEmail || !password || !confirmPassword) {
      window.alert("Vui lòng nhập đầy đủ thông tin.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      window.alert("Email không đúng định dạng.");
      return;
    }

    if (password !== confirmPassword) {
      window.alert("Hai mật khẩu không khớp.");
      return;
    }

    const payload = {
      username: trimmedUsername,
      email: trimmedEmail,
      password,
    };

    setForm({ ...payload, confirmPassword });
    setIsLoading(true);

    try {
      await registerAccount(payload);
      window.alert("Đăng ký thành công.");
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section aria-labelledby="register-title">
      <h1 id="register-title" className={registerFormClasses.title}>
        Tạo tài khoản
      </h1>

      <div className={registerFormClasses.form}>
        <div>
          <label htmlFor="username" className={registerFormClasses.label}>
            Tên đăng nhập
          </label>
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            placeholder="Your Name"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className={registerFormClasses.input}
            required
          />
        </div>

        <div>
          <label htmlFor="email" className={registerFormClasses.label}>
            Gmail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="ban@gmail.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={registerFormClasses.input}
            required
          />
        </div>

        <div>
          <label htmlFor="password" className={registerFormClasses.label}>
            Mật khẩu
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={registerFormClasses.input}
            required
          />
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className={registerFormClasses.label}
          >
            Xác nhận mật khẩu
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            className={registerFormClasses.input}
            required
          />
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={isLoading}
          className={registerFormClasses.submitButton}
        >
          {isLoading ? "Đang đăng ký…" : "Đăng ký"}
        </button>
        <p className="text-center text-sm">
          Đã có tài khoản?{" "}
          <Link
            href="/login"
            className="font-semibold underline underline-offset-4"
          >
            Đăng nhập
          </Link>
        </p>
        {isError && <p role="alert">Không thể đăng ký. Vui lòng thử lại.</p>}
      </div>
    </section>
  );
}
