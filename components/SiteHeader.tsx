import { navigation } from "@/content/site";
export default function SiteHeader({ lang }: { lang: "en" | "zh" }) {
  const labels = navigation[lang];
  return (
    <header className="site-header">
      <a className="brand" href={`/${lang}`}>Kenny Lau</a>
      <nav className="nav" aria-label="Main navigation">
        <a href={`/${lang}#about`}>{labels.about}</a>
        <a href={`/${lang}#research`}>{labels.research}</a>
        <a href={`/${lang}/projects`}>{labels.projects}</a>
        <a href={`/${lang}/publications`}>{labels.publications}</a>
        <a href={`/${lang}#contact`}>{labels.contact}</a>
        <a className="lang-switch" href={lang === "en" ? "/zh" : "/en"}>{lang === "en" ? "繁中" : "English"}</a>
      </nav>
    </header>
  );
}
