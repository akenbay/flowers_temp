/**
 * Small four-petal folk flower used as a decorative accent
 * (section dividers and service cards). Purely ornamental.
 */
export default function FlowerMark({
  size = 26,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 26 26"
      aria-hidden="true"
      className={className}
    >
      <g fill="var(--color-sage-bright)">
        <ellipse cx="13" cy="5" rx="3.2" ry="5" />
        <ellipse cx="13" cy="21" rx="3.2" ry="5" />
        <ellipse cx="5" cy="13" rx="5" ry="3.2" />
        <ellipse cx="21" cy="13" rx="5" ry="3.2" />
      </g>
      <circle cx="13" cy="13" r="3.4" fill="var(--color-forest)" />
    </svg>
  );
}
