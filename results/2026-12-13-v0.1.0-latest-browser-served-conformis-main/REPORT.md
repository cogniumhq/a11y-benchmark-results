# Accessibility benchmark: Cognium Autonomous Loop at main on the latest browser-served lane

Published run date: 2026-12-13 (America/Los_Angeles).

Classification: **maintainer-authored**. Cognium maintains this corpus and makes Cognium Autonomous Loop, so this bundle is not an independent reproduction.

This is a single-run, finite-corpus detection comparison. It is not WCAG certification, legal advice, a universal product ranking, a performance benchmark or a guarantee about production websites.

This bundle runs Cognium Autonomous Loop at `main` (`926dc6eb`) on the same 214-page case list, in the same order, as `2026-11-29-v0.1.0-latest-browser-served-conformis-main`, at the **same corpus revision `30e5f3ea`** and in the same lane (`latest-browser-served`, exploration depth 0). The headline figure is **76/107 known-defect cases target-detected, 107/183 declared criteria matched and 107/107 corrected controls target-clean, zero errors, at corpus revision `30e5f3ea`**. Corpus, manifest, case list and lane are unchanged from the baseline, so this comparison is like for like and the difference between the columns is the product's. The week went up by one case net: two known-defect cases gained, one lost, and the one open false positive closed. No other product was run.

## Identity and scope

