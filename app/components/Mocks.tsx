import type { FeatureSlug } from "../lib/site";

/*
 * Illustrative product panels built in code. All names, dates and copy are
 * synthetic sample data, labeled as such where shown.
 */

function Frame({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <figure
      className={`shadow-float overflow-hidden rounded-3xl border border-line bg-white text-ink ${className}`}
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
        </span>
        <span className="text-sm font-semibold">{title}</span>
        <span className="rounded-full bg-soft px-2.5 py-1 text-xs font-medium text-muted">
          Sample data
        </span>
      </div>
      <div className="bg-soft/60 p-4 sm:p-6">{children}</div>
    </figure>
  );
}

const card = "rounded-2xl border border-line bg-white";

export function EventsMock({ className }: { className?: string }) {
  const rows = [
    { d: "14", m: "MAR", n: "Warehouse Sessions Vol. 4", v: "Eventbrite linked", live: true },
    { d: "29", m: "MAR", n: "Rooftop Brunch Series", v: "Published", live: true },
    { d: "12", m: "APR", n: "Spring Showcase Night", v: "Draft", live: false },
  ];
  return (
    <Frame title="Events" className={className}>
      <ul className="grid gap-3">
        {rows.map((r) => (
          <li
            key={r.n}
            className={`${card} grid grid-cols-[3rem_1fr] items-center gap-x-4 gap-y-2 p-3 sm:grid-cols-[3.5rem_1fr_auto]`}
          >
            <div className="rounded-xl bg-soft py-1.5 text-center leading-none">
              <div className="font-display text-2xl font-bold">{r.d}</div>
              <div className="mt-1 text-xs font-medium text-muted">{r.m}</div>
            </div>
            <div className="min-w-0">
              <p className="font-semibold sm:truncate">{r.n}</p>
              <p className="text-sm text-muted">Main hall</p>
            </div>
            <span
              className={`col-start-2 justify-self-start rounded-full px-3 py-1 text-xs font-semibold sm:col-start-auto sm:justify-self-auto ${
                r.live ? "bg-accent-soft text-accent" : "bg-soft text-muted"
              }`}
            >
              {r.v}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between rounded-full bg-ink px-5 py-3 text-white">
        <span className="font-semibold">New event</span>
        <span aria-hidden="true" className="text-xl leading-none">
          +
        </span>
      </div>
    </Frame>
  );
}

export function NewsletterMock({ className }: { className?: string }) {
  return (
    <Frame title="Newsletter" className={className}>
      <div className={`${card} p-5`}>
        <p className="text-xs font-medium text-muted">Subject</p>
        <p className="font-semibold">Doors open Friday: what is on this month</p>
        <hr className="my-4 border-line" />
        <div className="grid gap-2" aria-hidden="true">
          <div className="h-3 w-11/12 rounded-full bg-line" />
          <div className="h-3 w-4/5 rounded-full bg-line" />
          <div className="h-3 w-9/12 rounded-full bg-line" />
        </div>
        <div className="mt-5 grid grid-cols-[3rem_1fr] items-center gap-3 rounded-xl bg-soft p-3">
          <div className="text-center leading-none">
            <span className="font-display text-2xl font-bold">14</span>
            <span className="mt-1 block text-xs font-medium text-muted">MAR</span>
          </div>
          <p className="font-semibold">Warehouse Sessions Vol. 4</p>
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <span className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white">
          Send newsletter
        </span>
      </div>
    </Frame>
  );
}

export function SocialMock({ className }: { className?: string }) {
  return (
    <Frame title="Social posts" className={className}>
      <div className="grid gap-4 sm:grid-cols-[1fr_9rem]">
        <div className={`${card} p-5`}>
          <p className="font-semibold">
            Warehouse Sessions Vol. 4 is live. Doors 9pm, tickets on our site.
          </p>
          <p className="mt-2 text-sm text-muted">#livemusic #warehouse</p>
          <div className="mt-4 flex gap-2">
            <span className="rounded-full bg-soft px-3 py-1 text-xs font-semibold text-muted">
              Draft
            </span>
            <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
              Ready
            </span>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="grid aspect-square place-items-center rounded-2xl bg-ink text-white"
        >
          <span className="font-display text-5xl font-bold leading-none">
            14
            <span className="mt-1 block text-lg font-medium">MAR</span>
          </span>
        </div>
      </div>
    </Frame>
  );
}

function MiniSite({
  name,
  bg,
  fg,
  accent,
  heading,
}: {
  name: string;
  bg: string;
  fg: string;
  accent: string;
  heading: string;
}) {
  return (
    <div
      className="rounded-2xl border border-line p-4"
      style={{ background: bg, color: fg }}
    >
      <div className="flex items-center justify-between text-sm font-semibold">
        <span style={{ fontFamily: heading }} className="text-lg">
          {name}
        </span>
        <span className="flex gap-3 opacity-80">
          <span>Events</span>
          <span>Gallery</span>
        </span>
      </div>
      <p
        className="mt-6 text-3xl leading-none sm:text-4xl"
        style={{ fontFamily: heading }}
      >
        This weekend
      </p>
      <div className="mt-4 flex items-center gap-3">
        <span
          className="rounded-full px-4 py-1.5 text-sm font-semibold"
          style={{ background: accent, color: bg }}
        >
          Get tickets
        </span>
        <span className="h-2 w-16 rounded-full" style={{ background: fg, opacity: 0.3 }} />
      </div>
    </div>
  );
}

export function BrandsMock({ className }: { className?: string }) {
  return (
    <Frame title="Your site, your brand" className={className}>
      <div className="grid gap-3 sm:grid-cols-2">
        <MiniSite
          name="Velvet Hour"
          bg="#17120d"
          fg="#f4e7c8"
          accent="#e0b14a"
          heading="Georgia, serif"
        />
        <MiniSite
          name="Fresh Fork"
          bg="#f2f7ef"
          fg="#12351f"
          accent="#2f8f4e"
          heading="Trebuchet MS, sans-serif"
        />
      </div>
    </Frame>
  );
}

export function UsersMock({ className }: { className?: string }) {
  const stats = [
    { l: "Total users", v: "248" },
    { l: "With location", v: "212" },
    { l: "Unknown", v: "36" },
  ];
  const areas = [
    { n: "Brooklyn, NY", p: 38 },
    { n: "Queens, NY", p: 24 },
    { n: "Newark, NJ", p: 11 },
  ];
  const members = [
    { e: "ava@example.com", c: "Brooklyn, NY" },
    { e: "jordan@example.com", c: "Queens, NY" },
  ];
  return (
    <Frame title="Users and analytics" className={className}>
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <div key={s.l} className={`${card} p-3`}>
            <p className="text-xs font-medium text-muted">{s.l}</p>
            <p className="font-display mt-1 text-2xl font-bold">{s.v}</p>
          </div>
        ))}
      </div>
      <ul className={`${card} mt-3 grid gap-3 p-4`}>
        {areas.map((a) => (
          <li key={a.n} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5 text-sm">
            <span className="font-medium">{a.n}</span>
            <span className="text-muted">{a.p}%</span>
            <span className="col-span-2 h-1.5 rounded-full bg-soft" aria-hidden="true">
              <span className="block h-full rounded-full bg-accent" style={{ width: `${a.p}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <ul className="mt-3 grid gap-2">
        {members.map((m) => (
          <li key={m.e} className={`${card} flex items-center justify-between gap-3 px-4 py-3 text-sm`}>
            <span className="min-w-0 truncate font-medium">{m.e}</span>
            <span className="shrink-0 text-muted">{m.c}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function FeatureMock({
  slug,
  className,
}: {
  slug: FeatureSlug;
  className?: string;
}) {
  switch (slug) {
    case "events":
      return <EventsMock className={className} />;
    case "newsletter":
      return <NewsletterMock className={className} />;
    case "social-posts":
      return <SocialMock className={className} />;
    case "users":
      return <UsersMock className={className} />;
    case "site":
      return <BrandsMock className={className} />;
  }
}
