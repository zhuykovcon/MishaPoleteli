import type { ImageSourcePropType } from "react-native";

const IMG = {
  i0: require("../../assets/images/img0.jpg") as ImageSourcePropType,
  i1: require("../../assets/images/img1.jpg") as ImageSourcePropType,
  i2: require("../../assets/images/img2.jpg") as ImageSourcePropType,
  i3: require("../../assets/images/img3.jpg") as ImageSourcePropType,
  i4: require("../../assets/images/img4.jpg") as ImageSourcePropType,
  i5: require("../../assets/images/img5.jpg") as ImageSourcePropType,
  i6: require("../../assets/images/img6.jpg") as ImageSourcePropType,
  i7: require("../../assets/images/img7.jpg") as ImageSourcePropType,
  i8: require("../../assets/images/img8.jpg") as ImageSourcePropType,
  i9: require("../../assets/images/img9.jpg") as ImageSourcePropType,
  japan: require("../../assets/images/tour_japan.jpg") as ImageSourcePropType,
  iceland: require("../../assets/images/tour_iceland.jpg") as ImageSourcePropType,
  morocco: require("../../assets/images/tour_morocco.jpg") as ImageSourcePropType,
  georgia: require("../../assets/images/tour_georgia.jpg") as ImageSourcePropType,
};

export const IMAGES = IMG;

export type Tour = {
  id: string;
  name: string;
  date: string;
  start: string;
  price: number;
  cur: "$" | "€";
  days: number;
  sub: string;
  route: string;
  note: string;
  desc: string;
  img: ImageSourcePropType;
  slides: { src: ImageSourcePropType; alt: string }[];
  program: { src: ImageSourcePropType; title: string; text: string }[];
  tags: string[];
  featured: boolean;
  chat: string;
};

