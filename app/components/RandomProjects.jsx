"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useGetProjectsQuery } from "../services/projectsApi";

export default function RandomProjects() {
  const { data: projects = [], isLoading, isFetching } = useGetProjectsQuery();

  const picks = useMemo(() => {
    if (!Array.isArray(projects) || projects.length === 0) return [];
    // شافل سبک و برداشتن ۴ تا
    const arr = [...projects];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, 4);
  }, [projects]);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>نمونه پروژه‌ها</h2>
        <br />
        {/* <p className="lead">چهارتا پروژه به‌صورت تصادفی از دیتابیس</p> */}

        {isLoading || isFetching ? (
          <div className="grid">
            {Array.from({ length: 4 }).map((_, i) => (
              <div className="card skeleton" key={i} />
            ))}
          </div>
        ) : picks.length === 0 ? (
          <div className="empty">فعلاً پروژه‌ای ثبت نشده است.</div>
        ) : (
          <div className="grid grid-4">
            {picks.map((p) => (
              <article key={p._id} className="card">
                <div className="thumb">
                  <img src={p.imageUrl} alt={p.title} loading="lazy" />
                </div>
                <div className="body">
                  <h3 title={p.title}>{p.title}</h3>

                  {Array.isArray(p.categories) && p.categories.length > 0 && (
                    <div className="chips compact">
                      {p.categories.slice(0, 3).map((c) => (
                        <span className="chip" key={`${p._id}-${c}`}>{c}</span>
                      ))}
                    </div>
                  )}

                  <p className="desc">
                    {(p.description || "").slice(0, 110)}
                    {(p.description || "").length > 110 ? "…" : ""}
                  </p>

                  <div className="actions">
                    <Link className="link" href={`/projects/${p.numericId}`} >جزئیات بیشتر →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
