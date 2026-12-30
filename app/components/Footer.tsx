import Link from "next/link";
import { assetPath, FEATURES, SIGN_IN_URL, SIGN_UP_URL } from "../lib/site";

const linkClass = "text-white/75 underline-offset-4 hover:text-white hover:underline";
const headClass = "mb-1 text-sm font-semibold text-white";

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display flex items-center gap-3 text-3xl font-bold leading-none tracking-tight">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetPath("/portalme-logo.png")} alt="" width={36} height={36} className="size-9 rounded-full" />
            PortalMe
          </p>
          <p className="mt-4 max-w-xs text-white/70">
            Your portal is open: your website, events, newsletter, social posts and audience in one workspace.
          </p>
        </div>
        <nav aria-label="Features" className="grid content-start gap-2">
          <p className={headClass}>Features</p>
          {FEATURES.map((f) => (
            <Link key={f.slug} href={`/features/${f.slug}`} className={linkClass}>
              {f.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="Company" className="grid content-start gap-2">
          <p className={headClass}>PortalMe</p>
          <Link href="/features" className={linkClass}>
            All features
          </Link>
          <Link href="/pricing" className={linkClass}>
            Pricing
          </Link>
          <a href={SIGN_IN_URL} className={linkClass}>
            Sign in
          </a>
          <a href={SIGN_UP_URL} className={linkClass}>
            Sign up
          </a>
        </nav>
        <nav aria-label="Legal" className="grid content-start gap-2">
          <p className={headClass}>Legal</p>
          <Link href="/privacy" className={linkClass}>
            Privacy
          </Link>
          <Link href="/terms" className={linkClass}>
            Terms
          </Link>
          <Link href="/accessibility" className={linkClass}>
            Accessibility
          </Link>
        </nav>
      </div>
      <div className="border-t border-white/15 px-5 py-6 text-center text-sm text-white/65 sm:px-8">
        &copy; 2026 PortalMe. All rights reserved.
      </div>
    </footer>
  );
}
