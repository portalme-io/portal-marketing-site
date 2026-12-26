import { FAQ } from "../lib/site";

export function Faq() {
  return (
    <div className="border-t border-line">
      {FAQ.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex min-h-16 items-center justify-between gap-6 py-4 text-lg font-semibold">
            {item.q}
            <span
              aria-hidden="true"
              className="plus grid size-9 shrink-0 place-items-center rounded-full bg-soft text-2xl font-normal leading-none"
            >
              +
            </span>
          </summary>
          <p className="max-w-2xl pb-6 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
