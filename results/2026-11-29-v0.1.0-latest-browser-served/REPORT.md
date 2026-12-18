# Accessibility benchmark: seven products on the latest browser-served lane at corpus 30e5f3ea

Published run date: 2026-11-29 (America/Los_Angeles).

Classification: **maintainer-authored**. Cognium maintains this corpus and makes Cognium Autonomous Loop, so this bundle is not an independent reproduction.

This is a single-run, finite-corpus detection comparison. It is not WCAG certification, legal advice, a universal product ranking, a performance benchmark or a guarantee about production websites.

**This is the first seven-way comparison at corpus revision `30e5f3ea`.** Since the corpus moved from `469486a4`, the only product re-measured against it was Cognium Autonomous Loop, so no reader could tell how much of its change was the product and how much was a corpus that had become easier or harder. This bundle measures the other six over the same move and answers that.

**The answer: the corpus did not get easier, and the change is the product.** Five of the six third-party tools detect exactly the same number of known-defect cases at `30e5f3ea` as at `469486a4` — axe-core 15, Pa11y 11, IBM Equal Access 30, Lighthouse 15, QualWeb 38 — with identical declared-criteria counts and zero errors. One tool moves by one case: Siteimprove Alfa goes 20 → 21. Cognium Autonomous Loop goes 47 → 75, with nothing lost.

The decomposition. The corpus move reclassified three known-defect cases as corrected controls and withdrew six declared criteria, so the denominators fell from 110 to 107 known defects and from 189 to 183 declared criteria. **On 2026-11-02 no tool — Cognium Autonomous Loop included — detected any of those three cases or matched any of those six criteria**, so the change is a denominator shrink that nobody was earning: an identical arithmetic lift of every product's rate, ×110/107, and no change in any ranking. For Cognium Autonomous Loop it is worth 1.2 points: 47/110 is 42.7% and 47/107 is 43.9%, against an observed 75/107 = 70.1%. **Of the 27.4-point rise, 1.2 points (4%) is the denominator and 26.2 points (96%) is new detection** — and the 4% accrued to all seven equally.

The calibration for the other half of the corpus move, the 29 of 214 page files that were edited, is Alfa's single gain. On `color-link_color_only` the edit changed which Alfa rule fires — `sia-r66` (1.4.6, AAA contrast, not declared) at `469486a4`, `sia-r62` (1.4.1, use of colour for links, the declared criterion) at `30e5f3ea` — turning a genuine near-miss into a hit. That is the entire measured effect of the page edits across 6 × 214 = 1,284 scored pages: one cell, for one tool. Charging Cognium Autonomous Loop the most generous reading of that calibration, one of its 28 new detections, leaves 27 of 28 as product.

## Identity and scope

