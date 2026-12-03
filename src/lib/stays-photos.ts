import type { StayPhoto } from "@/lib/stays";

type HospitablePhoto = {
  thumbnail: string;
  xx_large: string;
  order: number;
};

type CalendarDay = {
  price?: number;
  available?: boolean;
};

const ONE_DAY = 60 * 60 * 24;
const SIX_HOURS = 60 * 60 * 6;

export async function getStayPhotos(propertyId: string): Promise<StayPhoto[]> {
  try {
    const res = await fetch(`https://api.hospitable.com/bookings/api/properties/${propertyId}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: ONE_DAY },
    });
    if (!res.ok) return [];
    const json = (await res.json()) as { data?: { photos?: HospitablePhoto[] } };
    return (json.data?.photos ?? [])
      .slice()
      .sort((a, b) => a.order - b.order)
      .map((photo) => ({ thumb: photo.thumbnail, large: photo.xx_large }));
  } catch {
    return [];
  }
}

export async function getStayStartingPrice(propertyId: string): Promise<number | null> {
  try {
    const res = await fetch(`https://api.hospitable.com/bookings/api/properties/${propertyId}/calendar`, {
      headers: { Accept: "application/json" },
      next: { revalidate: SIX_HOURS },
    });
    if (!res.ok) return null;
    const cal = (await res.json()) as Record<string, CalendarDay>;
    let min: number | null = null;
    for (const day of Object.values(cal)) {
      if (day?.available && typeof day.price === "number" && day.price > 0) {
        if (min === null || day.price < min) min = day.price;
      }
    }
    return min;
  } catch {
    return null;
  }
}

export async function getStayStartingPrices(propertyIds: string[]): Promise<Record<string, number | null>> {
  const prices = await Promise.all(propertyIds.map((id) => getStayStartingPrice(id)));
  return Object.fromEntries(propertyIds.map((id, i) => [id, prices[i]]));
}
