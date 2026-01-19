import Image from "next/image";
import Link from "next/link";

const galleryShots = [
  {
    src: "/images/image_1.jpg",
    alt: "Front view of Athugala Gallery",
    category: "Facade & Lawn",
  },
  {
    src: "/images/image_2.jpg",
    alt: "Garden and greenery",
    category: "Garden",
  },
  {
    src: "/images/image_3.jpg",
    alt: "Verandah arches at Athugala Gallery",
    category: "Verandah",
  },
  {
    src: "/images/image_4.jpg",
    alt: "Indoor heritage room",
    category: "Interiors",
  },
  {
    src: "/images/image_5.jpg",
    alt: "Couple shoot at Athugala Gallery",
    category: "Bridal Shoots",
  },
];

export const metadata = {
  title: "Gallery | Athugala Gallery",
  description:
    "A look at the spaces, light, and heritage details at Athugala Gallery.",
};

export default function GalleryPage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
      <header className="rounded-3xl bg-white/95 px-6 py-10 shadow-xl shadow-amber-900/5 ring-1 ring-amber-900/5 backdrop-blur">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-800">
          Gallery
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-neutral-900">
          Spaces and frames
        </h1>
        <p className="mt-3 max-w-3xl text-neutral-700">
          Explore how the verandah, lawn, and interior rooms look in natural
          light. Replace these placeholders with your own photos for a
          personalized showcase.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-full border border-amber-900/20 px-5 py-3 text-sm font-semibold text-amber-900 transition hover:border-amber-900/40 hover:bg-amber-50"
          >
            Back to home
          </Link>
          <a
            href="https://wa.me/94715882442"
            className="rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-amber-900 shadow-lg shadow-amber-900/15 transition hover:translate-y-[-1px] hover:bg-amber-200"
          >
            WhatsApp bookings
          </a>
        </div>
      </header>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {galleryShots.map((shot) => (
          <article
            key={shot.alt}
            className="group overflow-hidden rounded-2xl bg-[#0f0c0b] text-white shadow-lg shadow-amber-900/10"
          >
            <div className="relative h-64 w-full">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-sm">
                <span className="rounded-full bg-white/15 px-3 py-1 text-amber-100 backdrop-blur">
                  {shot.category}
                </span>
              </div>
            </div>
            <div className="p-4 text-sm text-neutral-200">
              <p>{shot.alt}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="rounded-3xl bg-white/95 px-6 py-8 shadow-xl shadow-amber-900/5 ring-1 ring-amber-900/5 backdrop-blur">
        <h2 className="text-xl font-semibold text-neutral-900">
          Want us to feature your shots?
        </h2>
        <p className="mt-2 text-neutral-700">
          Share a few selects after your session, and we can showcase them here
          with credits. Let us know your photographer or production handle.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold text-amber-900">
          <a
            href="mailto:hello@athugalagallery.lk"
            className="rounded-full border border-amber-900/20 px-5 py-3 transition hover:border-amber-900/40 hover:bg-amber-50"
          >
            Email the team
          </a>
          <a
            href="https://wa.me/94715882442"
            className="rounded-full bg-amber-300 px-5 py-3 text-amber-900 shadow-lg shadow-amber-900/15 transition hover:translate-y-[-1px] hover:bg-amber-200"
          >
            Send via WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