- Corpus: `cogniumhq/a11y-benchmark@v0.1.0` (`30e5f3eaaa59ad4ecf3011b7fb397e233c26a878`).
- Corpus manifest: `sha256:6ec8c1b092945c9b86c586f338019eed3bf63a6e6ba983a75ed05cc7e5ca8c84`.
- Runner: `cogniumhq/a11y-benchmark` `comparison/` at `e02d82ee09fec42ccede725806f710a16a6bb235` ([review PR](https://github.com/cogniumhq/a11y-benchmark/pull/124)). Package lock SHA-256: `sha256:f5ccf82768fc24e7a232bc44363d2e573868091833b0a71189dcdb06f780a533`.
- Cognium Autonomous Loop run source: private repository at commit `926dc6ebeb7f3d31ffd3fe622cce7622ac821ac9`. This is `main` as the 2026-12-13 scheduled run found it (`926dc6eb`), 1004 commits after the baseline bundle's revision `14791ef1`. `main` has advanced since; this bundle measures the commit the run measured, not the tip at publication.
- Baseline: [`2026-11-29-v0.1.0-latest-browser-served-conformis-main`](../2026-11-29-v0.1.0-latest-browser-served-conformis-main/REPORT.md).
- Executed automated lane: 214/397 corpus cases (183 not executed), the baseline's case list in its order.
- Human and assistive-technology protocols executed: 0/8.

The unexecuted cases and protocols are neither passes nor failures.

## Comparison with Cognium Autonomous Loop 14791ef1

Each row compares a product in this run with its column in `2026-11-29-v0.1.0-latest-browser-served-conformis-main` (Cognium Autonomous Loop 14791ef1), case by case. A case differs when its cell (`T`, `o`, `.`, `E`) or its matched declared criteria differ.

| Tool | Known-defect cases target-detected (Cognium Autonomous Loop 14791ef1 → this run) | Declared criteria matched | Corrected controls target-clean | Errors | Cases that differ |
|---|---:|---:|---:|---:|---:|
| Cognium Autonomous Loop | 75/107 (70%) → 76/107 (71%) | 104/183 (57%) → 107/183 (58%) | 106/107 (99%) → 107/107 (100%) | 0 → 0 | 7 |

**Same corpus pin, same lane, same case list.** The baseline and this run were both scored at `30e5f3ea` with manifest `sha256:6ec8c1b0…`, over the same 214 entry pages at exploration depth 0, so the two columns share a denominator and may be read as a week's change. Seven cases changed cell or matched criteria. Two known-defect cases go from no declared match to a detection (`patterns-tooltip`, `scenario-dragging_required`), two already-detected cases add a second declared criterion (`patterns-slider`, `state-timed-out`), one known-defect case loses its only match (`scenario-disabled_state`), the one corrected control that was not target-clean is clean again (`scenario-forced_colors`), and one corrected control loses an undeclared finding (`scenario-safe_dragging_required`). The loss is named and explained below rather than netted away. The figure is still a **floor**: this lane runs without state exploration, and five known-defect cases cannot be passed by any tool (cogniumhq/a11y-benchmark#106).

### Cognium Autonomous Loop: cases that differ

| Case | Expected | Declared criteria | Cognium Autonomous Loop 14791ef1 | This run |
|---|---|---|---|---|
| `patterns-tooltip` | known defect | 4.1.2, 1.4.13 | . (none) | T (4.1.2) |
| `patterns-slider` | known defect | 4.1.2, 2.1.1 | T (2.1.1) | T (4.1.2, 2.1.1) |
| `state-timed-out` | known defect | 2.2.1, 4.1.3 | T (2.2.1) | T (2.2.1, 4.1.3) |
| `scenario-forced_colors` | corrected control | 1.4.1, 1.4.11 | T (1.4.1, 1.4.11) | . (none) |
| `scenario-dragging_required` | known defect | 2.5.7 | o (none) | T (2.5.7) |
| `scenario-safe_dragging_required` | corrected control | 2.5.7 | o (none) | . (none) |
| `scenario-disabled_state` | known defect | 4.1.2, 1.4.1 | T (1.4.1) | . (none) |

**Two known-defect cases go from no declared match to a detection.** `patterns-tooltip` (4.1.2, `AX-40/4.1.2-role-static`): the static half of the role check no longer stands down when the browser half of the same check examined nothing on the page (`da2b6957`, 2026-12-12). `scenario-dragging_required` (2.5.7, `AX-23/2.5.7`): the regression the baseline bundle named is fixed — the control no longer treats a drag delegated to a list container as excused by the drag handles inside it (`44cc6b0c`, 2026-11-29, which landed after the baseline run's commit).

**Two already-detected cases add a second declared criterion.** `patterns-slider` adds 4.1.2 (`AX-40/4.1.2-role-static`, the same change as above) to its 2.1.1. `state-timed-out` adds 4.1.3 (`AX-09/4.1.3-phrase` 0.4.0, `b055b960`, 2026-12-13: a result that opens a longer block is now read) to its 2.2.1.

**One false positive closed, `scenario-forced_colors`.** The baseline reported 1.4.1 and 1.4.11 on this corrected control through `AX-15/1.4.11-forced-selected`. Since `23edd28f` (2026-12-01) that control records the forced-colours selection mark without claiming a WCAG criterion, so it no longer reports either criterion here. The corpus was right and the product was wrong; it is now target-clean.

**One regression, `scenario-disabled_state`** (known defect, declares 4.1.2 and 1.4.1). On the baseline `AX-38/1.4.1-like` matched 1.4.1. Here it matches nothing: the control now abstains when the buttons whose colour differs also carry their own text, and routes the page to a person — this run's report holds an open `needs-person` review on that button reading "a colour distinction was seen and could not be compared: the members carry their own text, and whether that text carries what the colour carries is for a person (1.4.1)". That was a deliberate change (`d91979d9`, 2026-12-03) that trades an automated detection for a human review to avoid a class of false positives. On this lane a review is not a detection, so the case is scored as a miss, and this bundle counts it as one. The page and the corpus did not change; the loss is the product's.

**One corrected control loses an undeclared finding**: `scenario-safe_dragging_required` reported `AX-41/1.3.3` (1.3.3, not declared) on the baseline and reports nothing here. No score moves.

**Ten corrected controls carry a finding on a criterion they do not declare (`underOther`), down from eleven on the baseline, and that count appears nowhere in the figures above.** `Corrected controls target-clean` asks only whether a control was reported for a criterion listed in its own `must_not_report`, so a finding on any other criterion leaves 107/107 untouched. The ten are `patterns-safe_listbox` (3.3.2, `AX-05/3.3.2`); `patterns-safe_form-errors`, `patterns-safe_required-fields`, `color-safe_error_color_only`, `color-safe_required_color_only` and `journey-session-correct` (1.3.5, `AX-14/1.3.5-missing`); and `flash-safe_flash_10hz_large_area`, `flash-safe_red_flash`, `flash-three_flashes_exactly` and `flash-safe_three_flashes_exactly` (1.3.3, `AX-41/1.3.3`). The one gone since the baseline is `scenario-safe_dragging_required`. The trend across published main-lane bundles is 9 (2026-11-09), 10 (2026-11-24), 11 (2026-11-29), 10 (this run). None of them is a false positive by assertion and none has been adjudicated. This is a disclosure, not a rescoring; the per-case `under_other` field the generator reads is not produced by this lane's importer, so the list is read from `comparison.json` and stated here.

**Why the nightly gate did not flag the regression.** The scheduled workflow compares each night against the earliest published main-lane bundle at the run's corpus pin, which is the 2026-11-24 bundle (71/107). Against that bundle `scenario-disabled_state` was never detected, so the gate reported no regression. Against this baseline, the latest published bundle, it is a regression, and `gaps.mjs` run against `2026-11-29-v0.1.0-latest-browser-served-conformis-main/comparison.json` reports exactly this one.

**Stability across the week.** The scheduled runs on 2026-12-11 (`5ab8c6d3`) and 2026-12-12 (`5314add6`) both read 75/107, 104/183, 107/107 at this pin, which is the baseline plus `scenario-dragging_required` minus `scenario-disabled_state`. The run published here adds `patterns-tooltip` and the two extra criteria, from commits that landed between the 2026-12-12 and 2026-12-13 runs. Those earlier runs are not published as bundles; they are named so the reader knows this figure is not one lucky night. Each is still a single repetition.

## Corrected controls: target-clean rate

The lane has 107 corrected controls. A control is target-clean when the tool reported none of the criteria the control declares in `must_not_report`. Target-clean is not a pass and not conformance: a tool with no rule for a criterion is target-clean on it by silence. A control that is not target-clean is a finding the corpus says should not be there.

| Tool | Corrected controls target-clean | Controls with a declared-criterion finding |
|---|---:|---|
| Cognium Autonomous Loop | 107/107 (100%) | none |

## This run

| Tool | Known-defect cases target-detected | Declared criteria matched | Corrected controls target-clean | Completed | Errors |
|---|---:|---:|---:|---:|---:|
| Cognium Autonomous Loop | 76/107 (71%) | 107/183 (58%) | 107/107 (100%) | 214/214 | 0 |

### Reference scorer

The reference scorer of this run's corpus revision (`check/score.mjs` at `30e5f3ea`, policy `cognium-a11y-scoring/1.1.0`, `--strict`) applied to this bundle's `result.json`. The same scorer at the same revision and policy applied to the baseline bundle's `result.json` gives 104/262 (39.7%), 104/183 (56.8%) and 2/278 (0.7%), as that bundle published; the corpus revision and policy are the same, so these two rows are comparable.

| Tool | True-positive recall (whole corpus) | Of attempted | Corrected-control false-positive assertions |
|---|---:|---:|---:|
| Cognium Autonomous Loop | 107/262 (40.8%) | 107/183 (58.5%) | 0/278 (0.0%) |

## Execution environment

| Tool | OS | Runtime | Browser | Viewport | Run window (UTC) |
|---|---|---|---|---|---|
| Cognium Autonomous Loop | linux/x64 | Cognium Autonomous Loop browser driver 0.34.4; static-html driver 0.4.18 | Chromium 149.0.7827.55 | 1280×900 | 2026-12-13T16:38:21.080Z – 2026-12-13T17:19:12.279Z |

Differences from the Cognium Autonomous Loop 14791ef1 environment:

- None in the corpus: the revision (`30e5f3ea`), manifest, 214-page case list and order are the baseline's.
- Cognium Autonomous Loop at `926dc6eb` uses browser driver 0.34.4 and static-html driver 0.4.18 (0.31.0 and 0.4.8 at `14791ef1`), and packs `a11y/html@1.10.0` and `tech/html-aria@1.5.1` (`1.10.0` and `1.4.1` at `14791ef1`). The `a11y/html` version number did not move, but its controls did: the pack version is a release label and the commit is the pin.
- The comparison runner is `comparison/` at `e02d82ee` (a11y-benchmark#124), the revision the workflow pins, where the baseline used `7967b973` (a11y-benchmark#99). The two commits in between add a separate depth-1 exploration lane (#124) and make `gaps.mjs` stop reporting checks that did not run (#114); the default lane's classification and scoring are unchanged, and re-scoring the baseline's export with `e02d82ee` reproduces its published 75/107, 104/183 and 106/107.
- The scan ran unattended as the scheduled nightly `a11y-bench` workflow run (cogniumhq/conformis run 49135058041) on a self-hosted Linux x86_64 runner, in the same pinned Playwright image and with the same Chromium 149.0.7827.55 and 1280x900 viewport as the baseline. The baseline was a manual dispatch of the same workflow.
- The comparison snapshot in this bundle was assembled afterwards from that run's artifact, on linux/x64 with Node.js v20.20.2. That step re-reads and re-scores the sanitized export; it performs no measurement. `comparison.json`'s top-level `environment` block records that assembly host, while the measurement environment is `tools.cognium.source.environment`.
- This scan ran alone. It did not pass `--explore`, `--bench-run` or `--axe-cross-check`.

## Tool lineage

| Tool | Version/build | Engine family | Independence | Interface |
|---|---|---|---|---|
| Cognium Autonomous Loop | git:926dc6ebeb7f3d31ffd3fe622cce7622ac821ac9; a11y/html@1.10.0 + tech/html-aria@1.5.1 | Cognium Autonomous Loop a11y/html and tech/html-aria | independent-engine | site scan with subject-declared entry pages |

## Product surface inventory

| Product surface | Version | Lane | Engine lineage | Status in this bundle | Metric treatment |
|---|---|---|---|---|---|
| Cognium Autonomous Loop | git:926dc6ebeb7f3d31ffd3fe622cce7622ac821ac9; a11y/html@1.10.0 + tech/html-aria@1.5.1 | automated | Cognium Autonomous Loop a11y/html and tech/html-aria a11y/html@1.10.0 + tech/html-aria@1.5.1; independent-engine | executed | Measured as the Cognium Autonomous Loop site-scanner configuration at main over all 214 declared entry pages, zero flows, exploration depth 0, without the optional axe-core cross-check; browser passes ran in the pinned Playwright image (see method.md). |
| axe-core | 4.14.0 | automated | axe-core 4.14.0; independent-engine | not-executed | Not executed in this bundle. Its result for this lane at this corpus revision (`30e5f3ea`) is in 2026-11-29-v0.1.0-latest-browser-served. |
| axe DevTools - Web Accessibility Testing | 4.138.0 | automated-and-guided | axe-core (version not established); derived-surface of axe-core | not-executed | Inventoried but not counted as a second independent engine vote; a future extension run must pin the edition, enabled features and embedded engine version. |
| Pa11y / HTML_CodeSniffer | 10.0.0 | automated | HTML_CodeSniffer 2.6.0; wrapper of HTML_CodeSniffer | not-executed | Not executed in this bundle. Its result for this lane at this corpus revision (`30e5f3ea`) is in 2026-11-29-v0.1.0-latest-browser-served. |
| IBM Equal Access | 4.0.34 | automated | IBM Equal Access Accessibility Checker 4.0.34; independent-engine | not-executed | Not executed in this bundle. Its result for this lane at this corpus revision (`30e5f3ea`) is in 2026-11-29-v0.1.0-latest-browser-served. |
| Lighthouse accessibility | 13.5.0 | automated | axe-core-derived Lighthouse audits 4.14.0; derived-configuration of axe-core | not-executed | Not executed in this bundle. Its result for this lane at this corpus revision (`30e5f3ea`) is in 2026-11-29-v0.1.0-latest-browser-served. |
| Siteimprove Alfa | rules 0.119.0; Puppeteer integration 0.84.2 | automated | Alfa ACT rules rules 0.119.0; Puppeteer integration 0.84.2; independent-engine | not-executed | Not executed in this bundle. Its result for this lane at this corpus revision (`30e5f3ea`) is in 2026-11-29-v0.1.0-latest-browser-served. |
| QualWeb | core 0.9.5; ACT rules 0.8.6; WCAG techniques 0.4.9; best practices 0.7.13 | automated | QualWeb ACT rules, WCAG techniques and best practices core 0.9.5; ACT rules 0.8.6; WCAG techniques 0.4.9; best practices 0.7.13; independent-engine | not-executed | Not executed in this bundle. Its result for this lane at this corpus revision (`30e5f3ea`) is in 2026-11-29-v0.1.0-latest-browser-served. |
| Nu Html Checker | 26.10.12 (0a70d65); image sha256:8f21030474e68e06905cfa801b37376e99c0e37867c653c5b6cd7e2dcaf3f503 | automated | v.Nu HTML, CSS and SVG conformance checker 26.10.12 (0a70d65); independent-engine | not-executed | Not executed in this bundle. Its result for this lane, corpus revision and environment is in 2026-11-02-rerun-v0.1.0-latest-browser-served. |
| Accessibility Insights for Web | 2.49.0 | automated-assisted-and-manual | axe-core 4.11.3; derived-surface of axe-core | not-executed | FastPass automated checks are axe-derived and must not be counted as an independent engine vote. Needs Review, Tab Stops and Assessment remain separate human-guided results. |

axe DevTools is inventoried but was not separately executed because its free automated checks run on axe-core; counting that surface as another independent engine result would duplicate the axe family. Accessibility Insights for Web is protocol-ready but not executed: its FastPass automated checks are axe-derived, while Needs Review, Tab Stops and Assessment require separate human-guided evidence. See [the Accessibility Insights protocol](manual/accessibility-insights-for-web/PROTOCOL.md) and [run plan](manual/accessibility-insights-for-web/run-plan.json).

## Case matrix

Legend: `T` declared target criterion detected; `o` another automated finding only; `.` no automated finding; `E` execution error. A trailing `*` marks a cell or matched-criterion set that differs from Cognium Autonomous Loop 14791ef1.

| Case | Expected | Cognium Autonomous Loop |
|---|---|---:|
| `keyboard-div_button` | known defect | T |
| `keyboard-safe_native_button` | corrected control | . |
| `keyboard-div_text_field` | known defect | T |
| `keyboard-safe_native_text_field` | corrected control | . |
| `keyboard-div_date_fields` | known defect | T |
| `keyboard-safe_native_date_fields` | corrected control | . |
| `keyboard-div_travellers` | known defect | T |
| `keyboard-safe_native_travellers` | corrected control | . |
| `keyboard-div_checkbox` | known defect | T |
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
| `static-ambiguous_link_purpose` | known defect | T |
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
| `delivery-shadow_dom_closed` | known defect | T |
| `delivery-web_component` | known defect | T |
| `delivery-progressive_enhancement` | known defect | T |
| `patterns-disclosure` | known defect | T |
| `patterns-safe_disclosure` | corrected control | . |
| `patterns-accordion` | known defect | T |
| `patterns-safe_accordion` | corrected control | . |
| `patterns-tabs` | known defect | T |
| `patterns-safe_tabs` | corrected control | . |
| `patterns-dialog` | known defect | T |
| `patterns-safe_dialog` | corrected control | . |
| `patterns-combobox` | known defect | T |
| `patterns-safe_combobox` | corrected control | . |
| `patterns-menu` | known defect | T |
| `patterns-safe_menu` | corrected control | . |
| `patterns-switch` | known defect | T |
| `patterns-safe_switch` | corrected control | . |
| `patterns-alert` | known defect | . |
| `patterns-safe_alert` | corrected control | . |
| `patterns-table` | known defect | . |
| `patterns-safe_table` | corrected control | . |
| `patterns-tooltip` | known defect | T* |
| `patterns-safe_tooltip` | corrected control | . |
| `patterns-breadcrumb` | known defect | T |
| `patterns-safe_breadcrumb` | corrected control | . |
| `patterns-slider` | known defect | T* |
| `patterns-safe_slider` | corrected control | . |
| `patterns-listbox` | known defect | T |
| `patterns-safe_listbox` | corrected control | o |
| `patterns-form-errors` | known defect | T |
| `patterns-safe_form-errors` | corrected control | o |
| `patterns-required-fields` | known defect | T |
| `patterns-safe_required-fields` | corrected control | o |
| `patterns-media-captions` | known defect | T |
| `patterns-safe_media-captions` | corrected control | . |
| `color-error_color_only` | known defect | T |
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
| `color-disabled_state` | known defect | . |
| `color-safe_disabled_state` | corrected control | . |
| `color-required_color_only` | known defect | T |
| `color-safe_required_color_only` | corrected control | o |
| `media-video_no_captions` | known defect | T |
| `media-safe_video_no_captions` | corrected control | . |
| `media-safe_captions_present_but_poor` | corrected control | . |
| `media-audio_no_transcript` | known defect | T |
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
| `state-loading` | known defect | T |
| `state-safe_loading` | corrected control | . |
| `state-empty` | known defect | . |
| `state-safe_empty` | corrected control | . |
| `state-invalid` | known defect | T |
| `state-safe_invalid` | corrected control | . |
| `state-corrected` | known defect | . |
| `state-safe_corrected` | corrected control | . |
| `state-submitted` | known defect | T |
| `state-safe_submitted` | corrected control | . |
| `state-error` | known defect | . |
| `state-safe_error` | corrected control | . |
| `state-offline` | known defect | o |
| `state-safe_offline` | corrected control | . |
| `state-permission-denied` | known defect | . |
| `state-safe_permission-denied` | corrected control | . |
| `state-timed-out` | known defect | T* |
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
| `scenario-overlay_focus_trap` | known defect | . |
| `scenario-safe_overlay_focus_trap` | corrected control | . |
| `scenario-async_validation` | known defect | T |
| `scenario-safe_async_validation` | corrected control | . |
| `scenario-infinite_scroll` | known defect | T |
| `scenario-safe_infinite_scroll` | corrected control | . |
| `scenario-data_dashboard` | known defect | T |
| `scenario-safe_data_dashboard` | corrected control | . |
| `scenario-meaningful_sequence` | known defect | T |
| `scenario-safe_meaningful_sequence` | corrected control | . |
| `scenario-live_chat` | known defect | . |
| `scenario-safe_live_chat` | corrected control | . |
| `scenario-text_spacing` | known defect | T |
| `scenario-safe_text_spacing` | corrected control | . |
| `scenario-forced_colors` | corrected control | .* |
| `scenario-safe_forced_colors` | corrected control | . |
| `scenario-orientation_lock` | known defect | T |
| `scenario-safe_orientation_lock` | corrected control | . |
| `scenario-rtl_mixed_language` | known defect | T |
| `scenario-safe_rtl_mixed_language` | corrected control | . |
| `scenario-label_in_name` | known defect | T |
| `scenario-safe_label_in_name` | corrected control | . |
| `scenario-dragging_required` | known defect | T* |
| `scenario-safe_dragging_required` | corrected control | .* |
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
| `scenario-disabled_state` | known defect | .* |
| `scenario-safe_disabled_state` | corrected control | . |
| `scenario-motion_actuation` | known defect | T |
| `scenario-safe_motion_actuation` | corrected control | . |
| `surface-email_table_layout` | known defect | T |
| `surface-safe_email_table_layout` | corrected control | . |
| `surface-email_contrast_darkmode` | known defect | . |
| `surface-safe_email_contrast_darkmode` | corrected control | . |
| `surface-epub_no_metadata` | known defect | . |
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
- One repetition. The week's difference is two single runs. The two intervening scheduled runs named in the notes agree with it case by case except for the changes attributed to the commits named there.
- `scenario-disabled_state` is scored as a miss although the product now routes it to a person. A needs-person review is not a detection on this automated lane, and it is not credited.
- **The detection figure is a floor, not a measurement of the product's ceiling.** This lane runs at exploration depth 0 by design: the published lane stays comparable week to week, and an explored measurement is a separate variant lane (`latest-browser-served-explore-1`, a11y-benchmark#124) that is not scored or quoted here.
- Five of the 107 known-defect cases cannot be passed by any tool, which also makes the figure a floor (`media-alert_by_sound_only`, `state-corrected`, `state-offline`, `scenario-live_chat`, `surface-chatbot_transcript`; cogniumhq/a11y-benchmark#106). This understates every tool scored on this lane.
- `a11y/html@1.10.0` and `tech/html-aria@1.5.1` are workspace versions at `926dc6eb`, not published registry versions; the commit is the pin. The repository is private.
- The case list is still the 2026-10-13 published lane's 214 pages in its order. Cases the corpus added after `469486a4` are not measured here, and the corpus has moved 33 commits past `30e5f3ea`; this lane stays at its pin until a pin change is published side by side with this figure.
- No flows or state drivers were declared: the lane measures loaded entry pages. The inventory probe does not click on this run unless `--bench-run` is passed, and it was not.
- Corrections must publish a new immutable revision and retain this bundle with a supersession link.

See [method.md](method.md), [metrics.json](metrics.json), [comparison.json](comparison.json) and each product’s schema-valid `result.json`.
