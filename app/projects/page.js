"use client";

import { useMemo, useState } from "react";
import "./page.scss";
import { useGetProjectsQuery } from "../services/projectsApi";
import Link from "next/link";

export default function ProjectsPage() {
  const { data: projects = [], isLoading } = useGetProjectsQuery();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");

  // یکتا کردن دسته‌ها (پروژه‌ها الان آرایه‌ای از رشته‌ها دارند: categories: string[])
  const categories = useMemo(() => {
    const set = new Set();
    projects.forEach(p => (p.categories || []).forEach(c => set.add(c)));
    return ["all", ...Array.from(set)];
  }, [projects]);

  // فیلتر محتوای کارت‌ها
  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return projects.filter(p => {
      const hitsCategory =
        category === "all" ||
        (Array.isArray(p.categories) && p.categories.includes(category));
      const hitsSearch =
        !term ||
        [p.title, p.description, (p.categories || []).join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(term);
      return hitsCategory && hitsSearch;
    });
  }, [projects, q, category]);

  return (
    <main className="projects-page">
      <div className="container">
        {/* Header */}
        <header className="list-header">
          <h1>پروژه‌ها</h1>
          <p>مجموعه‌ای از پروژه‌های صنعتی ما در حوزه‌های مکانیک، اتوماسیون و خطوط تولید.</p>

          {/* Search */}
          <div className="search-wrap">
            <div className="search-field">
              <span className="icon" aria-hidden>🔎</span>
              <input
                dir="rtl"
                type="text"
                placeholder="جستجو در عنوان، توضیحات یا دسته‌بندی‌ها..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
              {q && (
                <button className="clear" onClick={() => setQ("")} aria-label="پاک‌کردن">✕</button>
              )}
            </div>
            <div className="result-count">
              {isLoading ? "در حال بارگذاری..." : `${filtered.length} نتیجه`}
            </div>
          </div>

          {/* Categories */}
          <div className="categories">
            {categories.map((c) => (
              <button
                key={c}
                className={`chip ${category === c ? "active" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c === "all" ? "همه" : c}
              </button>
            ))}
          </div>
        </header>

        {/* Grid */}
        <section className="grid">
          {isLoading ? (
            <div className="skeletons">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card sk" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty">
              موردی پیدا نشد؛ عبارت جستجو یا دسته‌بندی را تغییر دهید.
            </div>
          ) : (
            filtered.map((p) => <ProjectCard key={p._id || p.numericId} p={p} />)
          )}
        </section>
      </div>
    </main>
  );
}

function ProjectCard({ p }) {
  return (
    <article className="card" role="article">
      <div className="media">
        {/* اگر videoUrl بود می‌شود پوستر ثابت یا ویدیو؛ فعلا عکس */}
        <img src={p.imageUrl} alt={p.title} loading="lazy" />
      </div>

      <div className="content">
        <h3 className="title">{p.title}</h3>

        {!!(p.categories && p.categories.length) && (
          <div className="tags">
            {p.categories.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        )}

        <p className="desc">
          {p.description?.length > 160
            ? p.description.slice(0, 160) + "..."
            : p.description}
        </p>

        <div className="actions">
          <Link className="btn ghost" href={`/projects/${p.numericId || p._id || ""}`}>جزئیات</Link>
        </div>
      </div>
    </article>
  );
}
