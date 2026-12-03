import { JsonLd } from "@/components/seo/json-ld";
import { StaysGrid } from "@/components/stays/stays-grid";
import { StaysHashRedirect } from "@/components/stays/stays-hash-redirect";
import { absoluteUrl } from "@/lib/seo/meta";
import { faqSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site";
import { shortTermStays, stayCopy, stayFaqs } from "@/lib/stays";
import { getStayStartingPrices } from "@/lib/stays-photos";

const highlights = [
  { label: "4 pm self check-in", detail: "Smart lock code sent ahead" },
  { label: "Free parking", detail: "Driveway and street parking" },
  { label: "Walk to Whitby GO", detail: "58 min train to Union Station" },
  { label: "All fees included", detail: "No surprise add-ons" },
];

const nearbySpots = [
  { time: "Walkable", place: "Whitby GO Station & Brock St dining" },
  { time: "2 min", place: "Highway 401 (Exit 410)" },
  { time: "5 to 10 min", place: "Iroquois Park, Whitby Harbour & Costco" },
  { time: "10 to 15 min", place: "Thermëa Spa Village & Ontario Tech" },
];

function staysListSchema(pricesByProperty: Record<string, number | null>) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Short Term Stays in Whitby",
    itemListElement: shortTermStays.map((stay, index) => {
      const copy = stayCopy[stay.slug];
      const price = pricesByProperty[stay.propertyId];
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "VacationRental",
          name: stay.name,
          description: copy.seoDescription,
          url: absoluteUrl(`/short-term-stays/${stay.slug}`),
          address: {
            "@type": "PostalAddress",
            addressLocality: "Whitby",
            addressRegion: "ON",
            addressCountry: "CA",
          },
          occupancy: { "@type": "QuantitativeValue", maxValue: Number(copy.sleeps) },
          ...(typeof price === "number" ? { priceRange: `From $${price} CAD/night` } : {}),
        },
      };
    }),
  };
}

export async function StaysShowcase({ includeHashRedirect = false }: { includeHashRedirect?: boolean }) {
  const pricesByProperty = await getStayStartingPrices(shortTermStays.map((stay) => stay.propertyId));

  return (
    <div className="bg-paper px-5 pb-20 pt-24 sm:px-8 sm:pb-28 sm:pt-28 md:px-10" data-nav="light">
      <JsonLd data={[faqSchema(stayFaqs), staysListSchema(pricesByProperty)]} />
      {includeHashRedirect && <StaysHashRedirect />}

      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-line pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-label text-muted mb-2">Whitby, Ontario</p>
            <h1 className="text-display-md">Stays in Whitby</h1>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
              Private suites and full-home stays in Whitby, minutes from Whitby GO, Thermëa Spa, and Highway 401.
              Check live availability and book online.
            </p>
          </div>
          <a
            href={`tel:${siteConfig.nap.phoneTel}`}
            className="shrink-0 self-start rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-soft sm:self-auto"
          >
            Questions? Call {siteConfig.nap.phoneDisplay}
          </a>
        </div>

        <StaysGrid pricesByProperty={pricesByProperty} />

        <section
          aria-label="Stay highlights"
          className="mt-16 grid grid-cols-2 gap-6 border-y border-line py-8 sm:mt-20 lg:grid-cols-4"
        >
          {highlights.map((item) => (
            <div key={item.label}>
              <p className="text-sm font-semibold text-ink">{item.label}</p>
              <p className="mt-0.5 text-sm text-muted">{item.detail}</p>
            </div>
          ))}
        </section>

        <section className="mt-16 sm:mt-20" aria-labelledby="location-heading">
          <h2 id="location-heading" className="font-display mb-6 text-2xl sm:text-3xl">
            Close to everything in Whitby
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {nearbySpots.map((spot) => (
              <div key={spot.place} className="rounded-2xl border border-line bg-surface p-5">
                <p className="text-label text-muted">{spot.time}</p>
                <p className="mt-1.5 text-[15px] font-medium text-ink">{spot.place}</p>
              </div>
            ))}
          </div>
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
