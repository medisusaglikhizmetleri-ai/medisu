import Image from "next/image";
import Link from "next/link";

export default function HomeLink() {
  return (
    <nav aria-label="Ana sayfa bağlantısı" className="mx-auto max-w-7xl px-6 pt-4">
      <Link href="/" aria-label="MEDİSU ana sayfasına dön" title="Ana sayfaya dön" className="inline-flex min-h-11 items-center rounded focus-visible:outline-2 focus-visible:outline-sky-700">
        <Image src="/medisu-logo-2026.png" alt="MEDİSU" width={260} height={90} className="h-auto w-40 sm:w-48" />
      </Link>
    </nav>
  );
}
