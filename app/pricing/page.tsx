import type { Metadata } from "next";
import { CtaBand } from "../components/CtaBand";
import { CtaLink } from "../components/CtaLink";
import { Faq } from "../components/Faq";
import { ADDON, PLANS } from "../lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Portal Free is $0. Portal Pro is $20/month per workspace with custom branding, newsletter, Eventbrite and Instagram.",
};

function Check() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="mt-0.5 size-5 shrink-0 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

export default function PricingPage() {
  return (
    <>
      <section className="hero-wash -mt-[4.75rem] px-5 pb-16 pt-40 text-center sm:px-8">
        <h1 className="font-display h-hero mx-auto max-w-3xl">
          Start free. Upgrade when you are ready.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted sm:text-xl">
          Pricing is per workspace, not per person. Add Portal Pro any time
          for branding, newsletter, Eventbrite and Instagram.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <ul className="grid gap-4 md:grid-cols-2">
          {PLANS.map((plan) => (
            <li
              key={plan.name}
              className={`flex flex-col rounded-3xl p-8 ${
                plan.highlight
                  ? "bg-ink text-white"
                  : "border border-line bg-white"
              }`}
            >
              <h2 className="font-display h-card">{plan.name}</h2>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-5xl font-bold tracking-tight">
                  {plan.price}
                </span>
                {plan.per ? (
                  <span
                    className={plan.highlight ? "text-white/70" : "text-muted"}
                  >
                    {plan.per}
                  </span>
                ) : null}
              </p>
              <p className={`mt-3 ${plan.highlight ? "text-white/75" : "text-muted"}`}>
                {plan.blurb}
              </p>
              <ul className="mt-6 grid flex-1 content-start gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <CtaLink tone={plan.highlight ? "light" : "dark"} className="w-full">
                  {plan.highlight ? "Start free, upgrade later" : "Sign up free"}
                </CtaLink>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-col gap-2 rounded-3xl bg-soft p-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div>
            <h2 className="font-display h-card">{ADDON.name}</h2>
            <p className="mt-2 max-w-xl text-muted">{ADDON.blurb}</p>
          </div>
          <p className="flex shrink-0 items-baseline gap-1">
            <span className="font-display text-3xl font-bold tracking-tight">
              {ADDON.price}
            </span>
            <span className="text-muted">{ADDON.per}</span>
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-[0.7fr_1.3fr]">
        <h2 className="font-display h-section">Questions, answered.</h2>
        <Faq />
      </section>

      <CtaBand />
    </>
  );
}
