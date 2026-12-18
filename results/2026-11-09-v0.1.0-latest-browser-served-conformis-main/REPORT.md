# Accessibility benchmark: Cognium Autonomous Loop at main on the latest browser-served lane

Published run date: 2026-11-09 (America/Los_Angeles).

Classification: **maintainer-authored**. Cognium maintains this corpus and makes Cognium Autonomous Loop, so this bundle is not an independent reproduction.

This is a single-run, finite-corpus detection comparison. It is not WCAG certification, legal advice, a universal product ranking, a performance benchmark or a guarantee about production websites.

This bundle runs Cognium Autonomous Loop at `main` (`d4eb53a`) on the same 214 pages, corpus revision and subject declaration as `2026-11-02-rerun-v0.1.0-latest-browser-served-conformis-main`. The product revision, pack versions, browser build and container execution differ from that run; those differences are listed under the environment. No other product was run. The same evening's re-run of the six direct tools matched the 2026-11-02 six-tool columns on every case and is not republished.

## Identity and scope

- Corpus: `cogniumhq/a11y-benchmark@v0.1.0` (`469486a4811c5055de9d2524ede1ca520c2774c8`).
- Corpus manifest: `sha256:a4e01bcd1281bfb1c1951657a815ad2da053e5e233c1d937dd7ed7227c03c9f0`.
- Runner: `cogniumhq/a11y-benchmark` `comparison/` at `affcf7a4076504b1ed48ad7d71a52fb898ed5193` ([review PR](https://github.com/cogniumhq/a11y-benchmark/pull/82)). Package lock SHA-256: `sha256:f5ccf82768fc24e7a232bc44363d2e573868091833b0a71189dcdb06f780a533`.
- Cognium Autonomous Loop run source: private repository at commit `d4eb53a29a9dcb526b84a2103d08f4daa31d1bbe`. This is `main` on 2026-11-09 (`d4eb53a`), 217 commits after the 2026-11-02 run's revision `7fa92329`.
- Baseline: [`2026-11-02-rerun-v0.1.0-latest-browser-served-conformis-main`](../2026-11-02-rerun-v0.1.0-latest-browser-served-conformis-main/REPORT.md).
- Executed automated lane: 214/270 corpus cases (56 not executed), the baseline's case list in its order.
- Human and assistive-technology protocols executed: 0/8.

The unexecuted cases and protocols are neither passes nor failures.

## Comparison with Cognium Autonomous Loop 7fa92329

Each row compares a product in this run with its column in `2026-11-02-rerun-v0.1.0-latest-browser-served-conformis-main` (Cognium Autonomous Loop 7fa92329), case by case. A case differs when its cell (`T`, `o`, `.`, `E`) or its matched declared criteria differ.

| Tool | Known-defect cases target-detected (Cognium Autonomous Loop 7fa92329 → this run) | Declared criteria matched | Corrected controls target-clean | Errors | Cases that differ |
|---|---:|---:|---:|---:|---:|
| Cognium Autonomous Loop | 57/110 (52%) → 63/110 (57%) | 84/189 (44%) → 82/189 (43%) | 104/104 (100%) → 104/104 (100%) | 0 → 0 | 26 |

Six more known-defect cases are detected and two fewer declared criteria match. Every corrected control stayed target-clean. `AX-05/4.1.2` no longer fires: nine pages stay detected on 2.1.1, and `patterns-accordion` loses its only declared match.

### Cognium Autonomous Loop: cases that differ

| Case | Expected | Declared criteria | Cognium Autonomous Loop 7fa92329 | This run |
|---|---|---|---|---|
| `keyboard-div_button` | known defect | 2.1.1, 4.1.2 | T (2.1.1, 4.1.2) | T (2.1.1) |
| `keyboard-div_text_field` | known defect | 2.1.1, 1.3.1, 4.1.2 | T (2.1.1, 4.1.2) | T (2.1.1) |
| `keyboard-div_checkbox` | known defect | 2.1.1, 4.1.2 | T (2.1.1, 4.1.2) | T (2.1.1) |
| `static-input_purpose_missing` | known defect | 1.3.5 | . (none) | T (1.3.5) |
| `patterns-disclosure` | known defect | 4.1.2, 2.1.1 | T (4.1.2, 2.1.1) | T (2.1.1) |
| `patterns-accordion` | known defect | 4.1.2, 1.3.1 | T (4.1.2) | o (none) |
| `patterns-dialog` | known defect | 4.1.2, 2.1.1, 2.4.3 | T (4.1.2, 2.1.1) | T (2.1.1) |
| `patterns-combobox` | known defect | 4.1.2, 2.1.1 | T (4.1.2, 2.1.1) | T (2.1.1) |
| `patterns-menu` | known defect | 4.1.2, 2.1.1 | T (4.1.2, 2.1.1) | T (2.1.1) |
| `patterns-switch` | known defect | 4.1.2, 2.1.1 | T (4.1.2, 2.1.1) | T (2.1.1) |
| `patterns-breadcrumb` | known defect | 1.3.1, 4.1.2 | . (none) | T (1.3.1) |
| `patterns-listbox` | known defect | 4.1.2, 2.1.1 | T (4.1.2, 2.1.1) | T (2.1.1) |
| `patterns-form-errors` | known defect | 3.3.1, 3.3.2, 4.1.2 | . (none) | o (none) |
| `patterns-safe_form-errors` | corrected control | 3.3.1, 3.3.2, 4.1.2 | . (none) | o (none) |
| `patterns-safe_required-fields` | corrected control | 3.3.2, 1.3.1 | . (none) | o (none) |
| `patterns-media-captions` | known defect | 1.2.2, 1.2.3 | . (none) | T (1.2.2, 1.2.3) |
| `color-error_color_only` | known defect | 1.4.1, 3.3.1 | . (none) | o (none) |
| `color-safe_error_color_only` | corrected control | 1.4.1, 3.3.1 | . (none) | o (none) |
| `color-safe_required_color_only` | corrected control | 1.4.1, 3.3.2 | . (none) | o (none) |
| `media-video_no_captions` | known defect | 1.2.2 | . (none) | T (1.2.2) |
| `journey-signin-broken` | known defect | 3.3.8, 3.3.1, 2.1.1 | . (none) | T (3.3.8) |
| `journey-signup-broken` | known defect | 3.3.7, 3.3.4, 3.3.1 | . (none) | o (none) |
| `journey-session-broken` | known defect | 2.2.1, 2.2.6, 3.3.7 | . (none) | o (none) |
| `journey-session-correct` | corrected control | 2.2.1, 2.2.6, 3.3.7 | . (none) | o (none) |
| `scenario-dragging_required` | known defect | 2.5.7, 2.5.1 | o (none) | T (2.5.7) |
| `scenario-pointer_cancellation` | known defect | 2.5.2 | . (none) | T (2.5.2) |

Seven known-defect cases gain a declared criterion: `static-input_purpose_missing` (1.3.5, `AX-14/1.3.5-missing`), `patterns-breadcrumb` (1.3.1, `AX-06/1.3.1-breadcrumb`), `patterns-media-captions` (1.2.2 and 1.2.3, `AX-13`), `media-video_no_captions` (1.2.2, `AX-13/1.2.2`), `journey-signin-broken` (3.3.8, `AX-20/3.3.8`), `scenario-dragging_required` (2.5.7, `AX-23/2.5.7`) and `scenario-pointer_cancellation` (2.5.2, `AX-28/2.5.2`). Nine pages lose 4.1.2 (`AX-05/4.1.2`) and remain detected on 2.1.1: the div button, text field and checkbox, and the disclosure, dialog, combobox, menu, switch and listbox. `patterns-accordion` goes from a 4.1.2 detection to an undeclared finding. Several other cells move from no finding to an undeclared finding; none of those is a declared criterion of a corrected control.

## Corrected controls: target-clean rate

The lane has 104 corrected controls. A control is target-clean when the tool reported none of the criteria the control declares in `must_not_report`. Target-clean is not a pass and not conformance: a tool with no rule for a criterion is target-clean on it by silence. A control that is not target-clean is a finding the corpus says should not be there.

| Tool | Corrected controls target-clean | Controls with a declared-criterion finding |
|---|---:|---|
| Cognium Autonomous Loop | 104/104 (100%) | none |

## This run

| Tool | Known-defect cases target-detected | Declared criteria matched | Corrected controls target-clean | Completed | Errors |
|---|---:|---:|---:|---:|---:|
| Cognium Autonomous Loop | 63/110 (57%) | 82/189 (43%) | 104/104 (100%) | 214/214 | 0 |

### Reference scorer

The reference scorer of the pinned corpus revision (`check/score.mjs` at `469486a4`, policy `cognium-a11y-scoring/1.0.0`, `--strict`) applied to this bundle's `result.json`. For `7fa92329` it gives 84/207 (40.6%), 84/189 (44.4%) and 0/192.

| Tool | True-positive recall (whole corpus) | Of attempted | Corrected-control false-positive assertions |
|---|---:|---:|---:|
| Cognium Autonomous Loop | 82/207 (39.6%) | 82/189 (43.4%) | 0/192 (0.0%) |

## Execution environment

| Tool | OS | Runtime | Browser | Viewport | Run window (UTC) |
|---|---|---|---|---|---|
| Cognium Autonomous Loop | linux/x64 | Cognium Autonomous Loop browser driver 0.28.1; static-html driver 0.4.1 | Chromium 149.0.7827.55 | 1280×900 | 2026-11-10T05:42:53.403Z – 2026-11-10T06:27:22.729Z |

Differences from the Cognium Autonomous Loop 7fa92329 environment:

- Linux x86_64 on the same class of host, with Chromium 149.0.7827.55 (Playwright 1.61.1) instead of Chromium 153.0.8010.12.
- Browser passes ran in `mcr.microsoft.com/playwright:v1.61.1-noble@sha256:5b8f294aff9041b7191c34a4bab3ac270157a28774d4b0660e9743297b697e48`. The 2026-11-02 main run used a local stand-in for docker and the host fonts. This run's recorded fonts are the image fonts (WenQuanYi Zen Hei and Liberation Sans).
- The corpus server listened on 0.0.0.0:4173 so the container could reach it as host.docker.internal. The subject origin stayed http://127.0.0.1:4173.
- Cognium Autonomous Loop at `d4eb53a` uses browser driver 0.28.1 and static-html driver 0.4.1 (0.26.1 and 0.3.0 at `7fa92329`), and packs `a11y/html@1.8.0` and `tech/html-aria@1.4.0`.
- This scan ran alone, after the six direct tools had finished. It did not pass `--explore`, `--bench-run` or `--axe-cross-check`.

## Tool lineage

| Tool | Version/build | Engine family | Independence | Interface |
|---|---|---|---|---|
| Cognium Autonomous Loop | git:d4eb53a29a9dcb526b84a2103d08f4daa31d1bbe; a11y/html@1.8.0 + tech/html-aria@1.4.0 | Cognium Autonomous Loop a11y/html and tech/html-aria | independent-engine | site scan with subject-declared entry pages |

## Product surface inventory

| Product surface | Version | Lane | Engine lineage | Status in this bundle | Metric treatment |
|---|---|---|---|---|---|
| Cognium Autonomous Loop | git:d4eb53a29a9dcb526b84a2103d08f4daa31d1bbe; a11y/html@1.8.0 + tech/html-aria@1.4.0 | automated | Cognium Autonomous Loop a11y/html and tech/html-aria a11y/html@1.8.0 + tech/html-aria@1.4.0; independent-engine | executed | Measured as the Cognium Autonomous Loop site-scanner configuration at main over all 214 declared entry pages, zero flows, without the optional axe-core cross-check; browser passes ran in the pinned Playwright image (see method.md). |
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

Legend: `T` declared target criterion detected; `o` another automated finding only; `.` no automated finding; `E` execution error. A trailing `*` marks a cell or matched-criterion set that differs from Cognium Autonomous Loop 7fa92329.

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
| `static-input_purpose_missing` | known defect | T* |
| `static-safe_input_purpose` | corrected control | . |
| `static-route_field_relationship` | known defect | T |
| `static-safe_route_field_relationship` | corrected control | . |
| `static-ambiguous_link_purpose` | known defect | . |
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
| `delivery-shadow_dom_closed` | known defect | . |
| `delivery-web_component` | known defect | T |
| `delivery-progressive_enhancement` | known defect | T |
| `patterns-disclosure` | known defect | T* |
| `patterns-safe_disclosure` | corrected control | . |
| `patterns-accordion` | known defect | o* |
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
| `patterns-breadcrumb` | known defect | T* |
| `patterns-safe_breadcrumb` | corrected control | . |
| `patterns-slider` | known defect | T |
| `patterns-safe_slider` | corrected control | . |
| `patterns-listbox` | known defect | T* |
| `patterns-safe_listbox` | corrected control | o |
| `patterns-form-errors` | known defect | o* |
| `patterns-safe_form-errors` | corrected control | o* |
| `patterns-required-fields` | known defect | T |
| `patterns-safe_required-fields` | corrected control | o* |
| `patterns-media-captions` | known defect | T* |
| `patterns-safe_media-captions` | corrected control | . |
| `color-error_color_only` | known defect | o* |
| `color-safe_error_color_only` | corrected control | o* |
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
| `color-disabled_state` | known defect | o |
| `color-safe_disabled_state` | corrected control | . |
| `color-required_color_only` | known defect | T |
| `color-safe_required_color_only` | corrected control | o* |
| `media-video_no_captions` | known defect | T* |
| `media-safe_video_no_captions` | corrected control | . |
| `media-safe_captions_present_but_poor` | corrected control | . |
| `media-audio_no_transcript` | known defect | . |
| `media-safe_audio_no_transcript` | corrected control | . |
| `media-safe_video_no_audio_description` | corrected control | . |
| `media-live_no_captions` | known defect | . |
| `media-safe_live_no_captions` | corrected control | . |
| `media-alert_by_sound_only` | known defect | . |
| `media-safe_alert_by_sound_only` | corrected control | . |
| `media-autoplay_no_control` | known defect | T |
| `media-safe_autoplay_no_control` | corrected control | . |
| `media-captions_unlabelled_track` | known defect | . |
| `media-safe_captions_unlabelled_track` | corrected control | . |
| `state-loading` | known defect | . |
| `state-safe_loading` | corrected control | . |
| `state-empty` | known defect | . |
| `state-safe_empty` | corrected control | . |
| `state-invalid` | known defect | . |
| `state-safe_invalid` | corrected control | . |
| `state-corrected` | known defect | . |
| `state-safe_corrected` | corrected control | . |
| `state-submitted` | known defect | . |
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
| `journey-signin-broken` | known defect | T* |
| `journey-signin-correct` | corrected control | . |
| `journey-consistent-help-broken` | known defect | . |
| `journey-consistent-help-correct` | corrected control | . |
| `journey-destructive-broken` | known defect | . |
| `journey-destructive-correct` | corrected control | . |
| `journey-consent-broken` | known defect | T |
| `journey-consent-correct` | corrected control | . |
| `journey-navigate-broken` | known defect | . |
| `journey-navigate-correct` | corrected control | . |
| `journey-signup-broken` | known defect | o* |
| `journey-signup-correct` | corrected control | . |
| `journey-checkout-broken` | known defect | . |
| `journey-checkout-correct` | corrected control | . |
| `journey-session-broken` | known defect | o* |
| `journey-session-correct` | corrected control | o* |
| `scenario-keyboard_trap` | known defect | . |
| `scenario-safe_keyboard_trap` | corrected control | . |
| `scenario-overlay_focus_trap` | known defect | o |
| `scenario-safe_overlay_focus_trap` | corrected control | . |
| `scenario-async_validation` | known defect | . |
| `scenario-safe_async_validation` | corrected control | . |
| `scenario-infinite_scroll` | known defect | . |
| `scenario-safe_infinite_scroll` | corrected control | . |
| `scenario-data_dashboard` | known defect | T |
| `scenario-safe_data_dashboard` | corrected control | . |
| `scenario-meaningful_sequence` | known defect | T |
| `scenario-safe_meaningful_sequence` | corrected control | . |
| `scenario-live_chat` | known defect | . |
| `scenario-safe_live_chat` | corrected control | . |
| `scenario-text_spacing` | known defect | T |
| `scenario-safe_text_spacing` | corrected control | . |
| `scenario-forced_colors` | known defect | . |
| `scenario-safe_forced_colors` | corrected control | . |
| `scenario-orientation_lock` | known defect | T |
| `scenario-safe_orientation_lock` | corrected control | . |
| `scenario-rtl_mixed_language` | known defect | T |
| `scenario-safe_rtl_mixed_language` | corrected control | . |
| `scenario-label_in_name` | known defect | T |
| `scenario-safe_label_in_name` | corrected control | . |
| `scenario-dragging_required` | known defect | T* |
| `scenario-safe_dragging_required` | corrected control | . |
| `scenario-touch_targets` | known defect | T |
| `scenario-safe_touch_targets` | corrected control | . |
| `scenario-pointer_cancellation` | known defect | T* |
| `scenario-safe_pointer_cancellation` | corrected control | . |
| `scenario-change_on_focus` | known defect | T |
| `scenario-safe_change_on_focus` | corrected control | . |
| `scenario-change_on_input` | known defect | . |
| `scenario-safe_change_on_input` | corrected control | . |
| `scenario-error_suggestion` | known defect | . |
| `scenario-safe_error_suggestion` | corrected control | . |
| `scenario-disabled_state` | known defect | o |
| `scenario-safe_disabled_state` | corrected control | . |
| `scenario-motion_actuation` | known defect | . |
| `scenario-safe_motion_actuation` | corrected control | . |
| `surface-email_table_layout` | known defect | T |
| `surface-safe_email_table_layout` | corrected control | . |
| `surface-email_contrast_darkmode` | known defect | . |
| `surface-safe_email_contrast_darkmode` | corrected control | . |
| `surface-epub_no_metadata` | known defect | o |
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
| `flash-three_flashes_exactly` | known defect | o |
| `flash-safe_three_flashes_exactly` | corrected control | o |
| `flash-animation_from_interaction` | known defect | . |
| `flash-safe_animation_from_interaction` | corrected control | . |

## Evidence and interpretation limits

- One repetition per product. This bundle does not estimate run-to-run variance; the comparison with the baseline is two single runs.
- Native product outputs are represented by per-case SHA-256 digests. Raw Cognium Autonomous Loop proofgraph evidence and raw third-party outputs are not redistributed.
- Criterion credit requires an explicit native-rule-to-WCAG mapping. A tool can report another issue and receive no target credit.
- `cannot-tell` is preserved when no mapped finding exists. It is never converted into pass.
- Durations are diagnostic only and are not a speed ranking.
- One repetition. The difference from `7fa92329` is two single runs, and the browser build, fonts and container execution are not held fixed.
- `a11y/html@1.8.0` and `tech/html-aria@1.4.0` are workspace versions at `d4eb53a`, not published registry versions; the commit is the pin. The repository is private.
- This bundle keeps the 2026-10-13 corpus revision. Later corpus revisions changed some assertions, and results against them are not comparable with this one.
- No flows or state drivers were declared: the lane measures loaded entry pages. The inventory probe does not click on this live run unless `--bench-run` is passed, and it was not.
- Corrections must publish a new immutable revision and retain this bundle with a supersession link.

See [method.md](method.md), [metrics.json](metrics.json), [comparison.json](comparison.json) and each product’s schema-valid `result.json`.
