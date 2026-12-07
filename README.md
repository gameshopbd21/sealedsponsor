# SealedSponsor — Private Contract Agent for Creators

**Ask an agent about your brand deal, without showing it your deal.**

Creators paste sponsorship contracts, invoices and rate cards. SealedSponsor
seals identities and money first, flags risky clauses (perpetual usage rights,
exclusivity, unlimited revisions, slow payment, one-sided cancellation), and
produces a share-safe summary for a manager, editor or fellow creator.

Built for the **Terminal 3 Build+Scale Agent Micro Grant** on DoraHacks
($1,800 pool, top 2 builders; deadline 24 Dec 2026 15:59 UTC).

## Why Terminal 3

Judging is 80% traction (credits consumed across unique DIDs + analytics
proof) and 20% visibility. SealedSponsor is designed so each creator acts
through their own Terminal 3 DID: the sealed document is processed by a
DID-authenticated agent, private terms are never exposed to the team sharing
the summary, and usage naturally produces the DID/credit traction the grant
measures. `src/t3.js` contains the SDK connection flow
(`@terminal3/t3n-sdk`, testnet by default, key from `T3N_API_KEY` env only).

## Run the local demo

```sh
npm test          # analysis engine tests
npm start         # static demo on http://localhost:4173
# or simply open index.html in a browser
```

The demo is local-first: no document leaves the browser. It includes a
traction dashboard (reviews, active days, items sealed, summaries shared)
that production replaces with Terminal 3 DID/credit analytics.

## Demo video

`demo/sealedsponsor-demo.mp4` — 52s, 1280×720 animated walkthrough
(hook → paste sample deal → sealing → risk flags + score → share-safe
summary → Terminal 3). Regenerate with `python3 tools/make_demo_video.py`.
Thumbnail: `demo/thumbnail.png`. Submission fields: `SUBMISSION.md`.
Traction plan + honest log: `TRACTION.md`.

## Roadmap to submission

1. Claim Terminal 3 test credits, create organisation, register agent DID.
2. Deploy demo publicly, publish GitHub repo.
3. Recruit creator users, record traction + visibility posts tagging
   @terminal3io.
4. Submit BUIDL on DoraHacks before the deadline.

## License

MIT
