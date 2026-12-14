import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { FunnelProvider, useFunnel } from "@/components/funnel-provider";
import { VSL_VERSION } from "@/config";
import { JOURNEY_GROUPS } from "@/lib/cartas-catalog";
import { gestureOptionsForTheme, getGestureLabel, optionsForStep, situationOptionsForTheme } from "@/lib/questions";
import { createFunnel, FUNNEL_STORAGE_KEY, getResultCard, isQuizComplete, loadFunnel, normalizeFirstName, saveFunnel, type QuizAnswers } from "@/lib/funnel";

const answers: QuizAnswers = {
  q1: "familia", q2: "Ana Júlia", q3: "A", q4: 5,
  q5: "tempo", q6: "noite", q7: "ambos", q8: "sentar",
};

afterEach(() => {
  cleanup();
  window.sessionStorage.clear();
});

describe("Quiz completion", () => {
  it("completes and restores every reunion situation with its matching card and gesture", () => {
    const gestures = gestureOptionsForTheme("D");
    expect(gestures.map(([value]) => value)).toEqual(["mensagem", "escutar", "respeitar", "cuidar"]);
    expect(situationOptionsForTheme("D").map((item) => item.cardId)).toEqual([22, 23, 24, 25, 26, 27, 28]);
    for (const situation of situationOptionsForTheme("D")) {
      for (const [value, label] of gestures) {
        const selection: QuizAnswers = { ...answers, q3: "D", q4: situation.cardId, q4Label: situation.label, q8: value };
        expect(isQuizComplete(selection)).toBe(true);
        expect(getResultCard(selection)?.option).toBe(situation.label);
        expect(getGestureLabel("D", value)).toBe(label);
        saveFunnel({ ...createFunnel("reunion"), answers: selection, quizCompleted: true });
        expect(loadFunnel()?.answers).toEqual(selection);
      }
    }
  });
  it("offers the return intention in step 3 and not in step 4", () => {
    const option = optionsForStep(3).find(([, label]) => label === "Para que alguém volte");
    expect(option?.[0]).toBe("D");
    expect(optionsForStep(3).filter(([, label]) => label === "Para que alguém volte")).toHaveLength(1);
    expect(optionsForStep(3).some(([, label]) => label === "Minha vontade de voltar a rezar")).toBe(false);
    for (const group of JOURNEY_GROUPS) {
      expect(situationOptionsForTheme(group.code).some((item) => item.label === "Para que alguém volte")).toBe(false);
    }
  });
  it("invalidates the old early offer without losing answers or playback", () => {
    const state = {
      ...createFunnel("old-offer"), answers, quizCompleted: true, resultId: 5,
      presentation: { offerShown: true, completed: false, vslVersion: "apresentacao-49-cartas-v2", playbackSeconds: 20 },
    };
    saveFunnel(state);
    const restored = loadFunnel();
    expect(restored?.answers).toEqual(answers);
    expect(restored?.quizCompleted).toBe(true);
    expect(restored?.presentation).toEqual({ offerShown: false, completed: false, vslVersion: VSL_VERSION, playbackSeconds: 20 });
    saveFunnel({ ...state, presentation: { ...state.presentation, vslVersion: VSL_VERSION } });
    expect(loadFunnel()?.presentation.offerShown).toBe(true);
  });

  it("returns success even when React has a queued update and saves the selected card", () => {
    const { result } = renderHook(() => useFunnel(), { wrapper: FunnelProvider });
    act(() => result.current.startNew());
    act(() => {
      result.current.setAnswer("q1", answers.q1);
      result.current.setAnswer("q2", answers.q2);
      result.current.setAnswer("q3", answers.q3);
      result.current.setAnswer("q4", answers.q4);
      result.current.setAnswer("q5", answers.q5);
      result.current.setAnswer("q6", answers.q6);
      result.current.setAnswer("q7", answers.q7);
      result.current.setAnswer("q8", answers.q8);
    });
    act(() => {
      result.current.setStep(8);
      expect(result.current.completeQuiz()).toBe(true);
    });
    expect(result.current.state?.quizCompleted).toBe(true);
    expect(result.current.state?.resultId).toBe(5);
    expect(result.current.state?.answers).toEqual(answers);
    expect(window.sessionStorage.getItem(FUNNEL_STORAGE_KEY)).toContain('"resultId":5');
  });

  it("accepts and restores the additional opening intention", () => {
    const alternativeAnswers: QuizAnswers = { ...answers, q1: "doente" };
    expect(isQuizComplete(alternativeAnswers)).toBe(true);
    saveFunnel({ ...createFunnel("alternative-intention"), answers: alternativeAnswers });
    expect(loadFunnel()?.answers.q1).toBe("doente");
  });

  it("rejects missing, empty and whitespace-only names", () => {
    const withoutName = { ...answers };
    delete withoutName.q2;
    expect(isQuizComplete(withoutName)).toBe(false);
    expect(isQuizComplete({ ...answers, q2: "" })).toBe(false);
    expect(isQuizComplete({ ...answers, q2: "   " })).toBe(false);
  });

  it("preserves compound names and accented characters", () => {
    expect(normalizeFirstName("  Ana   Júlia  ")).toBe("Ana Júlia");
    expect(isQuizComplete({ ...answers, q2: "João Luís" })).toBe(true);
  });

  it("resolves every one of the 49 local cards without external configuration", () => {
    for (const group of JOURNEY_GROUPS) {
      for (const card of group.cards) {
        const selection = { ...answers, q3: group.code, q4: card.id };
        expect(isQuizComplete(selection)).toBe(true);
        expect(getResultCard(selection)?.id).toBe(card.id);
      }
    }
    expect(isQuizComplete({ ...answers, q3: "B", q4: 5 })).toBe(false);
  });
});