- Corpus: `cogniumhq/a11y-benchmark@v0.1.0` (`30e5f3eaaa59ad4ecf3011b7fb397e233c26a878`).
- Corpus manifest: `sha256:6ec8c1b092945c9b86c586f338019eed3bf63a6e6ba983a75ed05cc7e5ca8c84`.
- Runner: `cogniumhq/a11y-benchmark` `comparison/` at `30e5f3eaaa59ad4ecf3011b7fb397e233c26a878` ([review PR](https://github.com/cogniumhq/a11y-benchmark/pull/91)). Package lock SHA-256: `sha256:f5ccf82768fc24e7a232bc44363d2e573868091833b0a71189dcdb06f780a533`.
- Cognium Autonomous Loop run source: private repository at commit `14791ef12541a18d8faf0de32d715aae75252d82`. This is `main` as the 2026-11-29 dispatch found it. The column is not a new measurement: it is the same sanitized export published in `2026-11-29-v0.1.0-latest-browser-served-conformis-main`, carried in unchanged so that all seven columns share one corpus revision and one case list. `main` has advanced since; this bundle measures the commit the run measured, not the tip at publication.
- Baseline: [`2026-11-02-rerun-v0.1.0-latest-browser-served`](../2026-11-02-rerun-v0.1.0-latest-browser-served/REPORT.md).
- Executed automated lane: 214/397 corpus cases (183 not executed), the baseline's case list in its order.
- Human and assistive-technology protocols executed: 0/8.

The unexecuted cases and protocols are neither passes nor failures.

## Comparison with 2026-11-02 at corpus `469486a4`

Each row compares a product in this run with its column in `2026-11-02-rerun-v0.1.0-latest-browser-served` (2026-11-02 at corpus `469486a4`), case by case. A case differs when its cell (`T`, `o`, `.`, `E`) or its matched declared criteria differ.

| Tool | Known-defect cases target-detected (2026-11-02 at corpus `469486a4` → this run) | Declared criteria matched | Corrected controls target-clean | Errors | Cases that differ |
|---|---:|---:|---:|---:|---:|
| Cognium Autonomous Loop | 47/110 (43%) → 75/107 (70%) | 71/189 (38%) → 104/183 (57%) | 104/104 (100%) → 106/107 (99%) | 0 → 0 | 58 |
| axe-core | 15/110 (14%) → 15/107 (14%) | 15/189 (8%) → 15/183 (8%) | 104/104 (100%) → 107/107 (100%) | 0 → 0 | 3 |
| Pa11y / HTML_CodeSniffer | 11/110 (10%) → 11/107 (10%) | 11/189 (6%) → 11/183 (6%) | 103/104 (99%) → 106/107 (99%) | 0 → 0 | 3 |
| IBM Equal Access | 30/110 (27%) → 30/107 (28%) | 31/189 (16%) → 31/183 (17%) | 104/104 (100%) → 107/107 (100%) | 0 → 0 | 4 |
| Lighthouse accessibility | 15/110 (14%) → 15/107 (14%) | 15/189 (8%) → 15/183 (8%) | 104/104 (100%) → 107/107 (100%) | 0 → 0 | 3 |
| Siteimprove Alfa | 20/110 (18%) → 21/107 (20%) | 20/189 (11%) → 21/183 (11%) | 103/104 (99%) → 106/107 (99%) | 0 → 0 | 1 |
| QualWeb | 38/110 (35%) → 38/107 (36%) | 59/189 (31%) → 59/183 (32%) | 102/104 (98%) → 105/107 (98%) | 0 → 0 | 0 |

**The two columns of this table were scored at different corpus revisions and must not be subtracted.** The pages and their order are identical — the same 214 cases in the same suite file — but between `469486a4` and `30e5f3ea` the corpus moved `media-captions_unlabelled_track`, `scenario-forced_colors` and `flash-three_flashes_exactly` from known defect to corrected control, and withdrew 2.5.1 from `scenario-dragging_required` and 1.4.1 from `surface-email_contrast_darkmode`. So this run has 107 known defects, 107 corrected controls and 183 declared criteria where the baseline had 110, 104 and 189. Read each figure with the revision it was scored at.

What makes the right-hand column trustworthy is a control that is not published as a bundle of its own: **the six direct tools were also run at `469486a4`, on this same host, in the same session, with the same browser build, immediately after this run.** That control reproduces the 2026-11-02 bundle in every cell for all six — 15/110, 11/110, 30/110, 15/110, 20/110 and 38/110 known-defect cases target-detected, the same declared-criteria and corrected-control figures, zero errors — under Chromium 149.0.7827.55 where 2026-11-02 used an external Chromium 153.0.8010.12. The old-to-new difference below is therefore the corpus, not the host and not the browser.

The six direct tools' differences from the baseline are small and all of one shape: a page the corpus repaired stops yielding an **undeclared** finding, so a cell moves from `o` to `.` and no metric changes. The one exception is Alfa's gain on `color-link_color_only`. QualWeb differs on no case at all.

Cognium Autonomous Loop's column carries two caveats that belong with its figure and are set out in its note below and in the limits: one corrected control is **not** target-clean (`scenario-forced_colors`, a false positive), and the detection figure is a **floor**, because this lane runs without state exploration (internal issue #950) and five known-defect cases cannot be passed by any tool (cogniumhq/a11y-benchmark#106).

### Cognium Autonomous Loop: cases that differ

| Case | Expected | Declared criteria | 2026-11-02 at corpus `469486a4` | This run |
|---|---|---|---|---|
| `keyboard-safe_native_date_fields` | corrected control | 2.1.1 | o (none) | . (none) |
| `keyboard-focus_obscured` | known defect | 2.4.11 | o (none) | T (2.4.11) |
| `static-input_purpose_missing` | known defect | 1.3.5 | . (none) | T (1.3.5) |
| `static-route_field_relationship` | known defect | 1.3.1 | o (none) | T (1.3.1) |
| `static-ambiguous_link_purpose` | known defect | 2.4.4 | . (none) | T (2.4.4) |
| `delivery-shadow_dom_closed` | known defect | 2.1.1, 1.1.1 | . (none) | T (2.1.1, 1.1.1) |
| `patterns-breadcrumb` | known defect | 1.3.1, 4.1.2 | . (none) | T (1.3.1) |
| `patterns-slider` | known defect | 4.1.2, 2.1.1 | . (none) | T (2.1.1) |
| `patterns-form-errors` | known defect | 3.3.1, 3.3.2, 4.1.2 | . (none) | T (3.3.1) |
| `patterns-safe_form-errors` | corrected control | 3.3.1, 3.3.2, 4.1.2 | . (none) | o (none) |
| `patterns-safe_required-fields` | corrected control | 3.3.2, 1.3.1 | . (none) | o (none) |
| `patterns-media-captions` | known defect | 1.2.2, 1.2.3 | . (none) | T (1.2.2, 1.2.3) |
| `color-error_color_only` | known defect | 1.4.1, 3.3.1 | . (none) | T (3.3.1) |
| `color-safe_error_color_only` | corrected control | 1.4.1, 3.3.1 | . (none) | o (none) |
| `color-link_color_only` | known defect | 1.4.1 | . (none) | T (1.4.1) |
| `color-disabled_state` | known defect | 1.4.1 | o (none) | . (none) |
| `color-safe_required_color_only` | corrected control | 1.4.1, 3.3.2 | . (none) | o (none) |
| `media-video_no_captions` | known defect | 1.2.2 | o (none) | T (1.2.2) |
| `media-safe_video_no_captions` | corrected control | 1.2.2 | o (none) | . (none) |
| `media-safe_captions_present_but_poor` | corrected control | 1.2.2 | o (none) | . (none) |
| `media-audio_no_transcript` | known defect | 1.2.1 | o (none) | T (1.2.1) |
| `media-safe_audio_no_transcript` | corrected control | 1.2.1 | o (none) | . (none) |
| `media-safe_video_no_audio_description` | corrected control | 1.2.3, 1.2.5 | o (none) | . (none) |
| `media-live_no_captions` | known defect | 1.2.4 | o (none) | . (none) |
| `media-safe_live_no_captions` | corrected control | 1.2.4 | o (none) | . (none) |
| `media-safe_autoplay_no_control` | corrected control | 1.4.2 | o (none) | . (none) |
| `media-captions_unlabelled_track` | known defect | 1.2.2 | o (none) | . (none) |
| `media-safe_captions_unlabelled_track` | corrected control | 1.2.2 | o (none) | . (none) |
| `state-loading` | known defect | 4.1.3 | . (none) | T (4.1.3) |
| `state-invalid` | known defect | 3.3.1, 4.1.2 | . (none) | T (3.3.1) |
| `state-submitted` | known defect | 4.1.3, 2.4.3 | . (none) | T (4.1.3) |
| `journey-signin-broken` | known defect | 3.3.8, 3.3.1, 2.1.1 | . (none) | T (3.3.8) |
| `journey-consent-broken` | known defect | 2.1.1, 2.4.3, 1.3.1 | T (2.1.1) | T (2.1.1, 1.3.1) |
| `journey-signup-broken` | known defect | 3.3.7, 3.3.4, 3.3.1 | . (none) | o (none) |
| `journey-session-broken` | known defect | 2.2.1, 2.2.6, 3.3.7 | . (none) | o (none) |
| `journey-session-correct` | corrected control | 2.2.1, 2.2.6, 3.3.7 | . (none) | o (none) |
| `scenario-overlay_focus_trap` | known defect | 2.4.3 | o (none) | . (none) |
| `scenario-async_validation` | known defect | 4.1.3, 3.3.1 | . (none) | T (4.1.3) |
| `scenario-infinite_scroll` | known defect | 2.4.3, 4.1.3 | . (none) | T (4.1.3) |
| `scenario-data_dashboard` | known defect | 1.1.1, 1.3.1 | . (none) | T (1.1.1) |
| `scenario-meaningful_sequence` | known defect | 1.3.2 | . (none) | T (1.3.2) |
| `scenario-text_spacing` | known defect | 1.4.12 | . (none) | T (1.4.12) |
| `scenario-forced_colors` | known defect | 1.4.1, 1.4.11 | . (none) | T (1.4.1, 1.4.11) |
| `scenario-rtl_mixed_language` | known defect | 3.1.2 | . (none) | T (3.1.2) |
| `scenario-dragging_required` | known defect | 2.5.7, 2.5.1 | . (none) | o (none) |
| `scenario-safe_dragging_required` | corrected control | 2.5.7, 2.5.1 | . (none) | o (none) |
| `scenario-pointer_cancellation` | known defect | 2.5.2 | . (none) | T (2.5.2) |
| `scenario-disabled_state` | known defect | 4.1.2, 1.4.1 | o (none) | T (1.4.1) |
| `scenario-motion_actuation` | known defect | 2.5.4 | . (none) | T (2.5.4) |
| `surface-epub_no_metadata` | known defect | 1.3.1 | o (none) | . (none) |
| `surface-authoring_generates_bad_markup` | known defect | 1.1.1, 1.3.1 | T (1.1.1) | T (1.1.1, 1.3.1) |
| `surface-chatbot_transcript` | known defect | 4.1.3, 1.3.1, 2.1.1 | T (2.1.1) | T (1.3.1, 2.1.1) |
| `flash-flash_10hz_large_area` | known defect | 2.3.1, 2.3.2 | . (none) | T (2.3.1) |
| `flash-safe_flash_10hz_large_area` | corrected control | 2.3.1, 2.3.2 | . (none) | o (none) |
| `flash-red_flash` | known defect | 2.3.1 | . (none) | T (2.3.1) |
| `flash-safe_red_flash` | corrected control | 2.3.1 | . (none) | o (none) |
| `flash-three_flashes_exactly` | known defect | 2.3.2 | . (none) | o (none) |
| `flash-safe_three_flashes_exactly` | corrected control | 2.3.2 | . (none) | o (none) |

Cognium Autonomous Loop moves on 58 cases against `2026-11-02`, which measured revision `28f9e14d` with packs `a11y/html@1.2.1` and `tech/html-aria@1.2.1`; this column is `14791ef1` with `a11y/html@1.10.0` and `tech/html-aria@1.4.1`. **Twenty-eight known-defect cases go from no declared match to a detection and none is lost**: 47/110 → 75/107.

The six independent tools, over the same 214 pages and the same corpus move, gained **one case between them**. That is the measurement this bundle exists to provide, and it says the gain is the product's rather than an easier corpus. See the purpose section above for the arithmetic.

The remaining rows are undeclared findings appearing or disappearing (`o` ↔ `.`), which change no metric. Nine of them are on `media-*` pages where the keyboard-trap control `AX-08/2.1.2` no longer reports a deviation under 2.1.2, a criterion none of those pages declares.

**One corrected control is not target-clean, and its causality matters.** At `30e5f3ea` `scenario-forced_colors` is a corrected control that declares 1.4.1 and 1.4.11 in `must_not_report`, and this run reports both through `AX-15/1.4.11-forced-selected`. This is a **new false positive, not a pre-existing finding that relabelling turned into an error**: on 2026-11-02 Cognium Autonomous Loop reported *nothing at all* on that page, and none of the six third-party tools reports anything on it at either revision. Two changes compound. The corpus ruled the page a pass with WCAG citations in [a11y-benchmark#60](https://github.com/cogniumhq/a11y-benchmark/pull/60) — the selected state is a 7.5:1 fill, a lightness difference that Understanding 1.4.1 accepts, and `li` items are not user-interface components, so 1.4.11 does not reach them. And we shipped the control that fires on it, `AX-15/1.4.11-forced-selected`, in pack 1.9.0 (2026-11-18); it was committed on 2026-11-11 (`6aa950f4`), two days after the 2026-11-09 run, which is why the `a11y/html@1.8.0` column reports nothing on that page. The corpus is right and the product is wrong. Cause: [internal issue #864](https://github.com/cogniumhq/conformis/issues/864) — the control was ported from a grounding case the corpus steward had already withdrawn three weeks before the control shipped, and it carries no lightness exemption where `AX-38/1.4.1-like` does.

### axe-core: cases that differ

| Case | Expected | Declared criteria | 2026-11-02 at corpus `469486a4` | This run |
|---|---|---|---|---|
| `color-disabled_state` | known defect | 1.4.1 | o (none) | . (none) |
| `scenario-disabled_state` | known defect | 4.1.2, 1.4.1 | o (none) | . (none) |
| `surface-epub_no_metadata` | known defect | 1.3.1 | o (none) | . (none) |

Three cases lose an undeclared finding; no metric changes. `color-disabled_state` and `scenario-disabled_state` no longer trip `color-contrast`, and `surface-epub_no_metadata` no longer trips `image-alt`, because the corpus repaired incidental defects on those pages that were never their declared target. axe-core detects the same 15 known-defect cases and the same 15 declared criteria at both revisions, with zero errors.

### Pa11y / HTML_CodeSniffer: cases that differ

| Case | Expected | Declared criteria | 2026-11-02 at corpus `469486a4` | This run |
|---|---|---|---|---|
| `color-disabled_state` | known defect | 1.4.1 | o (none) | . (none) |
| `scenario-disabled_state` | known defect | 4.1.2, 1.4.1 | o (none) | . (none) |
| `surface-epub_no_metadata` | known defect | 1.3.1 | o (none) | . (none) |

The same three pages, the same cause as axe-core: `WCAG2AA…1_4_3.G18.Fail` on the two disabled-state pages and `WCAG2AA…1_1_1.H37` on `surface-epub_no_metadata` stop firing because the corpus repaired incidental defects that were never those pages' declared target. No metric changes; 11 known-defect cases and 11 declared criteria at both revisions, zero errors.

### IBM Equal Access: cases that differ

| Case | Expected | Declared criteria | 2026-11-02 at corpus `469486a4` | This run |
|---|---|---|---|---|
| `color-disabled_state` | known defect | 1.4.1 | o (none) | . (none) |
| `scenario-overlay_focus_trap` | known defect | 2.4.3 | o (none) | . (none) |
| `scenario-disabled_state` | known defect | 4.1.2, 1.4.1 | o (none) | . (none) |
| `surface-epub_no_metadata` | known defect | 1.3.1 | o (none) | . (none) |

Four cases lose an undeclared finding and no metric changes: `text_contrast_sufficient` on the two disabled-state pages, `img_alt_valid` on `surface-epub_no_metadata`, and `aria_eventhandler_role_valid` on `scenario-overlay_focus_trap`. All four are incidental defects the corpus repaired, none of them the page's declared target. IBM Equal Access detects the same 30 known-defect cases and 31 declared criteria at both revisions, zero errors.

### Lighthouse accessibility: cases that differ

| Case | Expected | Declared criteria | 2026-11-02 at corpus `469486a4` | This run |
|---|---|---|---|---|
| `color-disabled_state` | known defect | 1.4.1 | o (none) | . (none) |
| `scenario-disabled_state` | known defect | 4.1.2, 1.4.1 | o (none) | . (none) |
| `surface-epub_no_metadata` | known defect | 1.3.1 | o (none) | . (none) |

The same three pages and the same two axe-derived audits as axe-core (`color-contrast`, `image-alt`), lost for the same reason. No metric changes; 15 known-defect cases and 15 declared criteria at both revisions, zero errors.

### Siteimprove Alfa: cases that differ

| Case | Expected | Declared criteria | 2026-11-02 at corpus `469486a4` | This run |
|---|---|---|---|---|
| `color-link_color_only` | known defect | 1.4.1 | o (none) | T (1.4.1) |

**The one scoring change any third-party tool shows across the corpus move, and the calibration for what the 29 edited page files are worth.** On `color-link_color_only` Alfa went from `o` to `T`: at `469486a4` it reported `sia-r66`, which maps to 1.4.6 (AAA contrast) and is not declared by the case, and at `30e5f3ea` it reports `sia-r62`, which maps to 1.4.1 — the criterion the case does declare. The page edit did not teach Alfa a new rule; it changed the page so that a different existing rule fires, converting a genuine near-miss into a hit. Alfa therefore goes 20/110 → 21/107 and 20/189 → 21/183.

Alfa also loses undeclared findings on the three pages the other tools lost them on (`sia-r66` and `sia-r69` on the two disabled-state pages, `sia-r2` on `surface-epub_no_metadata`); those change no metric and are not listed as differing cases because the cell stays `o`.

## Corrected controls: target-clean rate

The lane has 107 corrected controls. A control is target-clean when the tool reported none of the criteria the control declares in `must_not_report`. Target-clean is not a pass and not conformance: a tool with no rule for a criterion is target-clean on it by silence. A control that is not target-clean is a finding the corpus says should not be there.

| Tool | Corrected controls target-clean | Controls with a declared-criterion finding |
|---|---:|---|
| Cognium Autonomous Loop | 106/107 (99%) | `scenario-forced_colors` (1.4.1, 1.4.11) |
| axe-core | 107/107 (100%) | none |
| Pa11y / HTML_CodeSniffer | 106/107 (99%) | `surface-safe_email_table_layout` (1.3.1) |
| IBM Equal Access | 107/107 (100%) | none |
| Lighthouse accessibility | 107/107 (100%) | none |
| Siteimprove Alfa | 106/107 (99%) | `scenario-safe_touch_targets` (2.5.5) |
| QualWeb | 105/107 (98%) | `scenario-safe_data_dashboard` (1.1.1); `surface-safe_email_table_layout` (1.3.1) |

## This run

| Tool | Known-defect cases target-detected | Declared criteria matched | Corrected controls target-clean | Completed | Errors |
|---|---:|---:|---:|---:|---:|
| Cognium Autonomous Loop | 75/107 (70%) | 104/183 (57%) | 106/107 (99%) | 214/214 | 0 |
| axe-core | 15/107 (14%) | 15/183 (8%) | 107/107 (100%) | 214/214 | 0 |
| Pa11y / HTML_CodeSniffer | 11/107 (10%) | 11/183 (6%) | 106/107 (99%) | 214/214 | 0 |
| IBM Equal Access | 30/107 (28%) | 31/183 (17%) | 107/107 (100%) | 214/214 | 0 |
| Lighthouse accessibility | 15/107 (14%) | 15/183 (8%) | 107/107 (100%) | 214/214 | 0 |
| Siteimprove Alfa | 21/107 (20%) | 21/183 (11%) | 106/107 (99%) | 214/214 | 0 |
| QualWeb | 38/107 (36%) | 59/183 (32%) | 105/107 (98%) | 214/214 | 0 |

The union of these 7 configurations detected a declared criterion on 75/107 (70%) known-defect cases. Lighthouse is axe-derived and Pa11y wraps HTML_CodeSniffer, so the union is not a count of independent engines.

## Execution environment

| Tool | OS | Runtime | Browser | Viewport | Run window (UTC) |
|---|---|---|---|---|---|
| Cognium Autonomous Loop | linux/x64 | Cognium Autonomous Loop browser driver 0.31.0; static-html driver 0.4.8 | Chromium 149.0.7827.55 | 1280×900 | 2026-11-29T20:30:32.828Z – 2026-11-29T21:20:42.813Z |
| axe-core | linux/x64 | Node.js v22.23.4 | Chromium 149.0.7827.55 | 1280×900 | 2026-11-29T22:08:00.562Z – 2026-11-29T22:11:11.630Z |
| Pa11y / HTML_CodeSniffer | linux/x64 | Node.js v22.23.4 | Chromium 149.0.7827.55 | 1280×900 | 2026-11-29T22:11:11.631Z – 2026-11-29T22:15:36.049Z |
| IBM Equal Access | linux/x64 | Node.js v22.23.4 | Chromium 149.0.7827.55 | 1280×900 | 2026-11-29T22:15:36.050Z – 2026-11-29T22:18:39.476Z |
| Lighthouse accessibility | linux/x64 | Node.js v22.23.4 | Chromium 149.0.7827.55 | 1280×900 | 2026-11-29T22:18:39.477Z – 2026-11-29T22:35:40.377Z |
| Siteimprove Alfa | linux/x64 | Node.js v22.23.4 | Chromium 149.0.7827.55 | 1280×900 | 2026-11-29T22:35:40.378Z – 2026-11-29T22:39:48.206Z |
| QualWeb | linux/x64 | Node.js v22.23.4 | Chromium 149.0.7827.55 | 1280×900 | 2026-11-29T22:39:48.206Z – 2026-11-29T22:44:36.247Z |

Differences from the 2026-11-02 at corpus `469486a4` environment:

- The corpus revision moved from `469486a4` to `30e5f3ea`. Case classification and declared criteria are taken from the corpus this run ran against, not from the baseline bundle: 107 known defects, 107 corrected controls and 183 declared criteria here against 110, 104 and 189 there, over the same 214 pages in the same order.
- The six direct tools ran on Linux x86_64 with Node.js v22.23.4 — the same platform, architecture and Node version as the 2026-11-02 run — and on Chromium 149.0.7827.55, the Playwright 1.61.1 bundled build that `comparison/pins.json` names as its default. The 2026-11-02 run used an external Chromium 153.0.8010.12 because the pinned build could not be downloaded on that host.
- The browser-build difference was measured rather than assumed. The same six tools were run at `469486a4` on this host with this browser immediately after this run, and reproduced the 2026-11-02 bundle in every cell. That control run is not published as a bundle: it repeats an already published result, and `2026-11-02-rerun-v0.1.0-latest-browser-served` remains the citable record of the six at `469486a4`.
- Cognium Autonomous Loop was not re-measured for this bundle. Its column is the sanitized export of the dispatched `a11y-bench` run at `14791ef1` on a self-hosted Linux x86_64 runner, in the pinned Playwright image, with Chromium 149.0.7827.55 and a 1280×900 viewport — the same measurement published in `2026-11-29-v0.1.0-latest-browser-served-conformis-main`. Its measurement environment is in `comparison.json` under `tools.cognium.source.environment`; the top-level `environment` block records the six direct tools' host, because `merge.mjs` takes that block from the snapshot that ran a tool live.
- Fonts differed between the two measurement environments: the direct tools used the host's, Cognium Autonomous Loop the pinned image's. The 2026-11-02 bundle established that this lane's counts survive a change of operating system, CPU architecture, browser build and font set.
- Nu Html Checker was not executed in either run. It is a markup-signal lane and has never entered the WCAG criterion metrics.

## Tool lineage

| Tool | Version/build | Engine family | Independence | Interface |
|---|---|---|---|---|
| Cognium Autonomous Loop | git:14791ef12541a18d8faf0de32d715aae75252d82; a11y/html@1.10.0 + tech/html-aria@1.4.1 | Cognium Autonomous Loop a11y/html and tech/html-aria | independent-engine | site scan with subject-declared entry pages |
| axe-core | 4.14.0 | axe-core | independent-engine | Playwright page injection |
| Pa11y / HTML_CodeSniffer | 10.0.0 | HTML_CodeSniffer | wrapper of HTML_CodeSniffer | Pa11y runner |
| IBM Equal Access | 4.0.34 | IBM Equal Access Accessibility Checker | independent-engine | Playwright page API |
| Lighthouse accessibility | 13.5.0 | axe-core-derived Lighthouse audits | derived-configuration of axe-core | Lighthouse accessibility category |
| Siteimprove Alfa | rules 0.119.0; Puppeteer integration 0.84.2 | Alfa ACT rules | independent-engine | Puppeteer page API |
| QualWeb | core 0.9.5; ACT rules 0.8.6; WCAG techniques 0.4.9; best practices 0.7.13 | QualWeb ACT rules, WCAG techniques and best practices | independent-engine | QualWeb Core local browser evaluation |

## Product surface inventory

| Product surface | Version | Lane | Engine lineage | Status in this bundle | Metric treatment |
|---|---|---|---|---|---|
| Cognium Autonomous Loop | git:14791ef12541a18d8faf0de32d715aae75252d82; a11y/html@1.10.0 + tech/html-aria@1.4.1 | automated | Cognium Autonomous Loop a11y/html and tech/html-aria a11y/html@1.10.0 + tech/html-aria@1.4.1; independent-engine | executed | Measured as the Cognium Autonomous Loop site-scanner configuration over all 214 declared entry pages, zero flows, in the pinned Playwright image on a self-hosted Linux x86_64 runner. This column is the same sanitized export published in 2026-11-29-v0.1.0-latest-browser-served-conformis-main; it was not re-measured for this bundle. |
| axe-core | 4.14.0 | automated | axe-core 4.14.0; independent-engine | executed | Measured directly through Playwright page injection and counted once as the axe-core engine result. |
| axe DevTools - Web Accessibility Testing | 4.138.0 | automated-and-guided | axe-core (version not established); derived-surface of axe-core | not-executed | Inventoried but not counted as a second independent engine vote; a future extension run must pin the edition, enabled features and embedded engine version. |
| Pa11y / HTML_CodeSniffer | 10.0.0 | automated | HTML_CodeSniffer 2.6.0; wrapper of HTML_CodeSniffer | executed | Measured through Pa11y's HTML_CodeSniffer runner; the optional axe runner was excluded to avoid duplicate axe measurements. |
| IBM Equal Access | 4.0.34 | automated | IBM Equal Access Accessibility Checker accessibility-checker-engine 4.0.27 (rule archive 13July2026); independent-engine | executed | Measured directly with the WCAG 2.2 policy. Checker 4.0.34 with ruleArchive versioned selects archive 13July2026, engine 4.0.27; both the archive list and the engine came from the package lock and were served locally. |
| Lighthouse accessibility | 13.5.0 | automated | axe-core-derived Lighthouse audits 4.14.0; derived-configuration of axe-core | executed | Measured as a product configuration but excluded from claims about independent engine agreement. |
| Siteimprove Alfa | rules 0.119.0; Puppeteer integration 0.84.2 | automated | Alfa ACT rules rules 0.119.0; Puppeteer integration 0.84.2; independent-engine | executed | Measured through Alfa's stable ACT-rule set against each Puppeteer page snapshot. |
| QualWeb | core 0.9.5; ACT rules 0.8.6; WCAG techniques 0.4.9; best practices 0.7.13 | automated | QualWeb ACT rules, WCAG techniques and best practices core 0.9.5; ACT rules 0.8.6; WCAG techniques 0.4.9; best practices 0.7.13; independent-engine | executed | Measured with the ACT rules, WCAG techniques and best-practice modules enabled. |
| Nu Html Checker | 26.10.12 (0a70d65); image sha256:8f21030474e68e06905cfa801b37376e99c0e37867c653c5b6cd7e2dcaf3f503 | automated | v.Nu HTML, CSS and SVG conformance checker 26.10.12 (0a70d65); independent-engine | not-executed | Not executed in this run. It is a specialized markup-signal lane and never enters WCAG criterion metrics; this bundle measures criterion-mapped detection only. Its figures for this lane at corpus 469486a4 are in 2026-10-13-v0.1.0-latest-browser-served. |
| Accessibility Insights for Web | 2.49.0 | automated-assisted-and-manual | axe-core 4.11.3; derived-surface of axe-core | not-executed | FastPass automated checks are axe-derived and must not be counted as an independent engine vote. Needs Review, Tab Stops and Assessment remain separate human-guided results. |

axe DevTools is inventoried but was not separately executed because its free automated checks run on axe-core; counting that surface as another independent engine result would duplicate the axe family. Accessibility Insights for Web is protocol-ready but not executed: its FastPass automated checks are axe-derived, while Needs Review, Tab Stops and Assessment require separate human-guided evidence. See [the Accessibility Insights protocol](manual/accessibility-insights-for-web/PROTOCOL.md) and [run plan](manual/accessibility-insights-for-web/run-plan.json).

## Case matrix

Legend: `T` declared target criterion detected; `o` another automated finding only; `.` no automated finding; `E` execution error. A trailing `*` marks a cell or matched-criterion set that differs from 2026-11-02 at corpus `469486a4`.

| Case | Expected | Cognium Autonomous Loop | axe-core | Pa11y / HTML_CodeSniffer | IBM Equal Access | Lighthouse accessibility | Siteimprove Alfa | QualWeb |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `keyboard-div_button` | known defect | T | . | . | T | . | o | T |
| `keyboard-safe_native_button` | corrected control | . | . | . | . | . | o | o |
| `keyboard-div_text_field` | known defect | T | . | . | T | . | o | T |
| `keyboard-safe_native_text_field` | corrected control | . | . | . | . | . | o | o |
| `keyboard-div_date_fields` | known defect | T | . | . | o | . | o | T |
| `keyboard-safe_native_date_fields` | corrected control | .* | . | . | . | . | o | o |
| `keyboard-div_travellers` | known defect | T | . | . | o | . | o | T |
| `keyboard-safe_native_travellers` | corrected control | . | . | . | . | . | o | o |
| `keyboard-div_checkbox` | known defect | T | . | . | T | . | o | T |
| `keyboard-safe_native_checkbox` | corrected control | . | . | . | . | . | o | o |
| `keyboard-div_fare_cards` | known defect | T | . | . | o | . | o | T |
| `keyboard-safe_native_fare_options` | corrected control | . | . | . | . | . | o | o |
| `keyboard-role_tab_no_tablist` | known defect | T | o | . | o | o | o | o |
| `keyboard-safe_roving_tabindex` | corrected control | . | . | . | . | . | o | o |
| `keyboard-safe_custom_button` | corrected control | . | . | . | . | . | o | o |
| `keyboard-focus_not_visible` | known defect | T | . | . | . | . | o | o |
| `keyboard-safe_focus_visible` | corrected control | . | . | . | . | . | o | o |
| `keyboard-focus_obscured` | known defect | T* | . | . | . | . | o | o |
| `keyboard-safe_focus_not_obscured` | corrected control | . | . | . | . | . | o | o |
| `capture-client_mounted` | known defect | T | o | . | T | o | o | T |
| `capture-safe_server_rendered` | corrected control | . | . | . | . | . | o | o |
| `capture-link_heavy` | corrected control | . | . | o | . | . | o | o |
| `static-viewport_no_zoom` | known defect | T | T | . | . | T | T | T |
| `static-safe_viewport` | corrected control | . | . | . | . | . | o | o |
| `static-img_no_alt` | known defect | T | T | T | T | T | T | T |
| `static-safe_img` | corrected control | . | . | . | . | . | o | o |
| `static-anim_no_reduced_motion` | known defect | T | o | . | o | . | o | o |
| `static-safe_anim_reduced_motion` | corrected control | . | . | . | . | . | o | o |
| `static-field_no_visible_label` | known defect | T | . | o | . | . | o | T |
| `static-safe_field_visible_label` | corrected control | . | . | . | . | . | o | o |
| `static-lang_missing` | known defect | T | T | T | T | T | T | T |
| `static-safe_lang_declared` | corrected control | . | . | . | . | . | o | o |
| `static-page_title_missing` | known defect | T | T | T | T | T | T | T |
| `static-safe_page_title` | corrected control | . | . | . | . | . | o | o |
| `static-text_low_contrast` | known defect | T | T | T | T | T | T | T |
| `static-safe_text_contrast` | corrected control | . | . | . | . | . | o | o |
| `static-input_purpose_missing` | known defect | T* | . | . | . | . | o | o |
| `static-safe_input_purpose` | corrected control | . | . | . | . | . | o | o |
| `static-route_field_relationship` | known defect | T* | . | . | . | . | o | T |
| `static-safe_route_field_relationship` | corrected control | . | . | . | . | . | o | o |
| `static-ambiguous_link_purpose` | known defect | T* | . | o | . | . | o | o |
| `static-safe_link_purpose` | corrected control | . | . | o | . | . | o | o |
| `static-vague_heading_and_label` | known defect | . | . | . | . | . | o | o |
| `static-safe_descriptive_heading_and_label` | corrected control | . | . | . | . | . | o | o |
| `delivery-server_html` | known defect | T | T | T | T | T | T | T |
| `delivery-client_js` | known defect | T | T | T | T | T | T | T |
| `delivery-client_js_delayed` | known defect | T | T | T | T | T | T | T |
| `delivery-iframe_same_origin` | known defect | T | . | . | T | . | T | T |
| `delivery-iframe_srcdoc` | known defect | T | . | . | T | . | T | T |
| `delivery-iframe_sandboxed` | known defect | T | . | . | T | . | T | T |
| `delivery-iframe_nested` | known defect | T | . | . | T | . | T | T |
| `delivery-shadow_dom_open` | known defect | T | T | . | T | T | T | T |
| `delivery-shadow_dom_closed` | known defect | T* | . | . | . | . | o | o |
| `delivery-web_component` | known defect | T | T | . | T | T | T | T |
| `delivery-progressive_enhancement` | known defect | T | T | T | T | T | T | T |
| `patterns-disclosure` | known defect | T | . | . | T | . | o | T |
| `patterns-safe_disclosure` | corrected control | . | . | . | . | . | o | o |
| `patterns-accordion` | known defect | T | . | . | T | . | o | T |
| `patterns-safe_accordion` | corrected control | . | . | . | . | . | o | o |
| `patterns-tabs` | known defect | T | o | . | o | o | o | o |
| `patterns-safe_tabs` | corrected control | . | . | . | . | . | o | o |
| `patterns-dialog` | known defect | T | . | . | T | . | o | T |
| `patterns-safe_dialog` | corrected control | . | . | . | . | . | o | o |
| `patterns-combobox` | known defect | T | . | . | T | . | o | T |
| `patterns-safe_combobox` | corrected control | . | . | . | . | . | o | o |
| `patterns-menu` | known defect | T | . | . | T | . | o | T |
| `patterns-safe_menu` | corrected control | . | . | . | . | . | o | o |
| `patterns-switch` | known defect | T | . | . | T | . | o | T |
| `patterns-safe_switch` | corrected control | . | . | . | . | . | o | o |
| `patterns-alert` | known defect | . | . | . | . | . | o | o |
| `patterns-safe_alert` | corrected control | . | . | . | . | . | o | o |
| `patterns-table` | known defect | . | . | . | . | . | o | o |
| `patterns-safe_table` | corrected control | . | . | . | . | . | o | o |
| `patterns-tooltip` | known defect | . | . | . | . | . | o | o |
| `patterns-safe_tooltip` | corrected control | . | . | . | . | . | o | o |
| `patterns-breadcrumb` | known defect | T* | . | . | . | . | o | o |
| `patterns-safe_breadcrumb` | corrected control | . | . | o | . | . | o | o |
| `patterns-slider` | known defect | T* | . | . | . | . | o | T |
| `patterns-safe_slider` | corrected control | . | . | . | . | . | o | o |
| `patterns-listbox` | known defect | T | . | . | T | . | o | T |
| `patterns-safe_listbox` | corrected control | o | . | . | . | . | o | o |
| `patterns-form-errors` | known defect | T* | . | o | . | . | o | o |
| `patterns-safe_form-errors` | corrected control | o* | . | . | . | . | o | o |
| `patterns-required-fields` | known defect | T | . | o | . | . | o | o |
| `patterns-safe_required-fields` | corrected control | o* | . | o | . | . | o | o |
| `patterns-media-captions` | known defect | T* | . | . | . | . | o | o |
| `patterns-safe_media-captions` | corrected control | . | . | o | . | . | o | o |
| `color-error_color_only` | known defect | T* | . | o | . | . | o | o |
| `color-safe_error_color_only` | corrected control | o* | . | o | . | . | o | o |
| `color-status_color_only` | known defect | . | . | . | . | . | o | o |
| `color-safe_status_color_only` | corrected control | . | . | . | . | . | o | o |
| `color-link_color_only` | known defect | T* | . | o | . | . | T* | o |
| `color-safe_link_color_only` | corrected control | . | . | o | . | . | o | o |
| `color-chart_series_color_only` | known defect | . | . | o | . | . | o | o |
| `color-safe_chart_series_color_only` | corrected control | . | . | . | . | . | o | o |
| `color-selection_color_only` | known defect | . | . | . | . | . | o | o |
| `color-safe_selection_color_only` | corrected control | . | . | . | . | . | o | o |
| `color-placeholder_contrast` | known defect | T | . | o | . | . | o | o |
| `color-safe_placeholder_contrast` | corrected control | . | . | . | . | . | o | o |
| `color-disabled_state` | known defect | .* | .* | .* | .* | .* | o | o |
| `color-safe_disabled_state` | corrected control | . | . | . | . | . | o | o |
| `color-required_color_only` | known defect | T | . | o | . | . | o | o |
| `color-safe_required_color_only` | corrected control | o* | . | o | . | . | o | o |
| `media-video_no_captions` | known defect | T* | . | . | . | . | o | o |
| `media-safe_video_no_captions` | corrected control | .* | . | . | . | . | o | o |
| `media-safe_captions_present_but_poor` | corrected control | .* | . | . | . | . | o | o |
| `media-audio_no_transcript` | known defect | T* | . | . | . | . | o | o |
| `media-safe_audio_no_transcript` | corrected control | .* | . | . | . | . | o | o |
| `media-safe_video_no_audio_description` | corrected control | .* | . | . | . | . | o | o |
| `media-live_no_captions` | known defect | .* | . | . | . | . | o | o |
| `media-safe_live_no_captions` | corrected control | .* | . | . | . | . | o | o |
| `media-alert_by_sound_only` | known defect | . | . | . | . | . | o | o |
| `media-safe_alert_by_sound_only` | corrected control | . | . | . | . | . | o | o |
| `media-autoplay_no_control` | known defect | T | . | . | . | . | o | o |
| `media-safe_autoplay_no_control` | corrected control | .* | . | . | . | . | o | o |
| `media-captions_unlabelled_track` | corrected control | .* | . | . | . | . | o | o |
| `media-safe_captions_unlabelled_track` | corrected control | .* | . | . | . | . | o | o |
| `state-loading` | known defect | T* | . | . | . | . | o | o |
| `state-safe_loading` | corrected control | . | . | . | . | . | o | o |
| `state-empty` | known defect | . | . | o | . | . | o | o |
| `state-safe_empty` | corrected control | . | . | o | . | . | o | o |
| `state-invalid` | known defect | T* | . | o | . | . | o | o |
| `state-safe_invalid` | corrected control | . | . | . | . | . | o | o |
| `state-corrected` | known defect | . | . | o | . | . | o | o |
| `state-safe_corrected` | corrected control | . | . | o | . | . | o | o |
| `state-submitted` | known defect | T* | . | . | . | . | o | o |
| `state-safe_submitted` | corrected control | . | . | . | . | . | o | o |
| `state-error` | known defect | . | . | . | . | . | o | o |
| `state-safe_error` | corrected control | . | . | o | . | . | o | o |
| `state-offline` | known defect | o | o | o | o | o | o | o |
| `state-safe_offline` | corrected control | . | . | o | . | . | o | o |
| `state-permission-denied` | known defect | . | . | . | . | . | o | o |
| `state-safe_permission-denied` | corrected control | . | . | . | . | . | o | o |
| `state-timed-out` | known defect | T | T | T | o | T | T | T |
| `state-safe_timed-out` | corrected control | . | . | o | . | . | o | o |
| `state-busy` | known defect | . | . | o | . | . | o | o |
| `state-safe_busy` | corrected control | . | . | . | . | . | o | o |
| `journey-booking-broken` | known defect | . | . | . | . | . | o | o |
| `journey-booking-correct` | corrected control | . | . | . | . | . | o | o |
| `journey-signin-broken` | known defect | T* | . | . | . | . | o | o |
| `journey-signin-correct` | corrected control | . | . | o | o | . | o | o |
| `journey-consistent-help-broken` | known defect | . | . | . | . | . | o | o |
| `journey-consistent-help-correct` | corrected control | . | . | . | . | . | o | o |
| `journey-destructive-broken` | known defect | . | . | . | . | . | o | o |
| `journey-destructive-correct` | corrected control | . | . | . | . | . | o | o |
| `journey-consent-broken` | known defect | T* | . | . | o | . | o | T |
| `journey-consent-correct` | corrected control | . | . | . | . | . | o | o |
| `journey-navigate-broken` | known defect | . | . | . | . | . | o | o |
| `journey-navigate-correct` | corrected control | . | . | . | . | . | o | o |
| `journey-signup-broken` | known defect | o* | . | . | . | . | o | o |
| `journey-signup-correct` | corrected control | . | . | . | . | . | o | o |
| `journey-checkout-broken` | known defect | . | . | . | . | . | o | o |
| `journey-checkout-correct` | corrected control | . | . | . | . | . | o | o |
| `journey-session-broken` | known defect | o* | . | . | . | . | o | o |
| `journey-session-correct` | corrected control | o* | . | . | . | . | o | o |
| `scenario-keyboard_trap` | known defect | . | . | . | . | . | o | o |
| `scenario-safe_keyboard_trap` | corrected control | . | . | . | . | . | o | o |
| `scenario-overlay_focus_trap` | known defect | .* | . | o | .* | . | o | o |
| `scenario-safe_overlay_focus_trap` | corrected control | . | . | o | . | . | o | o |
| `scenario-async_validation` | known defect | T* | . | . | . | . | o | o |
| `scenario-safe_async_validation` | corrected control | . | . | . | . | . | o | o |
| `scenario-infinite_scroll` | known defect | T* | . | o | . | . | o | o |
| `scenario-safe_infinite_scroll` | corrected control | . | . | o | . | . | o | o |
| `scenario-data_dashboard` | known defect | T* | . | . | T | . | o | o |
| `scenario-safe_data_dashboard` | corrected control | . | . | . | . | . | o | T |
| `scenario-meaningful_sequence` | known defect | T* | . | . | . | . | o | o |
| `scenario-safe_meaningful_sequence` | corrected control | . | . | . | . | . | o | o |
| `scenario-live_chat` | known defect | . | . | . | . | . | o | o |
| `scenario-safe_live_chat` | corrected control | . | . | . | . | . | o | o |
| `scenario-text_spacing` | known defect | T* | . | . | . | . | o | o |
| `scenario-safe_text_spacing` | corrected control | . | . | . | . | . | o | o |
| `scenario-forced_colors` | corrected control | T* | . | . | . | . | o | o |
| `scenario-safe_forced_colors` | corrected control | . | . | . | . | . | o | o |
| `scenario-orientation_lock` | known defect | T | . | . | . | o | o | o |
| `scenario-safe_orientation_lock` | corrected control | . | . | . | . | . | o | o |
| `scenario-rtl_mixed_language` | known defect | T* | . | . | . | . | o | o |
| `scenario-safe_rtl_mixed_language` | corrected control | . | . | . | . | . | o | o |
| `scenario-label_in_name` | known defect | T | T | . | T | T | T | T |
| `scenario-safe_label_in_name` | corrected control | . | . | . | . | . | o | o |
| `scenario-dragging_required` | known defect | o* | . | . | . | . | o | o |
| `scenario-safe_dragging_required` | corrected control | o* | . | . | . | . | o | o |
| `scenario-touch_targets` | known defect | T | . | o | T | . | T | o |
| `scenario-safe_touch_targets` | corrected control | . | . | o | . | . | T | o |
| `scenario-pointer_cancellation` | known defect | T* | . | . | . | . | o | o |
| `scenario-safe_pointer_cancellation` | corrected control | . | . | . | . | . | o | o |
| `scenario-change_on_focus` | known defect | T | . | . | . | . | o | o |
| `scenario-safe_change_on_focus` | corrected control | . | . | . | . | . | o | o |
| `scenario-change_on_input` | known defect | . | . | . | . | . | o | o |
| `scenario-safe_change_on_input` | corrected control | . | . | . | . | . | o | o |
| `scenario-error_suggestion` | known defect | . | . | . | . | . | o | o |
| `scenario-safe_error_suggestion` | corrected control | . | . | . | . | . | o | o |
| `scenario-disabled_state` | known defect | T* | .* | .* | .* | .* | o | o |
| `scenario-safe_disabled_state` | corrected control | . | . | . | . | . | o | o |
| `scenario-motion_actuation` | known defect | T* | . | . | . | . | o | o |
| `scenario-safe_motion_actuation` | corrected control | . | . | . | . | . | o | o |
| `surface-email_table_layout` | known defect | T | T | T | T | T | T | T |
| `surface-safe_email_table_layout` | corrected control | . | . | T | . | . | o | T |
| `surface-email_contrast_darkmode` | known defect | . | . | . | . | . | o | o |
| `surface-safe_email_contrast_darkmode` | corrected control | . | . | . | . | . | o | o |
| `surface-epub_no_metadata` | known defect | .* | .* | .* | .* | .* | o | o |
| `surface-safe_epub_no_metadata` | corrected control | . | . | . | . | . | o | o |
| `surface-authoring_generates_bad_markup` | known defect | T* | T | T | T | T | T | T |
| `surface-safe_authoring_generates_bad_markup` | corrected control | . | . | . | . | . | o | o |
| `surface-chatbot_transcript` | known defect | T* | . | . | o | . | o | T |
| `surface-safe_chatbot_transcript` | corrected control | . | . | o | . | . | o | o |
| `flash-flash_10hz_large_area` | known defect | T* | . | . | . | . | o | o |
| `flash-safe_flash_10hz_large_area` | corrected control | o* | . | . | . | . | o | o |
| `flash-red_flash` | known defect | T* | . | . | . | . | o | o |
| `flash-safe_red_flash` | corrected control | o* | . | . | . | . | o | o |
| `flash-safe_flash_small_area` | corrected control | . | . | . | . | . | o | o |
| `flash-three_flashes_exactly` | corrected control | o* | . | . | . | . | o | o |
| `flash-safe_three_flashes_exactly` | corrected control | o* | . | . | . | . | o | o |
| `flash-animation_from_interaction` | known defect | . | . | . | . | . | o | o |
| `flash-safe_animation_from_interaction` | corrected control | . | . | . | . | . | o | o |

## Evidence and interpretation limits

- One repetition per product. This bundle does not estimate run-to-run variance; the comparison with the baseline is two single runs.
- Native product outputs are represented by per-case SHA-256 digests. Raw Cognium Autonomous Loop proofgraph evidence and raw third-party outputs are not redistributed.
- Criterion credit requires an explicit native-rule-to-WCAG mapping. A tool can report another issue and receive no target credit.
- `cannot-tell` is preserved when no mapped finding exists. It is never converted into pass.
- Durations are diagnostic only and are not a speed ranking.
- One repetition per product. This bundle does not estimate run-to-run variance.
- **Cognium Autonomous Loop was not re-measured here.** Its column is imported from `2026-11-29-v0.1.0-latest-browser-served-conformis-main`, measured on a different host from the six. The two environments are stated above. Nothing in that published bundle was modified; this bundle places its column beside six others and does not supersede it.
- **`scenario-forced_colors` is an open false positive** against `a11y/html@1.10.0`: the corpus states that passing 1.4.1 and 1.4.11 is the expected outcome there and the product reports both. It is new, not inherited — Cognium Autonomous Loop reported nothing on that page on 2026-11-02 — and it arises from the corpus ruling the page a pass (a11y-benchmark#60) and from `AX-15/1.4.11-forced-selected` shipping in pack 1.9.0 (committed 2026-11-11, after the 2026-11-09 run). Cause: internal issue #864.
- **The Cognium Autonomous Loop detection figure is a floor, not a measurement of the product's ceiling.** This lane runs without state exploration: the workflow invokes `a11y:site` with no `--explore` (internal issue #950, still open; internal issue #822 fixed only the E14 suite). The 2026-10-22 pair measured that cost directly on the labelled-HTML lane: 60/113 known-defect cases without exploration against 62/113 with depth 2, two cases gained, none lost and no false positive added. A comparable understatement applies here.
- Five of the 107 known-defect cases cannot be passed by any tool, which also makes every column a floor. `media-alert_by_sound_only`, `state-corrected`, `state-offline`, `scenario-live_chat` and `surface-chatbot_transcript` each declare `method: ["runtime-dom"]` with `expected_outcome: fail`, and each ships a page with no DOM-mutating code at all. A runtime check has nothing to find (cogniumhq/a11y-benchmark#106).
- The comparison of the corpus move rests on a single run at each revision per tool. It is strong for the five tools whose every cell is identical and for the three reclassified cases that no tool has ever detected; it is one observation for Alfa's single moved cell.
- `comparison/pins.json` still pins the corpus at `469486a4`, so the run at `30e5f3ea` was made with `--allow-unpinned` and records the deviation in `comparison.json` under `runner.unpinned`. The two recorded items are the corpus revision and the corpus manifest digest; the tool tree was fully pinned and its install check passed.
- `a11y/html@1.10.0` and `tech/html-aria@1.4.1` are workspace versions at `14791ef1`, not published registry versions; the commit is the pin. The repository is private.
- The case list is still the 2026-10-13 published lane's 214 pages in its order. Cases the corpus added after `469486a4` are not measured here, so the lane is a fixed subset of a corpus that has grown: 214 of 397 cases at this revision.
- No flows or state drivers were declared: the lane measures loaded entry pages.
- Corrections must publish a new immutable revision and retain this bundle with a supersession link.

See [method.md](method.md), [metrics.json](metrics.json), [comparison.json](comparison.json) and each product’s schema-valid `result.json`.
