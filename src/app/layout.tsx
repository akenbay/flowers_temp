import type { Metadata } from "next";
import { Cormorant_Garamond, Alegreya_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const alegreyaSans = Alegreya_Sans({
  variable: "--font-alegreya",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bulvar Flowers — Садовые цветы, собранные вручную",
  description:
    "Цветочная лавка у дома в Астане. Сезонные букеты, свадебная флористика, подписка и мастер-классы. Срезаем утром, заворачиваем в крафт и развозим.",
  keywords: [
    "цветы",
    "букеты",
    "Астана",
    "доставка цветов",
    "флористика",
    "свадебные букеты",
    "Bulvar Flowers",
  ],
  openGraph: {
    title: "Bulvar Flowers — Садовые цветы, собранные вручную",
    description:
      "Сезонные букеты из свежесрезанных садовых цветов. Цветочная лавка у дома в Астане.",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${cormorant.variable} ${alegreyaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-forest font-body">
        {children}
      </body>
    </html>
  );
}
