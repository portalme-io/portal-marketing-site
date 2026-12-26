import type { ReactNode } from "react";
import { LEGAL_LAST_UPDATED } from "../lib/site";

export function LegalDocument({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="hero-wash -mt-[4.75rem] px-5 pb-12 pt-40 text-center sm:px-8">
        <h1 className="font-display h-hero mx-auto max-w-3xl">{title}</h1>
        <p className="mt-5 text-sm text-muted">Last updated {LEGAL_LAST_UPDATED}</p>
      </section>
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-8 sm:px-8">{children}</div>
    </>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-10 grid gap-3 leading-relaxed text-muted">
      <h2 className="font-display h-card text-ink">{title}</h2>
      {children}
    </section>
  );
}

export function LegalList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export const legalLink =
  "font-medium text-ink underline underline-offset-4 decoration-line hover:decoration-ink";
