# DoraHacks BUIDL submission — copy-paste pack

Event: Terminal 3 Build+Scale Agent Micro Grant ($1,800, top 2)
Deadline: 2026-12-24 15:59 UTC = 21:59 Asia/Dhaka
Event page: https://dorahacks.io/hackathon/t3-build-scale-grant/detail

## Fields
- **Project name:** SealedSponsor — Private Contract Agent for Creators
- **Tagline:** Ask an agent about your brand deal, without showing it your deal.
- **Description:** Creators paste sponsorship contracts, invoices and rate
  cards. SealedSponsor seals identities and money first, flags risky clauses
  (perpetual usage rights, exclusivity, unlimited revisions, slow payment,
  one-sided cancellation), scores the risk, and produces a share-safe summary
  for a manager, editor or fellow creator. Each creator acts through their
  own Terminal 3 DID, so private terms are never exposed to the team sharing
  the summary, and real usage produces the DID/credit traction the grant
  measures.
- **Tech:** JavaScript, local-first web demo, @terminal3/t3n-sdk
  (testnet flow in `src/t3.js`, key from `T3N_API_KEY` env only)
- **Demo video:** `demo/sealedsponsor-demo.mp4` (52s, 1280×720, captions
  burned in, sample deal labeled as sample) — upload to the BUIDL or a video
  host and paste the link.
- **Thumbnail:** `demo/thumbnail.png`
- **GitHub repo:** PENDING — create public repo `sealedsponsor` under
  gameshopbd21 and push this folder, then paste URL here.
- **Live demo URL:** PENDING — deploy static site, paste URL here.
- **Traction proof:** `TRACTION.md` log + T3 DID/credit analytics export
  (honest baseline is zero until real users arrive).

## Remaining browser steps (parent, logged in as GameShop BD)
1. Open event page → Register/Join (free; stop on payment/KYC/wallet-sign).
2. Create GitHub repo `sealedsponsor` (public) under gameshopbd21, push this
   folder — or authenticate `gh` locally so the agent can push.
3. Deploy demo (GitHub Pages from the repo is enough for the static site).
4. Claim Terminal 3 test credits, create organisation, register agent DID;
   wire `T3N_API_KEY` via env only.
5. Share demo link for real users (see TRACTION.md), post visibility content
   tagging @terminal3io.
6. Submit BUIDL with fields above + repo/demo/video links before deadline;
   update traction proof as real numbers come in.
