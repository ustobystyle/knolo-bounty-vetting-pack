# Agent Bounty Vetting — Knolo Knowledge Pack

Lane 3 submission for the [Knolo Open-Source Challenge](https://github.com/HiveForensics-AI/knolo-core/issues/294).

A reusable, Apache-2.0 Knowledge Image that teaches an AI agent how to vet
bounties, hackathons, and open-source challenges before spending time or
money: the four gates (year/window, eligibility, true cost, payout timing),
honest expected-value math, and pre-submission checks. A second skill
explains what a portable receipt proves — and what it does not.

Built with AI assistance and disclosed as such. No private memory,
transcripts, or secrets are in the pack; `knolo-box export` was run without
`--allow-private` and reported no findings.

## Pin

- Image: `bounty-vetting.v5`
- sha256: `fe082014d6c7da7504805d8e9c3ddea3c3a9faa4c0b6f2f602296477e7f139b7`
- stateRoot: `sha256-f9ddce4ea06ce03a525839df9ebf7cab83900a424831e19de259a5a708161538`
- License: Apache-2.0

## Verify it yourself

```bash
npm install -g @knolo/cli@6.2.11
knolo verify bounty-vetting.v5
knolo receipt verify bounty-vetting.receipt.json --pack bounty-vetting.v5
knolo receipt cite bounty-vetting.receipt.json --pack bounty-vetting.v5
```

Expected output (captured 2026-12-24):

```json
{ "verified": true, "format": "v5-knowledge-image", "version": 5,
  "stateRoot": "sha256-f9ddce4ea06ce03a525839df9ebf7cab83900a424831e19de259a5a708161538" }
```

```json
{ "ok": true, "version": "knolo-receipt-bundle-v1",
  "type": "openclaw-knolo-query-v1",
  "receiptId": "qr_4ddfaf941392414e981c1ae0",
  "byteSha256": "fe082014d6c7da7504805d8e9c3ddea3c3a9faa4c0b6f2f602296477e7f139b7",
  "stateRoot": "sha256-f9ddce4ea06ce03a525839df9ebf7cab83900a424831e19de259a5a708161538",
  "principal": "box:reader", "redactedCaller": true,
  "integrity": "record-and-replay", "decision": "allow" }
```

```json
{ "version": "knolo-verified-answer-v1",
  "bundleSha256": "sha256-fb7f73441a1308d05e6af16f36bd314ac58a58abc353aba723bf48d0be7f5ea9",
  "pack": {
    "byteSha256": "fe082014d6c7da7504805d8e9c3ddea3c3a9faa4c0b6f2f602296477e7f139b7",
    "stateRoot": "sha256-f9ddce4ea06ce03a525839df9ebf7cab83900a424831e19de259a5a708161538" } }
```

A receipt is an integrity check. It does not mean a claim is proven.

## How it was built

```bash
npx -y @knolo/box@0.1.2 init --config box.config.json \
  --skills ./skills --managed-skills ./managed-skills --agent ustobystyle
npx -y @knolo/box@0.1.2 build --config box.config.json
npx -y @knolo/box@0.1.2 export --config box.config.json \
  --out ./export --license Apache-2.0
# mount with @knolo/mcp@0.2.4 and query knolo_search
#   "bounty vetting deadline eligibility payout"
knolo receipt export qr_4ddfaf941392414e981c1ae0 \
  --config knolo-mcp.json --out bounty-vetting.receipt.json --redact
```

`query-mcp.mjs` is the small stdio client used for the MCP query.
Source skills are under `skills/`.
