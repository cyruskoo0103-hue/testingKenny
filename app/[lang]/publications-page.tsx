import { notFound } from "next/navigation";
import { publications } from "@/content/publications";

export default async function PublicationsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "en" && lang !== "zh") notFound();

  const zh = lang === "zh";
  const peerReviewed = publications.filter((p) => p.category === "peer-reviewed");
  const other = publications.filter((p) => p.category === "other");

  const renderPublications = (items: typeof publications) =>
    [...items]
      .sort((a, b) => b.year - a.year)
      .map((p, i) => (
        <article className="item" key={`${p.titleEn}-${i}`}>
          <h2>{zh ? p.titleZh || p.titleEn : p.titleEn}</h2>
          {zh && <p className="meta">{p.titleEn}</p>}
          <div className="meta">{[p.authors, p.venue, p.year].filter(Boolean).join(" · ")}</div>
          {p.doi ? <p className="meta">DOI: {p.doi}</p> : null}
          {zh ? (p.summaryZh ? <p>{p.summaryZh}</p> : null) : (p.summaryEn ? <p>{p.summaryEn}</p> : null)}
          {p.url ? (
            <a className="inline-link" href={p.url} target="_blank" rel="noreferrer">
              {p.linkLabel || (zh ? "查看論文" : "Read publication")} →
            </a>
          ) : null}
        </article>
      ));

  return (
    <main>
      <section className="page-hero">
        <h1>{zh ? "學術論文" : "Publications"}</h1>
        <p>
          {zh
            ? "同行評審期刊論文，以及其他精選出版物（包括會議論文集及 arXiv 論文）。"
            : "Peer-reviewed journal papers and other selected publications, including conference proceedings and arXiv papers."}
        </p>
      </section>
      <section className="content">
        {publications.length === 0 ? (
          <div className="empty-note">
            {zh
              ? "論文資料尚待加入。請編輯 content/publications.ts。"
              : "Publication details will be added here. Edit content/publications.ts to add papers."}
          </div>
        ) : (
          <>
            <section>
              <h2>{zh ? "同行評審期刊論文" : "Peer-reviewed Papers"}</h2>
              {renderPublications(peerReviewed)}
            </section>
            <section>
              <h2>
                {zh
                  ? "其他精選出版物（會議論文集及 arXiv 論文）"
                  : "Other Selected Publications (Conference Proceedings and arXiv Papers)"}
              </h2>
              {renderPublications(other)}
            </section>
          </>
        )}
      </section>
    </main>
  );
}
