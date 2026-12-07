import type { AppNotification, Chat } from "../types";

export const CHATS: Chat[] = [
  {
    id: "care",
    name: "Менеджер заботы",
    avatar: {
      label: "МЗ",
      colors: ["#5a8dee", "#3b62c9"],
      online: true,
    },
    last: "Документы в порядке",
    time: "09:46",
    group: "mine",
    seed: [
      {
        me: false,
        text: "Здравствуйте! Я Аня, ваш менеджер заботы ✈️",
        time: "09:40",
      },
      { me: true, text: "Привет! Проверите мои документы?", time: "09:42" },
      { me: false, text: "Документы в порядке", time: "09:46" },
    ],
  },
  {
    id: "brazil",
    name: "Бразилия",
    avatar: {
      label: "🦜",
      colors: ["#3ecf8e", "#2a9d6a"],
      emoji: true,
      online: true,
    },
    last: "Кто берёт с собой GoPro?",
    time: "12:42",
    group: "mine",
    seed: [
      {
        me: false,
        text: "Всем привет! Это чат тура в Бразилию 🇧🇷",
        time: "11:02",
      },
      { me: false, text: "Кто берёт с собой GoPro?", time: "12:42" },
    ],
  },
  {
    id: "vitalya",
    name: "Виталя",
    avatar: {
      label: "В",
      colors: ["#f0a35e", "#e0763a"],
    },
    last: "Увидимся на посадке",
    time: "вчера",
    group: "mine",
    seed: [
      { me: true, text: "Летим одним рейсом?", time: "18:20" },
      { me: false, text: "Увидимся на посадке", time: "18:31" },
    ],
  },
  {
    id: "all",
    name: "Все путешественники",
    avatar: {
      label: "✈",
      colors: ["#7d8ba1", "#5b6878"],
      emoji: true,
    },
    last: "1 284 участника",
    time: "",
    group: "gen",
    seed: [
      {
        me: false,
        text: "Добро пожаловать в общий чат! Делитесь лайфхаками 🙌",
        time: "10:00",
      },
    ],
  },
  {
    id: "news",
    name: "Анонсы туров",
    avatar: {
      label: "📣",
      colors: ["#7d8ba1", "#5b6878"],
      emoji: true,
    },
    last: "Новые направления каждую неделю",
    time: "",
    group: "gen",
    seed: [
      {
        me: false,
        text: "Открыт набор в Норвегию на февраль — успейте занять место!",
        time: "08:15",
      },
    ],
  },
];

export const seedMessages = () =>
  Object.fromEntries(CHATS.map((c) => [c.id, c.seed]));

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 1,
    ico: "🦜",
    title: "Новое сообщение в чате «Бразилия»",
    text: "Кто берёт с собой GoPro?",
    time: "12:42",
    read: false,
    to: { kind: "chat", id: "brazil" },
  },
  {
    id: 2,
    ico: "❄️",
    title: "Осталось 3 места в Норвегию",
    text: "12–19 февраля, охота за северным сиянием",
    time: "10:15",
    read: false,
    to: { kind: "tour", id: "norway" },
  },
  {
    id: 3,
    ico: "📄",
    title: "Документы проверены",
    text: "Менеджер заботы подтвердил ваши документы",
    time: "вчера",
    read: true,
    to: { kind: "chat", id: "care" },
  },
];
