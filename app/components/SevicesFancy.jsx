"use client";
import { useEffect, useRef } from "react";
import "./services-fancy.scss";
import { IconSupport, IconDesign, IconGlobe, IconPrice } from "./Icons";

const services = [
  { icon: <IconDesign />, title: "طراحی مکانیک و اتوماسیون", desc: "BOM مهندسی، PLC/HMI استاندارد، مدل‌سازی دقیق.", tag: "Engineering" },
  { icon: <IconGlobe />, title: "ساخت، نصب و راه‌اندازی", desc: "قطعات CNC، سیم‌کشی تابلو، تست و تحویل در محل.", tag: "Build & Commission" },
  { icon: <IconSupport />, title: "پشتیبانی و بهینه‌سازی", desc: "تیونینگ خط، کاهش استهلاک، رفع خطا و مستندسازی.", tag: "After Sales" },
  { icon: <IconPrice />, title: "قیمت شفاف و به‌صرفه", desc: "پروپوزال مرحله‌ای + گارانتی کیفیت تحویل.", tag: "Cost Effective" },
];

export default function ServicesFancy() {
  const wrapRef = useRef(null);

  useEffect(() => {
    // guard برای SSR و prefers-reduced-motion
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const root = wrapRef.current;
    if (!root) return;

    const items = root.querySelectorAll(".sb-item");
    if (prefersReduced) {
      // بدون انیمیشن برای کاربرانی که کاهش حرکت را ترجیح می‌دهند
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
    <section className="services-bullets" id="services" aria-labelledby="services-title">
      <div className="container head">
        <h2 id="services-title">خدمات اصلی ما</h2>
        <p>نمای کلی از مسیر خدمات؛ از طراحی تا نگهداری</p>
      </div>

      <div className="container">
        <div className="sb-wrap" ref={wrapRef}>
          {/* خط مرکزی */}
          <div className="sb-line" aria-hidden />

          {services.map((s, i) => (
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
                <div className="chips" aria-label="ویژگی‌ها">
                  <span>گزارش پیشرفت</span>
                  <span>چک‌لیست تحویل</span>
                  <span>پشتیبانی ۳ ماهه</span>
                </div>
              </article>
            </div>
          ))}

          {/* هاله‌های تزئینی */}
          <div className="bg fx1" aria-hidden />
          <div className="bg fx2" aria-hidden />
        </div>
      </div>
    </section>
  );
}
