# Method: Cognium Autonomous Loop at main on the latest browser-served lane

## Purpose and classification

This maintainer-authored bundle runs Cognium Autonomous Loop as it stood on `main`
on 2026-12-18 over the same 214 cases, in the same order, as
`2026-12-13-v0.1.0-latest-browser-served-conformis-main`, **at the same corpus
revision**. The lane's method changed between the two runs (see below), so the
pair is not like for like. Cognium maintains the corpus and makes Cognium
Autonomous Loop, so this is not an independent measurement. It is not a WCAG
conformance assessment, legal opinion, product certification or universal
ranking.

Only public synthetic inputs were used.

## The figure, with its corpus revision and lane

At corpus revision `30e5f3ea`, on lane `latest-browser-served` at exploration
depth 1 with journey subjects, this run reads **82/107 known defects
target-detected, 114/183 declared criteria matched, 107/107 corrected controls
target-clean, zero errors**.

The baseline bundle reads 76/107, 107/183 and 107/107 at the same corpus
revision, manifest and case list, but at exploration depth 0 and without
journey subjects. Of the +6 known-defect cases, +7 come from the method and −1
from the product:

- +4 from exploration: `scenario-keyboard_trap` (2.1.2),
  `scenario-overlay_focus_trap` (2.4.3), `scenario-change_on_input` (3.2.2) and
  `color-selection_color_only` (1.4.1). Each finding is anchored to a state the
  page opens when one of its controls is used.
- +3 from the journey subjects: `journey-booking-broken` (3.2.3),
  `journey-consistent-help-broken` (3.2.3, 3.2.4, 3.2.6) and
  `journey-navigate-broken` (2.4.5).
