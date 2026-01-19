"use client";

import Image from "next/image";
import Link from "next/link";

const sections = [
  {
    title: "Occasions",
    body: "Wedding shoots, pre shoots, bridal portraits, music visuals, teledrama frames, and celebrations in a single cinematic setting.",
    image: "/images/image_2.jpg",
  },
  {
    title: "The House",
    body: "Heritage verandahs, arches, and calm interiors with warm textures. Designed for natural light and elegant compositions.",
    image: "/images/image_3.jpg",
  },
  {
    title: "Spaces",
    body: "Outdoor lawns, tree lines, verandah corridors, and vintage indoor rooms. Dedicated changing areas and parking for crews.",
    image: "/images/image_4.jpg",
  },
];

export default function Home() {
  return (
    <div className="bg-black text-white">
      <main className="flex flex-col">
        <section className="relative min-h-screen w-full overflow-hidden">
          <Image
            src="/images/image_1.jpg"
            alt="Athugala Gallery front view"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/60" />

          <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-between px-6 py-8 sm:px-10 lg:px-12">
            <div className="flex items-center justify-between text-sm uppercase tracking-[0.24em]">
              <span className="font-semibold">Athugala Gallery</span>
              <Link href="/gallery" className="text-xs hover:opacity-80">
                Gallery
              </Link>
            </div>

            <div className="space-y-6 pb-16 pt-20 sm:pt-32 lg:pb-24 lg:pt-40">
              <p className="text-xs uppercase tracking-[0.3em] text-amber-200">
                Timeless Heritage Photo Location
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Where heritage, <br></br> frames your story
              </h1>
              <p className="max-w-2xl text-lg text-neutral-200 sm:text-xl">
                Heritage architecture, verandah arches, and calm greenery
                tailored for wedding shoots, productions, and intimate
                celebrations.
              </p>
              <div className="flex flex-wrap gap-3 text-sm font-semibold">
                <a
                  href="https://wa.me/94715882442?text=I'm%20interested%20in%20booking%20Athugala%20Gallery%20for%20a%20shoot."
                  className="rounded-full border border-white/50 bg-white/10 px-6 py-3 text-white transition hover:border-white hover:bg-white/15"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </section>

        {sections.map((section) => (
          <section
            key={section.title}
            className="relative w-full overflow-hidden"
          >
            <div className="relative flex min-h-[70vh] flex-col justify-end">
              <div className="absolute inset-0">
                <Image
                  src={section.image}
                  alt={section.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/55 to-black/70" />
              </div>

              <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
                <p className="text-xs uppercase tracking-[0.28em] text-amber-200/90">
                  {section.title}
                </p>
                <h2 className="text-3xl font-semibold sm:text-4xl">
                  {section.title === "Occasions"
                    ? "For every shoot and story"
                    : section.title === "The House"
                      ? "An antique-inspired set"
                      : "Spaces made for light"}
                </h2>
                <p className="max-w-2xl text-lg text-neutral-200 sm:text-xl">
                  {section.body}
                </p>
                <div className="flex flex-wrap gap-3 text-sm font-semibold">
                  <Link
                    href="/gallery"
                    className="rounded-full border border-white/50 bg-white/10 px-6 py-3 text-white transition hover:border-white hover:bg-white/15"
                  >
                    View gallery
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}

        <section className="relative w-full overflow-hidden">
          <div className="relative flex min-h-[60vh] items-center">
            <div className="absolute inset-0">
              <Image
                src="/images/image_5.jpg"
                alt="Couple at Athugala Gallery"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/30" />
            </div>
            <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
              <p className="text-xs uppercase tracking-[0.3em] text-amber-200/90">
                Bookings
              </p>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Reserve the house for your dates
              </h2>
              <p className="max-w-2xl text-lg text-neutral-200 sm:text-xl">
                Share your shoot type, crew size, and timing. We will prepare
                the space and logistics for you.
              </p>
              <div className="flex flex-wrap gap-3 text-sm font-semibold">
                <a
                  href="https://wa.me/94715882442?text=I'd%20like%20to%20book%20Athugala%20Gallery."
                  className="rounded-full border border-white/50 bg-white/10 px-6 py-3 text-white transition hover:border-white hover:bg-white/15"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
