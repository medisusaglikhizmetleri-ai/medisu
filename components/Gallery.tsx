"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";

const items = [
  { id: "evde-hemsirelik", title: "Evde hemşirelik", alt: "İstanbul manzaralı evde hemşire çantası ve stetoskop, MEDİSU Evde Hemşirelik 0542 893 96 46", video: false, width: 1254, height: 1254 },
  { id: "ferikoy", title: "Feriköy • Evde hemşirelik", alt: "Şişli Feriköy’de evde hemşirelik için serum askısı ve MEDİSU iletişim bilgileri, 0542 893 96 46", video: false, width: 1080, height: 1350 },
  { id: "evde-serum-uygulamasi", title: "Evde serum uygulaması", alt: "Serum askısı ve torbası bulunan MEDİSU İstanbul evde serum görseli, 0542 893 96 46", video: false, width: 1122, height: 1402 },
  { id: "istanbul-iletisim", title: "İstanbul • İletişim", alt: "İstanbul Boğazı ve vapur manzaralı MEDİSU iletişim kartı, 0542 893 96 46", video: false, width: 1080, height: 1350 },
  { id: "sisli", title: "Şişli • Otelde serum", alt: "Serum torbasının yakından görünümü", video: false },
  { id: "kagithane", title: "Kağıthane • Evde serum", alt: "Evde serum askısı ve malzeme çantası", video: false },
  { id: "kan-alma", title: "Evde kan alma", alt: "", video: true },
  { id: "serum", title: "Evde serum", alt: "", video: true },
];

export default function Gallery() {
  const [filter, setFilter] = useState(0);
  const [active, setActive] = useState<typeof items[number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section id="galeri" aria-labelledby="gallery-title" className="scroll-mt-24 bg-gradient-to-br from-[#f8fbff] to-[#e7f8f7] px-4 py-12 text-[#082a49] md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-widest text-teal-700">MEDİSU / İSTANBUL</p>
            <h2 id="gallery-title" className="mt-2 text-3xl font-bold tracking-tight md:text-5xl">Fotoğraf ve videolar</h2>
          </div>
          <div className="flex rounded-full bg-[#deeeef] p-1">
            {["Tümü", "Fotoğraflar", "Videolar"].map((label, index) => (
              <button key={label} type="button" aria-pressed={filter === index} onClick={() => setFilter(index)}
                className="cursor-pointer rounded-full px-3 py-3 text-xs font-semibold aria-pressed:bg-[#093353] aria-pressed:text-white sm:px-5 sm:text-sm">
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {items.filter(item => !filter || item.video === (filter === 2)).map(item => (
            <button key={item.id} type="button" className="cursor-pointer overflow-hidden rounded-2xl bg-white text-left shadow-md transition-shadow hover:shadow-xl"
              onClick={() => { setActive(item); dialog.current?.showModal(); }}>
              <span className="relative block aspect-[3/4]">
                <Image unoptimized fill src={`/galeri/${item.id}.webp`} alt={item.alt} className={item.width ? "bg-[#082a49] object-contain" : "object-cover object-[center_27%]"} />
                {item.video && <span className="absolute bottom-2 left-2 rounded-full bg-slate-950/85 px-3 py-2 text-xs text-white">▶ İzle</span>}
              </span>
              <span className="block px-2 py-4 text-sm font-semibold sm:px-4 sm:text-base">{item.title}</span>
            </button>
          ))}
        </div>
        {filter !== 2 && (
          <nav aria-label="Fotoğraflarla ilgili hizmetler" className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-teal-800">
            <a className="underline underline-offset-4" href="tel:+905428939646">MEDİSU’yu ara · 0542 893 96 46</a>
          <Link className="underline underline-offset-4" href="/istanbul/sisli/evde-serum">Şişli evde serum hizmeti</Link>
            <Link className="underline underline-offset-4" href="/istanbul/kagithane/evde-serum">Kağıthane evde serum hizmeti</Link>
          </nav>
        )}
      </div>
      <dialog ref={dialog} aria-label={active?.title} onClose={() => setActive(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        className="m-auto rounded-2xl bg-slate-950 p-0 backdrop:bg-slate-950/85">
        <button type="button" aria-label="Kapat" className="absolute right-2 top-2 z-10 size-11 cursor-pointer rounded-full bg-slate-950/80 text-2xl text-white" onClick={() => dialog.current?.close()}>×</button>
        {active && (active.video
          ? <video src={`/galeri/${active.id}.mp4`} controls playsInline autoPlay className="max-h-[85dvh] max-w-[92vw]" />
          : <Image unoptimized width={active.width ?? 820} height={active.height ?? 1093} src={`/galeri/${active.id}.webp`} alt={active.alt} className="h-auto max-h-[85dvh] w-auto max-w-[92vw]" />)}
      </dialog>
    </section>
  );
}
