import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ChromePublico } from "@/components/layout/ChromePublico";
import { siteConfig } from "@/lib/site-config";
import { imagemCompartilhamento } from "@/lib/seo";

/* Tipografia de design-system.md §3: serifada elegante para display/headings,
   sans de alta legibilidade para corpo e UI. */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

/* Serifada editorial: títulos e citações da home (Hero, Quem Somos, CTA).
   Servida do próprio site (arquivos variáveis do Google Fonts, subset latin,
   licença OFL): o download via next/font/google quebrava o build na Vercel
   depois que o Google passou a entregar a Cormorant como fonte variável. */
const cormorant = localFont({
  variable: "--font-cormorant",
  display: "swap",
  src: [
    { path: "./fonts/cormorant-garamond-latin.woff2", weight: "300 500", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-italic.woff2", weight: "300 500", style: "italic" },
  ],
  fallback: ["Georgia", "serif"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    // Padrão de título exigido em padroes-de-projeto.md §8
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    siteName: siteConfig.name,
    locale: "pt_BR",
    type: "website",
    images: [imagemCompartilhamento],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  // Comprova a posse do site no Google Search Console (propriedade "Prefixo do URL")
  verification: { google: "owqoX-tsI3QM90KQW20Oy8eYRgzrv47ZhAwDbGwvRxg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <ChromePublico>
          <Header />
        </ChromePublico>
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <ChromePublico>
          <Footer />
          <CookieBanner />
        </ChromePublico>
      </body>
    </html>
  );
}
