import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kenny Lau | Academic Website",
  description: "Academic profile, research projects and publications."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
