import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CtaBand } from "../../components/CtaBand";
import { CtaLink } from "../../components/CtaLink";
import { FeatureList } from "../../components/FeatureList";
import { FeatureMock } from "../../components/Mocks";
import { FEATURES, getFeature } from "../../lib/site";

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) return {};
  return { title: feature.name, description: feature.summary };
}

type Params = Promise<{ slug: string }>;

export default function FeaturePage({ params }: { params: Params }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh]" aria-busy="true" aria-label="Loading feature" />
      }
    >
      <FeatureContent params={params} />
    </Suspense>
  );
}

async function FeatureContent({ params }: { params: Params }) {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) notFound();

  return (
    <>
      <section className="hero-wash -mt-[4.75rem] px-5 pb-16 pt-36 sm:px-8 sm:pb-24 sm:pt-40">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <h1 className="font-display h-hero">{feature.name}</h1>
            <p className="font-display mt-4 text-2xl font-semibold tracking-tight text-accent">
              {feature.tagline}
            </p>
            <p className="mt-5 max-w-lg text-lg text-muted">{feature.summary}</p>
            <div className="mt-8">
              <CtaLink>Sign up free</CtaLink>
            </div>
          </div>
          <FeatureMock slug={feature.slug} />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
        <h2 className="font-display h-section">What you can do</h2>
        <ul className="mt-8 grid gap-3">
          {feature.setList.map((item) => (
            <li
              key={item}
              className="grid grid-cols-[2.5rem_1fr] items-center gap-4 rounded-2xl bg-soft px-5 py-5 text-lg font-medium"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-9 rounded-full bg-accent-soft p-2 text-accent"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 12.5l5 5L20 6.5" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
        <h2 className="font-display h-section mb-8">More from PortalMe</h2>
        <FeatureList exclude={feature.slug} />
      </section>

      <CtaBand />
    </>
  );
}
