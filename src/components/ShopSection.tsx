import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function ShopSection() {
  return (
    <section
      id="shop"
      className="scroll-mt-24 border-y border-sand bg-cream-dark px-5 py-16 sm:px-6 md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8 flex items-baseline justify-between gap-4 md:mb-10">
          <h2 className="font-heading text-section font-medium">
            Свежее на этой неделе
          </h2>
          <Link
            href="#shop"
            className="shrink-0 text-[15px] tracking-[0.04em] underline underline-offset-4 transition-colors hover:text-sage"
          >
            Все букеты
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
