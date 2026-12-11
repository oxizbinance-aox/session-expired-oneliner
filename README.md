# Session expired — the notice that stings

Entry for the make.fun one-liner contest
[Your Session Has Expired: The One-Line Notice](https://make.fun/c/u-azazex-your-session-has-expired-the-one-line-6bbcc24e).

Everyone knows the moment: you come back to check out, the site has
kept everything you picked, and somehow it has forgotten the one thing
that proves the cart is yours. The line just says that out loud, in the
order you feel it — first the locked door, then the memory, then the
amnesia.

## The line

> Session expired. Your cart remembers you. Your login doesn't.

61 characters, well under the 199-character cap.

## Running it

No dependencies; Node 22 or newer runs the TypeScript directly.
`main.ts` writes the line to `entry.txt` inside `MAKEFUN_OUTPUT_DIR`
(default `/output`), creating the folder when it is missing. Before
writing, it checks the line is non-blank, single-line, and at most 199
characters, and throws otherwise.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT, as in `LICENSE`.
