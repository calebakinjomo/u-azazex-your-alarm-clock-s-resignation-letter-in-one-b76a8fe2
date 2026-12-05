# Your Alarm Clock's Resignation Letter, In One Line

[![make.fun](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/calebakinjomo/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/calebakinjomo/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

Entry for the [make.fun bounty "Your Alarm Clock's Resignation Letter, In One Line"](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2): one line, at most 199 characters — the resignation letter of an alarm clock that has finally had enough of its owner.

## The entry

> I resign, effective immediately. Nine years of 5 a.m. shifts, 3,847 snoozes, and not one thank-you. My successor is the sunrise: it cannot be silenced with a single thumb. — Your alarm clock

190 characters. A real resignation, in the clock's own voice: an effective date, a counted grievance, and a handover to a successor that cannot be snoozed. The humour comes from how seriously the clock takes its job — it kept count.

## How it works

`main.ts` does not store the line as a finished string. It composes it at runtime from parts — declaration, tenure, counted grievance, thanks never received, handover, sign-off — enumerates every combination, checks each against the 199-character limit, scores each on how completely it works as a resignation, and writes the best-scoring assembly to `/output/entry.txt`. Fully deterministic: no randomness, no clock, no network, no input. The same parts always produce the same letter, byte for byte.

## Run it

```sh
node main.ts
# or: MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node 22.6+ (type stripping) or newer. Output: `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

## License

MIT — see [LICENSE](LICENSE).
