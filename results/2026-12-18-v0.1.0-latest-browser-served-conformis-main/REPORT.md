# Accessibility benchmark: Cognium Autonomous Loop at main on the latest browser-served lane

Published run date: 2026-12-18 (America/Los_Angeles).

Classification: **maintainer-authored**. Cognium maintains this corpus and makes Cognium Autonomous Loop, so this bundle is not an independent reproduction.

This is a single-run, finite-corpus detection comparison. It is not WCAG certification, legal advice, a universal product ranking, a performance benchmark or a guarantee about production websites.

This bundle runs Cognium Autonomous Loop at `main` (`6b5c781a`) on the same 214-case list, in the same order, as `2026-12-13-v0.1.0-latest-browser-served-conformis-main`, at the **same corpus revision `30e5f3ea`**. The headline figure is **82/107 known defects target-detected, 114/183 declared criteria matched, 107/107 corrected controls target-clean, zero errors, at corpus revision `30e5f3ea`, lane `latest-browser-served` at exploration depth 1 with journey subjects**. The lane's method changed between the baseline and this run (a11y-benchmark#150, #151): it now explores one level of state after each page loads, and each of its 18 journey cases is also scanned as its own subject and credited with what that subject found. The baseline was scanned at depth 0 without journey subjects, so this comparison is **not like for like**. Of the +6 known-defect cases against the baseline's 76/107, +7 come from the method (+4 from exploration, +3 from the journey subjects) and −1 from the product (`patterns-tooltip`, lost to a deliberate change to one control). Read the change as mostly method, not product. No other product was run.

## Identity and scope

