// app/about/page.js
"use client";

import "./page.scss";
import Link from "next/link";
import CountStat from "../components/CountStat";
import { IconSupport, IconDesign, IconGlobe, IconPrice } from "../components/Icons";
import ProcessServicesStyle from "../components/ProcessServicesStyle"; // ⬅️ همین را اضافه کن
import { useEffect, useRef } from "react";

function useReveal(threshold = 0.18) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-inview");
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.classList.add("is-inview");
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

export default function AboutPage() {
  return (
    <main className="about-v3">
      {/* HERO */}
      <section className="sec hero">
        <div className="container">
          <span className="orb orb-a" aria-hidden />
          <span className="orb orb-b" aria-hidden />
          <span className="orb orb-c" aria-hidden />

          <HeroBlock />

          <div className="wave" aria-hidden>
            <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
              <path
                d="M0,64 C240,96 480,0 720,32 C960,64 1200,128 1440,64 L1440,120 L0,120 Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* ماموریت ما */}
      <RevealSection className="sec mission-fancy">
        <div className="container">
          <div className="mission-card">
            <div className="mc-head">
              <h2>ماموریت ما</h2>
              <p className="muted">
                ارائه‌ی راهکارهای صنعتی یکپارچه با تمرکز بر کیفیت، ایمنی و بهره‌وری واقعی خطوط تولید.
                از تحلیل دقیق تا تحویل ایمن و مستندسازی کامل کنار شما هستیم.
              </p>
            </div>

            {/* گرید ۲×۲ مربعی */}
            <div className="mc-grid">
              <MissionSquare icon={<IconDesign />} title="تحلیل و مستندسازی" desc="نقشه‌ها، BOM، گزارش فنی" />
              <MissionSquare icon={<IconGlobe  />} title="طراحی استاندارد"       desc="PLC/HMI، ایمنی و ارگونومی" />
              <MissionSquare icon={<IconSupport/>} title="ساخت و راه‌اندازی"    desc="CNC، تابلو، تست و تحویل" />
              <MissionSquare icon={<IconPrice  />} title="پشتیبانی و آموزش"     desc="کاهش خطا، تیونینگ، ارتقا" />
            </div>
          </div>
        </div>
      </RevealSection>

      {/* آمار ۲×۲ با شمارنده */}
      <section className="sec stats">
        <div className="container grid-2x2">
          <CountStat value={12} suffix="+" label="سال تجربه‌ی تیمی" />
          <CountStat value={80} suffix="+" label="پروژه‌ی انجام‌شده" />
          <CountStat value={15} suffix="+" label="صنایع تحت پوشش" />
          <CountStat value={98} suffix="%" label="رضایت مشتریان" />
        </div>
      </section>

      {/* فرآیند همکاری — با استایل ServicesFancy اما محتوای متفاوت */}
      <section className="sec process-services">
        <div className="container head">
          <h2>فرآیند همکاری</h2>
          <p className="muted">مسیر شفاف و مرحله‌به‌مرحله؛ از نیازسنجی تا نگهداری</p>
        </div>
        <ProcessServicesStyle />
      </section>

      {/* تیم ما */}
      <RevealSection className="sec team">
        <div className="container">
          <h2>تیم ما</h2>
          <p className="muted">ترکیبی از تجربه‌ی صنعتی و نگاه مدرن به طراحی و اتوماسیون.</p>

          <div className="team-grid">
            <TeamCard name="Reza A."        role="Mechanical Lead"      img="/placeholders/team1.jpg" />
            <TeamCard name="A. Abdollahi"   role="Head of Engineering"  img="/placeholders/team2.jpg" />
            <TeamCard name="M. Ghadimi"     role="Industrial Automation"img="/placeholders/team3.jpg" />
          </div>
        </div>
      </RevealSection>

      {/* CTA */}
      <RevealSection className="sec cta">
        <div className="container box">
          <h2>نیاز به جلسه‌ی مشاوره دارید؟</h2>
          <p className="muted">اطلاعات فنی خط تولید را برای ما بفرستید تا ظرف ۴۸ ساعت پاسخ اولیه بدهیم.</p>
          <div className="actions">
            <Link className="btn btn-primary" href="/contact">درخواست مشاوره</Link>
            <Link className="btn btn-soft"    href="/projects">مشاهده پروژه‌ها</Link>
          </div>
        </div>
      </RevealSection>
    </main>
  );
}

/* ---------- قطعات کمکی ---------- */
function RevealSection({ className, children }) {
  const ref = useReveal(0.2);
  return <section ref={ref} className={`${className} reveal`}>{children}</section>;
}

function HeroBlock() {
  const r = useReveal(0.1);
  return (
    <div ref={r} className="hero-content reveal">
      <p className="eyebrow">ما که هستیم؟</p>
      <h1>درباره‌ی <span>Industrial Solutions</span></h1>
      <p className="lead">
        تیمی از مهندسان مکانیک، برق و اتوماسیون؛ از ایده تا راه‌اندازی نهایی کنار شما.
        تمرکز ما بر طراحی استاندارد، مستندسازی کامل و تحویل ایمن و قابل اتکاست.
      </p>
      <div className="badges">
        <span className="badge">طراحی استاندارد</span>
        <span className="badge">مستندسازی کامل</span>
        <span className="badge">خدمات پس از فروش</span>
      </div>
    </div>
  );
}

function MissionSquare({ icon, title, desc }) {
  return (
    <div className="mc-square">
      <div className="mc-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

function TeamCard({ img, name, role }) {
  return (
    <article className="member">
      <div className="avatar"><img src={img} alt={name} /></div>
      <h3>{name}</h3>
      <p className="muted">{role}</p>
    </article>
  );
}
