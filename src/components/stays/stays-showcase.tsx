import { JsonLd } from "@/components/seo/json-ld";
import { StaysGrid } from "@/components/stays/stays-grid";
import { StaysHashRedirect } from "@/components/stays/stays-hash-redirect";
import { faqSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site";
import { stayFaqs } from "@/lib/stays";

const highlights = [
  { label: "0% Airbnb fees", detail: "Book straight with the host" },
  { label: "4 pm self check-in", detail: "Smart lock code sent ahead" },
  { label: "Free parking", detail: "Driveway and street parking" },
  { label: "Walk to Whitby GO", detail: "2 min to Hwy 401" },
];

export function StaysShowcase({ includeHashRedirect = false }: { includeHashRedirect?: boolean }) {
  return (
    <div className="bg-paper px-5 pb-20 pt-24 sm:px-8 sm:pb-28 sm:pt-28 md:px-10" data-nav="light">
      <JsonLd data={faqSchema(stayFaqs)} />
      {includeHashRedirect && <StaysHashRedirect />}

      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-line pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-label text-muted mb-2">Whitby, Ontario · Direct Booking</p>
            <h1 className="text-display-md">Book your stay in Whitby</h1>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
              Private suites and a whole home near Whitby GO and the 401. Book direct with no Airbnb service fees.
            </p>
          </div>
          <a
            href={`tel:${siteConfig.nap.phoneTel}`}
            className="shrink-0 self-start rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-soft sm:self-auto"
          >
            Questions? Call {siteConfig.nap.phoneDisplay}
          </a>
        </div>

        <StaysGrid />

        <section
          aria-label="Booking highlights"
          className="mt-16 grid grid-cols-2 gap-4 border-y border-line py-8 sm:mt-20 lg:grid-cols-4"
        >
          {highlights.map((item) => (
            <div key={item.label}>
              <p className="text-sm font-semibold text-ink">{item.label}</p>
              <p className="mt-0.5 text-sm text-muted">{item.detail}</p>
            </div>
          ))}
        </section>

        <section className="mt-16 sm:mt-20" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-display mb-6 text-2xl sm:text-3xl">
            Common questions
          </h2>
          <div className="divide-y divide-line border-y border-line">
            {stayFaqs.slice(0, 6).map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                  {faq.question}
                  <span aria-hidden className="text-muted transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
