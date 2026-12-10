import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { notFound } from "next/navigation";

export default async function LanguageLayout({ children, params }: {
  children: React.ReactNode; params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "en" && lang !== "zh") notFound();
  return <><SiteHeader lang={lang} />{children}<SiteFooter lang={lang} /></>;
}
