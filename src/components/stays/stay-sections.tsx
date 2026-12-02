import { stayArea, stayGettingAround } from "@/lib/stays";

export function InfoList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-[15px] leading-relaxed">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-ink/50" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-label text-muted mb-4">{title}</h2>
      <InfoList items={items} />
    </div>
  );
}

export function AreaGroups() {
  return (
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {stayArea.map((group) => (
        <div key={group.title}>
          <h3 className="text-label text-muted mb-4">{group.title}</h3>
          <InfoList items={group.items} />
        </div>
      ))}
      <div className="sm:col-span-2 lg:col-span-4">
        <h3 className="text-label text-muted mb-4">Getting around</h3>
        <InfoList items={stayGettingAround} />
      </div>
    </div>
  );
}
