# Method: Cognium Autonomous Loop at main on the latest browser-served lane

## Purpose and classification

This maintainer-authored bundle runs Cognium Autonomous Loop as it stood on `main`
on 2026-12-13 over the same 214 entry pages, in the same order, as
`2026-11-29-v0.1.0-latest-browser-served-conformis-main`, **at the same corpus
revision** and in the same lane. Only the product revision differs from the
baseline. Cognium maintains the corpus and makes Cognium Autonomous Loop, so this is not an
independent measurement. It is not a WCAG conformance assessment, legal
opinion, product certification or universal ranking.

Only public synthetic inputs were used.

## The figure, with its corpus revision

At corpus revision `30e5f3ea` this run reads **76/107 known defects
target-detected, 107/183 declared criteria matched, 107/107 corrected
controls target-clean, zero errors**.

The baseline bundle reads 75/107, 104/183 and 106/107 at the same corpus
revision, the same manifest, the same case list and the same lane (exploration
depth 0). The pair is therefore a like-for-like week: +1 known-defect case net
(two gained, one lost), +3 declared criteria, and the one open false positive
closed. The lost case, `scenario-disabled_state`, is named below and in
`REPORT.md`; it is counted, not netted away.

## Pinned inputs

- Corpus commit: `30e5f3eaaa59ad4ecf3011b7fb397e233c26a878`; manifest
  `sha256:6ec8c1b092945c9b86c586f338019eed3bf63a6e6ba983a75ed05cc7e5ca8c84`.
  Same as the baseline. Each case is classified and its declared criteria read
  from the manifest families of this revision.
