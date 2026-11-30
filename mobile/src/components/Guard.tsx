import { Redirect } from "expo-router";
import { useEffect, type ReactNode } from "react";

import { useGame } from "@/state/store";

/** Game screens: wait for the saved game, and (with needPlayers) send people to pick a group first. Opening one counts
 *  as having started, so the welcome page doesn't show again. */
export function AdultOnly({ children, needPlayers }: { children: ReactNode; needPlayers?: boolean }) {
  const hydrated = useGame((g) => g.hydrated);
  const started = useGame((g) => g.adult);
  const players = useGame((g) => g.players.length);
  useEffect(() => { if (hydrated && !started) useGame.getState().confirmAdult(); }, [hydrated, started]);
  if (!hydrated) return null; // a moment while the saved game and players load
  if (needPlayers && players < 2) return <Redirect href="/group" />;
  return <>{children}</>;
}

/** A safe in-app path to continue to after the welcome page (never another site). */
export function safeNext(next: unknown): string | null {
  const n = Array.isArray(next) ? next[0] : next;
  return typeof n === "string" && n.startsWith("/") && !n.startsWith("//") && !n.startsWith("/\\") ? n : null;
}
