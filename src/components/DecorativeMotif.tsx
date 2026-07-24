import Image from "next/image";

type Placement = {
  className: string;
  /** rotation applied to the illustration, in degrees */
  rotate?: number;
  width?: number;
  opacity?: number;
};

/**
 * Subtle folk-floral illustration used as a corner/background motif.
 * Decorative only (aria-hidden) and hidden on small screens so it never
 * competes with content or causes horizontal overflow on mobile.
 */
export default function DecorativeMotif({
  className,
  rotate = 0,
  width = 220,
  opacity = 0.14,
}: Placement) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-0 hidden select-none lg:block ${className}`}
      style={{ transform: `rotate(${rotate}deg)`, opacity }}
    >
      <Image
        src="/images/motifs.png"
        alt=""
        width={width}
        height={Math.round((width * 408) / 612)}
        className="h-auto w-full"
        sizes="220px"
      />
    </div>
  );
}
