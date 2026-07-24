import Image from "next/image";
import Link from "next/link";
import DecorativeMotif from "./DecorativeMotif";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto grid max-w-[1280px] scroll-mt-24 grid-cols-1 items-center gap-10 overflow-x-clip px-5 pt-12 pb-14 sm:px-6 md:px-12 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pt-16 lg:pb-[72px]"
    >
      <DecorativeMotif
        className="-top-6 -left-16 xl:-left-24"
        rotate={-12}
        width={240}
        opacity={0.13}
      />

      <div className="relative z-10">
        <p className="mb-5 text-sm uppercase tracking-[0.22em] text-sage">
          Цветочная лавка у дома
        </p>
        <h1 className="mb-6 text-balance font-heading text-hero font-medium">
          Садовые цветы, собранные вручную.
        </h1>
        <p className="mb-8 max-w-[46ch] text-lg leading-relaxed text-sage-soft">
          Сезонные букеты — срезаем утром, заворачиваем в крафтовую бумагу,
          перевязываем бечёвкой и развозим.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="#shop"
            className="rounded-full bg-sage-bright px-8 py-3.5 text-base tracking-[0.03em] text-cream transition hover:brightness-[0.92]"
          >
            Букеты этой недели
          </Link>
        </div>
      </div>

      <div className="relative z-10">
        {/* Offset frame behind the photo */}
        <div className="absolute inset-[18px_-18px_-18px_18px] hidden rounded-md border border-sand-line sm:block" />
        <Image
          src="/images/hero.png"
          alt="Полевые цветы в народном стиле"
          width={1080}
          height={1056}
          priority
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="relative block w-full rounded-md shadow-[0_2px_0_rgba(71,97,63,0.06)]"
        />
      </div>
    </section>
  );
}
