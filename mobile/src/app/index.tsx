import { Redirect, router, useLocalSearchParams } from "expo-router";

import { safeNext } from "@/components/Guard";
import { WelcomeView } from "@/components/Welcome";
import { useGame } from "@/state/store";

/** The welcome page: the app's start page. Shown until someone taps Start (or has a game going); after that it goes
 *  straight on. */
export default function Welcome() {
  const { next } = useLocalSearchParams<{ next?: string }>();
  const hydrated = useGame((g) => g.hydrated);
  const started = useGame((g) => g.adult);
  const hasGame = useGame((g) => g.players.length >= 2);
  const go = safeNext(next) ?? (hasGame ? "/home" : "/group");
  // Before the saved game is read (and in the HTML built for search engines) this shows the welcome page.
  // Returning players don't see it: the HTML shell hides it until they're sent on.
  if (hydrated && (started || hasGame)) return <Redirect href={go as never} />;
  return <WelcomeView onStart={() => router.replace(go as never)} />;
}
