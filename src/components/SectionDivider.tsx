import FlowerMark from "./FlowerMark";

/** Decorative flower-and-rule divider between sections. */
export default function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-4 pt-10 sm:gap-5"
    >
      <span className="h-px w-20 bg-sand-line sm:w-30" />
      <FlowerMark size={26} />
      <span className="h-px w-20 bg-sand-line sm:w-30" />
    </div>
  );
}
