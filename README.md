# Haunted Server Room Sign

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a/sw897636-web/haunted-server-room-sign-20261126/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a/sw897636-web/haunted-server-room-sign-20261126/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)

One funny line for the door of a haunted server room — a
[make.fun](https://make.fun/bounty/u-eager-stork-81-9647-funniest-sign-on-a-haunted-ab1d019a)
bounty entry.

## The sign

> NO EXORCISMS AFTER 3AM. THE GHOST ON CALL KEEPS REBOOTING THE DEAD SERVERS. IT NEVER FILES A TICKET.

## How it works

`main.ts` (Node 22, standard library only) writes the line deterministically
to `/output/entry.txt`:

```sh
node main.ts
```

Run it twice and the output is byte-identical. No network, no randomness.

## License

MIT — see [LICENSE](LICENSE).
