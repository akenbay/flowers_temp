import Image from "next/image";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex min-w-0 flex-col gap-3.5">
      <div className="aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-swatch">
        <Image
          src={product.image}
          alt={product.alt}
          width={1170}
          height={1462}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-baseline justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-heading text-[22px] font-medium leading-tight">
            {product.name}
          </h3>
          <p className="mt-0.5 text-sm text-sage-muted">{product.note}</p>
        </div>
        <p className="whitespace-nowrap text-base text-sage">{product.price}</p>
      </div>
    </article>
  );
}
