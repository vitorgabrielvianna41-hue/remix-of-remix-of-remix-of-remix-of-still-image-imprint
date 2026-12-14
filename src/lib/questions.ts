import { JOURNEY_GROUPS, type ThemeCode } from "@/lib/cartas-catalog";

const THEME_LABELS: Record<ThemeCode, string> = {
  A: "Minha família",
  B: "Uma escolha ou dificuldade",
  C: "Uma graça que quero agradecer",
  D: "Para que alguém volte",
  E: "A saudade de alguém",
  F: "O cansaço de cuidar de tudo",
  G: "Uma relação que precisa de paz",
};

export const QUESTION_OPTIONS = {
  1: [["mim", "Por mim"], ["alguem", "Por alguém que amo"], ["familia", "Pela minha família"], ["varias", "Por mim e por outras pessoas"], ["doente", "Por alguém doente"]],
  3: JOURNEY_GROUPS.map((group): readonly [string, string] => [group.code, THEME_LABELS[group.code]]),
  5: [["palavras", "Faltam palavras"], ["distracoes", "Minha cabeça não para"], ["tempo", "Falta tempo"], ["conhecer", "Só quero conhecer as cartas"]],
  6: [["manha", "Ao acordar"], ["dia", "Durante o dia"], ["noite", "Antes de dormir"], ["depende", "Depende do dia"]],
  7: [["ler", "Lendo"], ["ouvir", "Ouvindo"], ["ambos", "Lendo e ouvindo"]],
} as const;

export const GESTURE_OPTIONS: Record<ThemeCode, readonly (readonly [string, string])[]> = {
  A: [["sentar", "Sentar sem pressa com alguém"], ["ouvir", "Ouvir até o fim"], ["ligacao", "Fazer uma ligação"], ["rezar-longe", "Rezar por quem está longe"]],
  B: [["passo", "Dar um pequeno passo"], ["orientacao", "Pedir orientação"], ["prioridade", "Organizar uma prioridade"], ["pensar", "Reservar um tempo para pensar"]],
  C: [["agradecer", "Agradecer a alguém"], ["anotar", "Anotar uma coisa boa"], ["celebrar", "Celebrar em casa"], ["rezar-agradecimento", "Rezar em agradecimento"]],
  D: [["mensagem", "Pensar em uma mensagem sem cobrança"], ["escutar", "Me preparar para ouvir com calma"], ["respeitar", "Respeitar o tempo e os limites dessa pessoa"], ["cuidar", "Cuidar de mim enquanto espero"]],
  E: [["lembranca", "Guardar uma lembrança"], ["oracao", "Fazer uma oração"], ["conversar", "Conversar com alguém"], ["tempo", "Respeitar meu tempo"]],
  F: [["ajuda", "Pedir ajuda"], ["descansar", "Descansar um pouco"], ["companhia", "Aceitar companhia"], ["rezar-mim", "Rezar por mim"]],
  G: [["ouvir-calma", "Ouvir com calma"], ["responder", "Pensar antes de responder"], ["limite", "Respeitar um limite"], ["serenidade", "Pedir serenidade"]],
};

const THEME_INTERLUDES: Record<ThemeCode, string> = {
  A: "Pense em um gesto pequeno que faria diferença em casa.",
  B: "Você pode começar pedindo luz para o próximo passo.",
  C: "Lembre de um detalhe deste dia que você gostaria de agradecer.",
  D: "A saudade pode ser acolhida sem virar cobrança. Um reencontro depende da vontade dos dois; você pode cuidar do seu coração e respeitar o tempo dessa pessoa.",
  E: "Dê a essa lembrança o tempo que ela merece.",
  F: "Você também pode incluir seu próprio nome na oração.",
  G: "Peça serenidade para reconhecer o que está ao seu alcance.",
};

export function copyForStep(step: number, name = "", theme?: ThemeCode) {
  const vocative = name ? `${name}, ` : "";
  if (theme === "D") {
    switch (step) {
      case 4: return "O que aconteceu entre você e essa pessoa?";
      case 5: return "O que mais pesa no seu coração enquanto espera essa pessoa voltar?";
      case 6: return "Quando você quer reservar um instante para acolher essa saudade?";
      case 7: return "Como você prefere receber a reflexão para esse momento de saudade?";
      case 8: return "Que gesto pode ajudar você a viver essa espera com mais cuidado?";
    }
  }
  switch (step) {
    case 1: return "Por quem você quer rezar hoje?";
    case 2: return "Como posso te chamar?";
    case 3: return `${vocative}o que você quer colocar em oração?`;
    case 4: return "Qual dessas situações mais se parece com a sua?";
    case 5: return "O que costuma dificultar esse momento de oração?";
    case 6: return "Quando você costuma ter um instante de silêncio?";
    case 7: return "Como você prefere acompanhar a oração?";
    case 8: return "Que gesto você gostaria de levar dessa oração para o seu dia?";
    default: return "Por quem você quer rezar hoje?";
  }
}

export function optionsForStep(step: number, theme?: ThemeCode): readonly (readonly [string, string])[] {
  if (step === 5 && theme === "D") return [["palavras", "Não sei o que dizer a essa pessoa"], ["distracoes", "Não paro de pensar nela"], ["tempo", "A espera está sendo difícil"], ["conhecer", "Quero acolher minha saudade sem pressionar"]];
  switch (step) {
    case 1: return QUESTION_OPTIONS[1];
    case 3: return QUESTION_OPTIONS[3];
    case 5: return QUESTION_OPTIONS[5];
    case 6: return QUESTION_OPTIONS[6];
    case 7: return QUESTION_OPTIONS[7];
    default: return [];
  }
}

export function gestureOptionsForTheme(theme: ThemeCode | undefined) {
  return theme ? GESTURE_OPTIONS[theme] : [];
}

export function situationOptionsForTheme(theme: ThemeCode | undefined) {
  const group = JOURNEY_GROUPS.find((item) => item.code === theme);
  const options = group?.cards.map((card) => ({ cardId: card.id, label: card.option })) ?? [];
  return options;
}

export function getGestureLabel(theme: ThemeCode | undefined, value: string | undefined) {
  return gestureOptionsForTheme(theme).find(([option]) => option === value)?.[1] ?? "";
}

export function getInterlude(theme: ThemeCode | undefined, cardId: number | undefined) {
  if (cardId === 5) return "Às vezes, quem pede um café está pedindo uns minutos da nossa companhia.";
  if (cardId === 2) return "Às vezes, a conversa muda quando a gente espera o outro terminar.";
  if (cardId === 3) return "Mesmo quando a rotina muda, a gente pode encontrar um jeito de continuar perto.";
  return theme ? THEME_INTERLUDES[theme] : "Um instante de silêncio pode acolher a sua intenção.";
}