- Corpus: `cogniumhq/a11y-benchmark@v0.1.0` (`30e5f3eaaa59ad4ecf3011b7fb397e233c26a878`).
- Corpus manifest: `sha256:6ec8c1b092945c9b86c586f338019eed3bf63a6e6ba983a75ed05cc7e5ca8c84`.
- Runner: `cogniumhq/a11y-benchmark` `comparison/` at `85b395158537b928107fb0c886b978edf4a31dff` ([review PR](https://github.com/cogniumhq/a11y-benchmark/pull/151)). Package lock SHA-256: `sha256:f5ccf82768fc24e7a232bc44363d2e573868091833b0a71189dcdb06f780a533`.
- Cognium Autonomous Loop run source: private repository at commit `6b5c781a31b0258a5e3977ffbaeed4e676ac724d`. This is `main` as the 2026-12-18 run found it (`6b5c781a`), 366 commits after the baseline bundle's revision `926dc6eb`. `main` has advanced since; this bundle measures the commit the run measured, not the tip at publication.
- Baseline: [`2026-12-13-v0.1.0-latest-browser-served-conformis-main`](../2026-12-13-v0.1.0-latest-browser-served-conformis-main/REPORT.md).
- Executed automated lane: 214/397 corpus cases (183 not executed), the baseline's case list in its order.
- Human and assistive-technology protocols executed: 0/8.

The unexecuted cases and protocols are neither passes nor failures.

## Comparison with Cognium Autonomous Loop 926dc6eb

Each row compares a product in this run with its column in `2026-12-13-v0.1.0-latest-browser-served-conformis-main` (Cognium Autonomous Loop 926dc6eb), case by case. A case differs when its cell (`T`, `o`, `.`, `E`) or its matched declared criteria differ.

| Tool | Known-defect cases target-detected (Cognium Autonomous Loop 926dc6eb → this run) | Declared criteria matched | Corrected controls target-clean | Errors | Cases that differ |
|---|---:|---:|---:|---:|---:|
| Cognium Autonomous Loop | 76/107 (71%) → 82/107 (77%) | 107/183 (58%) → 114/183 (62%) | 107/107 (100%) → 107/107 (100%) | 0 → 0 | 15 |

**Same corpus pin and case list, different method.** The baseline and this run were both scored at `30e5f3ea` with manifest `sha256:6ec8c1b0…`, over the same 214 cases, so the two columns share their denominators (107 known defects, 183 declared criteria, 107 corrected controls). They do not share a method: the baseline scanned the 214 entry pages at exploration depth 0; this run scanned them at depth 1 and also scanned each journey case as its own subject over its declared steps pages. A journey case is one of the 214 whichever scan reports it, so no case was added. Seven known-defect cases are gained, all through the method: four through exploration (`scenario-keyboard_trap` 2.1.2, `scenario-overlay_focus_trap` 2.4.3, `scenario-change_on_input` 3.2.2, `color-selection_color_only` 1.4.1) and three through the journey subjects (`journey-booking-broken` 3.2.3; `journey-consistent-help-broken` 3.2.3, 3.2.4 and 3.2.6; `journey-navigate-broken` 2.4.5). One is lost to the product (`patterns-tooltip`), and `patterns-slider` stays detected but loses 4.1.2, both by the same change. Six further cases differ only by findings on criteria they do not declare (`.` to `o`), which score nothing: two known defects (`journey-destructive-broken`, `journey-checkout-broken`) and four corrected controls (`journey-booking-correct`, `journey-consistent-help-correct`, `journey-consent-correct`, `scenario-safe_keyboard_trap`), disclosed under `underOther` below. No corrected control stopped being target-clean and no false positive appeared. The figure is still a **floor**; see the limits.

### Cognium Autonomous Loop: cases that differ

| Case | Expected | Declared criteria | Cognium Autonomous Loop 926dc6eb | This run |
|---|---|---|---|---|
| `patterns-tooltip` | known defect | 4.1.2, 1.4.13 | T (4.1.2) | . (none) |
| `patterns-slider` | known defect | 4.1.2, 2.1.1 | T (4.1.2, 2.1.1) | T (2.1.1) |
| `color-selection_color_only` | known defect | 1.4.1, 4.1.2 | . (none) | T (1.4.1) |
| `journey-booking-broken` | known defect | 3.2.3, 3.3.4, 3.3.7, 2.4.3 | . (none) | T (3.2.3) |
| `journey-booking-correct` | corrected control | 3.2.3, 3.3.4, 3.3.7, 2.4.3 | . (none) | o (none) |
| `journey-consistent-help-broken` | known defect | 3.2.6, 3.2.3, 3.2.4 | . (none) | T (3.2.6, 3.2.3, 3.2.4) |
| `journey-consistent-help-correct` | corrected control | 3.2.6, 3.2.3, 3.2.4 | . (none) | o (none) |
| `journey-destructive-broken` | known defect | 3.3.4, 4.1.3, 2.4.3 | . (none) | o (none) |
| `journey-consent-correct` | corrected control | 2.1.1, 2.4.3, 1.3.1 | . (none) | o (none) |
| `journey-navigate-broken` | known defect | 2.4.5, 3.2.4 | . (none) | T (2.4.5) |
| `journey-checkout-broken` | known defect | 3.3.4, 3.3.7, 2.4.5, 3.2.3 | . (none) | o (none) |
| `scenario-keyboard_trap` | known defect | 2.1.2 | . (none) | T (2.1.2) |
| `scenario-safe_keyboard_trap` | corrected control | 2.1.2 | . (none) | o (none) |
| `scenario-overlay_focus_trap` | known defect | 2.4.3 | . (none) | T (2.4.3) |
| `scenario-change_on_input` | known defect | 3.2.2 | . (none) | T (3.2.2) |

**Four known-defect cases gained through exploration.** Each finding is anchored to a state the page opens when one of its controls is used (`<page>#s:<state>`), which a depth-0 scan never evaluates: `scenario-keyboard_trap` (2.1.2, `AX-08/2.1.2`), `scenario-overlay_focus_trap` (2.4.3, `AX-08/2.4.3-layer-entry`), `scenario-change_on_input` (3.2.2, `AX-09/3.2.2`) and `color-selection_color_only` (1.4.1, `AX-38/1.4.1-state`). The pages and the corpus did not change; these are the method's.

**Three known-defect cases gained through the journey subjects.** A journey's defect lives in the relationship between its steps pages, which the one-site scan cannot attribute to the case. Scanned as their own subjects, `journey-booking-broken` is credited 3.2.3 (`AX-29/3.2.3`), `journey-consistent-help-broken` 3.2.3, 3.2.4 and 3.2.6 (`AX-29/3.2.3`, `AX-29/3.2.4`, `AX-21/3.2.6`) and `journey-navigate-broken` 2.4.5 (`AX-29/2.4.5`). `journey-checkout-broken` is **not** credited: see the limits.

**One known-defect case lost, `patterns-tooltip`** (declares 4.1.2 and 1.4.13). On the baseline `AX-40/4.1.2-role-static` matched 4.1.2; here nothing matches. The page is a `div` with a `title` and its own pointer cursor, and no handler in its markup. Until this change the static half of the role check counted an element's own `cursor: pointer` as evidence that it is a component; it no longer does (`AX-40/4.1.2-role-static` 0.3.0, internal issue #2517). A pointer cursor alone does not make an element a control, and the old trigger reported 4.1.2 on elements that are not. The change was deliberate and accepted with this cost measured in advance. On this lane the case is a miss, and this bundle counts it as one; exploration does not recover it. The page carries no finding at all in this run: since `AX-10/2.1.1-inventory-static` 0.3.0 (internal issue #2752) a cursor-only 2.1.1 finding counts only where no browser looked at the page, so the undeclared 2.1.1 the baseline also reported is gone too. The case's own assertions are questioned upstream (cogniumhq/a11y-benchmark#149).

**One already-detected case loses a second criterion, `patterns-slider`** (declares 4.1.2 and 2.1.1): a `div` with `draggable="true"` and no role. It is still detected under 2.1.1, now by `AX-10/2.1.1` alone; 4.1.2 came from the same cursor trigger and goes with it. `draggable="true"` is not taken as 4.1.2 evidence either: from markup alone a drag source that is a component cannot be told from a draggable card (internal issue #289).

**Fourteen corrected controls carry a finding on a criterion they do not declare (`underOther`), up from ten in the baseline, and that count appears nowhere in the figures above.** `Corrected controls target-clean` asks only whether a control was reported for a criterion listed in its own `must_not_report`, so a finding on any other criterion leaves 107/107 untouched. The baseline's ten are unchanged: `patterns-safe_listbox` (3.3.2, `AX-05/3.3.2`); `patterns-safe_form-errors`, `patterns-safe_required-fields`, `color-safe_error_color_only`, `color-safe_required_color_only` and `journey-session-correct` (1.3.5, `AX-14/1.3.5-missing`); and `flash-safe_flash_10hz_large_area`, `flash-safe_red_flash`, `flash-three_flashes_exactly` and `flash-safe_three_flashes_exactly` (1.3.3, `AX-41/1.3.3`). The four new ones all come from the method: `journey-booking-correct` (1.3.5, `AX-14/1.3.5-missing`, on its journey subject); `journey-consistent-help-correct` (2.4.5, `AX-29/2.4.5`, on its journey subject); `journey-consent-correct` (2.4.5, `AX-29/2.4.5`, on its journey subject, and 4.1.3, `AX-09/4.1.3`, in an explored state); and `scenario-safe_keyboard_trap` (2.4.3, `AX-08/2.4.3-submit-order`, in an explored state). The trend across published main-lane bundles is 9 (2026-11-09), 10 (2026-11-24), 11 (2026-11-29), 10 (2026-12-13), 14 (this run, the first at depth 1 with journey subjects). None of them is a false positive by assertion and none has been adjudicated. This is a disclosure, not a rescoring.

## Corrected controls: target-clean rate

The lane has 107 corrected controls. A control is target-clean when the tool reported none of the criteria the control declares in `must_not_report`. Target-clean is not a pass and not conformance: a tool with no rule for a criterion is target-clean on it by silence. A control that is not target-clean is a finding the corpus says should not be there.

| Tool | Corrected controls target-clean | Controls with a declared-criterion finding |
|---|---:|---|
| Cognium Autonomous Loop | 107/107 (100%) | none |

## This run

| Tool | Known-defect cases target-detected | Declared criteria matched | Corrected controls target-clean | Completed | Errors |
|---|---:|---:|---:|---:|---:|
| Cognium Autonomous Loop | 82/107 (77%) | 114/183 (62%) | 107/107 (100%) | 214/214 | 0 |

### Reference scorer

The reference scorer of this run's corpus revision (`check/score.mjs` at `30e5f3ea`, policy `cognium-a11y-scoring/1.1.0`, `--strict`) applied to this bundle's `result.json`; it also counts 82 executions observed, matching 82/107. The same scorer at the same revision and policy applied to the baseline bundle's `result.json` gives 107/262 (40.8%), 107/183 (58.5%) and 0/278 (0.0%), as that bundle published. The corpus revision and policy are the same, so the rows are scored alike; the method that produced them is not (see above).

| Tool | True-positive recall (whole corpus) | Of attempted | Corrected-control false-positive assertions |
|---|---:|---:|---:|
| Cognium Autonomous Loop | 114/262 (43.5%) | 114/183 (62.3%) | 0/278 (0.0%) |

## Execution environment

| Tool | OS | Runtime | Browser | Viewport | Run window (UTC) |
|---|---|---|---|---|---|
| Cognium Autonomous Loop | linux/x64 | Cognium Autonomous Loop browser driver 0.34.6; static-html driver 0.4.20 | Chromium 149.0.7827.55 | 1280×900 | 2026-12-19T01:17:22.487Z – 2026-12-19T02:09:49.487Z |

Differences from the Cognium Autonomous Loop 926dc6eb environment:

- None in the corpus: the revision (`30e5f3ea`), manifest, 214-case list and order are the baseline's.
- The method: the one-site scan ran with `--explore` (state exploration depth 1, recorded by the report itself as `explore: 1`), and the 18 journey cases were each scanned again as their own subject over their declared steps pages, at depth 0 and without flows. The baseline did neither. `comparison.json` records both (`tools.cognium.source.explore`, `tools.cognium.source.journey_pages`).
- Cognium Autonomous Loop at `6b5c781a` uses browser driver 0.34.6 and static-html driver 0.4.20 (0.34.4 and 0.4.18 at `926dc6eb`), and packs `a11y/html@1.11.0` and `tech/html-aria@1.5.1` (`1.10.0` and `1.5.1` at `926dc6eb`). The pack version is a release label and the commit is the pin.
- The comparison runner is `comparison/` at `85b39515`, the revision the workflow now pins, where the baseline used `e02d82ee`. a11y-benchmark#150 makes the lane scan at depth 1 and #151 credits journey cases from their own subjects; #133, also in between, labels why each standing miss was missed and changes no score.
- The scan ran unattended as a manual dispatch of the nightly `a11y-bench` workflow on `main` (cogniumhq/conformis run 50423170121) on a self-hosted Linux x86_64 runner, in the same pinned Playwright image and with the same Chromium 149.0.7827.55 and 1280x900 viewport as the baseline. The one-site scan took about 55 minutes (2026-12-19 01:17–02:10 UTC) and the journey subjects about 7 (02:10–02:17 UTC); the run window in the table above is the one-site scan's. The baseline was a scheduled run of the same workflow.
- The comparison snapshot in this bundle was assembled afterwards from that run's artifact, on linux/x64 in `mcr.microsoft.com/playwright:v1.61.1-noble`. That step re-reads and re-scores the sanitized export; it performs no measurement. `comparison.json`'s top-level `environment` block records that assembly host, while the measurement environment is `tools.cognium.source.environment`.
- This scan did not pass `--bench-run` or `--axe-cross-check`.

## Tool lineage

| Tool | Version/build | Engine family | Independence | Interface |
|---|---|---|---|---|
| Cognium Autonomous Loop | git:6b5c781a31b0258a5e3977ffbaeed4e676ac724d; a11y/html@1.11.0 + tech/html-aria@1.5.1 | Conformis a11y/html and tech/html-aria | independent-engine | site scan with subject-declared entry pages |

## Product surface inventory

| Product surface | Version | Lane | Engine lineage | Status in this bundle | Metric treatment |
|---|---|---|---|---|---|
| Cognium Autonomous Loop | git:6b5c781a31b0258a5e3977ffbaeed4e676ac724d; a11y/html@1.11.0 + tech/html-aria@1.5.1 | automated | Cognium Autonomous Loop a11y/html and tech/html-aria a11y/html@1.11.0 + tech/html-aria@1.5.1; independent-engine | executed | Measured as the Cognium Autonomous Loop site-scanner configuration at main over all 214 declared entry pages at exploration depth 1, with each of the 18 journey cases also scanned as its own subject over its declared steps pages at depth 0, zero flows, without the optional axe-core cross-check; browser passes ran in the pinned Playwright image (see method.md). |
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

Legend: `T` declared target criterion detected; `o` another automated finding only; `.` no automated finding; `E` execution error. A trailing `*` marks a cell or matched-criterion set that differs from Cognium Autonomous Loop 926dc6eb.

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
| `patterns-tooltip` | known defect | .* |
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
| `color-selection_color_only` | known defect | T* |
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
| `state-timed-out` | known defect | T |
| `state-safe_timed-out` | corrected control | . |
| `state-busy` | known defect | . |
| `state-safe_busy` | corrected control | . |
| `journey-booking-broken` | known defect | T* |
| `journey-booking-correct` | corrected control | o* |
| `journey-signin-broken` | known defect | T |
| `journey-signin-correct` | corrected control | . |
| `journey-consistent-help-broken` | known defect | T* |
| `journey-consistent-help-correct` | corrected control | o* |
| `journey-destructive-broken` | known defect | o* |
| `journey-destructive-correct` | corrected control | . |
| `journey-consent-broken` | known defect | T |
| `journey-consent-correct` | corrected control | o* |
| `journey-navigate-broken` | known defect | T* |
| `journey-navigate-correct` | corrected control | . |
| `journey-signup-broken` | known defect | o |
| `journey-signup-correct` | corrected control | . |
| `journey-checkout-broken` | known defect | o* |
| `journey-checkout-correct` | corrected control | . |
| `journey-session-broken` | known defect | o |
| `journey-session-correct` | corrected control | o |
| `scenario-keyboard_trap` | known defect | T* |
| `scenario-safe_keyboard_trap` | corrected control | o* |
| `scenario-overlay_focus_trap` | known defect | T* |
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
| `scenario-forced_colors` | corrected control | . |
| `scenario-safe_forced_colors` | corrected control | . |
| `scenario-orientation_lock` | known defect | T |
| `scenario-safe_orientation_lock` | corrected control | . |
| `scenario-rtl_mixed_language` | known defect | T |
| `scenario-safe_rtl_mixed_language` | corrected control | . |
| `scenario-label_in_name` | known defect | T |
| `scenario-safe_label_in_name` | corrected control | . |
| `scenario-dragging_required` | known defect | T |
| `scenario-safe_dragging_required` | corrected control | . |
| `scenario-touch_targets` | known defect | T |
| `scenario-safe_touch_targets` | corrected control | . |
| `scenario-pointer_cancellation` | known defect | T |
| `scenario-safe_pointer_cancellation` | corrected control | . |
| `scenario-change_on_focus` | known defect | T |
| `scenario-safe_change_on_focus` | corrected control | . |
| `scenario-change_on_input` | known defect | T* |
| `scenario-safe_change_on_input` | corrected control | . |
| `scenario-error_suggestion` | known defect | . |
| `scenario-safe_error_suggestion` | corrected control | . |
| `scenario-disabled_state` | known defect | . |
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
- **This run is not like for like with the baseline.** The lane's method changed between the two bundles: it now explores one level of state (depth 1), and journey cases are credited from their own subjects (a11y-benchmark#150, #151). The corpus revision, manifest, 107-case denominator and case list are unchanged. The +6 against the 2026-12-13 bundle splits as +4 from exploration (`scenario-keyboard_trap`, `scenario-overlay_focus_trap`, `scenario-change_on_input`, `color-selection_color_only`), +3 from the journey subjects (booking, consistent-help, navigate) and −1 from a product change (`patterns-tooltip`, below). Read the change as mostly method, not product.
- **`journey-checkout-broken` is not credited.** Its only possible credit is 2.4.5, from `AX-29/2.4.5` on its own subject. Before `AX-29/2.4.5` 0.5.0 that control took a page as a step in a process only if it printed "Step N of M"; the corrected checkout prints it and the broken one does not, so the control told the two halves apart by that label alone, though they have the same navigation and forms. Under 2.4.5's exception for a step in a process neither half should be judged. 0.5.0 also recognises unmarked steps by their forms (internal issue #2755), and neither half is reported now. The corpus assertion itself is questioned upstream (cogniumhq/a11y-benchmark#152). A run of this lane earlier the same evening, at `bfe23b5a` before that change, read 83/107 and 115/183 with checkout credited on 2.4.5; we regard that credit as unsound, and that run is not published.
- **2.4.5 also fires where no case declares it.** In the journey subjects `AX-29/2.4.5` reports on 6 of the 18 subjects; 5 of them do not declare 2.4.5, and 2 of those are corrected twins (`journey-consistent-help-correct`, `journey-consent-correct`). Before 0.5.0 it was 12 and 5. None of these counts against the figures, because the twins do not list 2.4.5 in `must_not_report`. They are disclosed in `underOther` (14 corrected controls, up from 10). Read "corrected controls target-clean 107/107" with that in mind.
- **Two cases are scored as misses because of a deliberate product change** (internal issue #2517): `patterns-tooltip` loses its 4.1.2 detection, and `patterns-slider` keeps 2.1.1 but loses 4.1.2. The tooltip case's assertions are themselves questioned upstream (cogniumhq/a11y-benchmark#149: 1.4.13 does not apply to a native `title` tooltip). Since internal issue #2752 the tooltip page no longer carries an undeclared 2.1.1 either; it carries no finding at all in this run.
- **One repetition.** The exploration and journey gains were also seen in two unpublished single runs: the pre-change run of this lane named above (83/107, same corpus), and a run of the depth-1 variant lane without journey subjects on 2026-12-17 at `7612d077`, which read 79/107 with the same four exploration gains and the same two losses.
- **The figure is still a floor.** Five known-defect cases cannot be passed by any tool (`media-alert_by_sound_only`, `state-corrected`, `state-offline`, `scenario-live_chat`, `surface-chatbot_transcript`; cogniumhq/a11y-benchmark#106). Journey subjects are scanned at depth 0 and without flows; only their declared steps pages are entry points. Depth 2 was not run for this bundle.
- **Journey rows are the union of two scans**: the one-site scan and the case's own subject. A corrected twin is clean only if neither scan reports a `must_not_report` criterion. A deviation seen by both scans appears twice in `automated_findings`, which affects no score. The journey subjects were scanned live from the corpus server rather than from a capture, so unlike the one-site scan they cannot be replayed; their report digests are recorded.
- `a11y/html@1.11.0` and `tech/html-aria@1.5.1` are workspace versions at `6b5c781a`, not published registry versions; the commit is the pin. A control can change without a pack version change: the pre-change run at `bfe23b5a` reports the same pack versions, before `AX-29/2.4.5` 0.5.0. The repository is private.
- The case list is still the 2026-10-13 published lane's 214 pages in its order; the journey subjects re-scan 18 of them and add none. The corpus has moved 45 commits past `30e5f3ea`, including a11y-benchmark#146, which drops checkout's 3.2.3 assertion. This lane stays at its pin until a pin change is published side by side with this figure.
- Corrections must publish a new immutable revision and retain this bundle with a supersession link.

See [method.md](method.md), [metrics.json](metrics.json), [comparison.json](comparison.json) and each product’s schema-valid `result.json`.
