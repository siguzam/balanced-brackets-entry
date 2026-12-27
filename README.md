[![Bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![Rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/siguzam/balanced-brackets-entry/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![Reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/siguzam/balanced-brackets-entry/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

# Balanced Brackets Entry

This program reports whether the ASCII parentheses, square brackets, and curly braces on each line are balanced and correctly nested. Other bytes do not affect a line's result.

## Input and output

The program reads every `.in` file in `MAKEFUN_INPUT_DIR`, defaulting to `/input`. Each file produces a same-base-name `.out` file in `MAKEFUN_OUTPUT_DIR`, defaulting to `/output`. Each input line produces one lowercase `true` or `false` line in the matching output. An empty file produces an empty output file.

## Run

Use Node.js 22 from the project root:

```sh
node main.ts
```

Set `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` to use other directories.

## Performance

Each input is read as a Buffer and visited in one pass. A reusable byte stack tracks the closing value expected for each opener. The scanner ignores unrelated bytes directly, and it resets its line state at each LF so brackets on separate lines cannot interact.
