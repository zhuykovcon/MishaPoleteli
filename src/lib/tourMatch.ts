import { TOURS, type Tour } from "../data/tours";

export type MatchInput = {
  interests: string;
  budget?: number;
  dates?: string;
};

export type TourPick = { id: string; reason: string };

export type MatchResult = {
  picks: TourPick[];
  summary: string;
  error?: string;
};

const ENDPOINT = process.env.EXPO_PUBLIC_AI_ENDPOINT;
const API_KEY = process.env.EXPO_PUBLIC_AI_KEY;
const MODEL = process.env.EXPO_PUBLIC_AI_MODEL ?? "gpt-4o-mini";

const SYSTEM_PROMPT =
  "Ты — турменеджер компании «Миша, полетели!». Подбери из каталога от 1 до 3 наиболее подходящих туров, только с id из каталога. Учитывай интересы, бюджет и даты. Для каждого — короткая причина на русском (1–2 предложения, обращение на «вы»). В summary — одна фраза-итог; если ничего не подходит идеально, честно скажи, что ближе всего. Верни строго JSON вида {\"summary\":\"...\",\"picks\":[{\"id\":\"...\",\"reason\":\"...\"}]}.";

type Category = {
  label: string;
  words: string[];
};

const CATEGORIES: Category[] = [
  {
    label: "природа и треккинг",
    words: [
      "природа",
      "горы",
      "гора",
      "треккинг",
      "поход",
      "лес",
      "водопад",
      "фьорд",
      "вулкан",
      "ледник",
      "джунгли",
      "сельва",
      "каньон",
      "пустыня",
      "дюны",
    ],
  },
  {
    label: "пляж и океан",
    words: [
      "пляж",
      "океан",
      "море",
      "купание",
      "закат",
      "ипанема",
      "копакобана",
      "лагуна",
      "побережье",
    ],
  },
  {
    label: "гастрономия",
    words: [
      "гастрономия",
      "еда",
      "кухня",
      "вино",
      "ресторан",
      "рынок",
      "стритфуд",
      "хачапури",
      "хинкали",
      "паштел",
      "дегустация",
      "ужин",
    ],
  },
  {
    label: "северное сияние",
    words: [
      "северное сияние",
      "сияние",
      "аврора",
      "полярн",
      "полярный круг",
      "аврора",
    ],
  },
  {
    label: "культура и храмы",
    words: [
      "культура",
      "храм",
      "музей",
      "архитектура",
      "история",
      "традиции",
      "старый город",
      "дворец",
      "мечеть",
      "тори",
      "сакура",
      "гион",
    ],
  },
  {
    label: "фото и красивые виды",
    words: [
      "фото",
      "фотограф",
      "фоточки",
      "рассвет",
      "закат",
      "виды",
      "панорама",
      "красиво",
    ],
  },
  {
    label: "спокойный отдых для пары",
    words: ["пара", "вдвоём", "романтика", "свидание", "медовый месяц"],
  },
  {
    label: "соло-путешествие",
    words: ["соло", "один", "одна", "одиноч", "познакомиться"],
  },
  {
    label: "европейские города",
    words: ["евро", "европа", "евротур", "европейск", "лиссабон", "португалия"],
  },
];

const STOP_WORDS = new Set([
  "хочу",
  "хотел",
  "хотела",
  "чтобы",
  "очень",
  "немного",
  "можно",
  "нужно",
  "поехать",
  "поездка",
  "поездку",
  "тур",
  "туры",
  "отдых",
  "отдохнуть",
  "бюджет",
  "дата",
  "даты",
  "человек",
  "например",
  "весной",
  "летом",
  "осенью",
  "зимой",
  "этом",
  "году",
  "меня",
  "нам",
  "мне",
  "хотим",
  "люблю",
  "нравится",
  "больше",
]);

const MONTHS = [
  ["январ", 0],
  ["феврал", 1],
  ["март", 2],
  ["апрел", 3],
  ["май", 4],
  ["мае", 4],
  ["июн", 5],
  ["июл", 6],
  ["август", 7],
  ["сентябр", 8],
  ["октябр", 9],
  ["ноябр", 10],
  ["декабр", 11],
] as const;

const SEASONS: Record<string, number[]> = {
  весн: [2, 3, 4],
  лет: [5, 6, 7],
  осен: [8, 9, 10],
  зим: [11, 0, 1],
};

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, " ")
    .trim();

const tourHaystack = (t: Tour) =>
  norm(
    [
      t.name,
      t.sub,
      t.route,
      t.note,
      t.desc,
      t.tags.join(" "),
      t.program.map((p) => `${p.title} ${p.text}`).join(" "),
    ].join(" "),
  );

const tourMonths = (t: Tour) => {
  const d = norm(t.date);
  const result = new Set<number>();
  for (const [stem, index] of MONTHS) {
    if (d.includes(stem)) result.add(index);
  }
  return result;
};

const inputMonths = (dates: string) => {
  const d = norm(dates);
  const result = new Set<number>();
  for (const [stem, index] of MONTHS) {
    if (d.includes(stem)) result.add(index);
  }
  for (const [stem, months] of Object.entries(SEASONS)) {
    if (d.includes(stem)) months.forEach((m) => result.add(m));
  }
  return result;
};

