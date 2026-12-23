# Receipts Are Integrity Checks, Not Proof

When an agent answers from a pinned Knowledge Image, a portable receipt
bundle lets a second machine check that the answer came from that exact
image.

## What a receipt proves

- The bundle pin (byte sha256 and stateRoot) matches the image bytes.
- The policy root recomputed from the carried policy matches the image.
- For a query receipt, the query result and authorization decision replay
  to the same outcome.

## What a receipt does not prove

- It does not prove the underlying claim is true. SATISFIED means evidence
  requirements were met when the record was written.
- It does not prove the sources inside the pack were correct, current, or
  complete. Review the pack contents separately.
- Redaction removes the caller and record digest, but the query text stays
  because the plan is part of the proof. Do not share a receipt whose
  question is private.

## Reviewer workflow

1. Verify the image: `knolo verify <image>`.
2. Verify the bundle against the image:
   `knolo receipt verify <bundle.json> --pack <image>`.
3. Print the citation object:
   `knolo receipt cite <bundle.json> --pack <image>`.
4. Only then read the answer, and cite the pin alongside it.