- Runner: `cogniumhq/a11y-benchmark` `comparison/` at
  `e02d82ee09fec42ccede725806f710a16a6bb235`
  ([a11y-benchmark#124](https://github.com/cogniumhq/a11y-benchmark/pull/124)),
  case list `comparison/suites/latest-browser-served.json`, 214 entry pages
  with no flows. The baseline used `7967b973`; the two commits in between add
  a separate depth-1 lane and change only what `gaps.mjs` prints. Re-scoring
  the baseline's own export with `e02d82ee` gives identical case outcomes
  (75/107, 104/183, 106/107, 0 errors).
- Cognium Autonomous Loop:
  `cogniumhq/conformis@926dc6ebeb7f3d31ffd3fe622cce7622ac821ac9` (`main` on
  2026-12-13): `a11y/html@1.10.0`, `tech/html-aria@1.5.1`, browser driver
  `0.34.4`, static-html driver `0.4.18`. These are workspace versions at that
  commit; the commit is the pin. The repository is private.

## Commands

The measurement is the scheduled nightly `a11y-bench` workflow in
`cogniumhq/conformis`, run `49135058041`, started 2026-12-13 16:35 UTC and
completed 17:19 UTC on a self-hosted Linux x86_64 runner. It serves the corpus
on all interfaces so the browser container can reach it; the subject origin is
the loopback address on a port picked per run.

```sh
node <corpus at 30e5f3ea>/serve.mjs --port <port> &   # serve.mjs binds 0.0.0.0 by default
npm run a11y:site -- --subject <subject.yaml> --out out --capture-now
```

The workflow then re-read its own report with the pinned harness and compared
it with a published bundle:

```sh
node <harness at e02d82e>/comparison/import-cognium.mjs \
  --source out --fixture-root <corpus at 30e5f3ea> \
  --out cognium-export.json --conformis-revision 926dc6eb…
node <harness at e02d82e>/comparison/gaps.mjs <published bundle comparison.json> \
  --cognium-export cognium-export.json --md GAPS.md --json gaps.json
```

The workflow compares against the **earliest** published main-lane bundle at
the run's corpus pin, the 2026-11-24 bundle, and recorded no regression
against it. This bundle compares against the **latest** published bundle, the
2026-11-29 one, and against that baseline `gaps.mjs` reports one regression,
`scenario-disabled_state`. Both are stated here so that neither reading hides
the other.

The snapshot in this bundle was assembled afterwards from that run's
artifact `suite-110-49135058041`. These steps re-read and re-score the
sanitized export; they perform no measurement of their own.

```sh
node comparison/run.mjs --fixture-root <corpus at 30e5f3ea> --out snapshot \
  --tools cognium --cognium-export cognium-export.json --allow-unpinned
node comparison/diff.mjs \
  results/2026-11-29-v0.1.0-latest-browser-served-conformis-main/comparison.json \
  snapshot/comparison.json --tools cognium
node scripts/import-comparison.mjs --source snapshot/comparison.json \
  --out results/2026-12-13-v0.1.0-latest-browser-served-conformis-main \
  --schema <schemas/benchmark-result.schema.json at e02d82e> \
  --conformis-revision 926dc6ebeb7f3d31ffd3fe622cce7622ac821ac9
```

`--allow-unpinned` is required and is recorded in `comparison.json`: the
runner's `pins.json` still names corpus revision `469486a4`, and this run, like
the baseline, is at `30e5f3ea`. `run.mjs` printed 76/107, 107/183, 107/107 and
0 errors independently of the workflow's gate, which printed the same numbers.

`--explore`, `--bench-run` and `--axe-cross-check` were not passed. axe-core
did not run inside Cognium Autonomous Loop, and the inventory probe did not click.

## Environment

The measurement ran on Linux x86_64, Chromium 149.0.7827.55, viewport
1280x900, one repetition, inside
`mcr.microsoft.com/playwright:v1.61.1-noble@sha256:5b8f294aff9041b7191c34a4bab3ac270157a28774d4b0660e9743297b697e48`,
the baseline's image. All 214 declared pages were captured with no run errors.

The later snapshot assembly ran on linux/x64 with Node.js v20.20.2. That is
the host `comparison.json`'s top-level `environment` block describes; the
measurement environment is `tools.cognium.source.environment` and the `run`
block of `cognium-conformis/result.json`.

## Scoring

As on every earlier main-lane bundle: a known defect is detected only when a
finding maps to one of its declared `min_criteria`; a corrected control is
target-clean only when none of its `must_not_report` criteria is reported. No
mapped finding is `cannot-tell`, not pass. A finding the product routes to a
person for review is not a mapped finding and is never credited.

## The regression

`scenario-disabled_state` (known defect, declares 4.1.2 and 1.4.1) matched
1.4.1 through `AX-38/1.4.1-like` on the baseline and matches nothing here. The
page did not change. Since `d91979d9` (2026-12-03) the control abstains when
the members of a colour distinction carry their own text, and records an open
`needs-person` review instead of a finding; this run's report holds that
review on the page's button. The change was deliberate, made to stop a class
of false positives, and it costs this case on an automated lane. It is scored
as a miss.

## The figure is a floor

Two known causes make 76/107 an understatement rather than a ceiling:

- This lane runs at exploration depth 0, by design, so that it stays
  comparable week to week. An explored measurement is the separate variant lane
  `latest-browser-served-explore-1`
  ([a11y-benchmark#124](https://github.com/cogniumhq/a11y-benchmark/pull/124)),
  which is not scored or quoted here. The 2026-10-22 pair of bundles in this
  repository measured the cost of depth 0 on the labelled-HTML lane: 60/113
  known-defect cases without exploration against 62/113 at depth 2.
- Five of the 107 known-defect cases cannot be passed by any tool:
  `media-alert_by_sound_only`, `state-corrected`, `state-offline`,
  `scenario-live_chat` and `surface-chatbot_transcript` each declare
  `method: ["runtime-dom"]` with `expected_outcome: fail` and ship a page with
  no DOM-mutating code at all
  ([cogniumhq/a11y-benchmark#106](https://github.com/cogniumhq/a11y-benchmark/issues/106)).
  This understates every tool scored on this lane, not only Cognium Autonomous Loop.
