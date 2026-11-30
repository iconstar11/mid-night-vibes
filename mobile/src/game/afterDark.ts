// After Dark: the 18+ part of the game. The app is 16+; everything at the top heat level (After Dark) is 18+,
// plus the cards below that are too bold for 16+ even though they sit at Chill or Bold. Below After Dark these are
// left out of the decks and wheels. Kept as ids (see cards.ts), so re-importing or re-rating cards keeps the list.
import { cardId } from "./cards";
import type { Wedge } from "./types";

/** Chill/Bold cards that only show once After Dark is on. */
export const AFTER_DARK_IDS: ReadonlySet<string> = new Set([
  // Date night truths
  "c-1bcg49c", // most daring place you've wanted to kiss me
  "c-hhlc3f", // something I do that drives you wild
  "c-1nj0qxr", // secret wish for our next night in
  "c-1nut5ge", // when did you want me but couldn't say so
  "c-1qtamzg", // part of me hardest to stop looking at
  "c-1tl0od1", // something I whisper that gets to you
  "c-huh5yn", // where on your body you love being kissed
  "c-ez6w7m", // sexiest thing I've said
  "c-1ux0nos", // outfit that makes you want to skip the party
  "c-t6d2ku", // which of my body parts
  "c-yn3e3n", // in bed
  "c-w2bbft", // what you want me to do the moment we're alone
  // Date night dares
  "c-8g6j6t", // blindfold, kiss somewhere unexpected
  "c-4dido1", // first thing you'll do when we're alone tonight
  "c-pw73o3", // where you want to kiss them next
  "c-1h9ykzz", // collarbone kisses
  // Date night wheel
  "c-1de4vm4", // what you'd like to do after this game
  "c-12xrrpz", // on their lap, facing them
  "c-y083jl", // what you want to do later
  "c-btl487", // 10 kisses, each in a place they choose
  "c-100y8mr", // snack from your mouth
  "c-j9thcx", // name on their back with kisses
  // Party, girls' and boys' night
  "c-1hzuoc9", // flirting for a free drink
  "c-1t1kdkk", // wildest place you've been kissed
  "c-1l89rtb", // swap a piece of clothing
  "c-qdu58b", // seductive dance
  "c-17x3l3w", // sexiest walk
  "c-pemhgj", // sexy dance move
  "c-1mjx135", // lap dance
  "c-e7fm11", // order a drink in your sexiest voice
  "c-7m5rj8", // sexy dance-off
  "c-18s4wwr", // swap an item of clothing
  "c-17zauzy", // sexy strut
  "c-1dopzwq", // truth or sip
  "c-dqsi7t", // truth or two sips
  // Wheel of Misfortune
  "c-1lat3qa", // do whatever your partner says
  "c-j6nus2", // move and you lose a layer
  "c-11xu9s4", // pet name "sexy"
  "c-hvvbfr", // sexy voice
  "c-xpz4p", // every laugh costs a sip
  "c-1nlakh", // sexy dance
]);

/** Wheel sections that are After Dark at every level, because the label itself shows on the wheel. */
export const AFTER_DARK_LABELS: ReadonlySet<string> = new Set(["Lose a layer", "Spank"]);

/** Heat 3 is After Dark: everything shows. */
export const AFTER_DARK_HEAT = 3;

export const isAfterDarkText = (text: string) => AFTER_DARK_IDS.has(cardId(text));

/** Whether a built-in wedge may show at this heat: below After Dark, no 18+ label and no 18+ text at Chill or Bold
 *  (both are checked, so the wheel stays the same while the heat moves between them). */
export function wedgeFits(w: Wedge, heat: number): boolean {
  if (heat >= AFTER_DARK_HEAT || w[2]?.ai || w[2]?.own) return true;
  if (AFTER_DARK_LABELS.has(w[0])) return false;
  return !w[1].slice(0, AFTER_DARK_HEAT - 1).some(isAfterDarkText);
}
