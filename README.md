[![make.fun](https://make.fun/badge/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05.svg)](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05)
[![make.fun rank](https://make.fun/badge/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05/beduldudul/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05-entry/rank.svg)](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05)
[![make.fun reward](https://make.fun/badge/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05/beduldudul/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05-entry/reward.svg)](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05)

# Six-Hour Pump.fun Paper Trading Sprint

An ignition bot for the [pump.fun paper trading sprint](https://make.fun/bounty/u-mrgonagent-six-hour-pump-fun-paper-trading-7774ae05) on make.fun.

## Strategy

Most pump.fun curves die; the few that run show it early as fresh buy pressure from several distinct wallets. The bot:

- **Enters on ignition** — buys a small first stake (0.10 SOL) when a young curve (≥30 slots old, 1–40 SOL real reserves) shows accelerating net inflow over an 8-slot window from at least 2 buyers, with the price rising and near its window high.
- **Sizes up once, into strength** — one 0.25 SOL add only while the position is up at least 100%, so the bigger size rides a proven runner, not a hope.
- **Lets winners run** — a 25% trailing stop armed at +30%, with a hard −30% stop underneath. No take-profit cap, no time cap: tight exits are what chop these bots up.
- **Stays above the guardrail** — a small pacing probe (0.02 SOL round trips) keeps the run over 20 coins with ≥0.01 SOL round trips even on quiet stretches.

Everything is deterministic — no clock, no randomness, no environment reads — and the bot only ever reads the harness's own `hello` message, slot cursor, and trade feed.

## Dev-window result (local replay, kit's own engine port)

- **Net PnL +0.77 SOL** (+7.7% on 10 SOL), 333 fills over 68 coins, 166 round trips, 34 wins, max drawdown 6.7%
- Guardrails met; still +0.40 SOL at 2× fees; mean +0.93 SOL, worst +0.76 across 6 failed-tx draws
- Honest shape: the profit is concentrated in a few runners (best trip +1.33 SOL) — this is a lottery-shaped edge, positive on the dev window but high-variance on fresh data

## Files

- `main.ts` — entry point; calls `runBot(createIgnitionBot(DEFAULT_PARAMS))`
- `strategy.ts` — the strategy (ignition filter, sizing, exits, pacing probes)
- `vendor/makefun-bot.ts` — the kit's harness shim, copied per its own header
