"use client";

import "./page.scss";

export default function ContactPage() {
  return (
    <main className="contact-only">
      <section className="contact-lead">
        <h1>ارتباط با ما</h1>
        <p>سؤال دارید یا نیاز به مشاوره دارید؟ معمولاً تا ۴۸ ساعت پاسخ اولیه می‌دهیم.</p>
      </section>

      {/* فلش‌های کناریِ اشاره‌گر به باکس اطلاعات */}
      

      {/* کارت اطلاعات شرکت */}
      <section className="contact-card" id="company-contact">
        <div className="card-head">
          <span className="chip">اطلاعات تماس شرکت</span>
        </div>

        <div className="rows">
          <div className="row">
            <span>نام شرکت:</span>
            <strong>Industrial Solutions</strong>
          </div>
          <div className="row">
            <span>آدرس:</span>
            <strong>کانادا، ویکتوریا، خیابان ۷۷۷ فورت</strong>
          </div>
          <div className="row">
            <span>تلفن:</span>
            <a href="tel:+12500000000">+1 (250) 000-0000</a>
          </div>
          <div className="row">
            <span>ایمیل:</span>
            <a href="mailto:info@robotsaz.com">info@robotsaz.com</a>
          </div>
          <div className="row">
            <span>ساعات پاسخ‌گویی:</span>
            <strong>۹ تا ۱۷ (دوشنبه تا جمعه)</strong>
          </div>
        </div>

        <div className="socials">
          <a href="#" aria-label="Instagram">اینستاگرام</a>
          <a href="#" aria-label="LinkedIn">لینکدین</a>
          <a href="#" aria-label="Telegram">تلگرام</a>
        </div>
      </section>

      {/* نقشه (Embed اختیاری) */}
      <section className="map-card" aria-label="Company location map">
        <div className="map-placeholder">
          <p>اینجا نقشه <code>iframe</code> می‌شود (اختیاری)</p>
        </div>
      </section>
    </main>
  );
}
