import { Navigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { LoadingScreen } from "@/components/brand";
import { useFunnel } from "@/components/funnel-provider";
import { isQuizComplete } from "@/lib/funnel";

export function FunnelGuard({ stage, children }: { stage: "quiz" | "presentation" | "result"; children: ReactNode }) {
  const { state, hydrated } = useFunnel();
  if (!hydrated) return <LoadingScreen />;
  if (stage === "quiz") return children;
  if (!state || !state.quizCompleted || !isQuizComplete(state.answers)) return <Navigate to="/" replace />;
  return children;
}
