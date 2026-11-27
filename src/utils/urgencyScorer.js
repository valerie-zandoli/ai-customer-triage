/**
 * Urgency Scorer - Rule-based urgency calculation
 *
 * Urgency depends on the problem the customer describes, not on punctuation,
 * message length, politeness, or when the message is analyzed.
 */

// High: the customer is blocked, or money, data, or account security is at risk
const HIGH_URGENCY_PATTERNS = [
  // Outages and business impact
  /\b(server|site|website|app|system|service|platform|checkout)s? (?:(?:is|are|has been|have been|went|has gone) )?(?:completely |totally |still )?down\b/,
  /\boutage\b/,
  /\blosing (sales|money|revenue|customers)\b/,
  // Locked out
  /\blocked out\b/,
  /\b(can't|cannot|unable to) (log ?in|sign ?in|get into|access (my|our|the) accounts?)\b/,
  /\b(nobody|no one|none of us) can (log ?in(to)?|sign ?in(to)?|get in(to)?|access)\b/,
  // Account security
  /\b(hacked|breach(ed)?|compromised|fraud(ulent)?|stolen|unauthori[sz]ed)\b/,
  /\bsomeone (else )?(has )?((logged|signed|got) in(to)?|accessed|is using)\b/,
  // Wrong money taken
  /\b(charged (me |us )?(twice|two times|2 times)|double[- ]?charged|overcharged)\b/,
  // Data loss
  /\b(data|files?|records?|drafts?|documents?|work)\b[^.!?]{0,30}\b(disappear(s|ed|ing)?|vanish(es|ed|ing)?|missing|(is|are|got|been) (gone|deleted|lost|erased))\b/,
  /\blost (all )?(of )?(my|our) (data|files|records|drafts|documents|work)\b/,
  // The customer says it is urgent (ignoring "not urgent" or "not an emergency")
  /(?<!\b(?:not|isn't) (?:an? |very )?)\b(urgent(ly)?|asap|emergency|immediately|right away)\b/,
]

// Medium: something is broken, or there is a billing problem to resolve
const MEDIUM_URGENCY_PATTERNS = [
  /\b(errors?|bugs?|crash(es|ed|ing)?|broken|fail(s|ed|ing|ure)?|not working|stopped working|does nothing)\b/,
  /\b(won't|can't|cannot|doesn't|does not) (load|open|work|save|upload)\b/,
  /\b(tim(es?|ed|ing) out|keeps? loading|loading forever|freez(es?|ing)|frozen)\b/,
  /\b(refund|charged|billed|payment (was )?(declined|failed))\b/,
]

/**
 * @param {string} message - The customer support message
 * @returns {"High"|"Medium"|"Low"}
 */
export function calculateUrgency(message) {
  // Pasted messages often use curly apostrophes
  const text = message.toLowerCase().replace(/[‘’]/g, "'")

  if (HIGH_URGENCY_PATTERNS.some(pattern => pattern.test(text))) return "High"
  if (MEDIUM_URGENCY_PATTERNS.some(pattern => pattern.test(text))) return "Medium"
  return "Low"
}
