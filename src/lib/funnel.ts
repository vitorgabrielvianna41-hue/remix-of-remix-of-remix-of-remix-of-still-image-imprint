import { z } from "zod";
import { VSL_VERSION } from "@/config";
import { getCard, getGroup, THEME_CODES } from "@/lib/cartas-catalog";

export const FUNNEL_STORAGE_KEY = "cartas49:funil:v2";
const themeSchema = z.enum(THEME_CODES);

const answersSchema = z.object({
  q1: z.enum(["mim", "alguem", "familia", "varias", "doente"]).optional(),
  q2: z.string().max(30).optional(),
  q3: themeSchema.optional(),
  q4: z.number().int().min(1).max(49).optional(),
  q4Label: z.string().max(100).optional(),
  q5: z.enum(["palavras", "distracoes", "tempo", "conhecer"]).optional(),
  q6: z.enum(["manha", "dia", "noite", "depende"]).optional(),
  q7: z.enum(["ler", "ouvir", "ambos"]).optional(),
  q8: z.string().max(40).optional(),
}).strict();

export type QuizAnswers = z.infer<typeof answersSchema>;
export type AnswerKey = keyof QuizAnswers;

const funnelSchema = z.object({
  version: z.literal(2),
  runId: z.string().min(1),
  step: z.number().int().min(1).max(8),
  interlude: z.boolean(),
  answers: answersSchema,
  quizCompleted: z.boolean(),
  resultId: z.number().int().min(1).max(49).optional(),
  presentation: z.object({
    offerShown: z.boolean(),
    completed: z.boolean(),
    vslVersion: z.string(),
    playbackSeconds: z.number().min(0),
  }).strict(),
}).strict();

export type FunnelState = z.infer<typeof funnelSchema>;

export function createFunnel(runId: string): FunnelState {
  return {
    version: 2,
    runId,
    step: 1,
    interlude: false,
    answers: {},
    quizCompleted: false,
    presentation: { offerShown: false, completed: false, vslVersion: "", playbackSeconds: 0 },
  };
}

export function loadFunnel(): FunnelState | null {
  try {
    const raw = window.sessionStorage.getItem(FUNNEL_STORAGE_KEY);
    if (!raw) return null;
    const parsed = funnelSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) return null;
    const state = parsed.data;
    if (state.presentation.vslVersion !== VSL_VERSION) {
      state.presentation = { ...state.presentation, offerShown: false, completed: false, vslVersion: VSL_VERSION };
    }
    return state;
  } catch {
    return null;
  }
}

export function saveFunnel(state: FunnelState) {
  try {
    window.sessionStorage.setItem(FUNNEL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // O funil continua em memória quando o navegador bloqueia armazenamento.
  }
}

export function clearSavedFunnel() {
  try {
    window.sessionStorage.removeItem(FUNNEL_STORAGE_KEY);
  } catch {
    // Nada a fazer quando o armazenamento está indisponível.
  }
}

export function normalizeFirstName(value: string) {
  return value.trim().replace(/\s+/gu, " ").slice(0, 30);
}

const requiredAnswers: readonly AnswerKey[] = ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8"];

export function isQuizComplete(answers: QuizAnswers) {
  if (!requiredAnswers.every((key) => answers[key] !== undefined)) return false;
  if (!normalizeFirstName(answers.q2 ?? "")) return false;
  const group = getGroup(answers.q3);
  return Boolean(group?.cards.some((card) => card.id === answers.q4));
}

export function getResultCard(answers: QuizAnswers) {
  const group = getGroup(answers.q3);
  const card = getCard(answers.q4);
  return group && card && group.cards.some((item) => item.id === card.id) ? card : undefined;
}

const prayerPerson: Record<string, string> = {
  mim: "por você",
  alguem: "por quem você ama",
  familia: "pela sua família",
  varias: "por você e por outras pessoas",
  doente: "por alguém doente",
};
const prayerTime: Record<string, string> = {
  manha: "Ao acordar",
  dia: "Durante o dia",
  noite: "Antes de dormir",
  depende: "Quando surgir uma pausa",
};
const prayerObstacle: Record<string, string> = {
  palavras: "Uma frase de abertura pode ajudar a começar",
  distracoes: "Uma pausa antes da leitura pode acolher seus pensamentos",
  tempo: "Uma leitura breve pode caber no seu dia",
  conhecer: "Exploração livre, no seu ritmo",
};
const prayerFormat: Record<string, string> = {
  ler: "Lendo",
  ouvir: "Ouvindo",
  ambos: "Lendo e ouvindo",
};

export function buildPrayerTips(answers: QuizAnswers) {
  if (answers.q3 === "D") {
    const waitingTips: Record<string, string> = {
      palavras: "Você pode pensar no que gostaria de dizer, sem cobrar uma resposta.",
      distracoes: "Uma pausa pode ajudar a acolher a saudade sem deixar de cuidar de você.",
      tempo: "Você pode viver um dia de cada vez, respeitando o tempo de cada pessoa.",
      conhecer: "Acolha sua saudade sem pressionar a outra pessoa.",
    };
    return [
      "Intenção: pela saudade e pelo desejo de reencontro com quem você ama.",
      `Momento: ${prayerTime[answers.q6 ?? ""] ?? "em um momento tranquilo"}.`,
      waitingTips[answers.q5 ?? ""] ?? "Cuide de você durante essa espera.",
      `Formato preferido: ${prayerFormat[answers.q7 ?? ""] ?? "no seu ritmo"}.`,
    ];
  }
  return [
    `Intenção: ${prayerPerson[answers.q1 ?? ""] ?? "pela intenção escolhida"}.`,
    `Momento: ${prayerTime[answers.q6 ?? ""] ?? "em um momento tranquilo"}.`,
    `Ritmo: ${prayerObstacle[answers.q5 ?? ""] ?? "no seu ritmo"}.`,
    `Formato preferido: ${prayerFormat[answers.q7 ?? ""] ?? "no seu ritmo"}.`,
  ];
}

export function offerPreferenceLine(answers: QuizAnswers) {
  const format: Record<string, string> = {
    ler: "Você pode priorizar a leitura de cada reflexão.",
    ouvir: "Você pode priorizar as orações em áudio.",
    ambos: "Você pode ler a reflexão e ouvir a oração em áudio.",
  };
  return format[answers.q7 ?? ""] ?? "Você pode ler e ouvir no seu ritmo.";
}
