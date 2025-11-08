"use client";
import Link from "next/link";
import "./header.scss";
import { usePathname, useRouter } from "next/navigation";
import { useGetSessionQuery, useLogoutMutation } from "@/app/services/authApi";
import { useState } from "react";

const nav = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/projects", label: "پروژه‌ها" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "ارتباط با ما" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { data, isFetching } = useGetSessionQuery();
  const [logout] = useLogoutMutation();
  const loggedIn = data?.loggedIn === true;

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout().unwrap();
      router.push("/");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <header className="site-header">
      <div className="container row">
        <Link href="/" className="brand">
          <span className="logo">IS</span>
          <span className="name">Industrial Solutions</span>
        </Link>

        {/* ---- دسکتاپ ---- */}
        <nav className="nav desktop">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${pathname === item.href ? "active" : ""}`}
            >
              {item.label}
            </Link>
          ))}

          {!isFetching &&
            (loggedIn ? (
              <>
                <Link
                  href="/dashboard"
                  className={`nav-link ${
                    pathname === "/dashboard" ? "active" : ""
                  }`}
                >
                  داشبورد
                </Link>

                <Link
                  href="/admin"
                  className={`nav-link ${
                    pathname === "/admin" ? "active" : ""
                  }`}
                >
                  خروج ادمین
                </Link>
              </>
            ) : (
              <Link
                href="/admin"
                className={`nav-link ${pathname === "/admin" ? "active" : ""}`}
              >
                ورود ادمین
              </Link>
            ))}
        </nav>

        <Link href="/contact" className="cta-head desktop">
          درخواست مشاوره
        </Link>

        {/* ---- دکمه موبایل ---- */}
        <button
          className="burger"
          onClick={() => setMobileOpen((x) => !x)}
          aria-label="mobile menu"
        >
          <div className={mobileOpen ? "bar open" : "bar"} />
        </button>
      </div>

      {/* ---- منوی موبایل ---- */}
      <div className={`mobile-menu ${mobileOpen ? "show" : ""}`}>
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={`m-link ${pathname === item.href ? "active" : ""}`}
          >
            {item.label}
          </Link>
        ))}

        {!isFetching &&
          (loggedIn ? (
            <>
              <Link
                href="/dashboard"
                className={`m-link ${
                  pathname === "/dashboard" ? "active" : ""
                }`}
                onClick={() => setMobileOpen(false)}
              >
                داشبورد
              </Link>

              <Link
                href="/admin"
                className={`m-link ${
                  pathname === "/admin" ? "active" : ""
                }`}
                onClick={() => setMobileOpen(false)}
              >
                خروج ادمین
              </Link>
            </>
          ) : (
            <Link
              href="/admin"
              className={`m-link ${pathname === "/admin" ? "active" : ""}`}
              onClick={() => setMobileOpen(false)}
            >
              ورود ادمین
            </Link>
          ))}

        <Link
          href="/contact"
          className="m-cta"
          onClick={() => setMobileOpen(false)}
        >
          درخواست مشاوره
        </Link>
      </div>
    </header>
  );
}
