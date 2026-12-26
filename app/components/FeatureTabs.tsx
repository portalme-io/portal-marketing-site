"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { FEATURES } from "../lib/site";
import { FeatureMock } from "./Mocks";

/** Tabbed product showcase: one tab per feature, swapping a labeled sample mock. */
export function FeatureTabs() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const last = FEATURES.length - 1;
    let next = i;
    if (e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  }

  const feature = FEATURES[active];

  return (
    <div>
      <div
        role="tablist"
        aria-label="PortalMe features"
        className="mx-auto flex max-w-full flex-wrap justify-center gap-2"
      >
        {FEATURES.map((f, i) => {
          const on = i === active;
          return (
            <button
              key={f.slug}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`tab-${f.slug}`}
              aria-selected={on}
              aria-controls={`panel-${f.slug}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`pill min-h-11 rounded-full px-5 text-sm font-semibold ${
                on ? "bg-ink text-white" : "bg-soft text-ink hover:bg-line"
              }`}
            >
              {f.name}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${feature.slug}`}
        aria-labelledby={`tab-${feature.slug}`}
        className="mt-10 grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
      >
        <div key={`copy-${feature.slug}`} className="swap">
          <h3 className="font-display h-section">{feature.tagline}</h3>
          <p className="mt-5 max-w-md text-lg text-muted">{feature.summary}</p>
          <Link
            href={`/features/${feature.slug}`}
            className="mt-6 inline-flex min-h-11 items-center font-semibold underline underline-offset-4 decoration-line hover:decoration-ink"
          >
            See {feature.name.toLowerCase()}
          </Link>
        </div>
        <div key={`mock-${feature.slug}`} className="swap">
          <FeatureMock slug={feature.slug} />
        </div>
      </div>
    </div>
  );
}
