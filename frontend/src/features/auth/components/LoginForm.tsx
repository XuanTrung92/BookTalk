"use client";

import Link from "next/link";
import { useState } from "react";
import { loginAccount } from "@/api/auth";
import { registerFormClasses } from "@/common/styles/RegisterForm.styles";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  async function handleSubmit() {
    if (isLoading) {
      return;
    }

    setIsError(false);

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      window.alert("Vui lòng nhập email và mật khẩu.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      window.alert("Email không đúng định dạng.");
      return;
    }

    setIsLoading(true);

    try {
      await loginAccount({
        email: trimmedEmail,
        password,
      });

      window.alert("Đăng nhập thành công.");
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section aria-labelledby="login-title">
      <h1 id="login-title" className={registerFormClasses.title}>
        Đăng nhập
      </h1>

      <div className={registerFormClasses.form}>
        <div>
          <label htmlFor="login-email" className={registerFormClasses.label}>
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="username"
            placeholder="ban@gmail.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={registerFormClasses.input}
            required
          />
        </div>

        <div>
          <label htmlFor="login-password" className={registerFormClasses.label}>
            Mật khẩu
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Nhập mật khẩu"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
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
          {isLoading ? "Đang đăng nhập…" : "Đăng nhập"}
        </button>

        <p className="text-center text-sm">
          Chưa có tài khoản?{" "}
          <Link
            href="/register"
            className="font-semibold underline underline-offset-4"
          >
            Đăng ký
          </Link>
        </p>

        {isError && <p role="alert">Không thể đăng nhập. Vui lòng thử lại.</p>}
      </div>
    </section>
  );
}

export default LoginForm;
