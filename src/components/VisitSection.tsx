import Image from "next/image";

const details = [
  { label: "Адрес", value: "Бухар жырау 26, Астана" },
  { label: "Часы", value: "9:00 – 00:00" },
  { label: "Телефон", value: "+ 7 700 033 66 00" },
];

export default function VisitSection() {
  return (
    <section
      id="visit"
      className="mx-auto grid max-w-[1280px] scroll-mt-24 grid-cols-1 items-center gap-10 px-5 py-16 sm:px-6 md:px-12 md:py-20 lg:grid-cols-2 lg:gap-12"
    >
      <div className="aspect-[4/3] w-full min-w-0 overflow-hidden rounded-md bg-swatch">
        <Image
          src="/images/storefront.png"
          alt="Интерьер цветочной лавки Bulvar Flowers"
          width={1080}
          height={1350}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="h-full w-full object-cover"
        />
      </div>

      <div>
        <h2 className="mb-5 font-heading text-section font-medium">
          Заходите в гости
        </h2>
        <p className="mb-7 max-w-[44ch] text-[17px] leading-relaxed text-sage-soft">
          В лавке пахнет эвкалиптом и дождём. Выбирайте цветы из вёдер, соберите
          свой букет.
        </p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 text-base">
          {details.map((row) => (
            <div key={row.label} className="contents">
              <dt className="text-sage">{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
