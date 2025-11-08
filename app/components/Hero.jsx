"use client";

import Link from "next/link";
import { IconSupport, IconDesign, IconGlobe, IconPrice } from "./Icons";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <p className="eyebrow">راهکارهای صنعتی یکپارچه</p>
        <h1>
          طراحی و ساخت ماشین‌آلات <br />
          و خطوط تولید
        </h1>
        <p className="sub">
          از مهندسی مکانیک تا اتوماسیون و برق — تیم ما همراه شما از ایده تا راه‌اندازی نهایی است.
          تمرکز ما روی کیفیت، ایمنی و بهره‌وری واقعی خطوط تولید است.
        </p>

        <div className="cta">
          <Link className="btn-secondary" href="/projects">مشاهده پروژه‌ها</Link>
        </div>

        {/* ردیف آیتم‌های دایره‌ای */}
        <div className="hero-features">
          <HeroCircle icon={<IconPrice />} title="قیمت مقرون‌به‌صرفه" desc="کیفیت تضمینی با قیمت رقابتی" />
          <HeroCircle icon={<IconGlobe />} title="خدمات پس از فروش" desc="پشتیبانی سراسری و قابل اتکا" />
          <HeroCircle icon={<IconDesign />} title="طراحی مدرن" desc="استانداردهای به‌روز مکانیک و اتوماسیون" />
          <HeroCircle icon={<IconSupport />} title="پشتیبانی فنی" desc="مشاوره و راهنمایی تخصصی مهندسی" />
        </div>
      </div>

      {/* موج پایین هیرو */}
      <div className="hero-wave" aria-hidden>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,64 C240,96 480,0 720,32 C960,64 1200,128 1440,64 L1440,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>
    </section>
  );
}

function HeroCircle({ icon, title, desc }) {
  return (
    <div className="hero-circle">
      <div className="circle">{icon}</div>
      <h4>{title}</h4>
      <p>{desc}</p>
    </div>
  );
}
