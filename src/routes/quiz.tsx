import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, HandHeart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Brand, LoadingScreen } from "@/components/brand";
import { FunnelGuard } from "@/components/funnel-guard";
import { useFunnel } from "@/components/funnel-provider";
import { getGroup } from "@/lib/cartas-catalog";
import { normalizeFirstName } from "@/lib/funnel";
import { copyForStep, gestureOptionsForTheme, getInterlude, optionsForStep, situationOptionsForTheme } from "@/lib/questions";
import { trackFunnelEvent } from "@/lib/analytics";
import type { AnswerKey } from "@/lib/funnel";

const QUESTION_KEYS: readonly AnswerKey[] = ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8"];

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Seu momento de oração | 49 Cartas de Nossa Senhora Aparecida" },
      { name: "description", content: "Responda a 8 perguntas e leia gratuitamente um trecho da carta escolhida para o seu momento." },
      { property: "og:title", content: "Seu momento de oração | 49 Cartas" },
      { property: "og:description", content: "Uma pergunta de cada vez para encontrar sua carta e ler um trecho antes do vídeo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: QuizRoute,
});

function QuizRoute() {
  return <FunnelGuard stage="quiz"><QuizPage /></FunnelGuard>;
}

function QuizPage() {
  const { state, hydrated, startNew, setStep, setInterlude, setAnswer, completeQuiz } = useFunnel();
  const navigate = useNavigate();
  const [locked, setLocked] = useState(false);
  const [openingCard, setOpeningCard] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const timerRef = useRef<number | undefined>(undefined);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const currentStep = state?.step;
  const interludeVisible = state?.interlude;
  const savedName = state?.answers.q2;

  useEffect(() => {
    if (hydrated && !state) startNew();
  }, [hydrated, state, startNew]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  useEffect(() => {
    if (!openingCard || !state?.quizCompleted) return;
    navigate({ to: "/minha-carta" }).catch((error: unknown) => {
      console.error(error);
      setOpeningCard(false);
      setLocked(false);
    });
  }, [openingCard, state?.quizCompleted, navigate]);

  useEffect(() => {
    headingRef.current?.focus();
    if (currentStep === 2) setNameInput(savedName ?? "");
    if (currentStep && !interludeVisible) trackFunnelEvent("quiz_step", { step: currentStep });
  }, [currentStep, interludeVisible, savedName]);

  if (!state) return <LoadingScreen />;
  const step = state.step;
  const questionKey = QUESTION_KEYS[step - 1];
  const selectedGroup = getGroup(state.answers.q3);
  const selectedCard = selectedGroup?.cards.find((card) => card.id === state.answers.q4);
  const selectedSituation = state.answers.q4Label ?? selectedCard?.option ?? "";
  const progress = step === 8 ? (state.answers.q8 ? 100 : 87.5) : ((step - 1) / 8) * 100;

  const goToStep = (next: number) => {
    setLocked(false);
    setStep(next);
  };

  const choose = (value: string) => {
    if (locked || !questionKey || step === 2 || step === 4 || step === 8) return;
    setLocked(true);
    setAnswer(questionKey, value);
    timerRef.current = window.setTimeout(() => goToStep(Math.min(8, step + 1)), 180);
  };

  const chooseCard = (id: number, label: string) => {
    if (locked) return;
    setLocked(true);
    setAnswer("q4", id);
    setAnswer("q4Label", label);
    timerRef.current = window.setTimeout(() => {
      setLocked(false);
      setInterlude(true);
    }, 180);
  };

  const finish = () => {
    if (locked || !completeQuiz()) return;
    setLocked(true);
    setOpeningCard(true);
    trackFunnelEvent("quiz_complete");
  };

  const continueName = () => {
    const name = normalizeFirstName(nameInput);
    if (!name) return;
    setAnswer("q2", name);
    setStep(3);
  };

  return (
    <main className="quiz-page">
      <div className="quiz-shell">
        <div className="quiz-topbar">
          <Brand />
        </div>
        {!state.interlude && <>
          <div className="progress-label"><span>Pergunta {step} de 8</span><span>{Math.round(progress)}%</span></div>
          <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label={`Pergunta ${step} de 8`}><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
        </>}

        <section className="question-card" aria-live="polite">
          {state.interlude && selectedCard ? (
            <div className="interlude">
              <span className="interlude-star" aria-hidden="true">✦</span>
              <p className="interlude-context">“{selectedSituation || selectedCard.option}”</p>
              <h1 ref={headingRef} tabIndex={-1}>Um instante para você</h1>
              <p>{getInterlude(state.answers.q3, selectedCard.id)}</p>
              <button className="primary-button" type="button" onClick={() => goToStep(5)}>Continuar</button>
            </div>
          ) : (
            <>
              <span className="question-kicker">SUA INTENÇÃO DE ORAÇÃO</span>
              <h1 ref={headingRef} tabIndex={-1}>{copyForStep(step, state.answers.q2, state.answers.q3)}</h1>
              {step === 2 ? (
                <div className="name-form">
                  <label htmlFor="first-name">Seu primeiro nome</label>
                  <input id="first-name" value={nameInput} onChange={(event) => setNameInput(event.target.value)} maxLength={30} autoComplete="name" placeholder="Digite seu primeiro nome" required />
                  <button className="primary-button" type="button" disabled={!normalizeFirstName(nameInput)} onClick={continueName}>Continuar</button>
                </div>
              ) : step === 4 && selectedGroup ? (
                <>
                  <div className="choice-list">
                    {situationOptionsForTheme(state.answers.q3).map((option) => (
                      <button className={`choice-button ${(selectedSituation ? selectedSituation === option.label : selectedCard?.option === option.label) ? "selected" : ""}`} type="button" key={option.label} disabled={locked} aria-pressed={selectedSituation ? selectedSituation === option.label : selectedCard?.option === option.label} onClick={() => chooseCard(option.cardId, option.label)}>
                        <HandHeart aria-hidden="true" /><span>{option.label}</span><ArrowRight className="choice-arrow" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </>
              ) : step === 8 ? (
                <>
                  <div className="choice-list">
                    {gestureOptionsForTheme(state.answers.q3).map(([value, label]) => (
                      <button className={`choice-button ${state.answers.q8 === value ? "selected" : ""}`} type="button" key={value} aria-pressed={state.answers.q8 === value} onClick={() => setAnswer("q8", value)}>
                        <HandHeart aria-hidden="true" /><span>{label}</span><ArrowRight className="choice-arrow" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                  <button className="primary-button presentation-button" type="button" disabled={locked || !state.answers.q8} onClick={finish}>Abrir minha carta</button>
                  <p className="microcopy">Seu trecho gratuito está pronto para ser revelado.</p>
                </>
              ) : (
                <div className="choice-list">
                  {optionsForStep(step, state.answers.q3).map(([value, label]) => (
                    <button className={`choice-button ${state.answers[questionKey ?? "q1"] === value ? "selected" : ""}`} type="button" key={label} disabled={locked} aria-pressed={state.answers[questionKey ?? "q1"] === value} onClick={() => choose(value)}>
                      <HandHeart aria-hidden="true" /><span>{label}</span><ArrowRight className="choice-arrow" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
