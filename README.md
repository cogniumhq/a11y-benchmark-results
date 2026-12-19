# a11y-benchmark-results

Public, reproducible result bundles for
[`cogniumhq/a11y-benchmark`](https://github.com/cogniumhq/a11y-benchmark).

This repository publishes measurements separately from the corpus and its
ground truth. A listed result is format-validated evidence, not an endorsement,
certification, legal opinion, accessibility score for every product, or a
guarantee about production websites.

## Comparison roadmap

The generated [tool catalog](TOOL_CATALOG.md) tracks automated engines,
browser-assisted products, enterprise platforms, native mobile and desktop
checkers, document validators, specialized analyzers and assistive-technology
pairings. Its machine-readable source is [`tool-catalog.json`](tool-catalog.json).

Catalog inclusion means **represented**, not tested. Only immutable result
bundles can move a product to `executed`, and only an independent reproduction
can move it to `verified`. Engine wrappers and product surfaces retain their
lineage and never inflate independent-engine agreement.

## Published bundles

See the generated [public result index](INDEX.md). It distinguishes
vendor-authored, independently reproduced, academic and maintainer-authored
results and keeps superseded bundles discoverable.

Each bundle contains one schema-valid `result.json` per product, a method note,
the normalized comparison data, mapping code, metrics, a human-readable report,
native-output digest disclosure, a product-surface inventory and checksums.
Human and assistive-technology evaluations are separate lanes and are never
averaged into automated results.

The inventory distinguishes an engine from interfaces built on that engine.
For example, the current bundle measures axe-core directly, inventories the axe
DevTools browser extension without double-counting it, and provides a separate
assisted/manual execution protocol for Accessibility Insights for Web.

The latest browser-served bundle expands the comparable automated lane from the
original 36-page functional slice to 214 of 270 corpus cases: 110 known-defect
pages, 104 corrected controls, 189 target assertions and 54 distinct WCAG
criteria. The product union detects 18 of those 54 criteria; that measured
result must not be confused with the earlier fixed 18-scenario denominator.
Siteimprove Alfa and QualWeb remain in the criterion-mapped lane. Nu Html
Checker runs against the same pages, but its markup findings stay in a separate
specialized-signal lane and do not contribute to WCAG criterion recall.

The generated report now separates the prior flow-enabled functional core from
the expanded entry-page lane. The core's 9/18 (50%) and the expanded lane's
71/189 (38%) are different-scope measurements, not a product trend. Future
release comparisons must keep the corpus, target assertions, state/flow
contract, tool configuration and scoring rules fixed.

The latest report also contains a cross-repository defect ledger. It separates
confirmed product gaps from corpus, scenario-driver, validation-harness and
ground-truth-adjudication work, and retains resolved benchmark findings for
traceability.

`2026-10-19-v0.1.0-conformis-labelled-html` is a later Cognium-only run:
`a11y/html@1.6.0` and `tech/html-aria@1.3.0` against corpus `94ef3f91`,
234 of 282 cases. It does not replace the 2026-10-13 multi-product bundles.
Its report also scores this run and those October products on the 196 cases
whose assertion did not change.

`2026-11-02-rerun-v0.1.0-latest-browser-served` repeats the 2026-10-13
latest-browser-served lane from committed inputs: the runner, package lock,
case list and Cognium Autonomous Loop subject are in `cogniumhq/a11y-benchmark`
`comparison/`. Its report compares every product with 2026-10-13 case by case.
`2026-11-02-rerun-v0.1.0-latest-browser-served-conformis-main` runs Cognium
Cognium Autonomous Loop at `main` on the same lane, corpus revision and host.

`2026-11-09-v0.1.0-latest-browser-served-conformis-main` runs Cognium Autonomous Loop
at `main` (`d4eb53a`, `a11y/html@1.8.0`, `tech/html-aria@1.4.0`) on that same
214-page lane and corpus revision. It is compared with the 2026-11-02 main
run. Its known-defect page reach, 63 of 110 **at corpus revision `469486a4`**, is that run's own figure (this lane and scope only); earlier
bundles keep their own figures as published. The same evening's re-run of the
six direct tools matched the 2026-11-02 columns on every case and is not a
separate bundle.

`2026-11-24-v0.1.0-latest-browser-served-conformis-main` runs Cognium Autonomous Loop
at `main` (`6de5c4e8`, `a11y/html@1.9.0`, `tech/html-aria@1.4.0`) on the same
214-page case list, but against corpus `30e5f3ea` rather than `469486a4`. Each
case is classified from the corpus the run used, so the denominators move with
it: 107 known defects and 107 corrected controls, not 110 and 104. Its report
compares with the 2026-11-09 main run and names the one corrected control this
run reports a finding on. Its known-defect page reach is 71 of 107 (run of
24 Nov 2026, this lane and scope only), with 99 of 183 declared criteria
matched, 106 of 107 corrected controls clean and no run errors. It is not a like-for-like gain over 63 of 110: the
two runs classify cases from different corpus revisions, and the report sets
the two side by side rather than subtracting one from the other.

`2026-11-29-v0.1.0-latest-browser-served-conformis-main` runs Cognium Autonomous Loop
at `main` (`14791ef1`, `a11y/html@1.10.0`, `tech/html-aria@1.4.1`) on the same
214-page case list, **at corpus revision `30e5f3ea`**. It reads 75 of 107
known-defect pages target-detected, 104 of 183 declared criteria matched and
106 of 107 corrected controls target-clean, with no errors. Earlier bundles keep
their own figures as published. The corpus moved between the two pins — defect cases
110 → 107, declared criteria 189 → 183, control cases 104 → 107 — so the two
rows were scored against different ground truth and must never be subtracted.
One corrected control is not target-clean: `scenario-forced_colors`, a known
false positive (internal issue #864). One known-defect case,
`scenario-dragging_required`, lost a match that the baseline had, against a
fixture the corpus rewrote; that is a pre-existing coverage gap exposed by a
harder fixture (internal issue #1157). The figure is a floor: this lane
runs without state exploration (internal issue #950).

`2026-12-13-v0.1.0-latest-browser-served-conformis-main` runs Cognium Autonomous Loop
at `main` (`926dc6eb`, `a11y/html@1.10.0`, `tech/html-aria@1.5.1`) on the same
214-page case list, **at the same corpus revision `30e5f3ea`** and in the same
lane (exploration depth 0). It reads 76 of 107 known-defect pages
target-detected, 107 of 183 declared criteria matched and 107 of 107 corrected
controls target-clean, with no errors. Because corpus, case list and lane match the
2026-11-29 bundle, the two may be read as a week's change: two known-defect
cases gained (`patterns-tooltip`, `scenario-dragging_required`), one lost
(`scenario-disabled_state`, which the product now routes to a person instead of
reporting, and which is scored as a miss), and the `scenario-forced_colors`
false positive closed. The figure is a floor for the same reasons as before.

`2026-12-18-v0.1.0-latest-browser-served-conformis-main` runs Cognium Autonomous Loop
at `main` (`6b5c781a`, `a11y/html@1.11.0`, `tech/html-aria@1.5.1`) on the same
214-case list, **at the same corpus revision `30e5f3ea`**, on lane
`latest-browser-served` **at exploration depth 1 with journey subjects**. It reads
82 of 107 known-defect pages target-detected, 114 of 183 declared criteria
matched and 107 of 107 corrected controls target-clean, with no errors. This is
the current Cognium Autonomous Loop result for this lane and scope. It is the
first bundle of this lane measured the new way: since a11y-benchmark#150 and #151
the lane explores one level of state after each page loads and credits each of
its 18 journey cases from a scan of its own steps pages, where the 2026-12-13
bundle was scanned at depth 0 without them. The two are therefore not like for
like. Of the +6 known-defect cases against 76 of 107, +7 come from the method (+4
from exploration, +3 from the journey subjects) and −1 from the product
(`patterns-tooltip`, which a deliberate change to the static role check no
longer reports; `patterns-slider` keeps 2.1.1 but loses 4.1.2 by the same
change). `journey-checkout-broken` is not credited (see the bundle's limits).
The figure is still a floor: five known-defect cases cannot be passed by any
tool, and the journey subjects are scanned without exploration or flows.

## Validate

```sh
npm ci --ignore-scripts
npm run generate
git diff --exit-code
npm test
```

See [CONTRIBUTING.md](CONTRIBUTING.md) to publish a vendor-authored,
independently reproduced, academic or maintainer-authored result.
