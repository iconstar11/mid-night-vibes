import { Platform, StyleSheet, Text, View } from "react-native";

import { FAQ, HEADLINE, INTRO } from "@/lib/seo";
import { useGame } from "@/state/store";
import { font, useColors } from "@/theme/tokens";
import { LegalLinks } from "./LegalPage";
import { Btn, Fine, Screen } from "./ui";

/** The welcome page: the name, one line and a Start button. Below the fold it explains the app (a heading, intro and
 *  FAQ), so search engines and AI assistants have real text to read. No age question: the 18+ part (After Dark) asks
 *  its own when it's first turned on. */
export function WelcomeView({ onStart }: { onStart: () => void }) {
  const c = useColors();
  const start = useGame((g) => g.confirmAdult);

  const first = (
    <>
      <Text style={[st.mark, { color: c.ink }]}>
        Midnight{"\n"}<Text style={{ color: c.wine, fontFamily: font.displayItalic }}>Vibes</Text>
      </Text>
      <Text style={[st.lead, { color: c.muted }]}>Questions and dares for game night, parties and date night: Truth or Dare, Spin the Wheel and Wheel of Misfortune, tailored to your mood.</Text>
      <View style={{ marginTop: "auto", gap: 6 }}>
        <Btn label="Start playing" onPress={() => { start(); onStart(); }} />
        <Fine>Every dare is optional. Skip anything, any time.</Fine>
        <LegalLinks />
      </View>
    </>
  );
  return (
    <Screen scroll>
      {/* The name and Start button fill the first screen; the explanation waits below it */}
      <View style={[st.first, { minHeight: FIRST_SCREEN }]}>{first}</View>
      <View style={st.about}>
        <Text style={[st.kicker, { color: c.brass }]}>ABOUT MIDNIGHT VIBES</Text>
        <Text style={[st.h1, { color: c.ink }]} role="heading" aria-level={1}>{HEADLINE}</Text>
        <Text style={[st.p, { color: c.muted }]}>{INTRO}</Text>
      </View>
      <View style={st.about}>
        <Text style={[st.h2, { color: c.ink }]} role="heading" aria-level={2}>Questions</Text>
        {FAQ.map((f) => (
          <View key={f.q} style={[st.qa, { backgroundColor: c.surface, borderColor: c.line }]}>
            <Text style={[st.q, { color: c.ink }]} role="heading" aria-level={3}>{f.q}</Text>
            <Text style={[st.p, { color: c.muted }]}>{f.a}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

// The first screen minus the page padding. A CSS height on the web, so the server-built HTML is already right.
const FIRST_SCREEN = (Platform.OS === "web" ? "calc(100svh - 40px)" : "92%") as `${number}%`;

const st = StyleSheet.create({
  mark: { marginTop: "12%",  fontFamily: font.display, fontSize: 72, lineHeight: 68 },
  lead: { fontFamily: font.body, fontSize: 17, lineHeight: 25, maxWidth: 320 },
  first: { gap: 18 },
  about: { gap: 12, paddingTop: 18 },
  kicker: { fontFamily: font.heavy, fontSize: 11, letterSpacing: 1.4 },
  h1: { fontFamily: font.display, fontSize: 34, lineHeight: 40 },
  h2: { fontFamily: font.display, fontSize: 28, lineHeight: 34 },
  qa: { borderWidth: 1, borderRadius: 20, borderCurve: "continuous", padding: 16, gap: 6 },
  q: { fontFamily: font.semibold, fontSize: 17, lineHeight: 23 },
  p: { fontFamily: font.body, fontSize: 15, lineHeight: 22 },
});
