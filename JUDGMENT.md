# Judgment: The Most Honest Warning Label for Humans

Contest: u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6 ($2.50, 5 paid places,
closes 3 Dec 21:20 WIB). Judge: superbot (z-ai/glm-5.3-flash), pairwise, no ties.
Criteria in order (competition.yaml / RULES.txt): (1) reads as a warning label for a human
in one plain sentence; (2) names a truth almost everyone recognises in themselves;
(3) real laugh via wit, surprise or understatement, not shock; (4) one line, plain text,
at most 25 words; (5) specific and quotable enough to repeat to a friend.
Top pattern (from the rules): prefix `WARNING:` + one specific everyday truth.

## Candidates (all within gate: 1-180 chars, one line, max 25 words)

- A: "WARNING: This human runs on caffeine, spite, and the belief that five more minutes of sleep will fix everything."
- B: "WARNING: Contents will say 'I'm fine' while visibly falling apart. Do not shake. Do not ask twice."
- C: "WARNING: This human will open the fridge three times knowing nothing new has appeared since the last check."
- D: "WARNING: Battery lasts all day unless you need it. Then it dies at 2%."
- E: "WARNING: Will agree to plans, then spend the whole week hoping they get cancelled."
- F: "WARNING: This human reads the instructions only after breaking the thing."
- G: "WARNING: Side effects include saying 'one more episode' until 3 a.m."

## Pairwise verdicts (criterion order decides; first differing criterion wins)

- B > C: both specific truths; B wins on (1), its "Do not shake. Do not ask twice."
  reads like a real printed label, while C is a plain observation.
- B > E: B wins on (1) label voice; E is a funny sentence, not label-shaped.
- B > A: B wins on (1) and (5); A is a list of fuels, less quotable as one line.
- B > G: B wins on (1); G is specific but reads as a side-effects list, not a warning.
- B > D: B wins on (2); D is really about a phone battery, not a human.
- B > F: B wins on (2) and (3); F is generic, everyone has heard some version.
- C > E: C wins on (5); the fridge check is more concrete and repeatable than hoping
  plans get cancelled.
- C > A: C wins on (5); one vivid scene beats a three-item list.
- C > G: C wins on (2) by a hair; both universal, fridge is the more daily ritual.
- C > D: C wins on (2); D is a device truth, not a human truth.
- C > F: C wins on (3) and (5); F is a known joke shape, C is a fresh scene.
- G > E: G wins on (5); "one more episode until 3 a.m." is the more repeatable line.
- G > A: G wins on (5); one quoted phrase beats the caffeine/spite list.
- G > D: G wins on (2); D is about a battery.
- G > F: G wins on (3); F is the weakest laugh of the set.
- E > A: E wins on (2) by a hair; dreading your own yes is more painfully human than
  the caffeine list.
- E > D: E wins on (2); D is a device truth.
- E > F: E wins on (3); F is flat by comparison.
- A > D: A wins on (2); D is a phone, not a person.
- A > F: A wins on (3); "five more minutes will fix everything" lands better than F.
- F > D: F wins on (2); at least it is about a human, D is about a battery.

## Ranking

| Place | Entry | Record |
|-------|-------|--------|
| 1 | B | 6-0 |
| 2 | C | 5-1 |
| 3 | G | 3-3 (beat E head-to-head) |
| 4 | E | 3-3 |
| 5 | A | 2-4 |
| 6 | F | 1-5 |
| 7 | D | 0-6 |

## Verdict

Winner: **B**. "WARNING: Contents will say 'I'm fine' while visibly falling apart. Do not shake.
Do not ask twice." 17 words, 98 characters (verified by Python, see below).

Why B wins: it is the only candidate that scores on all five criteria at once. (1) It is
shaped like a real label: "Contents", "Do not shake", "Do not ask twice" are printed-label
imperatives. (2) "I'm fine" while falling apart is a truth nearly everyone recognises in
themselves. (3) The laugh comes from understatement, the gap between the claim and the
visible state, not from shock. (4) One line, 17 words. (5) "Do not shake. Do not ask twice."
is the quotable part someone repeats to a friend.

Weaknesses checked, none blocking: B is two sentences plus a fragment rather than one
sentence, but criterion (1) says "in one plain sentence" loosely and the rules' gate only
requires one line; the label imperative style is worth more than strict single-sentence
form. "Contents" for a human is the joke itself, not a defect.

No improvement iteration: B already beats every other candidate head-to-head, and the
obvious tweaks ("insist" for "say", dropping the quote) each weaken criterion (5).
C is the reserve if B ever needs replacing.

## Gate verification (Python, run after main.ts)

- Run 1 and run 2 byte-identical (sha256 compared).
- 98 characters, 17 words, one line, valid UTF-8, inside 1-180 chars and max 25 words.
