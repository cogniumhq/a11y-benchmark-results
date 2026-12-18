# Method: seven-way comparison on the latest browser-served lane at corpus `30e5f3ea`

## Purpose and classification

This maintainer-authored bundle measures seven criterion-mapped product
configurations over the same 214 corpus pages, **all at one corpus revision,
`30e5f3ea`**. It is the first seven-way comparison at that revision: the
2026-11-02 seven-way bundle is pinned at `469486a4`, and the three bundles
published since measure Cognium Autonomous Loop alone.

Its question is narrower than "which tool is best". The corpus moved between
`469486a4` and `30e5f3ea`, and over that move Cognium Autonomous Loop is the one
product that was re-measured. Nobody could therefore say how much of its change
was the product and how much was a corpus that had become easier or harder. This
bundle answers that by measuring the other six over the same move.

Cognium maintains the corpus and makes Cognium Autonomous Loop, and the same
maintainers made this run, so it is not an independent reproduction. It is not a
WCAG conformance assessment, legal opinion, product certification or universal
ranking.

Only public synthetic inputs were used. No customer target, production capture,
credential, cookie, authorization header, private selector, personal
information or local path is published.

## Pinned inputs

- Corpus commit: `30e5f3eaaa59ad4ecf3011b7fb397e233c26a878`.
- Corpus manifest: `sha256:6ec8c1b092945c9b86c586f338019eed3bf63a6e6ba983a75ed05cc7e5ca8c84`
- Runner: `cogniumhq/a11y-benchmark` `comparison/` at
  `30e5f3eaaa59ad4ecf3011b7fb397e233c26a878`. Its `package-lock.json` pins every
  tool and dependency; the runner refuses an install that differs. No tool
  version, lock entry, adapter or native-rule-to-WCAG mapping was changed from
  what the repository pins.
- Case list: `comparison/suites/latest-browser-served.json`, the 214 cases of
  the 2026-10-13 bundle in its order. At this corpus revision they classify as
  **107 known defects and 107 corrected controls, 183 declared target
  assertions**. The same file at `469486a4` classified them as 110 and 104, with
  189 declared assertions: the pages and their order are identical and only the
  corpus's declarations moved.
- Cognium Autonomous Loop: `cogniumhq/conformis@14791ef12541a18d8faf0de32d715aae75252d82`,
  `a11y/html@1.10.0`, `tech/html-aria@1.4.1`, browser driver `0.31.0`,
  static-html driver `0.4.8`. The repository is private; the subject
  declaration, command and importer are in the runner.

## What was measured here, and what was re-used

The **six direct tools** were executed for this bundle, on 2026-11-29.

The **Cognium Autonomous Loop column is not a new measurement.** It is the same
sanitized export already published in
`2026-11-29-v0.1.0-latest-browser-served-conformis-main`, from the dispatched
`a11y-bench` run at `14791ef1` against this same corpus revision. It is carried
in unchanged so that all seven columns share one corpus revision and one case
list. `comparison/merge.mjs` refuses to join snapshots whose corpus revision,
manifest, suite, case list or runner pins differ, and all of those matched.

Nothing in the already-published Cognium Autonomous Loop bundle was modified. That bundle
remains the record of its own run; this one places it beside six others.

## Pinning deviation, recorded

`comparison/pins.json` still pins the corpus at `469486a4`. `run.mjs` therefore
refuses `30e5f3ea` unless `--allow-unpinned` is given, which records the
deviation in `comparison.json` under `runner.unpinned`. The two recorded items
are the corpus revision and the corpus manifest digest, and nothing else: the
tool tree was fully pinned and its install check passed with no complaint.

## Commands

```sh
git -C <a11y-benchmark> checkout --detach 30e5f3eaaa59ad4ecf3011b7fb397e233c26a878
git -C <a11y-benchmark> worktree add --detach <corpus-new> 30e5f3eaaa59ad4ecf3011b7fb397e233c26a878
git -C <a11y-benchmark> worktree add --detach <corpus-old> 469486a4811c5055de9d2524ede1ca520c2774c8
npm ci --prefix comparison
npx --prefix comparison playwright install chromium

# the six directly executed tools, at this bundle's corpus revision
node comparison/run.mjs --fixture-root <corpus-new> --out out/new \
  --suite latest-browser-served --allow-unpinned

# the reproduction control: the same six at the previous corpus revision,
# same host, same browser build, same hour. Fully pinned, no flag needed.
node comparison/run.mjs --fixture-root <corpus-old> --out out/old \
  --suite latest-browser-served

# all seven columns in one snapshot
node comparison/merge.mjs --out out/comparison.json \
  results/2026-11-29-v0.1.0-latest-browser-served-conformis-main/comparison.json \
  out/new/comparison.json
node scripts/import-comparison.mjs --source out/comparison.json \
  --out results/2026-11-29-v0.1.0-latest-browser-served \
  --schema results/2026-11-02-rerun-v0.1.0-latest-browser-served/schema/benchmark-result.schema.json \
  --conformis-revision 14791ef12541a18d8faf0de32d715aae75252d82
npm run generate && npm test
```

