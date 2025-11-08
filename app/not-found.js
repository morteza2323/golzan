"use client";

import Link from "next/link";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import "./notfound.scss";

export default function NotFound() {
  return (
    <main className="notfound">
      <div className="container">
        <section className="panel">
          <div className="anim-wrap">
            <span className="ring" aria-hidden />
            <div className="anim-box">
              <DotLottieReact
                src="/space-boy-developer.lottie"
                autoplay
                loop
              />
            </div>
          </div>

          <h1>صفحه مورد نظر یافت نشد</h1>
          <p>ممکن است این صفحه حذف شده باشد یا آدرس را اشتباه وارد کرده‌اید.</p>

          <div className="divider" aria-hidden />
          <Link href="/" className="back-home" prefetch>
            بازگشت به صفحه اصلی
          </Link>
        </section>
      </div>
    </main>
  );
}
