# Accessibility benchmark: Cognium Autonomous Loop at main on the latest browser-served lane

Published run date: 2026-11-29 (America/Los_Angeles).

Classification: **maintainer-authored**. Cognium maintains this corpus and makes Cognium Autonomous Loop, so this bundle is not an independent reproduction.

This is a single-run, finite-corpus detection comparison. It is not WCAG certification, legal advice, a universal product ranking, a performance benchmark or a guarantee about production websites.

This bundle runs Cognium Autonomous Loop at `main` (`14791ef1`) on the same 214-page case list, in the same order, as `2026-11-09-v0.1.0-latest-browser-served-conformis-main`. The headline figure is **75/107 known-defect cases target-detected, 104/183 declared criteria matched and 106/107 corrected controls target-clean, at corpus revision `30e5f3ea`**. The baseline is pinned at corpus `469486a4`, 52 commits earlier, and its figures belong to that revision. Each case here is classified and its declared criteria read from the corpus this run actually ran against, so the two columns do not share a denominator and the difference between them is not a product delta. No other product was run.

## Identity and scope

- Corpus: `cogniumhq/a11y-benchmark@v0.1.0` (`30e5f3eaaa59ad4ecf3011b7fb397e233c26a878`).
- Corpus manifest: `sha256:6ec8c1b092945c9b86c586f338019eed3bf63a6e6ba983a75ed05cc7e5ca8c84`.
- Runner: `cogniumhq/a11y-benchmark` `comparison/` at `7967b973843a2d053c9e8d7d7d3ec516ae3ed5af` ([review PR](https://github.com/cogniumhq/a11y-benchmark/pull/99)). Package lock SHA-256: `sha256:f5ccf82768fc24e7a232bc44363d2e573868091833b0a71189dcdb06f780a533`.
- Cognium Autonomous Loop run source: private repository at commit `14791ef12541a18d8faf0de32d715aae75252d82`. This is `main` as the 2026-11-29 dispatch found it (`14791ef1`), 468 commits after the 2026-11-09 baseline's revision `d4eb53a` and 302 after the 2026-11-24 run's `6de5c4e8`. `main` has advanced since; this bundle measures the commit the run measured, not the tip at publication.
- Baseline: [`2026-11-09-v0.1.0-latest-browser-served-conformis-main`](../2026-11-09-v0.1.0-latest-browser-served-conformis-main/REPORT.md).
- Executed automated lane: 214/397 corpus cases (183 not executed), the baseline's case list in its order.
- Human and assistive-technology protocols executed: 0/8.

The unexecuted cases and protocols are neither passes nor failures.

## Comparison with Cognium Autonomous Loop d4eb53a

Each row compares a product in this run with its column in `2026-11-09-v0.1.0-latest-browser-served-conformis-main` (Cognium Autonomous Loop d4eb53a), case by case. A case differs when its cell (`T`, `o`, `.`, `E`) or its matched declared criteria differ.

| Tool | Known-defect cases target-detected (Cognium Autonomous Loop d4eb53a → this run) | Declared criteria matched | Corrected controls target-clean | Errors | Cases that differ |
|---|---:|---:|---:|---:|---:|
| Cognium Autonomous Loop | 63/110 (57%) → 75/107 (70%) | 82/189 (43%) → 104/183 (57%) | 104/104 (100%) → 106/107 (99%) | 0 → 0 | 28 |

**The two columns were scored at different corpus revisions and must not be subtracted.** Between `469486a4` and `30e5f3ea` the corpus moved `scenario-forced_colors`, `media-captions_unlabelled_track` and `flash-three_flashes_exactly` from known defect to corrected control, so this run has 107 known defects and 107 corrected controls where the baseline had 110 and 104, and 183 declared criteria where the baseline had 189 (`scenario-dragging_required` lost 2.5.1, `surface-email_contrast_darkmode` lost 1.4.1, `flash-three_flashes_exactly` gained 2.3.1, and each of their corrected twins moved with them). Quote this run as 75/107, 104/183 and 106/107 **at corpus `30e5f3ea`**; quote the baseline as 63/110, 82/189 and 104/104 **at corpus `469486a4`**. Twenty-eight cases changed cell or matched criteria. Thirteen known-defect cases that matched nothing on the baseline now match a declared criterion, nine already-detected keyboard and ARIA-pattern cases regain `AX-05/4.1.2` alongside 2.1.1, and one case lost a match. Ten of the thirteen newly matched pages are byte-identical across the two corpus pins; the other three (`color-error_color_only`, `scenario-disabled_state`, `scenario-motion_actuation`) were rewritten by corpus defect fixes in between, so for those three the product change and the fixture change cannot be separated. One corrected control is not target-clean: `scenario-forced_colors` is a **false positive**, named and explained below rather than counted as a gain. One known-defect case regressed: `scenario-dragging_required`. The figure is also a **floor**, not a ceiling: this lane runs without state exploration (internal issue #950), and five known-defect cases cannot be passed by any tool (cogniumhq/a11y-benchmark#106).

### Cognium Autonomous Loop: cases that differ

| Case | Expected | Declared criteria | Cognium Autonomous Loop d4eb53a | This run |
|---|---|---|---|---|
| `keyboard-div_button` | known defect | 2.1.1, 4.1.2 | T (2.1.1) | T (2.1.1, 4.1.2) |
| `keyboard-div_text_field` | known defect | 2.1.1, 1.3.1, 4.1.2 | T (2.1.1) | T (2.1.1, 4.1.2) |
| `keyboard-div_checkbox` | known defect | 2.1.1, 4.1.2 | T (2.1.1) | T (2.1.1, 4.1.2) |
| `static-ambiguous_link_purpose` | known defect | 2.4.4 | . (none) | T (2.4.4) |
| `delivery-shadow_dom_closed` | known defect | 2.1.1, 1.1.1 | . (none) | T (2.1.1, 1.1.1) |
| `patterns-disclosure` | known defect | 4.1.2, 2.1.1 | T (2.1.1) | T (4.1.2, 2.1.1) |
| `patterns-accordion` | known defect | 4.1.2, 1.3.1 | o (none) | T (4.1.2) |
| `patterns-dialog` | known defect | 4.1.2, 2.1.1, 2.4.3 | T (2.1.1) | T (4.1.2, 2.1.1) |
| `patterns-combobox` | known defect | 4.1.2, 2.1.1 | T (2.1.1) | T (4.1.2, 2.1.1) |
| `patterns-menu` | known defect | 4.1.2, 2.1.1 | T (2.1.1) | T (4.1.2, 2.1.1) |
| `patterns-switch` | known defect | 4.1.2, 2.1.1 | T (2.1.1) | T (4.1.2, 2.1.1) |
| `patterns-listbox` | known defect | 4.1.2, 2.1.1 | T (2.1.1) | T (4.1.2, 2.1.1) |
| `patterns-form-errors` | known defect | 3.3.1, 3.3.2, 4.1.2 | o (none) | T (3.3.1) |
| `color-error_color_only` | known defect | 1.4.1, 3.3.1 | o (none) | T (3.3.1) |
| `color-disabled_state` | known defect | 1.4.1 | o (none) | . (none) |
| `media-audio_no_transcript` | known defect | 1.2.1 | . (none) | T (1.2.1) |
| `state-loading` | known defect | 4.1.3 | . (none) | T (4.1.3) |
| `state-invalid` | known defect | 3.3.1, 4.1.2 | . (none) | T (3.3.1) |
| `state-submitted` | known defect | 4.1.3, 2.4.3 | . (none) | T (4.1.3) |
| `scenario-overlay_focus_trap` | known defect | 2.4.3 | o (none) | . (none) |
| `scenario-async_validation` | known defect | 4.1.3, 3.3.1 | . (none) | T (4.1.3) |
| `scenario-infinite_scroll` | known defect | 2.4.3, 4.1.3 | . (none) | T (4.1.3) |
| `scenario-forced_colors` | known defect | 1.4.1, 1.4.11 | . (none) | T (1.4.1, 1.4.11) |
| `scenario-dragging_required` | known defect | 2.5.7, 2.5.1 | T (2.5.7) | o (none) |
| `scenario-safe_dragging_required` | corrected control | 2.5.7, 2.5.1 | . (none) | o (none) |
| `scenario-disabled_state` | known defect | 4.1.2, 1.4.1 | o (none) | T (1.4.1) |
| `scenario-motion_actuation` | known defect | 2.5.4 | . (none) | T (2.5.4) |
| `surface-epub_no_metadata` | known defect | 1.3.1 | o (none) | . (none) |

The `Expected` and `Declared criteria` columns of the table above are the **baseline's** classification at corpus `469486a4`, because that is what each row is compared against. `scenario-forced_colors` therefore appears there as a known defect although at this run's corpus revision it is a corrected control and its `T` cell is a false positive; the case matrix further down uses this run's classification.

**Thirteen known-defect cases go from no declared match to a detection**: `static-ambiguous_link_purpose` (2.4.4, `AX-42/2.4.4`), `delivery-shadow_dom_closed` (2.1.1 and 1.1.1, `AX-10/2.1.1` and `AX-05/1.1.1`), `patterns-accordion` (4.1.2, `AX-05/4.1.2`), `patterns-form-errors` (3.3.1, `AX-04/3.3.1-beside`), `color-error_color_only` (3.3.1, `AX-04/3.3.1-invalid`), `media-audio_no_transcript` (1.2.1, `AX-13/1.2.1`), `state-loading`, `state-submitted`, `scenario-async_validation` and `scenario-infinite_scroll` (4.1.3, `AX-09/4.1.3-phrase`), `state-invalid` (3.3.1, `AX-04/3.3.1-beside`), `scenario-disabled_state` (1.4.1, `AX-38/1.4.1-like`) and `scenario-motion_actuation` (2.5.4, `AX-28/2.5.4`). Three of those pages — `color-error_color_only` and `scenario-disabled_state` (corpus commit `5916b94`) and `scenario-motion_actuation` (`b480923`) — were rewritten between the two corpus pins; the other ten are byte-identical, so their gain is the product's.

**Nine cases add `4.1.2` to an existing 2.1.1 detection**: `keyboard-div_button`, `keyboard-div_text_field`, `keyboard-div_checkbox`, `patterns-disclosure`, `patterns-dialog`, `patterns-combobox`, `patterns-menu`, `patterns-switch` and `patterns-listbox`. `AX-05/4.1.2` had stopped firing on them before the 2026-11-09 run and fires again here.

**One regression, `scenario-dragging_required`** (known defect, declares 2.5.7). `AX-23/2.5.7` matched on the baseline and matches nothing here; the page now yields only an undeclared `AX-41/1.3.3`. The control's `expect` treats a non-empty set of interactive descendants as proof that a single-pointer alternative exists, so the fixture's real `<button>` drag handles excuse a drag that is delegated to the list container through `pointerdown`/`pointermove`. **This loss landed in the product inside the measured week. It is not a corpus artefact.** The corpus rewrote the fixture in `b480923` on 2026-10-19, five weeks before this run and already inside this run's pin `30e5f3ea`; and the [2026-11-24 bundle](../2026-11-24-v0.1.0-latest-browser-served-conformis-main/REPORT.md), at that same pin and serving that same rewritten page, records `AX-23/2.5.7` matching it at `a11y/html@1.9.0`. `packs/a11y-html/controls/AX-23-2.5.7.yaml` was not touched between that run's `6de5c4e8` and this run's `14791ef1`; its previous change is `cf9f6a80`, 2026-11-10. Page unchanged, control unchanged, result flipped: the faulty clause was latent five days earlier, and what newly trips it is upstream of the control, in the extraction that populates its inputs. This note previously read the miss as a pre-existing gap that a harder fixture exposed; that reading is withdrawn, refuted by the 2026-11-24 bundle in this repository. **A second loss on the same page is unexplained**: `AX-10/2.1.1` reported on that page in both earlier runs — an undeclared finding there, so it moved no score — and reports nothing here. Filed as [internal issue #1157](https://github.com/cogniumhq/conformis/issues/1157); commit `44cc6b0c` (2026-11-30) changes `AX-23/2.5.7` only and does not address the `AX-10/2.1.1` loss.

**One false positive, `scenario-forced_colors`.** At `30e5f3ea` it is a corrected control that declares 1.4.1 and 1.4.11 in `must_not_report`, and this run reports both through `AX-15/1.4.11-forced-selected`. [a11y-benchmark#60](https://github.com/cogniumhq/a11y-benchmark/pull/60) relabelled the case to `safe` with WCAG citations: the selected state is a 7.5:1 fill, which is a lightness difference and is accepted by Understanding 1.4.1, and `li` items are not user-interface components, so 1.4.11 does not reach them. The corpus is right and the product is wrong. The cause is [internal issue #864](https://github.com/cogniumhq/conformis/issues/864): the control was ported from a grounding case that the corpus steward had already withdrawn three weeks before the control shipped, and it carries no lightness exemption where `AX-38/1.4.1-like` does.

**Three cases lose an undeclared finding** (`color-disabled_state`, `scenario-overlay_focus_trap`, `surface-epub_no_metadata`); none of those changes a score. Thirty-two known-defect cases still match nothing; 2.4.3 (9 cases), 4.1.3 (9) and 1.3.1 (8) remain the largest standing gaps.

**Eleven corrected controls carry a finding on a criterion they do not declare, and that count appears nowhere in the figures above.** `Corrected controls target-clean` asks only whether a control was reported for a criterion listed in its own `must_not_report`, so a finding on any other criterion leaves 106/107 untouched. The eleven are `patterns-safe_listbox` (3.3.2, `AX-05/3.3.2`); `patterns-safe_form-errors`, `patterns-safe_required-fields`, `color-safe_error_color_only`, `color-safe_required_color_only` and `journey-session-correct` (1.3.5, `AX-14/1.3.5-missing`); and `flash-safe_flash_10hz_large_area`, `flash-safe_red_flash`, `flash-three_flashes_exactly`, `flash-safe_three_flashes_exactly` and `scenario-safe_dragging_required` (1.3.3, `AX-41/1.3.3`). The count was 9 on 2026-11-09 and 10 on 2026-11-24. None of them is a false positive by assertion — `mode: safe` with `must_not_report` asserts an expected pass only for the criteria it lists — and none has been adjudicated. **One is new in this run and its cause is the product**: `scenario-safe_dragging_required` is byte-identical across the two corpus pins, was clean in both earlier runs, and `packs/a11y-html/controls/AX-41-1.3.3.yaml` has a single commit dated 2026-10-15, so what produced the finding is again upstream of the control. It is the same rule, on the twin of the page, named in the regression above.

**Like for like, at an unchanged corpus pin.** Every row of the comparison above carries the pin move, because the baseline is at `469486a4` and this run is at `30e5f3ea`. Read instead against the [2026-11-24 bundle](../2026-11-24-v0.1.0-latest-browser-served-conformis-main/REPORT.md), which is at this run's own pin, the week is: known-defect cases target-detected 71/107 to 75/107; declared criteria matched 99/183 to 104/183; corrected controls target-clean 106/107 to 106/107, flat, carrying the same open false positive; findings on undeclared criteria on corrected controls 10 to 11; and one regression, `scenario-dragging_required`. Both bundles are published in this repository and both pairs of figures are read from their `metrics.json`; nothing here is a new measurement. That pairing isolates the product and the comparison above does not. Neither pair may be subtracted from the other.

## Corrected controls: target-clean rate

The lane has 107 corrected controls. A control is target-clean when the tool reported none of the criteria the control declares in `must_not_report`. Target-clean is not a pass and not conformance: a tool with no rule for a criterion is target-clean on it by silence. A control that is not target-clean is a finding the corpus says should not be there.

| Tool | Corrected controls target-clean | Controls with a declared-criterion finding |
|---|---:|---|
| Cognium Autonomous Loop | 106/107 (99%) | `scenario-forced_colors` (1.4.1, 1.4.11) |

## This run

| Tool | Known-defect cases target-detected | Declared criteria matched | Corrected controls target-clean | Completed | Errors |
|---|---:|---:|---:|---:|---:|
| Cognium Autonomous Loop | 75/107 (70%) | 104/183 (57%) | 106/107 (99%) | 214/214 | 0 |

### Reference scorer

The reference scorer of this run's corpus revision (`check/score.mjs` at `30e5f3ea`, policy `cognium-a11y-scoring/1.1.0`, `--strict`) applied to this bundle's `result.json`. The two false-positive assertions are the 1.4.1 and 1.4.11 reported on `scenario-forced_colors`. The 2026-11-09 baseline bundle quoted the scorer at corpus `469486a4` under policy `1.0.0`, which gave 82/207 (39.6%), 82/189 (43.4%) and 0/192; neither the corpus revision nor the scoring policy is the same, so those rows are not a delta against this one.

| Tool | True-positive recall (whole corpus) | Of attempted | Corrected-control false-positive assertions |
|---|---:|---:|---:|
| Cognium Autonomous Loop | 104/262 (39.7%) | 104/183 (56.8%) | 2/278 (0.7%) |

## Execution environment

| Tool | OS | Runtime | Browser | Viewport | Run window (UTC) |
|---|---|---|---|---|---|
| Cognium Autonomous Loop | linux/x64 | Cognium Autonomous Loop browser driver 0.31.0; static-html driver 0.4.8 | Chromium 149.0.7827.55 | 1280×900 | 2026-11-29T20:30:32.828Z – 2026-11-29T21:20:42.813Z |

Differences from the Cognium Autonomous Loop d4eb53a environment:

- The corpus revision moved from `469486a4` to `30e5f3ea` (52 commits). Case classification and declared criteria are taken from the corpus this run ran against, not from the baseline bundle.
- Cognium Autonomous Loop at `14791ef1` uses browser driver 0.31.0 and static-html driver 0.4.8 (0.28.1 and 0.4.1 at `d4eb53a`), and packs `a11y/html@1.10.0` and `tech/html-aria@1.4.1` (`1.8.0` and `1.4.0` at `d4eb53a`).
- The scan ran unattended as a dispatched `a11y-bench` workflow run (cogniumhq/conformis run 46306141762) on a self-hosted Linux x86_64 runner, in the same pinned Playwright image and with the same Chromium 149.0.7827.55 and 1280x900 viewport as the baseline.
- The comparison snapshot in this bundle was assembled afterwards from that run's published artifact, on darwin/arm64 with Node.js v24.15.0. That step re-reads and re-scores the sanitized export; it performs no measurement. `comparison.json`'s top-level `environment` block records that assembly host, while the measurement environment is `tools.cognium.source.environment`.
- This scan ran alone. It did not pass `--explore`, `--bench-run` or `--axe-cross-check`.

## Tool lineage

| Tool | Version/build | Engine family | Independence | Interface |
|---|---|---|---|---|
| Cognium Autonomous Loop | git:14791ef12541a18d8faf0de32d715aae75252d82; a11y/html@1.10.0 + tech/html-aria@1.4.1 | Cognium Autonomous Loop a11y/html and tech/html-aria | independent-engine | site scan with subject-declared entry pages |

## Product surface inventory

| Product surface | Version | Lane | Engine lineage | Status in this bundle | Metric treatment |
|---|---|---|---|---|---|
| Cognium Autonomous Loop | git:14791ef12541a18d8faf0de32d715aae75252d82; a11y/html@1.10.0 + tech/html-aria@1.4.1 | automated | Cognium Autonomous Loop a11y/html and tech/html-aria a11y/html@1.10.0 + tech/html-aria@1.4.1; independent-engine | executed | Measured as the Cognium Autonomous Loop site-scanner configuration at main over all 214 declared entry pages, zero flows, without the optional axe-core cross-check; browser passes ran in the pinned Playwright image (see method.md). |
| axe-core | 4.14.0 | automated | axe-core 4.14.0; independent-engine | not-executed | Not executed in this bundle. Its result for this lane, corpus revision and environment is in 2026-11-02-rerun-v0.1.0-latest-browser-served. |
| axe DevTools - Web Accessibility Testing | 4.138.0 | automated-and-guided | axe-core (version not established); derived-surface of axe-core | not-executed | Inventoried but not counted as a second independent engine vote; a future extension run must pin the edition, enabled features and embedded engine version. |
| Pa11y / HTML_CodeSniffer | 10.0.0 | automated | HTML_CodeSniffer 2.6.0; wrapper of HTML_CodeSniffer | not-executed | Not executed in this bundle. Its result for this lane, corpus revision and environment is in 2026-11-02-rerun-v0.1.0-latest-browser-served. |
| IBM Equal Access | 4.0.34 | automated | IBM Equal Access Accessibility Checker 4.0.34; independent-engine | not-executed | Not executed in this bundle. Its result for this lane, corpus revision and environment is in 2026-11-02-rerun-v0.1.0-latest-browser-served. |
| Lighthouse accessibility | 13.5.0 | automated | axe-core-derived Lighthouse audits 4.14.0; derived-configuration of axe-core | not-executed | Not executed in this bundle. Its result for this lane, corpus revision and environment is in 2026-11-02-rerun-v0.1.0-latest-browser-served. |
| Siteimprove Alfa | rules 0.119.0; Puppeteer integration 0.84.2 | automated | Alfa ACT rules rules 0.119.0; Puppeteer integration 0.84.2; independent-engine | not-executed | Not executed in this bundle. Its result for this lane, corpus revision and environment is in 2026-11-02-rerun-v0.1.0-latest-browser-served. |
| QualWeb | core 0.9.5; ACT rules 0.8.6; WCAG techniques 0.4.9; best practices 0.7.13 | automated | QualWeb ACT rules, WCAG techniques and best practices core 0.9.5; ACT rules 0.8.6; WCAG techniques 0.4.9; best practices 0.7.13; independent-engine | not-executed | Not executed in this bundle. Its result for this lane, corpus revision and environment is in 2026-11-02-rerun-v0.1.0-latest-browser-served. |
| Nu Html Checker | 26.10.12 (0a70d65); image sha256:8f21030474e68e06905cfa801b37376e99c0e37867c653c5b6cd7e2dcaf3f503 | automated | v.Nu HTML, CSS and SVG conformance checker 26.10.12 (0a70d65); independent-engine | not-executed | Not executed in this bundle. Its result for this lane, corpus revision and environment is in 2026-11-02-rerun-v0.1.0-latest-browser-served. |
| Accessibility Insights for Web | 2.49.0 | automated-assisted-and-manual | axe-core 4.11.3; derived-surface of axe-core | not-executed | FastPass automated checks are axe-derived and must not be counted as an independent engine vote. Needs Review, Tab Stops and Assessment remain separate human-guided results. |

axe DevTools is inventoried but was not separately executed because its free automated checks run on axe-core; counting that surface as another independent engine result would duplicate the axe family. Accessibility Insights for Web is protocol-ready but not executed: its FastPass automated checks are axe-derived, while Needs Review, Tab Stops and Assessment require separate human-guided evidence. See [the Accessibility Insights protocol](manual/accessibility-insights-for-web/PROTOCOL.md) and [run plan](manual/accessibility-insights-for-web/run-plan.json).

## Case matrix

Legend: `T` declared target criterion detected; `o` another automated finding only; `.` no automated finding; `E` execution error. A trailing `*` marks a cell or matched-criterion set that differs from Cognium Autonomous Loop d4eb53a.

| Case | Expected | Cognium Autonomous Loop |
|---|---|---:|
| `keyboard-div_button` | known defect | T* |
| `keyboard-safe_native_button` | corrected control | . |
| `keyboard-div_text_field` | known defect | T* |
| `keyboard-safe_native_text_field` | corrected control | . |
| `keyboard-div_date_fields` | known defect | T |
| `keyboard-safe_native_date_fields` | corrected control | . |
| `keyboard-div_travellers` | known defect | T |
| `keyboard-safe_native_travellers` | corrected control | . |
| `keyboard-div_checkbox` | known defect | T* |
| `keyboard-safe_native_checkbox` | corrected control | . |
| `keyboard-div_fare_cards` | known defect | T |
| `keyboard-safe_native_fare_options` | corrected control | . |
| `keyboard-role_tab_no_tablist` | known defect | T |
| `keyboard-safe_roving_tabindex` | corrected control | . |
| `keyboard-safe_custom_button` | corrected control | . |
| `keyboard-focus_not_visible` | known defect | T |
| `keyboard-safe_focus_visible` | corrected control | . |
| `keyboard-focus_obscured` | known defect | T |
| `keyboard-safe_focus_not_obscured` | corrected control | . |
| `capture-client_mounted` | known defect | T |
| `capture-safe_server_rendered` | corrected control | . |
| `capture-link_heavy` | corrected control | . |
| `static-viewport_no_zoom` | known defect | T |
| `static-safe_viewport` | corrected control | . |
| `static-img_no_alt` | known defect | T |
| `static-safe_img` | corrected control | . |
| `static-anim_no_reduced_motion` | known defect | T |
| `static-safe_anim_reduced_motion` | corrected control | . |
| `static-field_no_visible_label` | known defect | T |
| `static-safe_field_visible_label` | corrected control | . |
| `static-lang_missing` | known defect | T |
| `static-safe_lang_declared` | corrected control | . |
| `static-page_title_missing` | known defect | T |
| `static-safe_page_title` | corrected control | . |
| `static-text_low_contrast` | known defect | T |
| `static-safe_text_contrast` | corrected control | . |
| `static-input_purpose_missing` | known defect | T |
| `static-safe_input_purpose` | corrected control | . |
| `static-route_field_relationship` | known defect | T |
| `static-safe_route_field_relationship` | corrected control | . |
| `static-ambiguous_link_purpose` | known defect | T* |
| `static-safe_link_purpose` | corrected control | . |
| `static-vague_heading_and_label` | known defect | . |
| `static-safe_descriptive_heading_and_label` | corrected control | . |
| `delivery-server_html` | known defect | T |
| `delivery-client_js` | known defect | T |
| `delivery-client_js_delayed` | known defect | T |
| `delivery-iframe_same_origin` | known defect | T |
| `delivery-iframe_srcdoc` | known defect | T |
| `delivery-iframe_sandboxed` | known defect | T |
| `delivery-iframe_nested` | known defect | T |
| `delivery-shadow_dom_open` | known defect | T |
| `delivery-shadow_dom_closed` | known defect | T* |
| `delivery-web_component` | known defect | T |
| `delivery-progressive_enhancement` | known defect | T |
| `patterns-disclosure` | known defect | T* |
| `patterns-safe_disclosure` | corrected control | . |
| `patterns-accordion` | known defect | T* |
| `patterns-safe_accordion` | corrected control | . |
| `patterns-tabs` | known defect | T |
| `patterns-safe_tabs` | corrected control | . |
| `patterns-dialog` | known defect | T* |
| `patterns-safe_dialog` | corrected control | . |
| `patterns-combobox` | known defect | T* |
| `patterns-safe_combobox` | corrected control | . |
| `patterns-menu` | known defect | T* |
| `patterns-safe_menu` | corrected control | . |
| `patterns-switch` | known defect | T* |
| `patterns-safe_switch` | corrected control | . |
| `patterns-alert` | known defect | . |
| `patterns-safe_alert` | corrected control | . |
| `patterns-table` | known defect | . |
| `patterns-safe_table` | corrected control | . |
| `patterns-tooltip` | known defect | . |
| `patterns-safe_tooltip` | corrected control | . |
| `patterns-breadcrumb` | known defect | T |
| `patterns-safe_breadcrumb` | corrected control | . |
| `patterns-slider` | known defect | T |
| `patterns-safe_slider` | corrected control | . |
| `patterns-listbox` | known defect | T* |
| `patterns-safe_listbox` | corrected control | o |
| `patterns-form-errors` | known defect | T* |
| `patterns-safe_form-errors` | corrected control | o |
| `patterns-required-fields` | known defect | T |
| `patterns-safe_required-fields` | corrected control | o |
| `patterns-media-captions` | known defect | T |
| `patterns-safe_media-captions` | corrected control | . |
| `color-error_color_only` | known defect | T* |
| `color-safe_error_color_only` | corrected control | o |
| `color-status_color_only` | known defect | . |
| `color-safe_status_color_only` | corrected control | . |
| `color-link_color_only` | known defect | T |
| `color-safe_link_color_only` | corrected control | . |
| `color-chart_series_color_only` | known defect | . |
| `color-safe_chart_series_color_only` | corrected control | . |
| `color-selection_color_only` | known defect | . |
| `color-safe_selection_color_only` | corrected control | . |
| `color-placeholder_contrast` | known defect | T |
| `color-safe_placeholder_contrast` | corrected control | . |
| `color-disabled_state` | known defect | .* |
| `color-safe_disabled_state` | corrected control | . |
| `color-required_color_only` | known defect | T |
| `color-safe_required_color_only` | corrected control | o |
| `media-video_no_captions` | known defect | T |
| `media-safe_video_no_captions` | corrected control | . |
| `media-safe_captions_present_but_poor` | corrected control | . |
| `media-audio_no_transcript` | known defect | T* |
| `media-safe_audio_no_transcript` | corrected control | . |
| `media-safe_video_no_audio_description` | corrected control | . |
| `media-live_no_captions` | known defect | . |
| `media-safe_live_no_captions` | corrected control | . |
| `media-alert_by_sound_only` | known defect | . |
| `media-safe_alert_by_sound_only` | corrected control | . |
| `media-autoplay_no_control` | known defect | T |
| `media-safe_autoplay_no_control` | corrected control | . |
| `media-captions_unlabelled_track` | corrected control | . |
| `media-safe_captions_unlabelled_track` | corrected control | . |
| `state-loading` | known defect | T* |
| `state-safe_loading` | corrected control | . |
| `state-empty` | known defect | . |
| `state-safe_empty` | corrected control | . |
| `state-invalid` | known defect | T* |
| `state-safe_invalid` | corrected control | . |
| `state-corrected` | known defect | . |
| `state-safe_corrected` | corrected control | . |
| `state-submitted` | known defect | T* |
| `state-safe_submitted` | corrected control | . |
| `state-error` | known defect | . |
| `state-safe_error` | corrected control | . |
| `state-offline` | known defect | o |
| `state-safe_offline` | corrected control | . |
| `state-permission-denied` | known defect | . |
| `state-safe_permission-denied` | corrected control | . |
| `state-timed-out` | known defect | T |
| `state-safe_timed-out` | corrected control | . |
| `state-busy` | known defect | . |
| `state-safe_busy` | corrected control | . |
| `journey-booking-broken` | known defect | . |
| `journey-booking-correct` | corrected control | . |
| `journey-signin-broken` | known defect | T |
| `journey-signin-correct` | corrected control | . |
| `journey-consistent-help-broken` | known defect | . |
| `journey-consistent-help-correct` | corrected control | . |
| `journey-destructive-broken` | known defect | . |
| `journey-destructive-correct` | corrected control | . |
| `journey-consent-broken` | known defect | T |
| `journey-consent-correct` | corrected control | . |
| `journey-navigate-broken` | known defect | . |
| `journey-navigate-correct` | corrected control | . |
| `journey-signup-broken` | known defect | o |
| `journey-signup-correct` | corrected control | . |
| `journey-checkout-broken` | known defect | . |
| `journey-checkout-correct` | corrected control | . |
| `journey-session-broken` | known defect | o |
| `journey-session-correct` | corrected control | o |
| `scenario-keyboard_trap` | known defect | . |
| `scenario-safe_keyboard_trap` | corrected control | . |
| `scenario-overlay_focus_trap` | known defect | .* |
| `scenario-safe_overlay_focus_trap` | corrected control | . |
| `scenario-async_validation` | known defect | T* |
| `scenario-safe_async_validation` | corrected control | . |
| `scenario-infinite_scroll` | known defect | T* |
| `scenario-safe_infinite_scroll` | corrected control | . |
| `scenario-data_dashboard` | known defect | T |
| `scenario-safe_data_dashboard` | corrected control | . |
| `scenario-meaningful_sequence` | known defect | T |
| `scenario-safe_meaningful_sequence` | corrected control | . |
| `scenario-live_chat` | known defect | . |
| `scenario-safe_live_chat` | corrected control | . |
| `scenario-text_spacing` | known defect | T |
| `scenario-safe_text_spacing` | corrected control | . |
| `scenario-forced_colors` | corrected control | T* |
| `scenario-safe_forced_colors` | corrected control | . |
| `scenario-orientation_lock` | known defect | T |
| `scenario-safe_orientation_lock` | corrected control | . |
| `scenario-rtl_mixed_language` | known defect | T |
| `scenario-safe_rtl_mixed_language` | corrected control | . |
| `scenario-label_in_name` | known defect | T |
| `scenario-safe_label_in_name` | corrected control | . |
| `scenario-dragging_required` | known defect | o* |
| `scenario-safe_dragging_required` | corrected control | o* |
| `scenario-touch_targets` | known defect | T |
| `scenario-safe_touch_targets` | corrected control | . |
| `scenario-pointer_cancellation` | known defect | T |
| `scenario-safe_pointer_cancellation` | corrected control | . |
| `scenario-change_on_focus` | known defect | T |
| `scenario-safe_change_on_focus` | corrected control | . |
| `scenario-change_on_input` | known defect | . |
| `scenario-safe_change_on_input` | corrected control | . |
| `scenario-error_suggestion` | known defect | . |
| `scenario-safe_error_suggestion` | corrected control | . |
| `scenario-disabled_state` | known defect | T* |
| `scenario-safe_disabled_state` | corrected control | . |
| `scenario-motion_actuation` | known defect | T* |
| `scenario-safe_motion_actuation` | corrected control | . |
| `surface-email_table_layout` | known defect | T |
| `surface-safe_email_table_layout` | corrected control | . |
| `surface-email_contrast_darkmode` | known defect | . |
| `surface-safe_email_contrast_darkmode` | corrected control | . |
| `surface-epub_no_metadata` | known defect | .* |
| `surface-safe_epub_no_metadata` | corrected control | . |
| `surface-authoring_generates_bad_markup` | known defect | T |
| `surface-safe_authoring_generates_bad_markup` | corrected control | . |
| `surface-chatbot_transcript` | known defect | T |
| `surface-safe_chatbot_transcript` | corrected control | . |
| `flash-flash_10hz_large_area` | known defect | T |
| `flash-safe_flash_10hz_large_area` | corrected control | o |
| `flash-red_flash` | known defect | T |
| `flash-safe_red_flash` | corrected control | o |
| `flash-safe_flash_small_area` | corrected control | . |
| `flash-three_flashes_exactly` | corrected control | o |
| `flash-safe_three_flashes_exactly` | corrected control | o |
| `flash-animation_from_interaction` | known defect | . |
| `flash-safe_animation_from_interaction` | corrected control | . |

## Evidence and interpretation limits

- One repetition per product. This bundle does not estimate run-to-run variance; the comparison with the baseline is two single runs.
- Native product outputs are represented by per-case SHA-256 digests. Raw Cognium Autonomous Loop proofgraph evidence and raw third-party outputs are not redistributed.
- Criterion credit requires an explicit native-rule-to-WCAG mapping. A tool can report another issue and receive no target credit.
- `cannot-tell` is preserved when no mapped finding exists. It is never converted into pass.
- Durations are diagnostic only and are not a speed ranking.
- One repetition. The difference from `d4eb53a` is two single runs against two corpus revisions, so product change and ground-truth change are not separable case by case except where this bundle names them.
- `scenario-forced_colors` is an open false positive against `a11y/html@1.10.0`: the corpus states that passing 1.4.1 and 1.4.11 is the expected outcome there and the product reports both. Cause: internal issue #864.
- `scenario-dragging_required` is an open coverage gap: `AX-23/2.5.7` excuses a drag that is delegated to a container with interactive children, so the corpus's realistic drag handle is never reported. Cause: internal issue #1157. It is a regression inside the measured week, not a pre-existing gap: the 2026-11-24 bundle, at the same corpus pin and serving the same fixture, records `AX-23/2.5.7` matching, and the control file did not change between the two runs. A second loss on the same page, `AX-10/2.1.1`, is unexplained and is not addressed by the 2026-11-30 fix `44cc6b0c`.
- **The detection figure is a floor, not a measurement of the product's ceiling.** This lane runs without state exploration: the workflow invokes `a11y:site` with no `--explore` (internal issue #950, still open; internal issue #822 fixed only the E14 suite). The 2026-10-22 pair measured that cost directly on the labelled-HTML lane: 60/113 known-defect cases without exploration against 62/113 with depth 2, two cases gained, none lost and no false positive added. A comparable understatement applies here.
- Five of the 107 known-defect cases cannot be passed by any tool, which also makes the figure a floor. `media-alert_by_sound_only`, `state-corrected`, `state-offline`, `scenario-live_chat` and `surface-chatbot_transcript` each declare `method: ["runtime-dom"]` with `expected_outcome: fail`, and each ships a page with no DOM-mutating code at all — verified at `30e5f3ea`: none contains `textContent`, `innerHTML`, `insertAdjacent`, `appendChild`, `createElement`, `replaceChildren` or `setAttribute`. A runtime check has nothing to find. This understates every tool scored on this lane, not only Cognium Autonomous Loop (cogniumhq/a11y-benchmark#106).
- `a11y/html@1.10.0` and `tech/html-aria@1.4.1` are workspace versions at `14791ef1`, not published registry versions; the commit is the pin. The repository is private.
- The case list is still the 2026-10-13 published lane's 214 pages in its order. Cases the corpus added after `469486a4` are not measured here, so the lane is a fixed subset of a corpus that has grown.
- No flows or state drivers were declared: the lane measures loaded entry pages. The inventory probe does not click on this live run unless `--bench-run` is passed, and it was not.
- Corrections must publish a new immutable revision and retain this bundle with a supersession link.

See [method.md](method.md), [metrics.json](metrics.json), [comparison.json](comparison.json) and each product’s schema-valid `result.json`.