- −1 from the product: `patterns-tooltip` loses 4.1.2, and `patterns-slider`
  stays detected under 2.1.1 but loses 4.1.2, both from one deliberate change
  (internal issue #2517).

The +7 declared criteria are +9 from the method and −2 from the product. Read
the change as mostly method, not product.

## What changed in the method

Since a11y-benchmark#150 and #151 (a maintainers' decision of 2026-12-16), the
published lane is defined as follows:

- **Exploration depth 1.** After each page loads, each control that opens a
  state is used once and the state it opens is evaluated too. The report must
  record `explore: 1` itself, and the importer refuses one that does not. A
  finding anchored to `<case path>#s:<state>` is attributed to its case.
- **Journey subjects.** Each of the lane's 18 journey cases is also scanned as
  its own subject over its declared steps pages, at depth 0 and without flows,
  the broken and corrected halves never pooled. The case is credited with what
  its own subject found. A journey case is one of the 214 whichever scan
  reports it, so the case list and denominators do not move. Its row is the
  union of both scans: a known defect is detected if either scan reports a
  declared criterion, and a corrected twin is clean only if neither reports
  one it must not.

Bundles of this lane published before this change, the baseline included, were
scanned at depth 0 without journey subjects.

## Pinned inputs

- Corpus commit: `30e5f3eaaa59ad4ecf3011b7fb397e233c26a878`; manifest
  `sha256:6ec8c1b092945c9b86c586f338019eed3bf63a6e6ba983a75ed05cc7e5ca8c84`.
  Same as the baseline. Each case is classified and its declared criteria read
  from the manifest families of this revision.
- Runner: `cogniumhq/a11y-benchmark` `comparison/` at
  `85b395158537b928107fb0c886b978edf4a31dff`, case list
  `comparison/suites/latest-browser-served.json` (214 cases, no flows), journey
  subjects `comparison/cognium/journey-pages/<case id>.yaml`
  ([a11y-benchmark#150](https://github.com/cogniumhq/a11y-benchmark/pull/150),
  [#151](https://github.com/cogniumhq/a11y-benchmark/pull/151)). The baseline
  used `e02d82ee`.
- Cognium Autonomous Loop:
  `cogniumhq/conformis@6b5c781a31b0258a5e3977ffbaeed4e676ac724d` (`main` on
  2026-12-18): `a11y/html@1.11.0`, `tech/html-aria@1.5.1`, browser driver
  `0.34.6`, static-html driver `0.4.20`. These are workspace versions at that
  commit; the commit is the pin. The repository is private.

## Commands

The measurement is a manual dispatch of the nightly `a11y-bench` workflow on
`main` in `cogniumhq/conformis`, run `50423170121`, on a self-hosted Linux
x86_64 runner. The one-site scan ran from 01:17 to 02:10 UTC on 2026-12-19
(about 55 minutes) and the 18 journey subjects from 02:10 to 02:17 UTC (about 7
minutes). The workflow serves the corpus on all interfaces so the browser
container can reach it; the subject origin is the loopback address on a port
picked per run.

```sh
node <corpus at 30e5f3ea>/serve.mjs --port <port> &   # serve.mjs binds 0.0.0.0 by default
npm run a11y:site -- --subject <subject.yaml> --out out --capture-now --explore
for subject in <harness at 85b39515>/comparison/cognium/journey-pages/*.yaml; do
  npm run a11y:site -- --subject "$subject" --live --out "journeys/reports/<case id>"
done
```

The workflow then re-read both reports with the pinned harness and compared the
result with the latest published bundle at the run's corpus pin, the 2026-12-13
one:

```sh
node <harness at 85b39515>/comparison/import-cognium.mjs \
  --source out --journeys journeys/reports --fixture-root <corpus at 30e5f3ea> \
  --out cognium-export.json --conformis-revision 6b5c781a…
node <harness at 85b39515>/comparison/gaps.mjs <published bundle comparison.json> \
  --cognium-export cognium-export.json --md GAPS.md --json gaps.json
```

`gaps.mjs` reported 76/107 → 82/107 and 107/183 → 114/183, with
`patterns-tooltip` and `patterns-slider` as the only regressions and no new
false positive. The workflow also warned that the baseline was measured at
depth 0 without journey subjects.

The snapshot in this bundle was assembled afterwards from that run's artifact
`suite-110-50423170121`, using the export the workflow made. These steps
re-read and re-score the sanitized export; they perform no measurement of their
own.

```sh
node comparison/run.mjs --fixture-root <corpus at 30e5f3ea> --out snapshot \
  --tools cognium --cognium-export cognium-export.json --allow-unpinned
node comparison/diff.mjs \
  results/2026-12-13-v0.1.0-latest-browser-served-conformis-main/comparison.json \
  snapshot/comparison.json --tools cognium
node scripts/import-comparison.mjs --source snapshot/comparison.json \
  --out results/2026-12-18-v0.1.0-latest-browser-served-conformis-main \
  --schema <schemas/benchmark-result.schema.json at 85b39515> \
  --conformis-revision 6b5c781a31b0258a5e3977ffbaeed4e676ac724d
```

`--allow-unpinned` is required and is recorded in `comparison.json`: the
runner's `pins.json` still names corpus revision `469486a4`, and this run, like
the baseline, is at `30e5f3ea`. `run.mjs` printed 82/107, 114/183, 107/107 and
0 errors independently of the workflow's gate, which printed the same numbers.

`--bench-run` and `--axe-cross-check` were not passed. axe-core did not run
inside Cognium Autonomous Loop. On the one-site scan `--explore` made the
inventory probe use the controls that open states; on the journey subjects,
which ran live at depth 0, it clicked nothing.

## Environment

The measurement ran on Linux x86_64, Chromium 149.0.7827.55, viewport
1280x900, one repetition, inside
`mcr.microsoft.com/playwright:v1.61.1-noble`, the baseline's image. All 214
declared pages were captured with no run errors; the journey subjects loaded
their 75 steps pages live from the corpus server, with no run errors.

The later snapshot assembly ran on linux/x64 in the same image. That is the
host `comparison.json`'s top-level `environment` block describes; the
measurement environment is `tools.cognium.source.environment` and the `run`
block of `cognium-conformis/result.json`, whose run window is the one-site
scan's. The journey subjects' window and report digests are under
`tools.cognium.source.journey_pages`.

## Scoring

As on every earlier main-lane bundle: a known defect is detected only when a
finding maps to one of its declared `min_criteria`; a corrected control is
target-clean only when none of its `must_not_report` criteria is reported. No
mapped finding is `cannot-tell`, not pass. A finding the product routes to a
person for review is not a mapped finding and is never credited. For a journey
case the finding may come from either scan.

## The product change

`patterns-tooltip` (known defect, declares 4.1.2 and 1.4.13) matched 4.1.2
through `AX-40/4.1.2-role-static` on the baseline and matches nothing here.
`patterns-slider` (known defect, declares 4.1.2 and 2.1.1) is still detected
under 2.1.1 and loses 4.1.2 by the same control. Neither page changed.

Until `AX-40/4.1.2-role-static` 0.3.0 (internal issue #2517) the static half of
the role check counted an element's own `cursor: pointer` as evidence that the
element is a component, and reported 4.1.2 when such an element exposed no
role. A pointer cursor alone does not make an element a control, and that
trigger reported 4.1.2 on elements that are not one; it was removed. Inline and
framework handlers in the markup still trigger it. On these two pages the
cursor was the only static sign, so both lose 4.1.2, and exploration does not
recover it. The cost was measured before the change and accepted. Both are
scored as misses. Since internal issue #2752 the tooltip page carries no
undeclared 2.1.1 either. The case's assertions are questioned upstream
([cogniumhq/a11y-benchmark#149](https://github.com/cogniumhq/a11y-benchmark/issues/149)).

## `journey-checkout-broken` is not credited

Its only possible credit is 2.4.5, from `AX-29/2.4.5` on its own subject.
Before `AX-29/2.4.5` 0.5.0 that control took a page as a step in a process only
if it printed "Step N of M". The corrected checkout prints it and the broken one
does not, so the control told the halves apart by that label alone, though they
have the same navigation and forms; under 2.4.5's exception for a step in a
process neither half should be judged. 0.5.0 also recognises unmarked steps by
their forms (internal issue #2755), and neither half is reported now. The
corpus assertion is questioned upstream
([cogniumhq/a11y-benchmark#152](https://github.com/cogniumhq/a11y-benchmark/issues/152)).
A run of this lane earlier the same evening, at `bfe23b5a` before that change,
read 83/107 and 115/183 with checkout credited; we regard that credit as
unsound, and that run is not published.

## The figure is a floor

- Five of the 107 known-defect cases cannot be passed by any tool:
  `media-alert_by_sound_only`, `state-corrected`, `state-offline`,
  `scenario-live_chat` and `surface-chatbot_transcript` each declare
  `method: ["runtime-dom"]` with `expected_outcome: fail` and ship a page with
  no DOM-mutating code at all
  ([cogniumhq/a11y-benchmark#106](https://github.com/cogniumhq/a11y-benchmark/issues/106)).
  This understates every tool scored on this lane, not only Cognium Autonomous Loop.
- Journey subjects are scanned at depth 0 and without flows; only their
  declared steps pages are entry points. Depth 2 was not run for this bundle.