export const TOURS: Tour[] = [
  {
    id: "brazil",
    name: "Бразилия",
    date: "5–14 апреля 2027",
    start: "5 апреля",
    price: 4300,
    cur: "$",
    days: 10,
    sub: "Которую хочется прожить",
    route: "Сан-Паулу — Амазонка — Рио",
    note: "Без ограничений",
    desc: "За 10 дней мы увидим три совершенно разные Бразилии. Здесь будут городские прогулки и rooftop-вечера, лодки среди джунглей, рассветы на реке, уличное искусство, местная кухня и закаты над океаном.",
    img: IMG.i1,
    slides: [
      { src: IMG.i5, alt: "Рио-де-Жанейро" },
      { src: IMG.i6, alt: "Уличное искусство" },
      { src: IMG.i7, alt: "Сельва Амазонки" },
    ],
    program: [
      {
        src: IMG.i8,
        title: "Добро пожаловать в Бразилию!",
        text: "Дни 1–3. Сан-Паулу: граффити-кварталы Вила-Мадалена, рынок Меркадан и rooftop-ужин.",
      },
      {
        src: IMG.i9,
        title: "Сельва Амазонки",
        text: "Дни 4–6. Манаус, ночёвка в эколодже, лодки по Рио-Негру и встреча с розовыми дельфинами.",
      },
      {
        src: IMG.i5,
        title: "Рио-де-Жанейро",
        text: "Дни 7–10. Статуя Христа, Сахарная голова, самба в Лапе и закат на Ипанеме.",
      },
    ],
    tags: ["Популярные", "Для фоточек"],
    featured: true,
    chat: "brazil",
  },
  {
    id: "norway",
    name: "Норвегия",
    date: "12–19 февраля 2027",
    start: "12 февраля",
    price: 3400,
    cur: "$",
    days: 8,
    sub: "Охота за северным сиянием",
    route: "Осло — Тромсё — Лофотены",
    note: "Тёплая одежда обязательна",
    desc: "Восемь дней за полярным кругом: северное сияние над фьордами, собачьи упряжки, рыбацкие домики-рорбу на Лофотенах и горячие купели под звёздами.",
    img: IMG.i2,
    slides: [{ src: IMG.i2, alt: "Норвегия" }],
    program: [
      {
        src: IMG.i2,
        title: "Тромсё и сияние",
        text: "Дни 1–4. Охота за авророй, хаски-сафари и канатная дорога Фьелльхайсен.",
      },
      {
        src: IMG.i2,
        title: "Лофотены",
        text: "Дни 5–8. Рорбу у воды, деревня Рейне и фотосессии на рассвете.",
      },
    ],
    tags: ["Популярные", "Для пар", "Для фоточек"],
    featured: true,
    chat: "norway",
  },
  {
    id: "oman",
    name: "Оман",
    date: "8–15 марта 2027",
    start: "8 марта",
    price: 1900,
    cur: "€",
    days: 8,
    sub: "Пустыня, горы и океан",
    route: "Маскат — Вахиба — Джебель-Шамс",
    note: "Подходит новичкам",
    desc: "Ночь в бедуинском лагере среди дюн, купание в изумрудных вади, самый глубокий каньон Аравии и ароматы ладана на рынке Мутрах.",
    img: IMG.i3,
    slides: [{ src: IMG.i3, alt: "Оман" }],
    program: [
      {
        src: IMG.i3,
        title: "Маскат",
        text: "Дни 1–3. Большая мечеть, рынок Мутрах и прогулка на дау вдоль побережья.",
      },
      {
        src: IMG.i3,
        title: "Пески Вахиба",
        text: "Дни 4–8. Джипы по дюнам, вади Бани-Халид и ночь под звёздами.",
      },
    ],
    tags: ["Для пар", "Для соло"],
    featured: false,
    chat: "oman",
  },
  {
    id: "portugal",
    name: "Португалия",
    date: "5–7 марта 2027",
    start: "5 марта",
    price: 2200,
    cur: "€",
    days: 3,
    sub: "Длинные выходные у океана",
    route: "Лиссабон — Синтра — Кашкайш",
    note: "Короткий формат",
    desc: "Три дня трамваев, азулежу и паштел-де-ната: дворцы Синтры, край Европы на мысе Рока и вечер фаду в Алфаме.",
    img: IMG.i4,
    slides: [{ src: IMG.i4, alt: "Португалия" }],
    program: [
      {
        src: IMG.i4,
        title: "Лиссабон",
        text: "День 1. Трамвай 28, Алфама и вечер фаду.",
      },
      {
        src: IMG.i4,
        title: "Синтра и океан",
        text: "Дни 2–3. Дворец Пена, мыс Рока и закат в Кашкайше.",
      },
    ],
    tags: ["Евротуры", "Для пар", "Для соло"],
    featured: false,
    chat: "portugal",
  },
  {
    id: "japan",
    name: "Япония",
    date: "28 марта – 7 апреля 2027",
    start: "28 марта",
    price: 5200,
    cur: "$",
    days: 11,
    sub: "Сакура, храмы и неон",
    route: "Токио — Хаконэ — Киото — Осака",
    note: "Сезон цветения сакуры",
    desc: "Одиннадцать дней между будущим и традицией: неоновый Токио, онсэн с видом на Фудзи, тысячи ториев Фусими Инари и уличная еда Осаки.",
    img: IMG.japan,
    slides: [{ src: IMG.japan, alt: "Япония" }],
    program: [
      {
        src: IMG.japan,
        title: "Токио",
        text: "Дни 1–4. Сибуя, Асакуса, рыбный рынок Цукидзи и вечер в Синдзюку.",
      },
      {
        src: IMG.japan,
        title: "Фудзи и Киото",
        text: "Дни 5–11. Рёкан в Хаконэ, гейши Гиона и стритфуд Дотонбори.",
      },
    ],
    tags: ["Популярные", "Для фоточек", "Для соло"],
    featured: true,
    chat: "japan",
  },
  {
    id: "iceland",
    name: "Исландия",
    date: "14–20 сентября 2027",
    start: "14 сентября",
    price: 3900,
    cur: "€",
    days: 7,
    sub: "Огонь и лёд",
    route: "Рейкьявик — Золотое кольцо — Вик",
    note: "Для любителей природы",
    desc: "Водопады, гейзеры и чёрные пляжи: неделя на джипах по южному побережью, прогулка по леднику и купание в Голубой лагуне.",
    img: IMG.iceland,
    slides: [{ src: IMG.iceland, alt: "Исландия" }],
    program: [
      {
        src: IMG.iceland,
        title: "Золотое кольцо",
        text: "Дни 1–3. Тингвеллир, Гейсир и водопад Гюдльфосс.",
      },
      {
        src: IMG.iceland,
        title: "Южный берег",
        text: "Дни 4–7. Рейнисфьяра, ледник Сольхеймайокюдль и лагуна Йокульсаурлоун.",
      },
    ],
    tags: ["Для фоточек", "Для пар"],
    featured: false,
    chat: "iceland",
  },
  {
    id: "morocco",
    name: "Марокко",
    date: "10–17 ноября 2027",
    start: "10 ноября",
    price: 1700,
    cur: "€",
    days: 8,
    sub: "Сказки тысячи и одной ночи",
    route: "Марракеш — Атлас — Сахара",
    note: "Ночь в пустыне",
    desc: "Шумная медина Марракеша, перевал через Атлас, касба Айт-Бен-Хадду и ночёвка в лагере среди дюн Мерзуги.",
    img: IMG.morocco,
    slides: [{ src: IMG.morocco, alt: "Марокко" }],
    program: [
      {
        src: IMG.morocco,
        title: "Марракеш",
        text: "Дни 1–3. Площадь Джемаа-эль-Фна, сад Мажорель и хаммам.",
      },
      {
        src: IMG.morocco,
        title: "Сахара",
        text: "Дни 4–8. Атлас, верблюжий караван и звёзды над дюнами.",
      },
    ],
    tags: ["Для пар", "Для соло"],
    featured: false,
    chat: "morocco",
  },
  {
    id: "georgia",
    name: "Грузия",
    date: "2–8 июня 2027",
    start: "2 июня",
    price: 1200,
    cur: "€",
    days: 7,
    sub: "Горы, вино и хачапури",
    route: "Тбилиси — Казбеги — Кахетия",
    note: "Подходит новичкам",
    desc: "Серные бани Тбилиси, храм Гергети под Казбеком и дегустации в винных погребах Кахетии — неделя, после которой хочется вернуться.",
    img: IMG.georgia,
    slides: [{ src: IMG.georgia, alt: "Грузия" }],
    program: [
      {
        src: IMG.georgia,
        title: "Тбилиси",
        text: "Дни 1–3. Старый город, Нарикала и ужин с супрой.",
      },
      {
        src: IMG.georgia,
        title: "Горы и вино",
        text: "Дни 4–7. Казбеги, Сигнахи и винодельни Кахетии.",
      },
    ],
    tags: ["Евротуры", "Для пар", "Для соло"],
    featured: false,
    chat: "georgia",
  },
];

