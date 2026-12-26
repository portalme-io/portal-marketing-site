import Link from "next/link";
import { CtaLink } from "./CtaLink";
import { SIGN_IN_URL } from "../lib/site";

const linkClass =
  "rounded-full px-3 py-2 text-sm font-medium text-ink/80 hover:text-ink hover:bg-soft";

export function Header() {
  return (
    <header className="sticky top-3 z-40 px-3 pt-3 sm:px-6">
      <div className="shadow-soft mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full border border-line bg-white/90 py-2 pl-5 pr-2 backdrop-blur-md">
        <Link
          href="/"
          className="font-display text-xl font-bold leading-none tracking-tight"
          aria-label="PortalMe home"
        >
          Portal<span className="text-accent">Me</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Primary" className="flex items-center">
            <Link href="/features" className={linkClass}>
              Features
            </Link>
            <Link href="/pricing" className={linkClass}>
              Pricing
            </Link>
            <a href={SIGN_IN_URL} className={`hidden md:inline-block ${linkClass}`}>
              Sign in
            </a>
          </nav>
          <CtaLink className="!min-h-10 !px-4 !py-2.5 text-sm sm:!px-5">
            <span className="sm:hidden">Sign up</span>
            <span className="hidden sm:inline">Start for free</span>
          </CtaLink>
        </div>
      </div>
    </header>
  );
}
