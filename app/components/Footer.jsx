"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";
import "./footer.scss";
import Link from "next/link";

const fadeUp = (d = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: d },
  viewport: { once: true },
});

export default function Footer() {
  return (
    <footer className="footer">
      {/* رگه‌ی گرادیانی بالای فوتر برای اتصال به هیرو */}
      <div className="footer-heroBlend" />

      <div className="footer-inner">
        <motion.div className="col" {...fadeUp(0.05)}>
          <div className="card">
            <h3>درباره ما</h3>
            <p>
              تیمی از مهندسان مکانیک، برق و اتوماسیون هستیم؛ مأموریت ما طراحی،
              ساخت و راه‌اندازی تجهیزات صنعتی با تکیه بر استاندارد و مستندسازی کامل است.
            </p>
          </div>
        </motion.div>

        <motion.div className="col" {...fadeUp(0.15)}>
          <div className="card">
            <h3>دسترسی سریع</h3>
            <ul className="links">
              <li><Link href="/">صفحه اصلی</Link></li>
              <li><Link href="/projects">پروژه‌ها</Link></li>
              <li><Link href="/about">درباره ما</Link></li>
              <li><Link href="/contact">ارتباط با ما</Link></li>
            </ul>
          </div>
        </motion.div>

        <motion.div className="col" {...fadeUp(0.25)}>
          <div className="card">
            <h3>تماس با ما</h3>
            <ul className="contact">
              <li><MapPin size={18} /><span>خیابان ۷۷۷ فورت، ویکتوریا، کانادا</span></li>
              <li><Phone size={18} /><span>+1 (250) 000-0000</span></li>
              <li><Mail size={18} /><span>info@robotsaz.com</span></li>
            </ul>
            <div className="socials">
              <a href="#" className="icon" aria-label="LinkedIn"><Linkedin /></a>
              <a href="#" className="icon" aria-label="Instagram"><Instagram /></a>
              <a href="#" className="icon" aria-label="Facebook"><Facebook /></a>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div className="footer-bottom" {...fadeUp(0.35)}>
        <p>© {new Date().getFullYear()} Robotsaz Green Industry Inc. — All Rights Reserved.</p>
      </motion.div>

      {/* موج پس‌زمینه نرم */}
      <div className="wave" aria-hidden />
    </footer>
  );
}
