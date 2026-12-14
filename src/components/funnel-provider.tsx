import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { VSL_VERSION } from "@/config";
import {
  clearSavedFunnel,
  createFunnel,
  getResultCard,
  isQuizComplete,
  loadFunnel,
  saveFunnel,
  type AnswerKey,
  type FunnelState,
} from "@/lib/funnel";

type FunnelContextValue = {
  state: FunnelState | null;
  hydrated: boolean;
  startNew: () => void;
  setStep: (step: number) => void;
  setInterlude: (visible: boolean) => void;
  setAnswer: (key: AnswerKey, value: string | number | undefined) => void;
  completeQuiz: () => boolean;
  unlockOffer: () => void;
  completePresentation: () => void;
  reviewPresentation: () => void;
  savePlayback: (seconds: number) => void;
};

const FunnelContext = createContext<FunnelContextValue | null>(null);

export function FunnelProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FunnelState | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(loadFunnel());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (state) saveFunnel(state);
    else clearSavedFunnel();
  }, [hydrated, state]);

  const startNew = useCallback(() => {
    clearSavedFunnel();
    setState(createFunnel(window.crypto.randomUUID()));
  }, []);

  const setStep = useCallback((step: number) => {
    setState((current) => current ? { ...current, step: Math.max(1, Math.min(8, step)), interlude: false } : current);
  }, []);

  const setInterlude = useCallback((visible: boolean) => {
    setState((current) => current ? { ...current, interlude: visible } : current);
  }, []);

  const setAnswer = useCallback((key: AnswerKey, value: string | number | undefined) => {
    setState((current) => {
      if (!current) return current;
      const answers = { ...current.answers, [key]: value };
      if (value === undefined) delete answers[key];
      if (key === "q3" && current.answers.q3 !== value) {
        delete answers.q4;
        delete answers.q4Label;
        delete answers.q8;
      }
      if (key === "q4") delete answers.q4Label;
      const next = {
        ...current,
        answers,
        interlude: false,
        quizCompleted: false,
        presentation: { offerShown: false, completed: false, vslVersion: "", playbackSeconds: 0 },
      };
      delete next.resultId;
      return next;
    });
  }, []);

  const completeQuiz = useCallback(() => {
    if (!state || !isQuizComplete(state.answers)) return false;
    const card = getResultCard(state.answers);
    if (!card) return false;
    const completedState = { ...state, quizCompleted: true, resultId: card.id, interlude: false };
    saveFunnel(completedState);
    setState(completedState);
    return true;
  }, [state]);

  const unlockOffer = useCallback(() => {
    setState((current) => {
      if (!current?.quizCompleted || (current.presentation.offerShown && current.presentation.vslVersion === VSL_VERSION)) return current;
      return { ...current, presentation: { ...current.presentation, offerShown: true, vslVersion: VSL_VERSION } };
    });
  }, []);

  const completePresentation = useCallback(() => {
    setState((current) => {
      if (!current?.quizCompleted) return current;
      return {
        ...current,
        presentation: { offerShown: true, completed: true, vslVersion: VSL_VERSION, playbackSeconds: 0 },
      };
    });
  }, []);

  const reviewPresentation = useCallback(() => {
    setState((current) => current ? {
      ...current,
      presentation: { ...current.presentation, completed: false, playbackSeconds: 0 },
    } : current);
  }, []);

  const savePlayback = useCallback((seconds: number) => {
    setState((current) => {
      if (!current || current.presentation.completed || Math.floor(current.presentation.playbackSeconds) === Math.floor(seconds)) return current;
      return {
        ...current,
        presentation: { ...current.presentation, playbackSeconds: Math.max(0, seconds) },
      };
    });
  }, []);

  const value = useMemo(() => ({
    state, hydrated, startNew, setStep, setInterlude, setAnswer, completeQuiz, unlockOffer, completePresentation, reviewPresentation, savePlayback,
  }), [state, hydrated, startNew, setStep, setInterlude, setAnswer, completeQuiz, unlockOffer, completePresentation, reviewPresentation, savePlayback]);

  return <FunnelContext.Provider value={value}>{children}</FunnelContext.Provider>;
}

export function useFunnel() {
  const context = useContext(FunnelContext);
  if (!context) throw new Error("useFunnel deve ser usado dentro de FunnelProvider");
  return context;
}
