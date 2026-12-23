import Link from "next/link";
import {
  districtNames,
  districtServices,
  type DistrictService,
  type DistrictSlug,
} from "@/lib/istanbul";

const priorityDistricts = [
  "sisli",
  "besiktas",
  "kagithane",
  "fatih",
] satisfies DistrictSlug[];

type Props = {
  service: DistrictService;
};

export default function PriorityServiceAreas({ service }: Props) {
  return (
    <section className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:p-8">
      <h2 className="text-2xl font-bold text-slate-900">
        Öncelikli Hizmet Bölgeleri
      </h2>

      <p className="mt-4 leading-8 text-slate-600">
        İlçenize özel hizmet ve uygunluk bilgilerini inceleyebilirsiniz.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {priorityDistricts.map((district) => (
          <Link
            key={district}
            href={`/istanbul/${district}/${service}`}
            className="rounded-2xl border border-slate-200 bg-white px-5 py-4 font-semibold text-sky-800 transition hover:border-cyan-300 hover:bg-cyan-50"
          >
            {districtNames[district]} {districtServices[service].title}
          </Link>
        ))}
      </div>
    </section>
  );
}
