import { notFound } from "next/navigation";
import { projects } from "@/content/projects";

export default async function ProjectsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "en" && lang !== "zh") notFound();
  const zh = lang === "zh";
  return <main>
    <section className="page-hero"><h1>{zh ? "研究項目" : "Research Projects"}</h1><p>{zh ? "研究計劃、合作項目及相關科研工作。" : "Research programmes, collaborations and scientific work."}</p></section>
    <section className="content">
      {projects.length === 0 ? <div className="empty-note">{zh ? "項目資料尚待加入。請編輯 content/projects.ts。" : "Project details will be added here. Edit content/projects.ts to add projects."}</div> :
      projects.map((p, i) => <article className="item" key={`${p.titleEn}-${i}`}>
        <h2>{zh ? p.titleZh || p.titleEn : p.titleEn}</h2><div className="meta">{p.year || ""}</div>
        <p>{zh ? p.summaryZh || p.summaryEn : p.summaryEn}</p>
        {p.url ? <a className="inline-link" href={p.url} target="_blank" rel="noreferrer">{zh ? "了解更多" : "Learn more"} →</a> : null}
      </article>)}
    </section>
  </main>;
}
