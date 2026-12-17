"use client";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import { registerFormClasses } from "@/common/styles/RegisterForm.styles";
import { registerAccount } from "@/api/auth";

export default function RegisterForm() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isLoading) {
      return;
    }

    setErrorMessage(null);

    const trimmedDisplayName = displayName.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedDisplayName || !trimmedEmail || !password || !confirmPassword) {
      setErrorMessage("Vui lòng nhập đầy đủ thông tin.");
      return;
    }

    if (trimmedDisplayName.length > 100) {
      setErrorMessage("Tên hiển thị tối đa 100 ký tự.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage("Email không đúng định dạng.");
      return;
    }

    if (password.length < 15) {
      setErrorMessage("Mật khẩu phải có ít nhất 15 ký tự.");
      return;
    }

    if (password.length > 128) {
      setErrorMessage("Mật khẩu tối đa 128 ký tự.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Hai mật khẩu không khớp.");
      return;
    }

    const payload = {
      displayName: trimmedDisplayName,
      email: trimmedEmail,
      password,
    };

    setIsLoading(true);

    try {
      await registerAccount(payload);
      setDisplayName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setShowPassword(false);
      setShowConfirmPassword(false);
      window.alert("Đăng ký thành công.");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 429) {
          setErrorMessage("Bạn thao tác quá nhanh. Vui lòng thử lại sau 1 phút.");
          return;
        }

        const apiMessage = error.response?.data?.message;
        if (Array.isArray(apiMessage) && apiMessage.length > 0) {
          setErrorMessage(String(apiMessage[0]));
          return;
        }
        if (typeof apiMessage === "string" && apiMessage.trim()) {
          setErrorMessage(apiMessage);
          return;
        }
      }

      setErrorMessage("Không thể đăng ký. Vui lòng thử lại.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section aria-labelledby="register-title">
      <h1 id="register-title" className={registerFormClasses.title}>
        Tạo tài khoản
      </h1>

      <form
        onSubmit={handleSubmit}
        noValidate
        className={registerFormClasses.form}
      >
        <div>
          <label htmlFor="displayName" className={registerFormClasses.label}>
            Tên hiển thị
          </label>
          <input
            id="displayName"
            name="displayName"
            type="text"
            autoComplete="name"
            placeholder="Your Name"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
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
          <div className={registerFormClasses.passwordWrapper}>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Ít nhất 15 ký tự"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={registerFormClasses.passwordInput}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              className={registerFormClasses.passwordToggleButton}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Eye className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className={registerFormClasses.label}
          >
            Xác nhận mật khẩu
          </label>
          <div className={registerFormClasses.passwordWrapper}>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className={registerFormClasses.passwordInput}
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword
                  ? "Ẩn xác nhận mật khẩu"
                  : "Hiện xác nhận mật khẩu"
              }
              className={registerFormClasses.passwordToggleButton}
            >
              {showConfirmPassword ? (
                <EyeOff className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Eye className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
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
        {errorMessage && (
          <p role="alert" className="text-sm text-red-600">
            {errorMessage}
          </p>
        )}
      </form>
    </section>
  );
}
