import Image from "next/image";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-forest px-5 py-16 text-ivory sm:px-6 md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-[980px] text-center">
        <Image
          src="/images/about-mark.png"
          alt=""
          aria-hidden="true"
          width={64}
          height={64}
          className="mx-auto mb-5 block rounded-lg"
        />
        <p className="mb-4 text-sm uppercase tracking-[0.22em] text-sage-light">
          Наша история
        </p>
        <p className="text-balance font-heading text-quote font-normal italic">
          «История Бульвар Флауерс.»
        </p>
        <p className="mt-6 text-[15px] tracking-[0.08em]">— Основатели</p>
      </div>
    </section>
  );
}
