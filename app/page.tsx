import { routes, parkingRates } from "./routes-data";
import Image from "next/image";

const ADDRESS =
  "Level 37, Menara Southpoint, Lingkaran Syed Putra, Mid Valley City, 59200 Kuala Lumpur";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Menara+Southpoint+Mid+Valley";

const NAV_LABELS: Record<string, string> = {
  car: "Car",
  "lrt-before-10": "LRT (Before 10am)",
  "lrt-after-10": "LRT (After 10am)",
  "ktm-mid-valley": "KTM Mid Valley",
};

function navShortLabel(id: string) {
  return NAV_LABELS[id] ?? id;
}

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Sticky top nav */}
      <nav className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2 font-semibold tracking-tight"
          >
            <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-accent" />
            <span className="hidden text-xs font-normal uppercase tracking-wider text-muted md:inline">
              Getting to
            </span>
            <span>Ryt Bank</span>
          </a>
          <div className="hidden items-center gap-1 text-sm text-muted lg:flex">
            {routes.map((r) => (
              <a
                key={r.id}
                href={`#${r.id}`}
                className="rounded-full px-3 py-1 transition-colors hover:bg-surface hover:text-foreground"
                title={r.label}
              >
                {r.letter}. {navShortLabel(r.id)}
              </a>
            ))}
          </div>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden shrink-0 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition-opacity hover:opacity-90 sm:inline-block"
          >
            Open in Maps
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(1200px 500px at 20% -10%, rgba(31,58,104,0.10), transparent 60%), radial-gradient(900px 500px at 85% 10%, rgba(17,18,24,0.06), transparent 60%)",
          }}
        />
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-16 md:grid-cols-[1.15fr_0.85fr] md:pt-24">
          <div>
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-xl font-medium tracking-normal text-muted sm:text-2xl md:text-3xl">
                The Unofficial Guide of
              </span>
              <span className="mt-2 block">
                Getting to <span className="text-accent">Ryt Bank</span>
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              A step-by-step guide to finding YTL Digital Bank Berhad — Level
              37, Menara Southpoint, in the heart of Mid Valley City. Made by a
              visitor, for visitors.
            </p>

            <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-border bg-surface/80 p-5 shadow-sm backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted">
                  Address
                </p>
                <p className="mt-1 max-w-md text-sm font-medium leading-snug">
                  {ADDRESS}
                </p>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-accent-dark"
              >
                Open in Google Maps
              </a>
            </div>

            {/* Route chips */}
            <div className="mt-10 flex flex-wrap gap-2">
              {routes.map((r) => (
                <a
                  key={r.id}
                  href={`#${r.id}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-accent hover:text-accent"
                >
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-foreground text-[10px] font-semibold text-background transition-colors group-hover:bg-accent">
                    {r.letter}
                  </span>
                  <span>{r.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Address card */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-accent/10 via-transparent to-foreground/5 blur-xl" />
            <div className="overflow-hidden rounded-3xl border border-border bg-surface p-8 shadow-xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
                Destination
              </p>
              <p className="mt-4 text-sm font-medium uppercase tracking-wider text-muted">
                Level
              </p>
              <p className="font-semibold leading-none text-accent" style={{ fontSize: "7rem" }}>
                37
              </p>
              <div className="mt-6 h-px w-full bg-border" />
              <p className="mt-6 text-lg font-semibold leading-tight text-foreground">
                Menara Southpoint
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Mid Valley City<br />
                Lingkaran Syed Putra<br />
                59200 Kuala Lumpur
              </p>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-dashed border-border px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-muted">
                Not affiliated with Ryt Bank
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Route sections */}
      <div className="mx-auto max-w-6xl px-6 pb-24">
        {routes.map((route, routeIdx) => (
          <section
            key={route.id}
            id={route.id}
            className="scroll-mt-24 border-t border-border py-16 md:py-20"
          >
            <header className="mb-10 flex flex-col gap-3 md:mb-14 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-sm font-semibold text-white">
                    {route.letter}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
                    Route {route.letter}
                  </span>
                </div>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                  {route.label}
                </h2>
                <p className="mt-2 max-w-xl text-muted">{route.tagline}</p>
              </div>
              <p className="text-sm text-muted">
                {route.steps.length} {route.steps.length === 1 ? "step" : "steps"}
              </p>
            </header>

            {/* Steps grid */}
            <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {route.steps.map((step, idx) => (
                <li
                  key={step.image}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/5">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="step-image object-cover"
                    />
                    <div className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold tracking-wide text-foreground shadow-sm backdrop-blur">
                      Step {idx + 1}
                    </div>
                  </div>
                  <div className="flex-1 p-5">
                    <p className="text-sm leading-relaxed text-foreground/85">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Parking rates table for car route */}
            {route.id === "car" && (
              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
                <RatesCard title="Standard Car Park" rows={parkingRates.standard} />
                <RatesCard title="Premier Car Park" rows={parkingRates.premier} />
              </div>
            )}

            {route.note && (
              <p className="mt-8 rounded-xl border border-accent/30 border-l-4 border-l-accent bg-accent/5 px-5 py-4 text-sm text-foreground/90 shadow-sm">
                <span className="font-semibold text-accent">Note · </span>
                {route.note}
              </p>
            )}

            {routeIdx < routes.length - 1 && (
              <div className="mt-16 flex justify-center">
                <a
                  href={`#${routes[routeIdx + 1].id}`}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  Next: {routes[routeIdx + 1].label}
                </a>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-medium text-foreground">
              The Unofficial Guide of Getting to Ryt Bank
            </p>
            <p className="mt-1">
              An independent wayfinding guide. Not affiliated with, endorsed by,
              or representing Ryt Bank or YTL Digital Bank Berhad.
            </p>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-medium text-foreground transition-opacity hover:opacity-70"
          >
            Back to top
          </a>
        </div>
      </footer>
    </main>
  );
}

function RatesCard({
  title,
  rows,
}: {
  title: string;
  rows: { label: string; weekday: string; weekend: string }[];
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <div className="border-b border-border bg-foreground px-5 py-3 text-sm font-semibold text-background">
        {title}
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted">
            <th className="px-5 py-3 font-medium">Duration</th>
            <th className="px-5 py-3 font-medium">Weekdays</th>
            <th className="px-5 py-3 font-medium">Weekends & PH</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-border/60 last:border-b-0">
              <td className="px-5 py-3 font-medium">{row.label}</td>
              <td className="px-5 py-3 text-foreground/80">{row.weekday}</td>
              <td className="px-5 py-3 text-foreground/80">{row.weekend}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
