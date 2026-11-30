import Link from "next/link";

export default function HomeLink() {
  return (
    <nav aria-label="Ana sayfa bağlantısı" className="mx-auto max-w-7xl px-6 pt-4">
      <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-cyan-800 underline underline-offset-4 hover:text-cyan-950">
        Ana sayfaya dön
      </Link>
    </nav>
  );
}
