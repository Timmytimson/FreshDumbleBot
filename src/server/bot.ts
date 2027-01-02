import quotes from '../../assets/quotes.json' with {type: 'json'}
import triggers from '../../assets/triggers.json' with {type: 'json'}

const BLOCKED_USERS = new Set(['GoodBot_BadBot', 'B0tRank'])

const compiled: [string, RegExp[]][] = Object.entries(
  triggers as Record<string, string[]>,
).map(([category, patterns]) => [
  category,
  patterns.map(p => new RegExp(p, 'i')),
])

export function isBlocked(username: string): boolean {
  return BLOCKED_USERS.has(username)
}

export function getMatchingCategories(text: string): string[] {
  return compiled
    .filter(([, regexes]) => regexes.some(r => r.test(text)))
    .map(([category]) => category)
}

export function getRandomQuote(
  categories: string[],
  random: () => number = Math.random,
): string | undefined {
  const pool = categories.flatMap(
    cat => (quotes as Record<string, string[]>)[cat] ?? [],
  )
  return pool[Math.floor(random() * pool.length)]
}

const allQuotes = new Set(
  Object.values(quotes as Record<string, string[]>).flat(),
)

export function isOwnQuote(text: string): boolean {
  return allQuotes.has(text.trim())
}

// ---------------------------------------------------------------------------
// Dialogue chains (Fan-Sync Konvos)
// ---------------------------------------------------------------------------

/**
 * Normalisiert einen Kommentar für das fuzzy Matching:
 * lowercase, Umlaute gefaltet (ae/oe/ue/ss), Satzzeichen entfernt,
 * Whitespaces zusammengefasst.
 */
export function normalizeComment(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ß/g, 'ss')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

type DialogueStep = {
  /**
   * Eine Gruppe feuert, wenn ALLE ihre Regexes auf den normalisierten
   * Text matchen. Der Schritt feuert, wenn ANY Gruppe feuert.
   * So muss immer ein großer Teil des Satzes passen, nicht nur ein Wort.
   */
  anyOf: RegExp[][]
  reply: string
}

/**
 * Geordnete Konvos. Reihenfolge innerhalb der Chains = Reihenfolge im Dialog.
 * Einstieg ist an jedem Schritt möglich (mitten im Konvo), solange die
 * User-Zeile den Schritt fuzzy matcht. Weitere Konvos unten anhängen.
 */
const DIALOGUE_CHAINS: DialogueStep[][] = [
  // Konvo 1: "Sexuelle Belästigung"
  [
    {
      // "das ist sexuelle Belästigung" (hardcoded) ODER
      // "Ihre Hand von meinem Knie nehmen" ODER "ihre Hand da weg" / "hir weg"
      anyOf: [
        [/sexuell\w*\s+bel(ae)?stigung/],
        [/bel(ae)?stigung/],
        [/\bhand\b/, /\b(weg|von meinem)\b/],
        [/\b(da|hir|heir|hier) weg\b/],
      ],
      reply:
        'Wenn ich jedes mal zehn Cent kriegen würde, wenn mir das jemand sagt, dann wär ich jetzt reich!',
    },
    {
      // "Was ... Was wollen Sie von mir?" / "was willst du" etc.
      anyOf: [[/\bwas\b/, /\b(wollen|willst|will)\b/]],
      reply: 'Liebe, Harry. Liebe.',
    },
    {
      // "Nein, nein, bitte n..." / "nein bitte nicht" etc.
      anyOf: [[/\bnein\b/, /\bbitte\b/]],
      reply: 'Ei, ei, ei! Tschüß.',
    },
  ],
  // Konvo 2: "Guten Abend, Professor Dumbledore"
  [
    {
      // "Guten Abend, Professor Dumbledore. Und, wo ist jetzt das Kind?"
      anyOf: [[/\b(professor|dumbledore)\b/, /\bkind\b/]],
      reply: 'Hagrid holt es gerade.',
    },
    // Schritt 2 ("hässliche haarige Kerl" -> 'Sie haben "fett" vergessen!')
    // ist durch den globalen Override unten abgedeckt (hässlich + haarig
    // ohne fett), auch außerhalb des Konvos.
  ],
]

/**
 * Globaler Override: läuft VOR allem anderen. hässlich + haarig ohne fett
 * -> immer die fett-Antwort, auch außerhalb eines Konvos.
 */
export function getGlobalOverrideReply(text: string): string | undefined {
  const n = normalizeComment(text)
  if (
    /h(ae)?sslich/.test(n) &&
    /haarig/.test(n) &&
    !/\bfett\b/.test(n)
  ) {
    return 'Sie haben "fett" vergessen!'
  }
  return undefined
}

/**
 * Dialog-Antwort für einen Kommentar oder undefined, wenn kein Schritt passt.
 * Bewusst zustandslos: Die User-Zeile entscheidet, welcher Schritt feuert,
 * damit ein Konvo an jeder Stelle beginnen und bis zum Ende laufen kann.
 */
export function getDialogueReply(text: string): string | undefined {
  const n = normalizeComment(text)
  for (const chain of DIALOGUE_CHAINS) {
    for (const step of chain) {
      if (step.anyOf.some(group => group.every(r => r.test(n)))) {
        return step.reply
      }
    }
  }
  return undefined
}
