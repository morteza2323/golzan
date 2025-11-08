// components/ProjectsPreview.jsx
const projects = [
  {
    title: "خط بسته‌بندی مواد غذایی",
    sector: "صنایع غذایی",
  },
  {
    title: "سیستم جابجایی و انتقال اتوماتیک",
    sector: "خودرویی",
  },
  {
    title: "بهینه‌سازی تابلو برق و HMI",
    sector: "نفت و گاز",
  },
];

export default function ProjectsPreview() {
  return (
    <section className="projects">
      <div className="container">
        <h2>نمونه پروژه‌های صنعتی</h2>
        <p className="section-subtitle">
          بخش کوچکی از پروژه‌هایی که برای مشتریان کلیدی انجام داده‌ایم
        </p>
        <div className="projects__grid">
          {projects.map((p, idx) => (
            <article key={idx} className="project-card">
              <h3>{p.title}</h3>
              <p>{p.sector}</p>
              <button className="link-btn">مشاهده جزییات</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
