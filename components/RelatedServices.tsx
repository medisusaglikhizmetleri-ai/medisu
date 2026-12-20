import Link from "next/link";
import {
  districtNames,
  districtServices,
  serviceSlugs,
  type DistrictService,
  type DistrictSlug,
} from "@/lib/istanbul";

type Props = {
  districtSlug: DistrictSlug;
  current: DistrictService;
};

export default function RelatedServices({ districtSlug, current }: Props) {
  const district = districtNames[districtSlug];

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="text-3xl font-bold text-slate-900">
        {district} Bölgesindeki Diğer Hizmetlerimiz
      </h2>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {serviceSlugs
          .filter((slug) => slug !== current)
          .map((slug) => (
            <Link
              key={slug}
              href={`/istanbul/${districtSlug}/${slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-xl font-semibold text-slate-900">
                {districtServices[slug].title}
              </h3>

              <p className="mt-3 text-slate-600">
                {district} bölgesinde {districtServices[slug].short.toLocaleLowerCase("tr-TR")} hakkında bilgi alın.
              </p>

              <span className="mt-5 inline-block font-semibold text-cyan-700">
                İncele →
              </span>
            </Link>
          ))}
      </div>
    </section>
  );
}
