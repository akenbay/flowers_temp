export type Product = {
  id: string;
  name: string;
  note: string;
  price: string;
  image: string;
  alt: string;
};

/**
 * Product catalogue for the "Свежее на этой неделе" grid.
 * Kept as a plain typed array so it can later be swapped for data
 * fetched from an API route without touching the presentation layer.
 */
export const products: Product[] = [
  {
    id: "peony-cloud",
    name: "Пионовое облако",
    note: "Пионы",
    price: "50 000 тг",
    image: "/images/bouquet-1.png",
    alt: "Букет из розовых пионов «Пионовое облако»",
  },
  {
    id: "cream-basket",
    name: "Сливочная корзина",
    note: "Гортензия, розы, эвкалипт",
    price: "28 000 тг",
    image: "/images/bouquet-2.png",
    alt: "Корзина из гортензии, роз и эвкалипта «Сливочная корзина»",
  },
  {
    id: "grand-basket",
    name: "Большая корзина",
    note: "Кустовые розы, гортензия",
    price: "76 000 тг",
    image: "/images/bouquet-3.png",
    alt: "Большая корзина из кустовых роз и гортензии",
  },
  {
    id: "peonies-basket",
    name: "Пионы в корзине",
    note: "Пионы",
    price: "32 500 тг",
    image: "/images/bouquet-4.png",
    alt: "Корзина из пионов «Пионы в корзине»",
  },
];

export type Service = {
  id: string;
  title: string;
  body: string;
  cta: string;
};

export const services: Service[] = [
  {
    id: "weddings",
    title: "Свадьбы и праздники",
    body: "От бутоньерки до оформления зала — из того, что цветёт в ваш сезон.",
    cta: "Записаться на консультацию",
  },
  {
    id: "subscription",
    title: "Цветочная подписка",
    body: "Свежий букет у вашей двери каждую неделю или раз в месяц. Пауза — в любой момент.",
    cta: "Посмотреть тарифы",
  },
  {
    id: "workshops",
    title: "Мастер-классы",
    body: "Вечера сборки букетов в лавке — с чаем и охапкой цветов домой.",
    cta: "Забронировать место",
  },
];
