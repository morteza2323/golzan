"use client";

import VideoPlayer from "@/app/components/VideoPlayer";
import {
  useGetProjectByIdQuery,
  useGetProjectsQuery,
} from "@/app/services/projectsApi";
import Link from "next/link";
import { useMemo } from "react";
import "../../components/video-player.scss";

export default function ProjectSingleClient({ projectId }) {
  const {
    data: project,
    isLoading,
    isError,
  } = useGetProjectByIdQuery(projectId);
  const { data: all = [] } = useGetProjectsQuery();

  const related = useMemo(() => {
    if (!project) return [];
    return all.filter((p) => p.numericId !== project.numericId).slice(0, 4);
  }, [all, project]);

  if (isLoading) {
    return (
      <main className="project-single">
        <div className="container">
          <div className="skeleton hero-skel" />
          <div className="skeleton body-skel" />
        </div>
      </main>
    );
  }

  if (isError || !project) {
    return (
      <main className="project-single">
        <div className="container">
          <div className="empty">
            <h2>پروژه پیدا نشد</h2>
            <p>لطفاً بعداً دوباره تلاش کنید.</p>
          </div>
        </div>
      </main>
    );
  }

  const cats = Array.isArray(project.categories)
    ? project.categories
    : project.categories
    ? [project.categories]
    : [];

  return (
    <main className="project-single">
      <div className="container">
        <nav className="crumbs" aria-label="breadcrumb">
          <Link href="/">صفحه اصلی</Link>
          <span> / </span>
          <Link href="/projects">پروژه‌ها</Link>
          <span> / </span>
          <span className="current">{project.title || "بدون عنوان"}</span>
        </nav>
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="container hero__grid">
          {/* media */}
          <div className="hero__media">
            <div className="hero__image">
              {/* بج کد پروژه */}
              <span className="id-badge" title="کد پروژه">
                {project.numericId}
              </span>
              <img src={project.imageUrl} alt={project.title} />
            </div>
          </div>

          {/* info (sidebar) */}
          <aside className="hero__info">
            <h1>{project.title}</h1>

            {/* دسته‌بندی‌ها قهوه‌ای ملایم */}

            <p className="lead">
              {(project.description || "").slice(0, 240)}
              {(project.description || "").length > 240 ? "…" : ""}
            </p>

            {/* ظرفیت با تم آبی/سفید */}
            {project.capacity && (
              <div className="capacity">
                <span className="cap-dot" />
                <span className="cap-label">ظرفیت:</span>
                <span className="cap-value">{project.capacity}</span>
              </div>
            )}

            <div className="cta">
              <Link className="btn btn-soft" href="/projects">
                سایر پروژه‌ها
              </Link>
            </div>

            {cats.length > 0 && (
              <div className="chips chips--brown">
                {cats.map((c, i) => (
                  <span className="chip" key={i}>
                    {c}
                  </span>
                ))}
              </div>
            )}
          </aside>

          {/* پلیر ویدیو – سرتاسری بین دو ستون */}
        </div>
        {project.videoUrl && (
          <div className="player-row">
            <VideoPlayer src={project.videoUrl} poster={project.imageUrl} />
          </div>
        )}
      </section>

      {/* CONTENT */}
      <section className="content">
        <div className="container content__grid">
          <article className="content__main">
            <h2>توضیحات</h2>
            <p className="description">{project.description}</p>

            <div className="features">
              <h3>ویژگی‌ها و مزایا</h3>
              <ul>
                <li>طراحی صنعتی و مقاوم برای کار مداوم</li>
                <li>قطعات استاندارد و نگهداری آسان</li>
                <li>قابلیت شخصی‌سازی مطابق نیاز شما</li>
                <li>هماهنگی با خطوط تولید و اتوماسیون</li>
              </ul>
            </div>

            <div className="note">
              <strong>نیاز به سفارشی‌سازی دارید؟</strong>
              <span> امکان تغییر ظرفیت/ابعاد/کنترلر وجود دارد.</span>
            </div>
          </article>

          <aside className="content__side sticky">
            <div className="panel">
              <h4>ارتباط سریع</h4>
              <p>برای دریافت قیمت و مشاوره فنی با ما تماس بگیرید.</p>
              <Link className="btn btn-primary w-100" href="/contact">
                درخواست مشاوره
              </Link>
              <p className="mini">
                یا به{" "}
                <Link href="mailto:info@robotsaz.com">info@robotsaz.com</Link>{" "}
                ایمیل بزنید.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="related">
          <div className="container">
            <div className="section-head">
              <h3>پروژه‌های مرتبط</h3>
              <Link className="see-all" href="/projects">
                مشاهده همه
              </Link>
            </div>
            <div className="related__grid">
              {related.map((p) => (
                <Link
                  key={p._id}
                  href={`/projects/${p.numericId}`}
                  className="rel-card"
                >
                  <div className="img">
                    <img src={p.imageUrl} alt={p.title} />
                  </div>
                  <div className="info">
                    <h4>{p.title}</h4>
                    <p>
                      {(p.description || "").slice(0, 80)}
                      {(p.description || "").length > 80 ? "…" : ""}
                    </p>
                  </div>
                  <div className="go">جزئیات →</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
