# Method: Cognium Autonomous Loop at main on the latest browser-served lane

## Purpose and classification

This maintainer-authored bundle runs Cognium Autonomous Loop as it stood on `main`
on 2026-11-29 over the same 214 entry pages, in the same order, as
`2026-11-09-v0.1.0-latest-browser-served-conformis-main`. The product
revision, pack versions and — unlike that bundle — the corpus revision differ
from the baseline. Cognium maintains the corpus and makes Cognium Autonomous Loop, so this
is not an independent measurement. It is not a WCAG conformance assessment,
legal opinion, product certification or universal ranking.

Only public synthetic inputs were used.

## The figure, with its corpus revision

At corpus revision `30e5f3ea` this run reads **75/107 known defects
target-detected, 104/183 declared criteria matched, 106/107 corrected
controls target-clean, zero errors**. One corrected control is not
target-clean (`scenario-forced_colors`, a false positive) and one known
defect lost a match it had on the baseline (`scenario-dragging_required`).

The baseline bundle reads 63/110, 82/189 and 104/104 **at corpus revision
`469486a4`**. The two revisions do not share a case classification or a
criterion denominator, so the pair is two measurements of the same product
against two revisions of the same ground truth, not a before/after delta.
Always quote either figure together with the corpus revision it was scored
at.

## Pinned inputs

- Corpus commit: `30e5f3eaaa59ad4ecf3011b7fb397e233c26a878`; manifest
  `sha256:6ec8c1b092945c9b86c586f338019eed3bf63a6e6ba983a75ed05cc7e5ca8c84`.
  The baseline bundle is at `469486a4`, 52 commits earlier. Each case is
  classified and its declared criteria read from the manifest families of
  **this** revision.
