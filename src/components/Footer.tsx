import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { href: "#", label: "Инстаграм" },
  { href: "#", label: "Уход за цветами" },
  { href: "#", label: "Зоны доставки" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-sand px-5 py-8 text-sm text-sage-muted sm:px-6 md:px-12 md:py-10">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-6 text-center md:flex-row md:justify-between md:gap-4 md:text-left">
        <div className="flex items-center gap-2.5">
          <Image
            src="/images/logo-footer.png"
            alt=""
            aria-hidden="true"
            width={30}
            height={27}
            className="block h-[30px] w-auto"
          />
          <span className="font-heading text-xl text-forest">
            Bulvar Flowers
          </span>
        </div>

        <nav
          aria-label="Дополнительные ссылки"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sage-muted transition-colors hover:text-sage"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p>© 2026 Цветочная лавка Bulvar Flowers</p>
      </div>
    </footer>
  );
}
