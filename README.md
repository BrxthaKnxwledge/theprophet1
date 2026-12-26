# The Prophet 1

Bitcoin 15-minute probability, pricing and risk analyzer — paper only.
"Earning the name, one graded call at a time."

The original Prophet dashboard (Quick call / More / Full), as its own web app,
separate from The Prophet Mobile Pro.

- Frozen model v1.4.1 (Observation Phase). Probabilities never move for display.
- Target is the exact Kalshi `floor_strike`; no estimated target, ever.
- PAPER TRADE shows only when all three gates pass:
  `ev_positive` + `conf55_ev_positive` + `ask_max_plus5_conf55`.
  Otherwise NO TRADE (or COIN FLIP under 55%) — direction is still called.
- Record, $5 book, disciplined book, shadow variants and the recent-calls
  ledger come from the live public record feed and update every window.
  Accuracy and purchase profitability are separate scoreboards, never blended.
- Settlement is official CF Benchmarks BRTI via Kalshi (tie settles UP).
  Any BRTI figure in the app is an approximation, never official.
- No automated orders, no real-money trading, no guaranteed calls.
- Times display in the viewer's own timezone, 12-hour AM/PM.

Static site: serve `www/` (GitHub Pages, main branch root).