- Runner: `cogniumhq/a11y-benchmark` `comparison/` at
  `7967b973843a2d053c9e8d7d7d3ec516ae3ed5af`
  ([a11y-benchmark#99](https://github.com/cogniumhq/a11y-benchmark/pull/99)),
  case list `comparison/suites/latest-browser-served.json`, rebuilt from the
  published baseline bundle's `comparison.json` as 214 entry pages with no
  flows.
- Cognium Autonomous Loop:
  `cogniumhq/conformis@14791ef12541a18d8faf0de32d715aae75252d82` (`main` on
  2026-11-29): `a11y/html@1.10.0`, `tech/html-aria@1.4.1`, browser driver
  `0.31.0`, static-html driver `0.4.8`. These are workspace versions at that
  commit; the commit is the pin. The repository is private.

## Commands

The measurement is the `a11y-bench` workflow in `cogniumhq/conformis`, run
`46306141762`, dispatched on 2026-11-29 and executed on a self-hosted Linux
x86_64 runner. It serves the corpus on all interfaces so the browser
container can reach it; the subject origin stays `http://127.0.0.1:4173`.

```sh
node <corpus at 30e5f3ea>/serve.mjs --port 4173 &   # serve.mjs binds 0.0.0.0 by default
npm run a11y:site -- --subject <subject.yaml> --out out --capture-now
```

The workflow then re-read its own report with the pinned harness and compared
it with the published baseline:

```sh
node <harness at 7967b97>/comparison/import-cognium.mjs \
  --source out --fixture-root <corpus at 30e5f3ea> \
  --out cognium-export.json --conformis-revision 14791ef1…
node <harness at 7967b97>/comparison/gaps.mjs <published baseline comparison.json> \
  --cognium-export cognium-export.json --md GAPS.md --json gaps.json
```

The workflow run is recorded as a failure. That is the gate doing its job:
`gaps.mjs` exits non-zero when a declared criterion is lost, and
`scenario-dragging_required` lost one. The measurement itself completed with
no capture misses, no run errors and no non-reproduced pages.

The snapshot in this bundle was assembled afterwards from that run's
published artifact `suite-110-46306141762`. These steps re-read and re-score
the sanitized export; they perform no measurement of their own.

```sh
node comparison/run.mjs --fixture-root <corpus at 30e5f3ea> --out snapshot \
  --tools cognium --cognium-export cognium-export.json --allow-unpinned
node scripts/import-comparison.mjs --source snapshot/comparison.json \
  --out results/2026-11-29-v0.1.0-latest-browser-served-conformis-main \
  --schema <schemas/benchmark-result.schema.json at 7967b97> \
  --conformis-revision 14791ef12541a18d8faf0de32d715aae75252d82
```

`--allow-unpinned` is required and is recorded in `comparison.json`: the
runner's `pins.json` still names the baseline corpus revision, and this run is
at `30e5f3ea`.

The export used for the snapshot is the one the workflow itself published.
Re-running `import-cognium.mjs` locally over the same artifact reproduces it
line for line except for `run.completed_at`, which that importer derives from
the report file's modification time when the report carries no completion
timestamp of its own; a downloaded artifact has a fresh mtime. The workflow's
value is the one kept here.

`--explore`, `--bench-run` and `--axe-cross-check` were not passed. axe-core
did not run inside Cognium Autonomous Loop, and the inventory probe did not click.

## Environment

The measurement ran on Linux x86_64, Chromium 149.0.7827.55, viewport
1280x900, one repetition, inside
`mcr.microsoft.com/playwright:v1.61.1-noble@sha256:5b8f294aff9041b7191c34a4bab3ac270157a28774d4b0660e9743297b697e48`.
The recorded fonts are that image's fonts. All 214 declared pages hydrated and
reproduced, with no capture misses and no run errors.

The later snapshot assembly ran on darwin/arm64 with Node.js v24.15.0. That is
the host `comparison.json`'s top-level `environment` block describes; the
measurement environment is `tools.cognium.source.environment` and the `run`
block of `cognium-conformis/result.json`.

## Scoring

As on 2026-10-13, 2026-11-02 and 2026-11-09: a known defect is detected only
when a finding maps to one of its declared `min_criteria`; a corrected control
is target-clean only when none of its `must_not_report` criteria is reported.
No mapped finding is `cannot-tell`, not pass.

Since [a11y-benchmark#99](https://github.com/cogniumhq/a11y-benchmark/pull/99)
the mode and declared criteria come from the corpus revision the run actually
ran against, not from the classification frozen in a published baseline. The
stale-classification defect that fix addresses is
[internal issue #862](https://github.com/cogniumhq/conformis/issues/862).

## The false positive and the regression

Both are named in `REPORT.md` and in `publication.json`; they are repeated
here so that a reader of the method does not have to go looking.

`scenario-forced_colors` is a **false positive**. At `30e5f3ea` it is a
corrected control that declares 1.4.1 and 1.4.11 in `must_not_report`, and
this run reports both through `AX-15/1.4.11-forced-selected`.
[a11y-benchmark#60](https://github.com/cogniumhq/a11y-benchmark/pull/60)
relabelled the case to `safe` with WCAG citations: the selected state is a
7.5:1 fill, which is a lightness difference and is accepted by Understanding
1.4.1, and `li` items are not user-interface components, so 1.4.11 does not
reach them. The corpus is right and the product is wrong. The cause is
[internal issue #864](https://github.com/cogniumhq/conformis/issues/864):
the control's grounding case was withdrawn by the corpus steward three weeks
before the control shipped, and the control carries no lightness exemption
where `AX-38/1.4.1-like` does.

`scenario-dragging_required` is the **regression**. `AX-23/2.5.7` matched it
on the baseline and matches nothing here. The corpus rewrote the fixture so
that the drag is delegated to the list container through
`pointerdown`/`pointermove` and the handles are real `<button>` elements, and
the control's `expect` treats a non-empty set of interactive descendants as
proof that a single-pointer alternative exists. This is a pre-existing
coverage gap that a harder fixture exposed; nothing about it landed on
2026-11-29. Filed as
[internal issue #1157](https://github.com/cogniumhq/conformis/issues/1157).

## The figure is a floor

Two known causes make 75/107 an understatement rather than a ceiling:

- This lane runs without state exploration. The workflow invokes `a11y:site`
  with no `--explore`
  ([internal issue #950](https://github.com/cogniumhq/conformis/issues/950),
  open; internal issue #822 fixed only the
  E14 suite). The 2026-10-22 pair of bundles in this repository measured that
  cost directly on the labelled-HTML lane: 60/113 known-defect cases without
  exploration against 62/113 at depth 2 — two cases gained, none lost, no
  false positive added.
- Five of the 107 known-defect cases cannot be passed by any tool:
  `media-alert_by_sound_only`, `state-corrected`, `state-offline`,
  `scenario-live_chat` and `surface-chatbot_transcript` each declare
  `method: ["runtime-dom"]` with `expected_outcome: fail` and ship a page with
  no DOM-mutating code at all
  ([cogniumhq/a11y-benchmark#106](https://github.com/cogniumhq/a11y-benchmark/issues/106)).
  This understates every tool scored on this lane, not only Cognium Autonomous Loop.
