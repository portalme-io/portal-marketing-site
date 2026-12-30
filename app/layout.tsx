import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SITE_ORIGIN } from "./lib/site";

const display = localFont({
  src: "./fonts/onest-latin.woff2",
  variable: "--font-display",
  weight: "100 900",
  display: "swap",
});

const body = localFont({
  src: "./fonts/hanken-grotesk-latin.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: "PortalMe: your portal is open",
    template: "%s | PortalMe",
  },
  description:
    "Your portal is open. Run your website, events, newsletter and social posts from one workspace. No developer needed. Open your portal free.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        {/* Repeat visits in this session skip the hero portal animation before first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(sessionStorage.getItem("portalme-open-seen"))document.documentElement.setAttribute("data-portal-seen","")}catch(e){}',
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-2 focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
