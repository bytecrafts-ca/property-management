import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { StaysHashRedirect } from "@/components/stays/stays-hash-redirect";
import { buildMetadata } from "@/lib/seo/meta";
import { faqSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site";
import { shortTermStays, stayCopy, stayFaqs } from "@/lib/stays";

export const metadata: Metadata = buildMetadata("/short-term-stays");

const whyBookDirect = [
  {
    title: "Book with the team that runs the home",
    body: "9th Star Property Management manages all four stays. Questions go to the same team you book with.",
  },
  {
    title: "Prices include all fees",
    body: "The price you see includes all fees. No hidden fees.",
  },
  {
    title: "Self check-in",
    body: "Smart lock entry. Door codes are sent 3 days before check-in.",
  },
];

export default function ShortTermStaysPage() {
  return (
    <div className="bg-paper px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-32 md:px-10" data-nav="light">
      <JsonLd data={faqSchema(stayFaqs)} />
      <StaysHashRedirect />

      <div className="mx-auto max-w-6xl">
        <p className="pill-label mb-4 inline-block">Short term stays · Whitby</p>
        <h1 className="text-display-md mb-5 max-w-3xl">Short term rentals in Whitby. Book direct.</h1>
        <p className="prose-dek mb-12 max-w-2xl text-muted">
          Four private stays in one downtown Whitby home, from a studio to the whole house for 12. Pick your place,
          choose your dates, and book straight with 9th Star Property Management.
        </p>

        <ul className="grid gap-5 sm:grid-cols-2">
          {shortTermStays.map((stay) => {
            const copy = stayCopy[stay.slug];
            return (
              <li key={stay.slug}>
                <Link
                  href={`/short-term-stays/${stay.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-line bg-surface transition-colors hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {stay.video && (
                    // eslint-disable-next-line @next/next/no-img-element -- static poster, decorative next to the text
                    <img
                      src={stay.video.poster}
                      alt=""
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-label text-muted mb-2">{stay.details}</p>
                    <h2 className="font-display text-2xl leading-tight">{stay.name}</h2>
                    <p className="mt-2 text-muted">{copy.best}</p>
                    <span className="mt-auto pt-5 text-sm font-medium underline underline-offset-4 group-hover:no-underline">
                      View and book
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <section className="mt-20 border-t border-line pt-12 sm:mt-24" aria-labelledby="why-heading">
          <h2 id="why-heading" className="font-display mb-8 text-2xl sm:text-3xl">
            Why book direct
          </h2>
          <div className="grid gap-10 md:grid-cols-3">
            {whyBookDirect.map((item) => (
              <div key={item.title}>
                <h3 className="mb-2 text-base font-semibold">{item.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 border-t border-line pt-12 sm:mt-24" aria-labelledby="compare-heading">
          <h2 id="compare-heading" className="font-display mb-6 text-2xl sm:text-3xl">
            Which stay fits you?
          </h2>
          <div className="overflow-x-auto rounded-[1rem] border border-line bg-surface">
            <table className="w-full min-w-[640px] text-left text-[15px]">
              <caption className="sr-only">Short term stays in Whitby compared</caption>
              <thead className="border-b border-line text-label text-muted">
                <tr>
                  <th scope="col" className="px-5 py-4 font-medium">Stay</th>
                  <th scope="col" className="px-5 py-4 font-medium">Sleeps</th>
                  <th scope="col" className="px-5 py-4 font-medium">Bedrooms</th>
                  <th scope="col" className="px-5 py-4 font-medium">Bathrooms</th>
                  <th scope="col" className="px-5 py-4 font-medium">Best for</th>
                </tr>
              </thead>
              <tbody>
                {shortTermStays.map((stay) => {
                  const copy = stayCopy[stay.slug];
                  return (
                    <tr key={stay.slug} className="border-b border-line last:border-0">
                      <th scope="row" className="px-5 py-4 font-medium">
                        <Link href={`/short-term-stays/${stay.slug}`} className="underline underline-offset-4">
                          {stay.tabLabel}
                        </Link>
                      </th>
                      <td className="px-5 py-4">{copy.sleeps}</td>
                      <td className="px-5 py-4">{copy.bedrooms}</td>
                      <td className="px-5 py-4">{copy.bathrooms}</td>
                      <td className="px-5 py-4 text-muted">{copy.best}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-20 border-t border-line pt-12 sm:mt-24" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-display mb-8 text-2xl sm:text-3xl">
            Questions about short term stays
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

        <section className="mt-20 rounded-[1.25rem] bg-soft p-6 sm:mt-24 sm:p-10" aria-labelledby="longterm-heading">
          <h2 id="longterm-heading" className="font-display mb-3 text-2xl sm:text-3xl">
            Staying longer?
          </h2>
          <p className="mb-6 max-w-2xl text-[15px] leading-relaxed text-muted">
            9th Star Property Management also manages long-term rentals across Durham Region. See the homes available
            now.
          </p>
          <Link
            href="/available-rentals"
            className="inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-surface hover:bg-ink/90"
          >
            See available rentals
          </Link>
        </section>

        <p className="mt-16 text-center text-sm text-muted">
          Questions? Call or text{" "}
          <a
            href={`tel:${siteConfig.nap.phoneTel}`}
            className="whitespace-nowrap font-medium text-ink underline underline-offset-4 hover:no-underline"
          >
            {siteConfig.nap.phoneDisplay}
          </a>{" "}
          or email {siteConfig.nap.email}.
        </p>
      </div>
    </div>
  );
}
