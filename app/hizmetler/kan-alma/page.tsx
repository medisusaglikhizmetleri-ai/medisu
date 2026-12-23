import HomeLink from "@/components/HomeLink";
import PriorityServiceAreas from "@/components/PriorityServiceAreas";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "İstanbul Evde Kan Alma Hizmeti",
  description:
    "İstanbul genelinde evde kan alma ve numune alma hizmeti. Deneyimli sağlık personeli ile evinizde hijyenik ve profesyonel kan alma desteği için MEDİSU.",
  alternates: {
    canonical: "https://www.medisusaglik.com/hizmetler/kan-alma",
  },
};

export default function EvdeKanAlmaPage() {
  return (
    <main className="min-h-screen bg-white">
      <HomeLink />
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20 lg:py-24">
        <span className="inline-flex rounded-full bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-700">
          İstanbul Evde Sağlık Hizmeti
        </span>

        <h1 className="mt-6 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
          İstanbul Evde Kan Alma Hizmeti
        </h1>

        <p className="mt-7 text-lg leading-8 text-slate-600">
          MEDİSU olarak İstanbul genelinde evde kan alma ve numune alma
          hizmeti sunuyoruz. Kan numuneleri deneyimli sağlık personeli
          tarafından hastanın bulunduğu adreste, hijyen kurallarına uygun
          şekilde alınır.
        </p>

        <p className="mt-5 text-lg leading-8 text-slate-600">
          Evde kan alma hizmeti; hastaneye veya laboratuvara gitmekte
          zorlanan yaşlı bireyler, hareket kısıtlılığı bulunan hastalar,
          ameliyat sonrası dönemdeki kişiler ve ev ortamında numune
          alınmasını tercih eden hastalar için planlanabilir.
        </p>

        <div className="mt-12 rounded-3xl bg-slate-50 p-7 sm:p-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Evde Kan Alma Hizmeti Kapsamı
          </h2>

          <ul className="mt-6 grid gap-3 text-slate-600 sm:grid-cols-2">
            <li>✔ Evde kan numunesi alınması</li>
            <li>✔ Uygun tüplere numune alınması</li>
            <li>✔ Hijyenik ve profesyonel uygulama</li>
            <li>✔ Yaşlı ve hareket kısıtlı hastalara destek</li>
            <li>✔ Evde numune alma desteği</li>
            <li>✔ Gerekli durumlarda laboratuvar sürecine yönlendirme</li>
          </ul>
        </div>

        <div className="mt-12">
          <h2 className="text-3xl font-extrabold text-slate-900">
            Evde Kan Alma Nasıl Gerçekleştirilir?
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Talep edilen tetkiklere ilişkin bilgiler değerlendirilerek
            sağlık personeli belirlenen adrese yönlendirilir. Kan numunesi
            uygun ekipman kullanılarak alınır ve gerekli durumlarda sonraki
            laboratuvar süreci hakkında bilgilendirme sağlanır.
          </p>
        </div>

        <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8">
          <h2 className="text-2xl font-bold text-slate-900">
            İstanbul Genelinde Evde Kan Alma
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            MEDİSU, ekip ve hizmet uygunluğu doğrultusunda İstanbul&apos;un
            farklı bölgelerinde evde kan alma hizmeti planlamaktadır.
            Hizmet kapsamı, uygunluk ve randevu bilgisi için ekibimizle
            iletişime geçebilirsiniz.
          </p>
        </div>

        <PriorityServiceAreas service="kan-alma" />

        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <a
            href="tel:+905428939646"
            className="inline-flex items-center justify-center rounded-2xl bg-sky-800 px-8 py-4 font-semibold text-white transition hover:bg-sky-900"
          >
            Hemen Ara
          </a>

          <a
            href="https://wa.me/905428939646"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-2xl bg-emerald-500 px-8 py-4 font-semibold text-white transition hover:bg-emerald-600"
          >
            WhatsApp ile Bilgi Al
          </a>
        </div>

        <p className="mt-8 text-sm leading-6 text-slate-500">
          Bu sayfadaki bilgiler genel bilgilendirme amacı taşır. Gerekli
          tetkikler ve numune süreci, ilgili sağlık profesyonelinin
          değerlendirmesi doğrultusunda planlanmalıdır.
        </p>
      </section>
    </main>
  );
}
