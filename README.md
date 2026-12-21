# makefun-palindrome-first

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/JEFF4RICHA/makefun-palindrome-first/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/JEFF4RICHA/makefun-palindrome-first/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

First to Pass: Longest Palindromic Substring. For each input line, writes the
length of its longest palindromic substring. Characters count exactly as
written — case, spaces and punctuation included; an empty line answers 0.

Manacher's algorithm (odd and even radii), linear time per line, Node 22
standard library only.

## Run it

```sh
mkdir -p /tmp/in /tmp/out && printf 'babad\ncbbd\n\n' > /tmp/in/case.in
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/case.out   # 3, 2, 0
```

In the grader it reads the only file in `/input` and writes the matching
`.out` file to `/output`.
