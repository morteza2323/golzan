// app/components/ProcessServicesStyle.jsx
"use client";

import { useEffect, useRef } from "react";
import "./services-fancy.scss"; // همان فایل استایل ServicesFancy
import { IconSupport, IconDesign, IconGlobe, IconPrice } from "./Icons";

const steps = [
  { icon: <IconDesign />,  title: "نیازسنجی و جلسات فنی",  desc: "دریافت الزامات، بررسی محدودیت‌ها، زمان‌بندی اولیه",    tag: "Discovery" },
  { icon: <IconGlobe  />,  title: "طراحی و مستندسازی",     desc: "نقشه‌ها، BOM، سناریوی کنترلی و ایمنی ماشین",       tag: "Design" },
  { icon: <IconSupport/>,  title: "ساخت و راه‌اندازی",     desc: "تولید قطعات، تابلو، سیم‌کشی، تست و تحویل ایمن",   tag: "Build & Commission" },
  { icon: <IconPrice  />,  title: "آموزش و پشتیبانی",      desc: "آموزش تیم، تیونینگ، بهینه‌سازی و نگهداری دوره‌ای", tag: "After Sales" },
];

export default function ProcessServicesStyle() {
  const wrapRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const root = wrapRef.current;
    if (!root) return;

    const items = root.querySelectorAll(".sb-item");
    if (prefersReduced) {
      items.forEach((el) => el.classList.add("in", "no-anim"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="services-bullets" id="process" aria-labelledby="process-title">
      {/* Head را بیرون در About گذاشتی؛ اینجا فقط بوم */}
      <div className="container">
        <div className="sb-wrap" ref={wrapRef}>
          <div className="sb-line" aria-hidden />

          {steps.map((s, i) => (
            <div
              className={`sb-item ${i % 2 === 0 ? "right" : "left"}`}
              key={i}
              style={{ ["--d"]: `${i * 120}ms` }}
            >
              <div className="dot" aria-hidden>
                <span className="pulse" />
                <span className="icon">{s.icon}</span>
              </div>

              <article className="bubble" role="group" aria-label={s.title}>
                <div className="row">
                  <h3>{s.title}</h3>
                  <span className="tag">{s.tag}</span>
                </div>
                <p>{s.desc}</p>
                <div className="chips" aria-label="خروجی‌های هر مرحله">
                  <span>گزارش پیشرفت</span>
                  <span>چک‌لیست تحویل</span>
                  <span>پشتیبانی ۳ ماهه</span>
                </div>
              </article>
            </div>
          ))}

          <div className="bg fx1" aria-hidden />
          <div className="bg fx2" aria-hidden />
        </div>
      </div>
    </section>
  );
}
