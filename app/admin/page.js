"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  useGetSessionQuery,
  useLoginMutation,
  useLogoutMutation,
} from "../services/authApi";
import "./page.scss";

export default function AdminPage() {
  const router = useRouter();

  // وضعیت سشن از سرور (کوکی httpOnly)
  const { data, isFetching, refetch } = useGetSessionQuery();
  const loggedIn = data?.loggedIn === true;

  // لاگین/لاگ‌اوت
  const [login, { isLoading: isLoggingIn }] = useLoginMutation();
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();

  // فرم لاگین
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  // اگر همین الان لاگین شدیم، می‌تونیم هدایت کنیم (پس از submit موفق)
  useEffect(() => {
    // اینجا فقط زمانی ریدایرکت کن که خودت بعد از لاگین موفق صدا زدی
  }, [loggedIn]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await login({ username, password }).unwrap();
      // برو داشبورد
      router.push("/dashboard");
      // برای هدر/سایر بخش‌ها همزمان رفرش کوئری
      refetch();
    } catch (error) {
      setErr("نام کاربری یا رمز عبور نادرست است.");
      console.error(error);
    }
  };

  const handleLogout = async () => {
    try {
      await logout().unwrap();
      // پس از خروج → خانه
      router.push("/");
      // وضعیت هدر/سشن را تازه کن
      refetch();
    } catch (error) {
      console.error(error);
      alert("خروج با خطا مواجه شد.");
    }
  };

  if (isFetching) {
    return (
      <main className="admin-auth">
        <div className="box loading">
          <div className="spinner" aria-label="Loading" />
          <p>در حال بررسی وضعیت ورود…</p>
        </div>
      </main>
    );
  }

  // اگر لاگین است → صفحه لاگ‌اوت
  if (loggedIn) {
    return (
      <main className="admin-auth">
        <div className="box signed">
          <h1>حساب ادمین فعال است</h1>
          <p className="muted">شما در حال حاضر وارد شده‌اید.</p>
          <div className="actions">
            <button
              className="btn btn-primary"
              onClick={() => router.push("/dashboard")}
            >
              رفتن به داشبورد
            </button>
            <button
              className="btn btn-soft"
              onClick={handleLogout}
              disabled={isLoggingOut}
              aria-busy={isLoggingOut}
            >
              {isLoggingOut ? "در حال خروج…" : "خروج ادمین"}
            </button>
          </div>
        </div>
      </main>
    );
  }

  // در غیر این صورت → فرم لاگین
  return (
    <main className="admin-auth">
      <div className="box">
        <h1>ورود ادمین</h1>
        <p className="muted">لطفاً نام کاربری و رمز عبور را وارد کنید.</p>

        <form onSubmit={handleLogin} className="form">
          <label className="field">
            <span>نام کاربری</span>
            <input
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="username"
              required
            />
          </label>

          <label className="field">
            <span>رمز عبور</span>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </label>

          {err && <p className="error">{err}</p>}

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isLoggingIn}
            aria-busy={isLoggingIn}
          >
            {isLoggingIn ? "در حال ورود…" : "ورود"}
          </button>
        </form>
      </div>
    </main>
  );
}
