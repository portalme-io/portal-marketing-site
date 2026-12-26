import Link from "next/link";
import { FEATURES, MORE_ACTS } from "../lib/site";

/**
 * Feature list as soft rounded rows. With `exclude`, the current feature is
 * left off and the "more" chips are dropped.
 */
export function FeatureList({ exclude }: { exclude?: string }) {
  const items = exclude ? FEATURES.filter((f) => f.slug !== exclude) : FEATURES;
  return (
    <div>
      <ul className="overflow-hidden rounded-3xl border border-line bg-white">
        {items.map((f) => (
          <li key={f.slug} className="border-b border-line last:border-b-0">
            <Link
              href={`/features/${f.slug}`}
              className="row-link grid items-center gap-2 px-6 py-6 sm:grid-cols-[1fr_auto] sm:gap-8 sm:px-8"
            >
              <div className="grid gap-1 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:items-center md:gap-8">
                <h3 className="font-display h-card">{f.name}</h3>
                <p className="max-w-lg text-muted">{exclude ? f.tagline : f.summary}</p>
              </div>
              <span aria-hidden="true" className="arrow hidden size-6 sm:block">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-full"
                >
                  <path d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {!exclude && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Also included">
          {MORE_ACTS.map((a) => (
            <li
              key={a}
              className="rounded-full bg-soft px-4 py-2 text-sm font-medium text-ink/80"
            >
              {a}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
