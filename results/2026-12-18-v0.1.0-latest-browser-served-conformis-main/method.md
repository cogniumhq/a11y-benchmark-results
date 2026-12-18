# Method: Cognium Autonomous Loop at main on the latest browser-served lane

## Purpose and classification

This maintainer-authored bundle runs Cognium Autonomous Loop as it stood on `main`
on 2026-12-18 over the same 214 entry pages, in the same order, as
`2026-12-13-v0.1.0-latest-browser-served-conformis-main`, **at the same corpus
revision** and in the same lane. Only the product revision differs from the
baseline. Cognium maintains the corpus and makes Cognium Autonomous Loop, so this is not an
independent measurement. It is not a WCAG conformance assessment, legal
opinion, product certification or universal ranking.

Only public synthetic inputs were used.

## The figure, with its corpus revision

At corpus revision `30e5f3ea` this run reads **75/107 known defects
target-detected, 105/183 declared criteria matched, 107/107 corrected
controls target-clean, zero errors**.

The baseline bundle reads 76/107, 107/183 and 107/107 at the same corpus
revision, the same manifest, the same case list and the same lane (exploration
depth 0). The pair is therefore like for like: −1 known-defect case and −2
declared criteria, both from one deliberate change to one control, named below
and in `REPORT.md`. Nothing was gained and no corrected control changed.

## Pinned inputs

- Corpus commit: `30e5f3eaaa59ad4ecf3011b7fb397e233c26a878`; manifest
  `sha256:6ec8c1b092945c9b86c586f338019eed3bf63a6e6ba983a75ed05cc7e5ca8c84`.
  Same as the baseline. Each case is classified and its declared criteria read
  from the manifest families of this revision.
- Runner: `cogniumhq/a11y-benchmark` `comparison/` at
  `4ac000ce336934226237244903fd715dd112b6ce`, case list
  `comparison/suites/latest-browser-served.json`, 214 entry pages with no
  flows ([a11y-benchmark#133](https://github.com/cogniumhq/a11y-benchmark/pull/133)). The baseline used `e02d82ee`; the one commit in between that touches
  `comparison/` labels why each standing miss was missed and changes no
  classification or score. Re-scoring this run's export with `e02d82ee` gives
  identical case outcomes (75/107, 105/183, 107/107, 0 errors).
- Cognium Autonomous Loop:
  `cogniumhq/conformis@b4692e3f375e5f45d7ca00d3168177c40cf5c320` (`main` on
  2026-12-18): `a11y/html@1.11.0`, `tech/html-aria@1.5.1`, browser driver
  `0.34.6`, static-html driver `0.4.19`. These are workspace versions at that
  commit; the commit is the pin. The repository is private.

## Commands

The measurement is a manual dispatch of the nightly `a11y-bench` workflow on
`main` in `cogniumhq/conformis`, run `50374932435`, started 2026-12-18 19:46
UTC and completed 20:28 UTC on a self-hosted Linux x86_64 runner. It serves the
corpus on all interfaces so the browser container can reach it; the subject
origin is the loopback address on a port picked per run.

```sh
node <corpus at 30e5f3ea>/serve.mjs --port <port> &   # serve.mjs binds 0.0.0.0 by default
npm run a11y:site -- --subject <subject.yaml> --out out --capture-now
```

The workflow then re-read its own report with the pinned harness and compared
it with the latest published bundle at the run's corpus pin, the 2026-12-13
one:

```sh
node <harness at 4ac000ce>/comparison/import-cognium.mjs \
  --source out --fixture-root <corpus at 30e5f3ea> \
  --out cognium-export.json --conformis-revision b4692e3f…
node <harness at 4ac000ce>/comparison/gaps.mjs <published bundle comparison.json> \
  --cognium-export cognium-export.json --md GAPS.md --json gaps.json
```

`gaps.mjs` reported the two changes below as regressions and nothing else.

The snapshot in this bundle was assembled afterwards from that run's
artifact `suite-110-50374932435`. These steps re-read and re-score the
sanitized export; they perform no measurement of their own.

```sh
node comparison/run.mjs --fixture-root <corpus at 30e5f3ea> --out snapshot \
  --tools cognium --cognium-export cognium-export.json --allow-unpinned
node comparison/diff.mjs \
  results/2026-12-13-v0.1.0-latest-browser-served-conformis-main/comparison.json \
  snapshot/comparison.json --tools cognium
node scripts/import-comparison.mjs --source snapshot/comparison.json \
  --out results/2026-12-18-v0.1.0-latest-browser-served-conformis-main \
  --schema <schemas/benchmark-result.schema.json at 4ac000ce> \
  --conformis-revision b4692e3f375e5f45d7ca00d3168177c40cf5c320
```

`--allow-unpinned` is required and is recorded in `comparison.json`: the
runner's `pins.json` still names corpus revision `469486a4`, and this run, like
the baseline, is at `30e5f3ea`. `run.mjs` printed 75/107, 105/183, 107/107 and
0 errors independently of the workflow's gate, which printed the same numbers.

`--explore`, `--bench-run` and `--axe-cross-check` were not passed. axe-core
did not run inside Cognium Autonomous Loop, and the inventory probe did not click.

## Environment

The measurement ran on Linux x86_64, Chromium 149.0.7827.55, viewport
1280x900, one repetition, inside
`mcr.microsoft.com/playwright:v1.61.1-noble`, the baseline's image. All 214
declared pages were captured with no run errors.

The later snapshot assembly ran on linux/x64 in the same image. That is the
host `comparison.json`'s top-level `environment` block describes; the
measurement environment is `tools.cognium.source.environment` and the `run`
block of `cognium-conformis/result.json`.

## Scoring

As on every earlier main-lane bundle: a known defect is detected only when a
finding maps to one of its declared `min_criteria`; a corrected control is
target-clean only when none of its `must_not_report` criteria is reported. No
mapped finding is `cannot-tell`, not pass. A finding the product routes to a
person for review is not a mapped finding and is never credited.

## The change

`patterns-tooltip` (known defect, declares 4.1.2 and 1.4.13) matched 4.1.2
through `AX-40/4.1.2-role-static` on the baseline and matches nothing here.
`patterns-slider` (known defect, declares 4.1.2 and 2.1.1) is still detected
under 2.1.1 and loses 4.1.2 by the same control. Neither page changed.

Until `630c812a` (2026-12-15) the static half of the role check counted an
element's own `cursor: pointer` as evidence that the element is a component,
and reported 4.1.2 when such an element exposed no role. A pointer cursor alone
does not make an element a control, and that trigger reported 4.1.2 on
elements that are not one; it was removed (`AX-40/4.1.2-role-static` 0.3.0).
Inline and framework handlers in the markup still trigger it. On these two
pages the cursor was the only static sign, so both lose 4.1.2. The cost was
measured before the change and accepted. Both are scored as misses.

## Stability

The runs at this pin on 2026-12-16 (`e64ce621`), 2026-12-17 (`841b9f6a`) and the
morning of 2026-12-18 (`da20de25`) all read 75/107 and 105/183 with the same two
cases changed. They are not published as bundles; each is a single repetition.

## The figure is a floor

Two known causes make 75/107 an understatement rather than a ceiling:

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
