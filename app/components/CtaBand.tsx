import { CtaLink } from "./CtaLink";

export function CtaBand({
  title = "Put your event business on one workspace.",
  body = "Create your free account and publish your first event today.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="px-3 pb-16 sm:px-6">
      <div className="hero-wash mx-auto max-w-6xl rounded-[2rem] border border-line px-6 py-16 text-center sm:py-20">
        <h2 className="font-display h-section mx-auto max-w-2xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted">{body}</p>
        <div className="mt-8">
          <CtaLink>Sign up free</CtaLink>
        </div>
      </div>
    </section>
  );
}
