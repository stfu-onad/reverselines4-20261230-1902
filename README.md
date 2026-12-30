# First to pass: reverse the lines of a file

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/stfu-onad/reverselines4-20261230-1902/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/stfu-onad/reverselines4-20261230-1902/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Entry for the [make.fun bounty](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c): main.ts writes the lines of the input file in reverse order, byte for byte. Only LF ends a line; CR, BOM and every other byte stay with their line. It works on raw bytes (no text decoding), records each line's start offset, then copies the lines back-to-front into one preallocated buffer written synchronously — linear time and memory for 1,000,000 lines / 10 MB.
