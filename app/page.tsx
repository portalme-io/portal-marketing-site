import Link from "next/link";
import { ClaimForm } from "./components/ClaimForm";
import { CtaBand } from "./components/CtaBand";
import { Faq } from "./components/Faq";
import { FeatureTabs } from "./components/FeatureTabs";
import { BrandsMock } from "./components/Mocks";
import { PortalLogo } from "./components/PortalLogo";
import { MORE_ACTS } from "./lib/site";

const STEPS = [
  {
    n: "1",
    title: "Open your portal",
    body: "Name your workspace and start adding events, posts and photos. Add your brand colors, fonts and logo with Portal Pro.",
  },
  {
    n: "2",
    title: "Step inside and publish your first event",
    body: "Add the date, venue, imagery and a map. It shows on your public calendar and event page.",
  },
  {
    n: "3",
    title: "Invite your audience in",
    body: "With Portal Pro, send a newsletter, link Eventbrite tickets and schedule Instagram posts from the same workspace.",
  },
];

const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Home() {
  return (
    <>
      {/* Hero: centered, one sentence, the sign-up field is the CTA. */}
      <section className="hero-wash hero-portal -mt-[4.75rem] px-5 pb-16 pt-40 text-center sm:px-8 sm:pb-20 sm:pt-44">
        <PortalLogo className="mx-auto mb-6 size-20 sm:size-24" />
        <h1 className="font-display h-hero rise mx-auto max-w-4xl" style={rise(0)}>
          Your portal is open.{" "}
          <span className="text-accent">One workspace for your whole event business.</span>
        </h1>
        <p
          className="rise mx-auto mt-6 max-w-xl text-lg text-muted sm:text-xl"
          style={rise(1)}
        >
          PortalMe runs your website, events, newsletter, social posts and audience
          in one place. No developer needed.
        </p>
        <div className="rise mt-10" style={rise(2)}>
          <ClaimForm />
          <p className="mt-4 text-sm text-muted">
            Free to start. Upgrade only if you need more.
          </p>
        </div>
      </section>

      {/* Tabbed product showcase */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <h2 className="font-display h-section mx-auto max-w-2xl text-center">
          Everything you publish and send, side by side.
        </h2>
        <div className="mt-12">
          <FeatureTabs />
        </div>
      </section>

      {/* The one dark band */}
      <section className="on-dark bg-ink px-5 py-20 text-white sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="font-display h-section">
              Step into a space that is all yours.
            </h2>
            <p className="mt-5 max-w-md text-lg text-white/75">
              PortalMe stays in the background. Each workspace gets its own
              colors, fonts and logo with Portal Pro, so your public site looks like
              you, not like us.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Also included">
              {MORE_ACTS.map((a) => (
                <li
                  key={a}
                  className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/85"
                >
                  {a}
                </li>
              ))}
            </ul>
            <Link
              href="/features/site"
              className="mt-8 inline-flex min-h-11 items-center font-semibold underline underline-offset-4 decoration-white/40 hover:decoration-white"
            >
              See site and branding
            </Link>
          </div>
          <BrandsMock />
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <h2 className="font-display h-section max-w-xl">
          Open your portal in three steps.
        </h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="rounded-3xl bg-soft p-7">
              <span className="font-display grid size-10 place-items-center rounded-full bg-ink text-lg font-bold text-white">
                {s.n}
              </span>
              <h3 className="font-display h-card mt-6">{s.title}</h3>
              <p className="mt-3 text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-[0.7fr_1.3fr]">
        <h2 className="font-display h-section">Questions, answered.</h2>
        <Faq />
      </section>

      <CtaBand />
    </>
  );
}
