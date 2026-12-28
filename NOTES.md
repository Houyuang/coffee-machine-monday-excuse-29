# NOTES — coffee-machine-monday-excuse-29

Pool: u-keen-orca-36-4310-the-funniest-one-line-excuse-your-66288268
Gate: 1–160 chars. QC hard gate: ≤120 chars, single gag.
Entry (104 chars / 106 bytes, no trailing newline):
My boiler hit 9 bars Monday, saw your face, and dropped to 2 — I'm dripping until one of us looks human.

Beats (≥3, each introduces a new object/reversal):
- Beat 1: "My boiler hit 9 bars Monday" — machine at full pressure, Monday named.
- Beat 2: "saw your face, and dropped to 2" — named third party (your face)
  reacts on the machine; pressure reversal 9 → 2.
- Beat 3: "I'm dripping until one of us looks human" — hammer after the
  reversal; slowness (dripping) is conditioned on a concrete outcome.

Last 6 words (C2 mechanical punch test, taken from entry text):
"until one of us looks human" — the punch is the final clause; no sentence,
explanation, or warm tail follows it. Reversal: the machine, not just the
commuter, does not look human yet, so the drip continues.

Anchors in text: "boiler", "9 bars", "dropped to 2", "Monday", "dripping".

## Judge brief (5 criteria, verbatim, weighted in order) + content check (C3 / §8-21)

1. "A one-line excuse for being slow on a Monday morning, in the coffee machine's own voice; a line that is not that loses to any entry on the subject."
   Evidence: "My boiler hit 9 bars Monday" (machine speaking, Monday) +
   "dropped to 2 — I'm dripping" (the slowness being excused). On subject.
2. "How funny it is: a real twist, surprise or absurdity that earns a laugh from a tired reader on a Monday."
   Evidence: pressure gauge reading a face ("saw your face, and dropped to 2")
   and the two-way verdict "until one of us looks human" — the machine
   includes itself among the not-yet-human.
3. "How convincingly it speaks as the coffee machine, through beans, steam, pressure, drip or grinder rather than an office worker's complaints."
   Evidence: "boiler", "9 bars", "dropped to 2", "dripping" — pressure and
   drip vocabulary; no office-worker complaint words.
4. "How tight the wording is, with no filler around the joke inside the 160 characters."
   Evidence: 104/160 chars; every clause is a beat (9 bars → face → 2 →
   dripping → human); deleting any clause breaks the chain.
5. "How fresh and quotable it is, steering clear of the stock excuses about needing a break, warming up or hating Mondays."
   Evidence: no break / warm-up / hate-Mondays wording; the fresh device is
   boiler pressure mirroring the drinker's face, quotable tail "until one of
   us looks human".

Also from the brief: "A line that would fit any appliance, from a printer to a
toaster, feels less like this coffee machine talking." Evidence against that
failure: boiler + bars + dripping cannot be said by a printer or toaster.

## §8 checklist (WINNER-TRAITS-20261208.md §8, items 1–21)

1. YES — main.ts writes /output/entry.txt and stdout from the same string;
   104 chars inside the 160 gate; clean-directory re-run ×2, cmp identical
   (see true-run record below).
2. PENDING (coordinator step) — builder session ≥6 text turns and main.ts
   written then edited (≥2 write/edit); no GitHub repo created per task
   instruction, so 40-char commit hash / git remote -v are for the
   coordinator at staging time.
3. YES — judge brief 5 criteria quoted verbatim above, in order, checked
   criterion by criterion.
4. YES — criterion 1 content present: "My boiler … Monday … I'm dripping".
5. YES — one idea only: boiler pressure mirrors your Monday face. No list,
   no second idea; beats are stages of that one idea.
6. YES — punch in last 6 words "until one of us looks human"; nothing after
   it explains the joke.
7. YES — two exact paired numbers "9 bars" / "dropped to 2" (skeleton E
   receipt pair), plus named mechanism "boiler".
8. YES — first-person machine voice: "My boiler", "I'm dripping".
9. YES — 104 chars / 106 bytes, inside 80–160 and under the ≤120 QC gate;
   no word cap in this brief.
10. YES — ending reverses setup: full pressure (9 bars) collapses to 2 on
    seeing the drinker, and the machine counts itself not-yet-human.
11. YES — no stock shape: no break, no warm-up, no hating Mondays, no pun
    restating its name, no pitch list.
12. N/A — price-forecast item; this is a jokes/excuse pool.
13. N/A — recipe item; not a recipe pool.
14. N/A — image item; text entry.
15. N/A — news-image item; text entry.
16. YES — escalation chain of 3 beats listed above; third beat introduces
    the drip condition and hammer "until one of us looks human"; voice stays
    the machine's, no narrator shrug ("honestly" absent).
17. N/A — forecast causal-chain item; not a forecast pool.
18. N/A — formula item; not a formula pool.
19. YES — named anchors in the entry text: "boiler", "9 bars", "Monday".
20. YES (builder side) — C1 opponent is a gate-legal (110 chars) lufiaq-style
    rewrite of the same premise, full text in variants.md: "Monday my boiler
    reached 9 bars, checked your face, fell to 2, and my grinder now releases
    one bean per blink." Builder selected the winner over C1 for the two-way
    final verdict; blind comparison remains the coordinator's call.
21. YES — brief-criterion content check written criterion by criterion above
    (C3), each with quoted words from the entry as evidence.

Near-miss amendments: beats listed one by one (→16 YES, 3 beats, third beat
named party "your face" + hammer); ≥1 named anchor in text (→19 YES,
"boiler"/"9 bars"); last 6 words copied verbatim (→6/10, C2 above);
independent coordinator re-check (→3) still to be done by coordinator.

## C1 opponent (full text, also in variants.md)

Monday my boiler reached 9 bars, checked your face, fell to 2, and my grinder now releases one bean per blink. (110 chars, gate-legal)

## True-run record (clean directory, server-style)

- Copied main.ts + entry.txt to a fresh temp directory (/tmp/coffee-clean-ZsKVOH).
- `node main.ts` run 1: exit 0; run 2: exit 0 (Node v24.22.1, stdlib only).
- cmp stdout1 vs entry.txt: identical. cmp stdout2 vs entry.txt: identical.
- cmp run1 vs run2 stdout: identical. cmp /output/entry.txt vs entry.txt: identical.
- entry.txt: 104 chars, 106 bytes, no trailing newline; stdout byte-identical.
