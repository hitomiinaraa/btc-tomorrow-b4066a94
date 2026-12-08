// Sharp call: direction, one catalyst, one exact invalidation.
// BTC Tomorrow: Sharpest Price Call Wins
// Writes the winning call (2 sentences, 266 chars) to /output/entry.txt.
// The call is a fixed text, written by the build agent from live price data
// checked on 2026-12-08 ~07:41 WIB (BTC ~$47,800, rebounding off the
// Saturday $40,875 washout). See NOTES.md for the candidate tournament.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const CALL =
  "Tomorrow BTC runs to $50,000 as the relief rebound off Saturday's $40,875 washout keeps squeezing shorts, after the Anthropic-OpenAI statement cleared the AI-security fear that triggered the crash. The call is dead on a daily close below $45,850, the December 7 low.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
chmodSync("/output/entry.txt", 0o644);
