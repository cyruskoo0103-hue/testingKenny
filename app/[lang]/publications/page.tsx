import { notFound } from "next/navigation";
import { publications } from "@/content/publications";

export default async function PublicationsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "en" && lang !== "zh") notFound();
  const zh = lang === "zh";
  return <main>
    <section className="page-hero"><h1>{zh ? "學術論文" : "Publications"}</h1><p>{zh ? "期刊論文、會議論文及其他學術出版物。" : "Journal articles, conference papers and other scholarly publications."}</p></section>
    <section className="content">
      {publications.length === 0 ? <div className="empty-note">{zh ? "論文資料尚待加入。請編輯 content/publications.ts。" : "Publication details will be added here. Edit content/publications.ts to add papers."}</div> :
      publications.map((p, i) => <article className="item" key={`${p.titleEn}-${i}`}>
        <h2>{zh ? p.titleZh || p.titleEn : p.titleEn}</h2>
        <div className="meta">{[p.authors, p.venue, p.year].filter(Boolean).join(" · ")}</div>
        {p.doi ? <p className="meta">DOI: {p.doi}</p> : null}
        {p.url ? <a className="inline-link" href={p.url} target="_blank" rel="noreferrer">{zh ? "查看論文" : "Read publication"} →</a> : null}
      </article>)}
    </section>
  </main>;
}
