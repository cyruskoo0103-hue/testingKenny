export default function SiteFooter({ lang }: { lang: "en" | "zh" }) {
  return <footer className="site-footer"><div className="footer-inner">
    <span>© {new Date().getFullYear()} Kenny Lau</span>
    <span>{lang === "zh" ? "個人學術網站" : "Academic website"}</span>
  </div></footer>;
}
