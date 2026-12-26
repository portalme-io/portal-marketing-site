import type { Metadata } from "next";
import { CtaBand } from "../components/CtaBand";
import { FeatureList } from "../components/FeatureList";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Events, newsletter, social posts and a branded website, all in one PortalMe workspace.",
};

export default function FeaturesPage() {
  return (
    <>
      <section className="hero-wash -mt-[4.75rem] px-5 pb-16 pt-40 text-center sm:px-8">
        <h1 className="font-display h-hero mx-auto max-w-3xl">
          One workspace for everything you publish.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted sm:text-xl">
          Everything your event business publishes and sends, in one place.
          Pick a feature to see how it works.
        </p>
      </section>
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <FeatureList />
      </div>
      <CtaBand />
    </>
  );
}