const tokens = (text: string) =>
  norm(text)
    .split(/[^a-zа-я0-9]+/i)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));

function scoreTour(t: Tour, input: MatchInput) {
  const interests = norm(input.interests);
  const hay = tourHaystack(t);
  let score = t.featured ? 0.4 : 0;
  const matched: string[] = [];

  for (const token of tokens(input.interests)) {
    if (hay.includes(token)) {
      score += 3;
      if (matched.length < 3) matched.push(token);
    }
  }

  for (const category of CATEGORIES) {
    if (!category.words.some((word) => interests.includes(word))) continue;
    if (category.words.some((word) => hay.includes(word))) {
      score += 6;
      if (!matched.includes(category.label)) matched.push(category.label);
    }
  }

  let budgetFit: "in" | "near" | "over" | "none" = "none";
  if (input.budget && input.budget > 0) {
    if (t.price <= input.budget) {
      score += 4;
      budgetFit = "in";
    } else if (t.price <= input.budget * 1.2) {
      score += 1;
      budgetFit = "near";
    } else {
      score -= Math.min(8, (t.price / input.budget - 1) * 6);
      budgetFit = "over";
    }
  }

  const wantedMonths = inputMonths(input.dates ?? "");
  const months = tourMonths(t);
  const dateMatch =
    wantedMonths.size > 0 &&
    [...wantedMonths].some((m) => months.has(m));
  if (dateMatch) score += 5;

  return { score, matched, budgetFit, dateMatch };
}

function localMatch(input: MatchInput): MatchResult {
  const ranked = TOURS.map((tour) => ({ tour, ...scoreTour(tour, input) }))
    .sort((a, b) => b.score - a.score)
    .filter((x) => x.score > 0);

  const chosen = (ranked.length ? ranked : TOURS.map((tour) => ({
    tour,
    ...scoreTour(tour, input),
  }))).slice(0, 3);

  const picks = chosen.map((item, index) => {
    const bits: string[] = [];
    if (item.matched.length) {
      bits.push(
        `совпадает с вашим запросом: ${item.matched.slice(0, 3).join(", ")}`,
      );
    }
    if (item.budgetFit === "in") {
      bits.push("укладывается в бюджет");
    } else if (item.budgetFit === "near") {
      bits.push("чуть выше бюджета, но близко к нему");
    } else if (item.budgetFit === "over" && index === 0) {
      bits.push("это самый близкий вариант по впечатлениям");
    }
    if (item.dateMatch) bits.push("даты совпадают с вашими");
    if (!bits.length) bits.push("подходит по атмосфере и маршруту");

    return {
      id: item.tour.id,
      reason: `${item.tour.name} — ${bits.join(", ")}. ${item.tour.sub.toLowerCase()}.`,
    };
  });

  const top = chosen[0]?.tour;
  const summary = top
    ? `Ближе всего вам подойдёт ${top.name}: ${top.sub.toLowerCase()}. ${
        picks.length > 1
          ? "Ещё посмотрите варианты ниже — они тоже в вашей теме."
          : "Если хотите, уточните интересы или бюджет — подберу другой вариант."
      }`
    : "Пока не могу выделить один тур. Расскажите чуть больше об интересах и датах.";

  return { picks, summary };
}

async function remoteMatch(input: MatchInput): Promise<MatchResult | null> {
  if (!ENDPOINT) return null;

  const catalog = TOURS.map((t) => ({
    id: t.id,
    name: t.name,
    dates: t.date,
    price: `${t.price} ${t.cur} за человека`,
    days: t.days,
    route: t.route,
    about: `${t.sub}. ${t.desc}`,
    tags: t.tags,
    note: t.note,
  }));

  const user = `Интересы: ${input.interests}\nБюджет на человека: ${
    input.budget ?? "не указан"
  } (евро и доллары считай примерно равными)\nЖелаемые даты: ${
    input.dates || "не указаны"
  }\n\nКаталог (JSON):\n${JSON.stringify(catalog)}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(API_KEY ? { Authorization: `Bearer ${API_KEY}` } : {}),
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.4,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: user },
        ],
      }),
    });

    if (!res.ok) return null;
    const json = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = json.choices?.[0]?.message?.content;
    if (!text) return null;

    const parsed = JSON.parse(text) as {
      summary?: string;
      picks?: { id?: string; reason?: string }[];
    };
    const ids = new Set(TOURS.map((t) => t.id));
    const picks = (parsed.picks ?? [])
      .filter(
        (p): p is { id: string; reason: string } =>
          typeof p.id === "string" &&
          typeof p.reason === "string" &&
          ids.has(p.id),
      )
      .slice(0, 3);

    if (!picks.length || !parsed.summary) return null;
    return { summary: parsed.summary, picks };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function matchTours(input: MatchInput): Promise<MatchResult> {
  const remote = await remoteMatch(input);
  if (remote) return remote;

  // Keep the loading state readable, like a real network request.
  await new Promise((resolve) => setTimeout(resolve, 750));
  return localMatch(input);
}
