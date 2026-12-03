import { CONTACT, LegalPage, OPERATOR, type LegalSection } from "@/components/LegalPage";

const SECTIONS: LegalSection[] = [
  {
    h: "Who we are",
    body: [
      `Midnight Vibes is a party game app: Truth or Dare, Spin the Wheel and Wheel of Misfortune. It is run by ${OPERATOR}. In these terms, "we" means Midnight Vibes and "you" means anyone who uses the app or the website.`,
      "By using Midnight Vibes you agree to these terms, our Privacy policy and our Refund policy. If you don't agree, please don't use the app.",
    ],
  },
  {
    h: "Age, and every dare is optional",
    body: [
      [
        "You must be 16 or older to use Midnight Vibes, and so must everyone you play with.",
        "After Dark, the boldest level, and the drink forfeits are for adults only: turn them on only if everyone playing is 18 or older. They are off unless you turn them on.",
        "Every truth, dare and forfeit is optional. Anyone can skip, say stop, or leave at any time, and nobody should be pressured.",
        "Only touch or kiss someone who clearly agrees, every time. Agreeing to play is not agreeing to every dare.",
        "Don't play with anyone who is too drunk or otherwise unable to agree.",
        "Drink forfeits are off unless you turn them on, and water works just as well. Only drink alcohol if you are over the legal drinking age where you are. Food forfeits (chilli, lemon, hot sauce) are optional: skip them if you have an allergy or health reason.",
        "You are responsible for how you and your group play, and for following the law where you are.",
      ],
    ],
  },
  {
    h: "Accounts",
    body: [
      "You can play as a guest with a few free cards a day. A free account (email and password, or Google sign-in) unlocks more, such as AI moods and live games.",
      "Give accurate details and keep your password private. You are responsible for what happens on your account. Tell us at once if you think someone else is using it.",
    ],
  },
  {
    h: "AI cards and wheels",
    body: [
      `When you set a mood, an AI writes cards and wheel sections for it. AI can make mistakes or write something that doesn't suit your group. We filter what it writes, but you decide what to play: skip anything you don't like, and email us at ${CONTACT} about anything that shouldn't be there.`,
      "Don't type anything into the mood box that you wouldn't want an AI service to process (see our Privacy policy).",
      "Acceptable use of AI: you must not use the mood box, player names or likes to ask for, or try to get, any of the following. The AI is told never to write it, and we filter what it returns:",
      [
        "Sexually explicit or pornographic content, nudity, or graphic descriptions of sex acts (NSFW content).",
        "Anything sexual involving, or aimed at, anyone under 18.",
        "Hateful, harassing or threatening content, or content that targets a real person.",
        "Violence, self-harm, illegal drugs or dangerous acts.",
        "Anything else that is illegal.",
      ],
      "After Dark (18+) cards can be flirty and suggestive, but are never explicit. Trying to get round these rules, for example by rewording a mood to get explicit cards, can get your account limited or closed, and we may remove AI cards that break them.",
    ],
  },
  {
    h: "Premium",
    body: [
      "Premium gives more AI moods each day and extra features. The plans and prices, in US dollars, are:",
      [
        "Party pass: $2.99 for 7 days. One payment. It does not renew.",
        "Monthly: $4.99 a month. Renews automatically every month until you cancel.",
        "Yearly: $29.99 a year. Renews automatically every year until you cancel.",
      ],
      "Payments are handled by Creem, our payment provider and merchant of record. Taxes may be added at checkout depending on where you live, and the final total is always shown before you pay.",
      `You can cancel a renewing plan at any time from Account, or by emailing ${CONTACT}. Premium then stays on until the end of the period you paid for.`,
      "If we change a price, the new price applies from your next purchase or renewal, and we will tell you before a renewal at a new price. Refunds are covered by our Refund policy.",
    ],
  },
  {
    h: "Live games",
    body: [
      "A live game lets others follow your game on their phones through a link. Anyone with the link can see player names, whose turn it is and the cards, so share it only with the people you're playing with. A live game ends after 12 hours.",
    ],
  },
  {
    h: "Using Midnight Vibes fairly",
    body: [
      [
        "Don't use the app to harass, threaten or embarrass anyone, or to share anything about a person without their permission.",
        "Don't type or share anything illegal, or anything involving minors.",
        "Don't try to break, overload or copy the app, get around its limits, or access other people's accounts.",
      ],
      "We may limit, suspend or close an account that breaks these rules.",
    ],
  },
  {
    h: "Our content",
    body: [
      "The cards, wheels, design and name of Midnight Vibes belong to us. You may use them to play, for yourself and your friends. Don't copy, sell or republish them.",
    ],
  },
  {
    h: "No guarantees, and limits on our responsibility",
    body: [
      "We work to keep Midnight Vibes available and safe, but we provide it \"as is\": it may sometimes be unavailable, change, or contain mistakes.",
      "As far as the law allows, we are not responsible for what players choose to do during a game, or for indirect losses. If we are found responsible for something, our total responsibility is limited to the amount you paid us in the 12 months before. Nothing in these terms removes rights you have under the consumer laws where you live.",
    ],
  },
  {
    h: "Ending",
    body: [
      `You can stop using Midnight Vibes at any time. To delete your account and its data, email ${CONTACT} from the email address on the account.`,
    ],
  },
  {
    h: "Changes and the law",
    body: [
      "We may update these terms. The date at the top shows the latest version, and we will tell you in the app or by email about important changes. These terms are governed by the laws of Kenya, where Midnight Vibes is run, without taking away any protection the laws where you live give you.",
      `Questions about these terms: ${CONTACT}.`,
    ],
  },
];

export default function Terms() {
  return <LegalPage here="/terms" title="Terms of use" intro="The rules for using Midnight Vibes, in plain words." sections={SECTIONS} />;
}
