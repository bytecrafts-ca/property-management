"use client";

import Link from "next/link";
import { useState } from "react";
import { shortTermStays, stayCopy } from "@/lib/stays";
import { cn } from "@/lib/utils";

type FilterId = "all" | "2" | "4" | "6" | "12";

const filters: { id: FilterId; label: string }[] = [
  { id: "all", label: "All stays" },
  { id: "2", label: "2 guests · Studio" },
  { id: "4", label: "4 guests · 2 Bed" },
  { id: "6", label: "6 guests · 3 Bed" },
  { id: "12", label: "12 guests · Whole Home" },
];

const comingSoonSlots = [
  {
    id: "coming-soon-whitby",
    location: "Whitby, Ontario",
    title: "New Whitby Short Term Stay",
    specs: "Opening soon · Private suite",
  },
  {
    id: "coming-soon-durham",
    location: "Durham Region, Ontario",
    title: "New Durham Short Term Stay",
    specs: "Opening soon · Direct booking",
  },
];

export function StaysGrid() {
  const [filter, setFilter] = useState<FilterId>("all");

  const visibleStays = shortTermStays.filter((stay) => {
    if (filter === "all") return true;
    return stayCopy[stay.slug].sleeps === filter;
  });

  const showComingSoon = filter === "all";

  return (
    <section id="stays" aria-label="Available stays" className="scroll-mt-24">
      <div className="mb-7 flex flex-wrap items-center gap-2">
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

      <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {visibleStays.map((stay) => {
          const copy = stayCopy[stay.slug];
          return (
            <li key={stay.slug}>
              <Link
                href={`/short-term-stays/${stay.slug}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <div className="relative overflow-hidden rounded-2xl bg-soft">
                  {stay.video && (
                    // eslint-disable-next-line @next/next/no-img-element -- static local poster for instant load
                    <img
                      src={stay.video.poster}
                      alt={stay.name}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-surface/95 px-3 py-1 text-xs font-semibold text-ink shadow-sm backdrop-blur-sm">
                    Book direct · 0% Airbnb fee
                  </span>
                </div>

                <div className="mt-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-[15px] font-semibold text-ink">Whitby, Ontario</p>
                    <span className="text-xs font-medium text-muted">Sleeps {copy.sleeps}</span>
                  </div>
                  <h2 className="mt-0.5 text-[15px] text-ink/90">{stay.name}</h2>
                  <p className="mt-0.5 text-sm text-muted">{stay.details}</p>
                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline underline-offset-4 group-hover:opacity-75">
                    Check dates &amp; book
                    <span aria-hidden>→</span>
                  </p>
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
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-line bg-soft px-6 text-center transition-colors group-hover:border-ink/30">
                  <span className="rounded-full border border-line bg-surface px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-muted">
                    Coming soon
                  </span>
                  <p className="mt-3 max-w-[200px] text-xs leading-relaxed text-muted">
                    New direct-booking stay opening soon
                  </p>
                </div>

                <div className="mt-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-[15px] font-semibold text-ink/75">{slot.location}</p>
                    <span className="text-xs font-medium text-muted">Upcoming</span>
                  </div>
                  <h2 className="mt-0.5 text-[15px] text-ink/75">{slot.title}</h2>
                  <p className="mt-0.5 text-sm text-muted">{slot.specs}</p>
                  <p className="mt-2.5 text-sm font-medium text-muted underline underline-offset-4 group-hover:text-ink">
                    Ask about upcoming dates
                  </p>
                </div>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
