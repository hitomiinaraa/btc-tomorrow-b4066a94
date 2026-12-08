# BTC Tomorrow: Sharpest Price Call Wins

[![Bounty](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/hitomiinaraa/btc-tomorrow-b4066a94/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/hitomiinaraa/btc-tomorrow-b4066a94/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

Entry for the [BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94) bounty on make.fun.

## The entry

`main.ts` writes a single two-sentence BTC call for tomorrow to `/output/entry.txt`:

> Tomorrow BTC runs to $50,000 as the relief rebound off Saturday's $40,875 washout keeps squeezing shorts, after the Anthropic-OpenAI statement cleared the AI-security fear that triggered the crash. The call is dead on a daily close below $45,850, the December 7 low.

## Why this call

- **Direction and price path, committed:** long to $50,000, no hedge, no second scenario.
- **One key catalyst:** the Anthropic-OpenAI statement clearing the AI-security fear that triggered the crash to $40,875, with the relief rebound now squeezing shorts — a named event that can move BTC inside 24 hours.
- **Exact invalidation:** a daily close below $45,850, the December 7 low — a concrete, checkable price level.
- **Anchored on live data:** checked 2026-12-08 ~07:41 WIB, BTC trading around $47,800 (CoinGlass $47,854.1; Finnhub/Binance $47,050.69; Bybit/CoinGecko $47,797), rebounding about 7% on December 7 off Saturday's $40,875 low, with the December 7 high at $48,767.

## How it was chosen

Ten distinct candidate calls were written from different angles (long squeeze, dip buying, breakout, fade, dead-cat bounce, resistance rejection), then run through a head-to-head tournament against the judge's criteria — on-subject, concrete invalidation, committed direction, specific 24-hour catalyst, one coherent thesis. The winner above beat the short-squeeze-to-$52,000 call in the final: its catalyst is a specific named event tied directly to the crash, and its invalidation is the exact December 7 low rather than a round number. Full candidates and tournament notes are in `NOTES.md`.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The output is deterministic: the same 266 characters, byte for byte, on every run.
