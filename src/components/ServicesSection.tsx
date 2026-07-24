import Link from "next/link";
import { services } from "@/data/products";
import FlowerMark from "./FlowerMark";
import DecorativeMotif from "./DecorativeMotif";

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative mx-auto max-w-[1280px] scroll-mt-24 overflow-x-clip px-5 py-16 sm:px-6 md:px-12 md:py-20"
    >
      <DecorativeMotif
        className="top-8 -right-16 xl:-right-20"
        rotate={14}
        width={210}
        opacity={0.12}
      />

      <div className="relative z-10 mb-10 text-center md:mb-12">
        <p className="mb-3.5 text-sm uppercase tracking-[0.22em] text-sage">
          Не только букеты
        </p>
        <h2 className="font-heading text-section font-medium">
          Цветы на любой случай
        </h2>
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {services.map((service) => (
          <article
            key={service.id}
            className="flex flex-col gap-3 rounded-md border border-sand bg-cream-dark p-8 transition-colors hover:border-sage-bright sm:p-9"
          >
            <FlowerMark size={34} />
            <h3 className="font-heading text-[26px] font-medium">
              {service.title}
            </h3>
            <p className="text-base leading-relaxed text-sage-soft">
              {service.body}
            </p>
            <Link
              href="#visit"
              className="mt-1.5 text-[15px] underline underline-offset-4 transition-colors hover:text-sage"
            >
              {service.cta}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
