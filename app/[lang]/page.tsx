import { notFound } from "next/navigation";
import { siteContent } from "@/content/site";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "en" && lang !== "zh") notFound();
  const c = siteContent[lang];
  return <main>
    <section className="hero"><div className="hero-inner">
      <div className="eyebrow">{c.tagline}</div>
      <h1>{c.headline}</h1><p>{c.intro}</p>
      <div className="hero-links">
        <a className="button" href={`/${lang}/projects`}>{lang === "zh" ? "瀏覽研究項目" : "Explore research"}</a>
        <a className="button secondary" href={`/${lang}/publications`}>{lang === "zh" ? "學術論文" : "View publications"}</a>
      </div>
    </div></section>
    <section className="section" id="about"><div className="container">
      <h2>{c.aboutTitle}</h2><p className="lead">{c.about}</p>
    </div></section>
    <section className="section soft" id="research"><div className="container">
      <h2>{c.researchTitle}</h2><p className="lead">{c.researchIntro}</p>
      <div className="grid">{c.research.map((item) => <article className="card" key={item.title}>
        <h3>{item.title}</h3><p>{item.description}</p>
      </article>)}</div>
    </div></section>
    <section className="section" id="contact"><div className="container">
      <h2>{c.contactTitle}</h2><p className="lead">{c.contactIntro}</p>
      {c.email ? <p>{c.emailLabel}: <a className="inline-link" href={`mailto:${c.email}`}>{c.email}</a></p> : null}
      <p><a className="inline-link" href="/files/cv.pdf">{lang === "zh" ? "下載履歷 PDF（加入檔案後啟用）" : "CV PDF (add your file to enable)"}</a></p>
    </div></section>
  </main>;
}
