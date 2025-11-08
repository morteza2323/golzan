"use client";

import "./home.scss";
import Link from "next/link";
import Hero from "./components/Hero";
import RandomProjects from "./components/RandomProjects";
import ServicesFancy from "./components/SevicesFancy";

export default function HomePage() {
  return (
    <main className="home">
      
      <Hero />

      <ServicesFancy />

      {/* ۴ پروژه رندوم از دیتابیس */}
      <RandomProjects />

      {/* CTA پایانی */}
      <section className="cta-band">
        <div className="container cta-row">
          <h3>نیاز به بازدید از کارخانه یا مشاوره دارید؟</h3>
          <p>
            اطلاعات فنی خط تولید را برای ما بفرستید تا ظرف ۴۸ ساعت پاسخ اولیه
            بدهیم.
          </p>
          <Link href="/contact" className="btn-white">
            ارسال درخواست
          </Link>
        </div>
      </section>
    </main>
  );
}
