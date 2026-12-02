import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { StaysHashRedirect } from "@/components/stays/stays-hash-redirect";
import { faqSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site";
import { shortTermStays, stayCopy, stayFaqs } from "@/lib/stays";

const whyBookDirect = [
  {
    title: "Book straight with us",
    body: "No middleman. You book directly with the team that runs the home.",
  },
  {
    title: "All fees included",
    body: "Clear pricing up front with no surprise platform markups.",
  },
  {
    title: "Easy self check-in",
    body: "Smart lock entry. Door codes are sent 3 days before you arrive.",
  },
];

const comingSoonStays = [
  {
    id: "coming-soon-1",
    label: "Coming soon · Whitby",
    title: "New Whitby Stay",
    description: "Another private short term rental is being prepared. Check back soon for open dates.",
  },
  {
    id: "coming-soon-2",
    label: "Coming soon · Durham Region",
    title: "New Durham Stay",
    description: "More direct-booking stays are on the way. Call or text us for upcoming group or extended dates.",
  },
];

export function StaysShowcase({ includeHashRedirect = false }: { includeHashRedirect?: boolean }) {
  return (
    <div className="bg-paper px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36 md:px-10" data-nav="light">
      <JsonLd data={faqSchema(stayFaqs)} />
      {includeHashRedirect && <StaysHashRedirect />}

      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="pill-label mb-5 inline-block">Whitby, ON · Direct Booking</p>
          <h1 className="text-display-lg mb-5">Short term stays in Whitby. Book direct.</h1>
          <p className="prose-dek text-muted">
            Private suites and a whole home near Whitby GO and the 401. Pick your space, choose your dates, and book
            straight with us.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#stays"
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-surface transition-colors hover:bg-ink/90"
            >
              Browse stays
            </a>
            <a
              href={`tel:${siteConfig.nap.phoneTel}`}
              className="rounded-full border border-line bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-soft"
            >
              Call {siteConfig.nap.phoneDisplay}
            </a>
          </div>
        </div>

        <section id="stays" aria-labelledby="stays-heading" className="mt-14 scroll-mt-24 sm:mt-16">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 id="stays-heading" className="font-display text-2xl sm:text-3xl">
              Available stays
            </h2>
            <p className="text-sm text-muted">4 bookable now · 2 coming soon</p>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2">
            {shortTermStays.map((stay) => {
              const copy = stayCopy[stay.slug];
              return (
                <li key={stay.slug}>
                  <Link
                    href={`/short-term-stays/${stay.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-line bg-surface transition-colors hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    {stay.video && (
                      <div className="overflow-hidden bg-soft">
                        {/* eslint-disable-next-line @next/next/no-img-element -- static poster */}
                        <img
                          src={stay.video.poster}
                          alt=""
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="text-label text-muted mb-2">{stay.details}</p>
                      <h3 className="font-display text-2xl leading-tight">{stay.name}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted">{copy.best}</p>
                      <div className="mt-auto pt-5">
                        <span className="inline-flex items-center rounded-full bg-ink px-4 py-2 text-sm font-medium text-surface transition-colors group-hover:bg-ink/85">
                          Check dates &amp; book
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}

            {comingSoonStays.map((slot) => (
              <li key={slot.id}>
                <div className="flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-dashed border-line bg-surface/70">
                  <div className="flex aspect-[16/10] w-full items-center justify-center bg-soft px-6 text-center">
                    <span className="pill-label">Coming soon</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-label text-muted mb-2">{slot.label}</p>
                    <h3 className="font-display text-2xl leading-tight text-ink/80">{slot.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{slot.description}</p>
                    <div className="mt-auto pt-5">
                      <Link
                        href="/contact"
                        className="inline-flex items-center rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-soft"
                      >
                        Inquire about upcoming dates
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20 border-t border-line pt-12 sm:mt-24" aria-labelledby="why-heading">
          <h2 id="why-heading" className="font-display mb-8 text-2xl sm:text-3xl">
            Why book direct
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {whyBookDirect.map((item) => (
              <div key={item.title}>
                <h3 className="mb-2 text-base font-semibold">{item.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 border-t border-line pt-12 sm:mt-24" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-display mb-8 text-2xl sm:text-3xl">
            Common questions
          </h2>
          <div className="divide-y divide-line border-y border-line">
            {stayFaqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                  {faq.question}
                  <span aria-hidden className="text-muted transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          className="mt-20 flex flex-col justify-between gap-6 rounded-[1.25rem] border border-line bg-surface p-6 sm:mt-24 sm:flex-row sm:items-center sm:p-8"
          aria-labelledby="pm-heading"
        >
          <div className="max-w-xl">
            <p className="text-label text-muted mb-2">For property owners</p>
            <h2 id="pm-heading" className="font-display text-2xl sm:text-3xl">
              Short-term and long-term property management
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Own a rental in Durham Region? We manage both short-term stays and long-term rentals.
            </p>
          </div>
          <Link
            href="/property-management"
            className="shrink-0 rounded-full border border-line px-5 py-2.5 text-center text-sm font-medium text-ink transition-colors hover:bg-soft"
          >
            Property management
          </Link>
        </section>
      </div>
    </div>
  );
}
