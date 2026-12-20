import "./globals.css";
import { Header, Footer } from "../components/ui";
import { Inter } from "next/font/google";
import { IS_PREVIEW } from "../src/content/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Pristine Eye Care — Prime sight. Your style.",
  description: "Comprehensive eye exams, glaucoma screening, contact lens fitting and frames in Rumuola, Port Harcourt.",
  ...(IS_PREVIEW ? { robots: { index: false, follow: false } } : {}),
};

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <noscript><style>{`.lift{opacity:1!important;transform:none!important}`}</style></noscript>
      </body>
    </html>
  );
}
