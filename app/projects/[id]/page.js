// app/projects/[id]/page.jsx
import ProjectSingleClient from "./ProjectSingleClient";
import "./page.scss";

export default async function ProjectPage({ params }) {
  const p = await params;
  const id = Array.isArray(p?.id) ? p.id[0] : p?.id;
  const numericId = Number(id);
  return <ProjectSingleClient projectId={numericId} />;
}
