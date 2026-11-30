// The 18+ question, shown the first time someone picks After Dark (the heat, the wheel fill level, or a live room
// the host has at After Dark). The rest of the app is 16+; saying yes opens After Dark on this device.
import { StyleSheet, Text, View } from "react-native";

import { useGame } from "@/state/store";
import { font, useColors } from "@/theme/tokens";
import { Sheet } from "./Sheet";
import { Btn, Fine } from "./ui";

/** Shown by the store's askAfterDark (in the root layout), or on its own with `open`/`onYes`/`onNo`. */
export function AfterDarkSheet({ open, onYes, onNo }: { open?: boolean; onYes?: () => void; onNo?: () => void } = {}) {
  const c = useColors();
  const asking = useGame((g) => !!g.askAfterDark);
  const confirm = useGame((g) => g.confirmAfterDark);
  const cancel = useGame((g) => g.cancelAfterDark);
  const shown = open ?? asking;
  const no = onNo ?? cancel;
  const yes = onYes ? () => { useGame.setState({ afterDark: true }); onYes(); } : confirm;

  return (
    <Sheet open={shown} onClose={no} tone="light">
      <View style={[st.seal, { borderColor: c.brass }]}><Text style={[st.sealText, { color: c.brass }]}>18+</Text></View>
      <Text style={[st.h, { color: c.ink }]} accessibilityRole="header">After Dark is 18+</Text>
      <Text style={[st.p, { color: c.muted }]}>
        The boldest cards, for adults only. Everyone playing must be 18 or older and up for it. Anyone can still skip a card or say stop.
      </Text>
      <View style={{ gap: 6, marginTop: 6 }}>
        <Btn label="We're all 18 or older" onPress={yes} />
        <Btn kind="quiet" label="Not now" onPress={no} />
        <Fine>You'll only be asked once on this phone.</Fine>
      </View>
    </Sheet>
  );
}

const st = StyleSheet.create({
  seal: { width: 52, height: 52, borderRadius: 26, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  sealText: { fontFamily: font.heavy, letterSpacing: 0.6, fontSize: 14 },
  h: { fontFamily: font.display, fontSize: 30, lineHeight: 36 },
  p: { fontFamily: font.body, fontSize: 15.5, lineHeight: 22 },
});