export const COVER_IMAGE = IMG.i0;

export const fmt = (n: number) =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");

export const priceLabel = (t: Tour) => `${fmt(t.price)} ${t.cur}`;

export function plural(n: number) {
  const a = n % 10;
  const b = n % 100;
  if (a === 1 && b !== 11) return "участник";
  if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return "участника";
  return "участников";
}

export const tourTotal = (t: Tour, people: number) =>
  `${fmt(t.price * Math.max(1, Math.min(9, people)))} ${t.cur}`;

export type Reel = {
  id: string;
  title: string;
  caption: string;
  kind: "Тур" | "Лайфхак" | "Отзыв";
  poster: ImageSourcePropType;
  tourId?: string;
};

const by = (id: string) =>
  TOURS.find((t) => t.id === id)?.img ?? IMG.i1;

export const REELS: Reel[] = [
  {
    id: "r1",
    kind: "Тур",
    title: "Рио за 15 секунд",
    caption: "Христос, Сахарная голова и закат над Копакабаной 🌅",
    poster: IMG.i5,
    tourId: "brazil",
  },
  {
    id: "r2",
    kind: "Лайфхак",
    title: "Как собрать ручную кладь на 10 дней",
    caption: "Скручивайте вещи рулоном — места станет в 2 раза больше 🎒",
    poster: IMG.i6,
  },
  {
    id: "r3",
    kind: "Тур",
    title: "Северное сияние",
    caption: "Лучшее время — с 22:00 до 02:00, отходите от огней города ✨",
    poster: by("norway"),
    tourId: "norway",
  },
  {
    id: "r4",
    kind: "Лайфхак",
    title: "Перелёт без джетлага",
    caption: "Переводите часы на время прилёта ещё в самолёте ⏰",
    poster: by("japan"),
  },
  {
    id: "r5",
    kind: "Тур",
    title: "Ночь в Сахаре",
    caption: "Звёзды, костёр и чай с мятой в лагере среди дюн 🐪",
    poster: by("morocco"),
    tourId: "morocco",
  },
  {
    id: "r6",
    kind: "Отзыв",
    title: "Виталя про Грузию",
    caption: "«Хинкали ели руками, вино пили с хозяевами погреба» 🍷",
    poster: by("georgia"),
    tourId: "georgia",
  },
];
