import type { ReactNode } from "react";
import { SIGN_UP_URL } from "../lib/site";

type Props = {
  children?: ReactNode;
  /** "dark" is the default black pill; "light" is a white pill for dark grounds. */
  tone?: "dark" | "light";
  className?: string;
};

export const PILL_BASE =
  "pill inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full px-6 py-3.5 text-base font-semibold leading-none";

/** The one button style: a solid pill. Always leads to the app's sign-up route. */
export function CtaLink({
  children = "Sign up free",
  tone = "dark",
  className = "",
}: Props) {
  const tones =
    tone === "dark"
      ? "bg-ink text-white hover:bg-[#2a2a33]"
      : "bg-white text-ink hover:bg-[#e9e9f0]";
  return (
    <a href={SIGN_UP_URL} className={`${PILL_BASE} ${tones} ${className}`}>
      {children}
    </a>
  );
}
