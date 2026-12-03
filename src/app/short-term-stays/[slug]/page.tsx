import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingWidget } from "@/components/stays/booking-widget";
import { StayGallery } from "@/components/stays/stay-gallery";
import { AreaGroups, DetailList } from "@/components/stays/stay-sections";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, buildMetadata } from "@/lib/seo/meta";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site";
import {
  hospitableSiteUuid,
  shortTermStays,
  stayBasics,
  stayCopy,
  stayRules,
  type ShortTermStay,
} from "@/lib/stays";
import { getStayPhotos, getStayStartingPrice, getStayStartingPrices } from "@/lib/stays-photos";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return shortTermStays.map((stay) => ({ slug: stay.slug }));
}

function findStay(slug: string): ShortTermStay | undefined {
  return shortTermStays.find((stay) => stay.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const stay = findStay(slug);
  const copy = stayCopy[slug];
  if (!stay || !copy) return {};
  const meta = buildMetadata(`/short-term-stays/${slug}`, {
    title: copy.seoTitle,
    description: copy.seoDescription,
  });
  const ogImage = stay.video?.poster ? absoluteUrl(stay.video.poster) : undefined;
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      ...(ogImage ? { images: [{ url: ogImage, alt: stay.name }] } : {}),
    },
    twitter: {
      ...meta.twitter,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

function vacationRentalSchema(
  stay: ShortTermStay,
  copy: (typeof stayCopy)[string],
  images: string[],
  startingPrice?: number | null
) {
  const bedroomCount = copy.bedrooms === "Studio" ? 1 : Number(copy.bedrooms);
  return {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    name: stay.name,
    description: copy.seoDescription,
    url: absoluteUrl(`/short-term-stays/${stay.slug}`),
    image: images.length > 0 ? images : undefined,
    telephone: siteConfig.nap.phoneTel,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Whitby",
      addressRegion: "ON",
      addressCountry: "CA",
    },
    numberOfRooms: bedroomCount,
    numberOfBedrooms: bedroomCount,
    numberOfBathroomsTotal: Number(copy.bathrooms),
    occupancy: { "@type": "QuantitativeValue", maxValue: Number(copy.sleeps) },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Self Check-In", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
    ],
    petsAllowed: false,
    checkinTime: "16:00",
    checkoutTime: "11:00",
    ...(typeof startingPrice === "number" ? { priceRange: `From $${startingPrice} CAD/night` } : {}),
    provider: { "@type": "Organization", name: siteConfig.name },
  };
}

export default async function ShortTermStayPage({ params }: Props) {
  const { slug } = await params;
  const stay = findStay(slug);
  const copy = stayCopy[slug];
  if (!stay || !copy) notFound();

  const others = shortTermStays.filter((other) => other.slug !== stay.slug);
  const [photos, startingPrice, otherPrices] = await Promise.all([
    getStayPhotos(stay.propertyId),
    getStayStartingPrice(stay.propertyId),
    getStayStartingPrices(others.map((o) => o.propertyId)),
  ]);
  const schemaImages = photos.slice(0, 5).map((p) => p.large);

  return (
    <div className="bg-paper px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-32 md:px-10" data-nav="light">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Stays", path: "/" },
            { name: stay.tabLabel, path: `/short-term-stays/${stay.slug}` },
          ]),
          vacationRentalSchema(stay, copy, schemaImages, startingPrice),
        ]}
      />

      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="link-underline hover:text-ink">
                Stays
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">
              {stay.tabLabel}
            </li>
          </ol>
        </nav>

        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="pill-label mb-4 inline-block">Whitby, Ontario</p>
            <h1 className="text-display-md mb-4 max-w-3xl">{copy.h1}</h1>
            <p className="prose-dek max-w-2xl text-muted">{stay.intro}</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-4">
            {typeof startingPrice === "number" && (
              <p className="text-base text-muted">
                <span className="text-xl font-semibold text-ink">From ${startingPrice}</span> / night
              </p>
            )}
            <a
              href="#book"
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-surface transition-colors hover:bg-ink/90"
            >
              Check dates
            </a>
          </div>
        </div>

        <ul className="mb-10 flex flex-wrap gap-2" aria-label="Quick facts">
          {stay.facts.map((fact) => (
            <li key={fact} className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm">
              {fact}
            </li>
          ))}
        </ul>

        <StayGallery photos={photos} video={stay.video} label={stay.name} />

        <div className="mt-12 grid gap-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-12">
          <section
            id="book"
            aria-labelledby="book-heading"
            className="scroll-mt-24 rounded-[1.25rem] border border-line bg-surface p-4 sm:p-6 lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1 lg:self-start"
          >
            <h2 id="book-heading" className="font-display text-2xl sm:text-3xl">
              Choose your dates
            </h2>
            <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">
              Pick your dates and reserve online. All fees included. You won&apos;t be charged until you confirm.
            </p>
            <BookingWidget key={stay.propertyId} siteUuid={hospitableSiteUuid} propertyId={stay.propertyId} />
            <p className="mt-5 text-sm text-muted">
              Questions before you book?{" "}
              <a
                href={`tel:${siteConfig.nap.phoneTel}`}
                className="whitespace-nowrap font-medium text-ink underline underline-offset-4 hover:no-underline"
              >
                Call or text {siteConfig.nap.phoneDisplay}
              </a>
            </p>
          </section>

          <div className="space-y-12 lg:col-start-1 lg:row-start-1">
            <DetailList title="The space" items={stay.space} />
            <DetailList title="Good to know" items={stay.goodToKnow} />
            <DetailList title="Your stay" items={stayBasics} />
            <DetailList title="House rules" items={stayRules} />
          </div>
        </div>

        <section className="mt-20 border-t border-line pt-12 sm:mt-24" aria-labelledby="area-heading">
          <h2 id="area-heading" className="font-display mb-2 text-2xl sm:text-3xl">
            The area
          </h2>
          <p className="prose-dek mb-10 max-w-2xl text-muted">
            A quiet residential street in downtown Whitby, close to Brock Street, Whitby GO, and the 401.
          </p>
          <AreaGroups />
        </section>

        <section className="mt-20 border-t border-line pt-12 sm:mt-24" aria-labelledby="other-heading">
          <h2 id="other-heading" className="font-display mb-6 text-2xl sm:text-3xl">
            More stays in Whitby
          </h2>
          <ul className="grid gap-5 sm:grid-cols-3">
            {others.map((other) => {
              const otherPrice = otherPrices[other.propertyId];
              return (
                <li key={other.slug}>
                  <Link
                    href={`/short-term-stays/${other.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-line bg-surface transition-colors hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    {other.video && (
                      <div className="overflow-hidden bg-soft">
                        {/* eslint-disable-next-line @next/next/no-img-element -- static poster */}
                        <img
                          src={other.video.poster}
                          alt={other.name}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <span className="block font-display text-xl leading-tight">{other.name}</span>
                      <span className="mt-1.5 block text-sm text-muted">{other.details}</span>
                      <div className="mt-auto flex items-baseline justify-between gap-2 pt-4">
                        {typeof otherPrice === "number" ? (
                          <span className="text-sm font-semibold text-ink">From ${otherPrice} / night</span>
                        ) : (
                          <span />
                        )}
                        <span className="text-sm font-medium underline underline-offset-4">View</span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
