"use client";

import Link from "next/link";
import { useState } from "react";
import { withBasePath } from "@/lib/base-path";
import { shortTermStays, stayCopy } from "@/lib/stays";
import { cn } from "@/lib/utils";

type FilterId = "all" | "2" | "4" | "6" | "12";

const filters: { id: FilterId; label: string }[] = [
  { id: "all", label: "All stays" },
  { id: "2", label: "Studio · 2 guests" },
  { id: "4", label: "2 Bed · 4 guests" },
  { id: "6", label: "3 Bed · 6 guests" },
  { id: "12", label: "Whole Home · 12 guests" },
];

const comingSoonSlots = [
  {
    id: "coming-soon-bowmanville",
    location: "Bowmanville, ON · Near OPG Darlington",
    title: "Bowmanville Stay",
    specs: "Walk-out private stay minutes from OPG Darlington and Highway 401. Opening soon.",
    image: withBasePath("/stays/coming-soon-bowmanville.jpg"),
  },
  {
    id: "coming-soon-thornhill",
    location: "Thornhill, ON · High-Floor Condo",
    title: "Thornhill Studio Condo",
    specs: "High-floor studio condo with balcony skyline views and a modern kitchen. Opening soon.",
    image: withBasePath("/stays/coming-soon-thornhill.jpg"),
  },
];

export function StaysGrid({ pricesByProperty }: { pricesByProperty: Record<string, number | null> }) {
  const [filter, setFilter] = useState<FilterId>("all");

  const visibleStays = shortTermStays.filter((stay) => {
    if (filter === "all") return true;
    return stayCopy[stay.slug].sleeps === filter;
  });

  const showComingSoon = filter === "all";

  return (
    <section id="stays" aria-label="Available stays" className="scroll-mt-24">
      <div className="mb-8 flex flex-wrap items-center gap-2.5">
        {filters.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={active}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                active
                  ? "border-ink bg-ink text-surface"
                  : "border-line bg-surface text-ink hover:border-ink/40 hover:bg-soft"
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <ul className="grid gap-8 md:grid-cols-2">
        {visibleStays.map((stay) => {
          const copy = stayCopy[stay.slug];
          const price = pricesByProperty[stay.propertyId];
          return (
            <li key={stay.slug}>
              <Link
                href={`/short-term-stays/${stay.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-surface transition-colors hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <div className="relative overflow-hidden bg-soft">
                  {stay.video && (
                    // eslint-disable-next-line @next/next/no-img-element -- static local poster for instant load
                    <img
                      src={stay.video.poster}
                      alt={stay.name}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-surface/95 px-3.5 py-1.5 text-xs font-semibold text-ink shadow-sm backdrop-blur-sm">
                    Sleeps {copy.sleeps}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-label text-muted">{stay.details}</p>
                  <h2 className="mt-2 font-display text-3xl leading-tight text-ink">{stay.name}</h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{stay.intro}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                    {typeof price === "number" ? (
                      <p className="text-base text-muted">
                        <span className="font-semibold text-ink">From ${price}</span> / night
                      </p>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-medium text-surface transition-colors group-hover:bg-ink/85 sm:w-auto">
                      Check dates &amp; book
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}

        {showComingSoon &&
          comingSoonSlots.map((slot) => (
            <li key={slot.id}>
              <Link
                href="/contact"
                className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-dashed border-line bg-surface/70 transition-colors hover:border-ink/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden bg-soft px-6 text-center">
                  {slot.image && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element -- static coming-soon teaser photo */}
                      <img
                        src={slot.image}
                        alt={slot.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full scale-105 object-cover blur-[3px] transition-transform duration-500 group-hover:scale-110"
                      />
                      <div aria-hidden className="absolute inset-0 bg-black/20" />
                    </>
                  )}
                  <span className="relative z-10 rounded-full border border-line bg-surface/95 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink shadow-sm backdrop-blur-sm">
                    Coming soon
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-label text-muted">{slot.location}</p>
                  <h2 className="mt-2 font-display text-3xl leading-tight text-ink/80">{slot.title}</h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{slot.specs}</p>
                  <div className="mt-auto pt-6">
                    <span className="inline-flex w-full items-center justify-center rounded-full border border-line bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors group-hover:bg-soft sm:w-auto">
                      Ask about upcoming dates
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