## The reproduction control

The second command above is what makes the comparison in this bundle readable.
Running the six at `30e5f3ea` alone cannot separate a corpus effect from an
environment effect, because the 2026-11-02 bundle ran on a different host with a
different Chromium build. So the six were also run at `469486a4` on this host,
in the same session, with the same browser.

That control run reproduces the published 2026-11-02 bundle **in every cell for
all six tools**: 15/110, 11/110, 30/110, 15/110, 20/110 and 38/110 known-defect
cases target-detected, the same declared-criteria and corrected-control figures,
and zero errors — under Chromium 149.0.7827.55 where 2026-11-02 used an external
Chromium 153.0.8010.12. The old-to-new difference reported in this bundle is
therefore attributable to the corpus and not to the host or the browser.

The control run is not published as a bundle: it is a repetition of an already
published result, and `2026-11-02-rerun-v0.1.0-latest-browser-served` remains
the citable record of the six at `469486a4`.

## Product configurations

Unchanged from 2026-11-02. The adapters, configurations and
native-rule-to-WCAG mappings are `comparison/run.mjs` at the runner revision
above.

- Cognium Autonomous Loop: one deployed-site subject declaring the 214 pages as entry
  points, no flows, `--live` against the corpus server on 127.0.0.1:4173.
  Imported, not re-measured; see above.
- axe-core `4.14.0`, WCAG 2.0/2.1/2.2 A and AA tags, through Playwright 1.61.1.
- Pa11y `10.0.0`, HTML_CodeSniffer runner, `WCAG2AA`.
- IBM Equal Access Accessibility Checker `4.0.34`, `WCAG_2_2` policy,
  `ruleArchive: versioned`. The checker reads an archive list and loads the rule
  engine the list names for its version; both are packages in the lock and were
  served on 127.0.0.1. The archive resolved to `13July2026`, engine `4.0.27`,
  the same as on 2026-10-13 and 2026-11-02.
- Lighthouse `13.5.0`, accessibility category; axe-derived.
- Siteimprove Alfa rules `0.119.0`, Puppeteer integration `0.84.2`.
- QualWeb core `0.9.5`, ACT `0.8.6`, WCAG techniques `0.4.9`, best practices `0.7.13`.
- Nu Html Checker was not executed. It is a markup-signal lane and was never
  part of the WCAG criterion metrics.

## Environment

- The six direct tools: Linux x86_64, Node.js `v22.23.4`, Chromium
  `149.0.7827.55` (the Playwright 1.61.1 bundled build, which is
  `comparison/pins.json`'s default), viewport 1280×900, one repetition per
  product. Platform, architecture and Node version are those of the 2026-11-02
  run; the browser build is not, and the control run above measures what that
  is worth, which is nothing in any cell.
- Cognium Autonomous Loop: as recorded in
  `comparison.json` under `tools.cognium.source.environment` — linux/x64,
  Chromium `149.0.7827.55`, in
  `mcr.microsoft.com/playwright:v1.61.1-noble@sha256:5b8f294aff9041b7191c34a4bab3ac270157a28774d4b0660e9743297b697e48`
  on a self-hosted runner, viewport 1280×900.
- The top-level `environment` block of `comparison.json` is the six direct
  tools' measurement host, because `merge.mjs` takes it from the snapshot that
  ran a tool live. Cognium Autonomous Loop's own measurement environment is in its `source`
  block, not that one.
- Fonts differ between the two: the direct tools used the host's, Cognium Autonomous Loop the
  pinned image's. The 2026-11-02 bundle established that this lane's counts
  survive a change of OS, CPU architecture, browser build and font set.
- Run window: the six direct tools 2026-11-29 22:08:00–22:44:36 UTC; the
  control run at `469486a4` 22:44:37–23:20:12 UTC on the same host. The
  Cognium Autonomous Loop scan this bundle imports ran 20:30:32–21:20:42 UTC the same day.

## Scoring and interpretation

As published on 2026-10-13. A known defect is detected only when a native
finding maps to one of its declared `min_criteria`. A corrected control is
target-clean only when none of its `must_not_report` criteria is reported; that
is `cannot-tell`, not pass. A finding on another criterion earns nothing and is
not a false positive on the declared criterion. Errors are errors.

Because the case classification moved between the two corpus revisions, the
`Expected` and `Declared criteria` columns of the comparison table in
`REPORT.md` are the **2026-11-02 baseline's** classification, which is what each
row is compared against; the case matrix uses this run's classification. The two
columns of that table have different denominators and must be read as two
measurements against two revisions of the ground truth, not subtracted.

## Native-output boundary

Normalized rule IDs, mapped criteria, counts, status and SHA-256 digests are
published. Raw proofgraphs, HTML fragments, selectors, screenshots and complete
third-party reports are not. See `native-output/README.md`.
