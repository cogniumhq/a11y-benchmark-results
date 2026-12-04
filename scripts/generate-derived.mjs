import fs from 'node:fs';
import path from 'node:path';

import {
  ROOT,
  bundleDirectories,
  calculateMetrics,
  readJson,
  resultFiles,
  sha256,
  writeJson,
} from './publication-lib.mjs';
import { bundleRecordsUnderOther, underOtherDisclosureLines } from './under-other.mjs';

const pct = (part, whole) => whole ? `${Math.round((part / whole) * 100)}%` : 'n/a';
const mark = (row) => {
  if (row.status === 'error') return 'E';
  if (row.matched_expected_criteria.length) return 'T';
  if (row.automated_findings > 0) return 'o';
  return '.';
};

function laneScore(toolCases, priorCases, ids) {
  const byId = new Map(toolCases.map((row) => [row.id, row]));
  const score = { defects: 0, pages: 0, criteria: 0, matched: 0, controls: 0, clean: 0 };
  for (const id of ids) {
    const prior = priorCases.get(id);
    const row = byId.get(id);
    const expected = new Set(prior.expected_criteria);
    const hit = (row?.matched_expected_criteria ?? []).filter((criterion) => expected.has(criterion));
    if (prior.mode === 'tp') {
      score.defects += 1;
      score.criteria += prior.expected_criteria.length;
      score.matched += hit.length;
      if (hit.length) score.pages += 1;
    } else {
      score.controls += 1;
      if (!hit.length) score.clean += 1;
    }
  }
  return score;
}

function earlierRecordedUnderOther(bundle, comparison) {
  const name = path.basename(bundle);
  const suite = comparison.suite?.name;
  const earlier = bundleDirectories()
    .map((dir) => path.basename(dir))
    .filter((id) => id < name)
    .sort()
    .reverse();
  for (const id of earlier) {
    const prior = readJson(path.join(ROOT, 'results', id, 'comparison.json'));
    if (prior.suite?.name !== suite) continue;
    const cases = prior.tools?.cognium?.cases;
    if (!bundleRecordsUnderOther(cases)) continue;
    return { id, cases };
  }
  return null;
}

function underOtherForBundle(bundle, comparison) {
  const cases = comparison.tools?.cognium?.cases;
  if (!bundleRecordsUnderOther(cases)) return [];
  const prior = earlierRecordedUnderOther(bundle, comparison);
  return underOtherDisclosureLines({
    cases,
    previousCases: prior?.cases ?? null,
    previousBundleId: prior?.id ?? null,
    benchFigure: comparison.under_other ?? null,
  });
}

function priorLaneSection(bundle, comparison) {
  const lanePath = path.join(bundle, 'prior-lane.json');
  if (!fs.existsSync(lanePath)) return [];
  const lane = readJson(lanePath);
  const prior = readJson(path.join(ROOT, 'results', lane.prior_bundle, 'comparison.json'));
  const ids = lane.comparable_case_ids;
  const priorCases = new Map(prior.cases.map((item) => [item.id, item]));
  const current = comparison.tools.cognium;
  const columns = [
    { label: `${current.label} (this run)`, cases: current.cases },
    ...prior.tool_order
      .filter((id) => id !== 'nu-html-checker')
      .map((id) => ({ label: `${prior.tools[id].label} (2026-10-13)`, cases: prior.tools[id].cases })),
  ];
  const scores = columns.map((column) => laneScore(column.cases, priorCases, ids));
  const denominator = scores[0];
  const currentHits = new Map(current.cases.map((row) => [row.id, new Set(row.matched_expected_criteria)]));
  const gaps = [];
  for (const id of ids) {
    const item = priorCases.get(id);
    if (item.mode !== 'tp') continue;
    const hit = currentHits.get(id) ?? new Set();
    for (const criterion of item.expected_criteria) {
      if (hit.has(criterion)) continue;
      const also = columns.slice(1).filter((column) => {
        const row = column.cases.find((candidate) => candidate.id === id);
        return row?.matched_expected_criteria.includes(criterion);
      }).map((column) => column.label.replace(' (2026-10-13)', ''));
      if (also.length) gaps.push({ id, criterion, also });
    }
  }
  const falseAlarms = ids.filter((id) => {
    const item = priorCases.get(id);
    return item.mode === 'safe' && (currentHits.get(id)?.size ?? 0) > 0;
  });
  const row = (score) => `| ${score.label} | ${score.matched}/${score.criteria} (${pct(score.matched, score.criteria)}) | ${score.clean}/${score.controls} (${pct(score.clean, score.controls)}) | ${score.pages}/${score.defects} (${pct(score.pages, score.defects)}) |`;
  return [
    `## Comparison with ${lane.prior_bundle}`,
    '',
    lane.rule,
    '',
    `Shared set: ${ids.length} cases (${denominator.defects} known-defect pages, ${denominator.criteria} declared criteria, ${denominator.controls} corrected controls).`,
    `${lane.excluded.assertion_changed.length} cases changed assertion and are excluded: ${lane.excluded.assertion_changed.map((id) => `\`${id}\``).join(', ')}.`,
    `${lane.excluded.not_in_this_run.length} October cases are not in this run and are excluded: ${lane.excluded.not_in_this_run.map((id) => `\`${id}\``).join(', ')}.`,
    '',
    '| Tool | Known-defect criteria detected | Corrected controls target-clean | Known-defect pages |',
    '|---|---:|---:|---:|',
    ...scores.map((score, index) => row({ ...score, label: columns[index].label })),
    '',
    'Nu Html Checker is omitted. It is a markup validator, and the October bundle does not give it a WCAG criterion score.',
    '',
    gaps.length
      ? `Declared criteria matched by an October product and missed by this run: ${gaps.map((gap) => `\`${gap.id}\` ${gap.criterion} (${gap.also.join(', ')})`).join('; ')}.`
      : 'No declared criterion matched by an October product was missed by this run.',
    '',
    falseAlarms.length
      ? `Corrected controls where this run mapped a declared criterion: ${falseAlarms.map((id) => `\`${id}\``).join(', ')}.`
      : 'This run mapped no declared criterion on a corrected control in the shared set.',
    '',
  ];
}

function renderConformisLabelledReport(bundle, metrics) {
  const comparison = readJson(path.join(bundle, 'comparison.json'));
  const publication = readJson(path.join(bundle, 'publication.json'));
  const inventory = readJson(path.join(bundle, 'tool-surfaces.json'));
  const results = resultFiles(bundle).map(readJson);
  const tool = metrics.tools.cognium;
  const bench = comparison.bench_overall ?? {};
  const excluded = comparison.excluded ?? {};
  const lines = [
    '# Accessibility benchmark: Cognium Conformis labelled HTML pages',
    '',
    `Published run date: ${publication.run_local_date} (${publication.timezone}).`,
    '',
    `Classification: **${publication.classification}**. Cognium maintains this corpus and makes Conformis, so this bundle is not an independent reproduction.`,
    '',
    'This is a single-run, finite-corpus detection result for one product. It is not WCAG certification, legal advice, a universal product ranking, a performance benchmark or a guarantee about production websites. It does not replace the 2026-10-13 multi-product bundles: those pin an earlier corpus revision and earlier pack versions.',
    '',
    '## Identity and scope',
    '',
    `- Corpus: \`${comparison.corpus.repository}@${comparison.corpus.version}\` (\`${comparison.corpus.revision}\`).`,
    `- Corpus manifest: \`${comparison.corpus.manifest_sha256}\`.`,
    `- Conformis commit: \`${publication.cognium_conformis.revision}\`. ${publication.cognium_conformis.latest_main_difference}`,
    `- Packs: \`${comparison.tools.cognium.version}\`.`,
    `- Bench harness: \`${publication.harness.repository}\` \`${publication.harness.path}\`.`,
    `- Executed lane: ${comparison.coverage.selected_cases}/${comparison.coverage.corpus_cases} corpus cases (${comparison.coverage.not_selected_cases} not in this denominator).`,
    `- Human and assistive-technology protocols executed: 0/${comparison.coverage.human_protocols}.`,
    '',
    'The lane is every corpus case whose page the Conformis bench labelled `should-report` or `must-not-report` and which declares at least one WCAG criterion. `should-report` is a known defect. `must-not-report` is a corrected control. Pages the bench itself classifies as `cannot-tell` or journey-level `other` were run, and their counts are below, but they are not in the recall denominator: a cannot-tell page has no automated pass/fail, and a journey-level broken step says the defect is not on that page alone.',
    '',
    `| Bench class | Pages run | In this denominator |`,
    `|---|---:|---|`,
    `| should-report | ${bench.defects ?? 'n/a'} | yes, as known defects |`,
    `| must-not-report | ${bench.negatives ?? 'n/a'} | yes, as corrected controls |`,
    `| cannot-tell | ${bench.cannotTell ?? 'n/a'} | no |`,
    `| other (journey-level) | ${bench.other ?? 'n/a'} | no |`,
    `| run errors | ${bench.runErrors ?? 'n/a'} | kept when the page is otherwise in the lane; an error is not a pass |`,
    '',
    `Corpus cases with no bench row: ${excluded.not_run ?? 'n/a'}. Bench rows that are not corpus cases: ${excluded.not_corpus ?? 'n/a'}. In-lane pages with no declared criterion: ${excluded.no_criteria ?? 'n/a'}.`,
    '',
    '## Result',
    '',
    `| Known-defect criteria detected | ${tool.expected_criteria_matched}/${tool.expected_criteria} (${pct(tool.expected_criteria_matched, tool.expected_criteria)}) |`,
    `| Known-defect pages with at least one declared criterion detected | ${tool.defect_cases_target_detected}/${tool.defect_cases} (${pct(tool.defect_cases_target_detected, tool.defect_cases)}) |`,
    `| Corrected controls target-clean | ${tool.controls_target_clean}/${tool.control_cases} (${pct(tool.controls_target_clean, tool.control_cases)}) |`,
    `| Completed / errors | ${tool.completed}/${tool.cases} completed, ${tool.errors} errors |`,
    '',
    '“Target-clean” means only that Conformis did not report the corrected control\'s declared criterion. It does not establish conformance. `cannot-tell` is preserved when no mapped finding exists. It is never converted into pass.',
    '',
    'The bench\'s own score, which drops cannot-tell and journey-level pages before counting, is a different denominator. Use the fractions in this section when comparing with other bundles in this repository. The bench totals above are the product\'s own classification, not a second recall figure.',
    '',
    ...underOtherForBundle(bundle, comparison),
    ...priorLaneSection(bundle, comparison),
    '## What this run did not do',
    '',
    `- State exploration: \`${JSON.stringify(comparison.tools.cognium.source.explore)}\`. The corpus state-driver contract was not executed.`,
    '- No other product was run. axe-core, Pa11y, IBM Equal Access, Lighthouse, Alfa, QualWeb and Nu Html Checker are unchanged from the 2026-10-13 bundles.',
    '- axe DevTools is inventoried but was not separately executed because its free automated checks run on axe-core; counting that surface as another independent engine result would duplicate the axe family. Accessibility Insights for Web is protocol-ready but not executed: its FastPass automated checks are axe-derived, while Needs Review, Tab Stops and Assessment require separate human-guided evidence. See [the Accessibility Insights protocol](manual/accessibility-insights-for-web/PROTOCOL.md) and [run plan](manual/accessibility-insights-for-web/run-plan.json).',
    '',
    '## Tool lineage',
    '',
    '| Tool | Version/build | Engine family | Independence | Interface |',
    '|---|---|---|---|---|',
    ...results.map((result) => {
      const item = result.run.tool;
      return `| ${item.name} | ${item.version} | ${item.engine_family} | ${item.independence}${item.wrapper_of ? ` of ${item.wrapper_of}` : ''} | ${item.tool_surface} |`;
    }),
    '',
    '## Product surface inventory',
    '',
    '| Product surface | Version | Lane | Engine lineage | Status in this bundle | Metric treatment |',
    '|---|---|---|---|---|---|',
    ...inventory.surfaces.map((surface) => {
      const lineage = surface.lineage;
      const engine = `${lineage.engine_family}${lineage.engine_version ? ` ${lineage.engine_version}` : ' (version not established)'}`;
      const relationship = lineage.wrapper_of ? `${lineage.independence} of ${lineage.wrapper_of}` : lineage.independence;
      return `| ${surface.name} | ${surface.version} | ${surface.measurement_lane} | ${engine}; ${relationship} | ${surface.execution_status} | ${surface.metric_treatment} |`;
    }),
    '',
    '## Execution environment',
    '',
    '| Tool | OS | Runtime | Browser | Viewport | Run window (UTC) |',
    '|---|---|---|---|---|---|',
    ...results.map((result) => {
      const run = result.run;
      const environment = run.environment;
      return `| ${run.tool.name} | ${environment.os} | ${environment.runtime} | ${environment.browser} ${environment.browser_version} | ${environment.viewport.width}×${environment.viewport.height} | ${run.started_at} – ${run.completed_at} |`;
    }),
    '',
    '## Case matrix',
    '',
    'Legend: `T` declared target criterion detected; `o` another automated finding only; `.` no automated finding; `E` execution error.',
    '',
    '| Case | Expected | Cognium Conformis |',
    '|---|---|---:|',
    ...comparison.cases.map((item) => {
      const row = comparison.tools.cognium.cases.find(({ id }) => id === item.id);
      return `| \`${item.id}\` | ${item.mode === 'tp' ? 'known defect' : 'corrected control'} | ${mark(row)} |`;
    }),
    '',
    '## Shared gaps',
    '',
    `Conformis did not map the declared criterion on ${metrics.union.common_misses.length} known-defect cases: ${metrics.union.common_misses.map((id) => `\`${id}\``).join(', ')}.`,
    '',
    'These misses are not evidence that the fixtures pass. Some require interaction, a state the bench did not drive, visual judgment, comprehension or a person using assistive technology.',
    '',
    '## Evidence and interpretation limits',
    '',
    '- One repetition. This bundle does not estimate run-to-run variance.',
    '- Native output is a SHA-256 digest of each bench row. The raw row is not redistributed.',
    '- Criterion credit requires an explicit control-to-WCAG mapping from the pack\'s own `supports` list. A deviation under another criterion receives no target credit.',
    '- `examined_count` is null. Conformis counts controls, not elements examined.',
    '- Durations are diagnostic only and are not a speed ranking.',
    '- Corrections must publish a new immutable revision and retain this bundle.',
    '',
    'See [method.md](method.md), [metrics.json](metrics.json), [comparison.json](comparison.json) and [cognium-conformis/result.json](cognium-conformis/result.json).',
    '',
  ];
  return lines.join('\n');
}

// A re-run of an earlier bundle's lane from committed inputs. The words come from
// `publication.rerun` (what was not committed before, what differs in the environment);
// every number comes from this bundle and the baseline bundle it names.
function renderRerunReport(bundle, metrics) {
  const comparison = readJson(path.join(bundle, 'comparison.json'));
  const publication = readJson(path.join(bundle, 'publication.json'));
  const inventory = readJson(path.join(bundle, 'tool-surfaces.json'));
  const results = resultFiles(bundle).map(readJson);
  const rerun = publication.rerun;
  const baseline = readJson(path.join(ROOT, 'results', rerun.baseline, 'comparison.json'));
  const baselinePublication = readJson(path.join(ROOT, 'results', rerun.baseline, 'publication.json'));
  const toolIds = comparison.tool_order;
  const criterionToolIds = toolIds.filter((id) => metrics.tools[id].metric_family !== 'specialized markup signal');
  const pairs = Object.entries(rerun.baseline_tools);
  const rowOf = (snapshot, toolId, caseId) => snapshot.tools[toolId].cases.find(({ id }) => id === caseId);
  const laneOf = (rows) => {
    const ok = rows.filter(({ status }) => status === 'ok');
    const tp = ok.filter(({ mode }) => mode === 'tp');
    const safe = ok.filter(({ mode }) => mode === 'safe');
    return {
      pages: tp.filter((row) => row.matched_expected_criteria.length).length,
      defects: tp.length,
      matched: tp.reduce((n, row) => n + row.matched_expected_criteria.length, 0),
      criteria: tp.reduce((n, row) => n + row.expected_criteria.length, 0),
      clean: safe.filter((row) => !row.matched_expected_criteria.length).length,
      controls: safe.length,
      errors: rows.filter(({ status }) => status === 'error').length,
    };
  };
  const differencesOf = (baseId, thisId) => comparison.cases.flatMap(({ id }) => {
    const before = rowOf(baseline, baseId, id);
    const after = rowOf(comparison, thisId, id);
    const same = mark(before) === mark(after)
      && before.matched_expected_criteria.join() === after.matched_expected_criteria.join();
    return same ? [] : [{ id, mode: before.mode, expected: before.expected_criteria, before, after }];
  });
  const changed = new Map(pairs.map(([thisId, baseId]) => [thisId, new Set(differencesOf(baseId, thisId).map(({ id }) => id))]));
  const baselineLabel = rerun.baseline_label ?? baselinePublication.run_local_date;
  const fraction = (part, whole) => `${part}/${whole} (${pct(part, whole)})`;
  const criteriaText = (row) => row.matched_expected_criteria.join(', ') || 'none';

  const lines = [
    `# ${rerun.title}`,
    '',
    `Published run date: ${publication.run_local_date} (${publication.timezone}).`,
    '',
    `Classification: **${publication.classification}**. Cognium maintains this corpus and makes Cognium Conformis, so this bundle is not an independent reproduction.`,
    '',
    'This is a single-run, finite-corpus detection comparison. It is not WCAG certification, legal advice, a universal product ranking, a performance benchmark or a guarantee about production websites.',
    '',
    rerun.purpose,
    '',
    '## Identity and scope',
    '',
    `- Corpus: \`${comparison.corpus.repository}@${comparison.corpus.version}\` (\`${comparison.corpus.revision}\`).`,
    `- Corpus manifest: \`${comparison.corpus.manifest_sha256}\`.`,
    `- Runner: \`${rerun.runner.repository}\` \`${rerun.runner.path}/\` at \`${rerun.runner.revision}\` ([review PR](${rerun.runner.pull_request})). Package lock SHA-256: \`${comparison.runner.package_lock_sha256}\`.`,
    `- Cognium Conformis run source: \`${publication.cognium_conformis.repository}@${publication.cognium_conformis.revision}\` (private). ${publication.cognium_conformis.latest_main_difference}`,
    `- Baseline: [\`${rerun.baseline}\`](../${rerun.baseline}/REPORT.md).`,
    `- Executed automated lane: ${comparison.coverage.selected_cases}/${comparison.coverage.corpus_cases} corpus cases (${comparison.coverage.not_selected_cases} not executed), the baseline's case list in its order.`,
    `- Human and assistive-technology protocols executed: 0/${comparison.coverage.human_protocols}.`,
    '',
    'The unexecuted cases and protocols are neither passes nor failures.',
    '',
    `## Comparison with ${baselineLabel}`,
    '',
    `Each row compares a product in this run with its column in \`${rerun.baseline}\` (${baselineLabel}), case by case. A case differs when its cell (\`T\`, \`o\`, \`.\`, \`E\`) or its matched declared criteria differ.`,
    '',
    `| Tool | Known-defect cases target-detected (${baselineLabel} → this run) | Declared criteria matched | Corrected controls target-clean | Errors | Cases that differ |`,
    '|---|---:|---:|---:|---:|---:|',
    ...pairs.map(([thisId, baseId]) => {
      const before = laneOf(baseline.tools[baseId].cases);
      const after = laneOf(comparison.tools[thisId].cases);
      const label = comparison.tools[thisId].label === baseline.tools[baseId].label
        ? comparison.tools[thisId].label
        : `${baseline.tools[baseId].label} → ${comparison.tools[thisId].label}`;
      // the same `fraction()` the "This run" table uses, so a reader comparing the two tables is
      // not asked to divide in their head — and so both tables round identically (#14 follow-up)
      return `| ${label} | ${fraction(before.pages, before.defects)} → ${fraction(after.pages, after.defects)} | ${fraction(before.matched, before.criteria)} → ${fraction(after.matched, after.criteria)} | ${fraction(before.clean, before.controls)} → ${fraction(after.clean, after.controls)} | ${before.errors} → ${after.errors} | ${changed.get(thisId).size} |`;
    }),
    '',
    rerun.comparison_note,
    '',
  ];
  for (const [thisId, baseId] of pairs) {
    const differences = differencesOf(baseId, thisId);
    if (!differences.length) continue;
    lines.push(`### ${comparison.tools[thisId].label}: cases that differ`, '',
      `| Case | Expected | Declared criteria | ${baselineLabel} | This run |`, '|---|---|---|---|---|');
    for (const d of differences) {
      lines.push(`| \`${d.id}\` | ${d.mode === 'tp' ? 'known defect' : 'corrected control'} | ${d.expected.join(', ')} | ${mark(d.before)} (${criteriaText(d.before)}) | ${mark(d.after)} (${criteriaText(d.after)}) |`);
    }
    const note = rerun.difference_notes?.[thisId];
    lines.push('', ...(note ? [note, ''] : []));
  }

  lines.push('## Corrected controls: target-clean rate', '',
    `The lane has ${metrics.tools[criterionToolIds[0]].control_cases} corrected controls. A control is target-clean when the tool reported none of the criteria the control declares in \`must_not_report\`. Target-clean is not a pass and not conformance: a tool with no rule for a criterion is target-clean on it by silence. A control that is not target-clean is a finding the corpus says should not be there.`, '',
    '| Tool | Corrected controls target-clean | Controls with a declared-criterion finding |', '|---|---:|---|');
  for (const id of criterionToolIds) {
    const tool = metrics.tools[id];
    const flagged = comparison.tools[id].cases
      .filter(({ mode, status, matched_expected_criteria: matched }) => mode === 'safe' && status === 'ok' && matched.length)
      .map((row) => `\`${row.id}\` (${row.matched_expected_criteria.join(', ')})`);
    lines.push(`| ${tool.name} | ${fraction(tool.controls_target_clean, tool.control_cases)} | ${flagged.join('; ') || 'none'} |`);
  }
  lines.push('');

  lines.push('## This run', '',
    '| Tool | Known-defect cases target-detected | Declared criteria matched | Corrected controls target-clean | Completed | Errors |',
    '|---|---:|---:|---:|---:|---:|',
    ...criterionToolIds.map((id) => {
      const item = metrics.tools[id];
      return `| ${item.name} | ${fraction(item.defect_cases_target_detected, item.defect_cases)} | ${fraction(item.expected_criteria_matched, item.expected_criteria)} | ${item.controls_target_clean}/${item.control_cases} (${pct(item.controls_target_clean, item.control_cases)}) | ${item.completed}/${item.cases} | ${item.errors} |`;
    }),
    '');
  lines.push(...underOtherForBundle(bundle, comparison));
  if (criterionToolIds.length > 1) {
    lines.push(`The union of these ${criterionToolIds.length} configurations detected a declared criterion on ${fraction(metrics.union.defect_cases_target_detected, metrics.union.defect_cases)} known-defect cases. Lighthouse is axe-derived and Pa11y wraps HTML_CodeSniffer, so the union is not a count of independent engines.`, '');
  }
  if (rerun.reference_scorer) {
    const scorer = rerun.reference_scorer;
    lines.push('### Reference scorer', '', scorer.note, '',
      '| Tool | True-positive recall (whole corpus) | Of attempted | Corrected-control false-positive assertions |',
      '|---|---:|---:|---:|',
      ...scorer.rows.map((row) => `| ${row.tool} | ${row.recall} | ${row.attempted} | ${row.false_positives} |`),
      '');
  }

  if (rerun.uncommitted_inputs?.length) {
    lines.push('## Inputs that were not committed before this run', '',
      `What the ${baselineLabel} run depended on that a reader could not obtain from a commit, and where each input is pinned now.`, '',
      '| Input | Before | Now |', '|---|---|---|',
      ...rerun.uncommitted_inputs.map((item) => `| ${item.input} | ${item.before} | ${item.now} |`),
      '');
  }

  lines.push('## Execution environment', '',
    '| Tool | OS | Runtime | Browser | Viewport | Run window (UTC) |', '|---|---|---|---|---|---|',
    ...results.map((result) => {
      const run = result.run;
      const environment = run.environment;
      return `| ${run.tool.name} | ${environment.os} | ${environment.runtime} | ${environment.browser} ${environment.browser_version} | ${environment.viewport.width}×${environment.viewport.height} | ${run.started_at} – ${run.completed_at} |`;
    }),
    '',
    `Differences from the ${baselineLabel} environment:`, '',
    ...rerun.environment_differences.map((item) => `- ${item}`),
    '');

  lines.push('## Tool lineage', '', '| Tool | Version/build | Engine family | Independence | Interface |', '|---|---|---|---|---|',
    ...results.map((result) => {
      const tool = result.run.tool;
      return `| ${tool.name} | ${tool.version} | ${tool.engine_family} | ${tool.independence}${tool.wrapper_of ? ` of ${tool.wrapper_of}` : ''} | ${tool.tool_surface} |`;
    }),
    '',
    '## Product surface inventory', '',
    '| Product surface | Version | Lane | Engine lineage | Status in this bundle | Metric treatment |', '|---|---|---|---|---|---|',
    ...inventory.surfaces.map((surface) => {
      const lineage = surface.lineage;
      const engine = `${lineage.engine_family}${lineage.engine_version ? ` ${lineage.engine_version}` : ' (version not established)'}`;
      const relationship = lineage.wrapper_of ? `${lineage.independence} of ${lineage.wrapper_of}` : lineage.independence;
      return `| ${surface.name} | ${surface.version} | ${surface.measurement_lane} | ${engine}; ${relationship} | ${surface.execution_status} | ${surface.metric_treatment} |`;
    }),
    '',
    'axe DevTools is inventoried but was not separately executed because its free automated checks run on axe-core; counting that surface as another independent engine result would duplicate the axe family. Accessibility Insights for Web is protocol-ready but not executed: its FastPass automated checks are axe-derived, while Needs Review, Tab Stops and Assessment require separate human-guided evidence. See [the Accessibility Insights protocol](manual/accessibility-insights-for-web/PROTOCOL.md) and [run plan](manual/accessibility-insights-for-web/run-plan.json).',
    '');

  const names = toolIds.map((id) => metrics.tools[id].name);
  lines.push('## Case matrix', '',
    `Legend: \`T\` declared target criterion detected; \`o\` another automated finding only; \`.\` no automated finding; \`E\` execution error. A trailing \`*\` marks a cell or matched-criterion set that differs from ${baselineLabel}.`, '',
    `| Case | Expected | ${names.join(' | ')} |`, `|---|---|${names.map(() => '---:').join('|')}|`,
    ...comparison.cases.map((item) => {
      const cells = toolIds.map((id) => `${mark(rowOf(comparison, id, item.id))}${changed.get(id)?.has(item.id) ? '*' : ''}`);
      return `| \`${item.id}\` | ${item.mode === 'tp' ? 'known defect' : 'corrected control'} | ${cells.join(' | ')} |`;
    }),
    '');

  lines.push('## Evidence and interpretation limits', '',
    '- One repetition per product. This bundle does not estimate run-to-run variance; the comparison with the baseline is two single runs.',
    '- Native product outputs are represented by per-case SHA-256 digests. Raw Cognium Conformis proofgraph evidence and raw third-party outputs are not redistributed.',
    '- Criterion credit requires an explicit native-rule-to-WCAG mapping. A tool can report another issue and receive no target credit.',
    '- `cannot-tell` is preserved when no mapped finding exists. It is never converted into pass.',
    '- Durations are diagnostic only and are not a speed ranking.',
    ...rerun.limits.map((item) => `- ${item}`),
    '- Corrections must publish a new immutable revision and retain this bundle with a supersession link.',
    '',
    'See [method.md](method.md), [metrics.json](metrics.json), [comparison.json](comparison.json) and each product’s schema-valid `result.json`.',
    '');
  return lines.join('\n');
}

function renderReport(bundle, metrics) {
  if (readJson(path.join(bundle, 'publication.json')).rerun) return renderRerunReport(bundle, metrics);
  const comparison = readJson(path.join(bundle, 'comparison.json'));
  if (comparison.suite.name === 'conformis-labelled-html') {
    return renderConformisLabelledReport(bundle, metrics);
  }
  const publication = readJson(path.join(bundle, 'publication.json'));
  const inventory = readJson(path.join(bundle, 'tool-surfaces.json'));
  const results = resultFiles(bundle).map(readJson);
  const toolIds = comparison.tool_order;
  const criterionToolIds = toolIds.filter((id) =>
    metrics.tools[id].metric_family !== 'specialized markup signal');
  const specialistToolIds = toolIds.filter((id) =>
    metrics.tools[id].metric_family === 'specialized markup signal');
  const toolNames = toolIds.map((id) => metrics.tools[id].name);
  const commonMisses = metrics.union.common_misses.map((id) => `\`${id}\``).join(', ');
  const unionLabel = criterionToolIds.length === 5
    ? 'five-product'
    : `${criterionToolIds.length}-product criterion-mapped`;
  const competitorCount = toolIds.length - 1;
  const competitorLabel = competitorCount === 4 ? 'four' : competitorCount;
  const latestBrowserServed = comparison.suite.name === 'latest-browser-served';
  const expectedAssertions = comparison.cases
    .filter(({ mode }) => mode === 'tp')
    .flatMap(({ id }) => {
      const row = comparison.tools[criterionToolIds[0]].cases.find(({ id: caseId }) => caseId === id);
      return row.expected_criteria.map((criterion) => `${id}\0${criterion}`);
    });
  const assertionUnion = new Set();
  for (const id of criterionToolIds) {
    for (const row of comparison.tools[id].cases.filter(({ mode }) => mode === 'tp')) {
      for (const criterion of row.matched_expected_criteria) assertionUnion.add(`${row.id}\0${criterion}`);
    }
  }
  const expectedDistinctCriteria = new Set(expectedAssertions.map((item) => item.split('\0')[1]));
  const detectedDistinctCriteria = new Set([...assertionUnion].map((item) => item.split('\0')[1]));
  const cogniumAssertionSet = new Set(
    comparison.tools.cognium.cases
      .filter(({ mode }) => mode === 'tp')
      .flatMap((row) => row.matched_expected_criteria.map((criterion) => `${row.id}\0${criterion}`)),
  );
  const otherToolAssertionSet = new Set(
    criterionToolIds
      .filter((id) => id !== 'cognium')
      .flatMap((id) => comparison.tools[id].cases
        .filter(({ mode }) => mode === 'tp')
        .flatMap((row) => row.matched_expected_criteria.map((criterion) => `${row.id}\0${criterion}`))),
  );
  const cogniumUniqueAssertions = [...cogniumAssertionSet]
    .filter((assertion) => !otherToolAssertionSet.has(assertion)).length;
  const cogniumDistinctCriteria = new Set(
    [...cogniumAssertionSet].map((item) => item.split('\0')[1]),
  );
  const priorCoreBundle = latestBrowserServed
    ? path.join(ROOT, 'results/2026-10-13-v0.1.0-functional-scenarios-wave1')
    : null;
  const priorCoreMetrics = priorCoreBundle ? calculateMetrics(priorCoreBundle) : null;
  const priorCoreComparison = priorCoreBundle
    ? readJson(path.join(priorCoreBundle, 'comparison.json'))
    : null;
  const priorCoreDefectIds = new Set(
    priorCoreComparison?.cases.filter(({ mode }) => mode === 'tp').map(({ id }) => id) ?? [],
  );
  const expandedCoreProjection = comparison.tools.cognium.cases
    .filter(({ mode, id }) => mode === 'tp' && priorCoreDefectIds.has(id))
    .reduce((total, row) => total + row.matched_expected_criteria.length, 0);
  const cogniumMetrics = metrics.tools.cognium;
  const lines = [
    latestBrowserServed
      ? '# Accessibility benchmark comparison: latest browser-served corpus'
      : '# Accessibility benchmark comparison: v0.1.0 functional scenarios',
    '',
    `Published run date: ${publication.run_local_date} (${publication.timezone}).`,
    '',
    `Classification: **${publication.classification}**. This bundle was produced by the corpus maintainers and is not an independent reproduction.`,
    '',
    'This is a single-run, finite-corpus detection comparison. It is not WCAG certification, legal advice, a universal product ranking, a performance benchmark or a guarantee about production websites.',
    '',
    '## Identity and scope',
    '',
    `- Corpus: \`${comparison.corpus.repository}@${comparison.corpus.version}\` (\`${comparison.corpus.revision}\`).`,
    `- Corpus manifest: \`${comparison.corpus.manifest_sha256}\`.`,
    `- Comparison harness: \`${publication.harness.repository}@${publication.harness.revision}\` ([review PR](${publication.harness.pull_request})).`,
    `- Cognium Conformis run source: \`${publication.cognium_conformis.repository}@${publication.cognium_conformis.revision}\`.`,
    `- Latest upstream \`main\` verified: \`${publication.cognium_conformis.latest_main_verified}\`; ${publication.cognium_conformis.latest_main_difference}.`,
    `- Executed automated lane: ${comparison.coverage.selected_cases}/${comparison.coverage.corpus_cases} corpus cases (${comparison.coverage.not_selected_cases} not executed).`,
    `- Human and assistive-technology protocols executed: 0/${comparison.coverage.human_protocols}.`,
    '',
    'The unexecuted cases and protocols are neither passes nor failures. JAWS, NVDA, VoiceOver, TalkBack, keyboard, switch, voice, media-equivalence, display-adaptation, comprehension and user-task work remains in separate lanes.',
    '',
    ...(latestBrowserServed ? [
      '## Executive interpretation',
      '',
      `In the expanded entry-page lane, Cognium Conformis detected ${cogniumMetrics.expected_criteria_matched}/${cogniumMetrics.expected_criteria} declared target assertions (${pct(cogniumMetrics.expected_criteria_matched, cogniumMetrics.expected_criteria)}), reached ${cogniumMetrics.defect_cases_target_detected}/${cogniumMetrics.defect_cases} known-defect pages (${pct(cogniumMetrics.defect_cases_target_detected, cogniumMetrics.defect_cases)}), and left ${cogniumMetrics.controls_target_clean}/${cogniumMetrics.control_cases} corrected controls target-clean. It detected ${cogniumUniqueAssertions} target assertions that no other criterion-mapped configuration detected in this run.`,
      '',
      '| What this number answers | Result | Interpretation |',
      '|---|---:|---|',
      `| Expanded target-assertion recall | ${cogniumMetrics.expected_criteria_matched}/${cogniumMetrics.expected_criteria} (${pct(cogniumMetrics.expected_criteria_matched, cogniumMetrics.expected_criteria)}) | Broad entry-page coverage across multi-criterion fixtures |`,
      `| Known-defect page reach | ${cogniumMetrics.defect_cases_target_detected}/${cogniumMetrics.defect_cases} (${pct(cogniumMetrics.defect_cases_target_detected, cogniumMetrics.defect_cases)}) | Pages with at least one declared criterion detected |`,
      `| Corrected-control guardrail | ${cogniumMetrics.controls_target_clean}/${cogniumMetrics.control_cases} | No corrected control was reported for its declared target criterion |`,
      `| Distinct WCAG criteria detected | ${cogniumDistinctCriteria.size}/${expectedDistinctCriteria.size} (${pct(cogniumDistinctCriteria.size, expectedDistinctCriteria.size)}) | Breadth across the declared criterion set |`,
      `| Conformis-only target assertions | ${cogniumUniqueAssertions} | Incremental detection beyond the other measured configurations |`,
      '| Dynamic-state execution | 0 declared flows | This run measured loaded entry pages, not interaction-state coverage |',
      '',
      '### Scope change, not a trend line',
      '',
      '| Published lane | State model | Defect pages | Target assertions | Cognium Conformis |',
      '|---|---|---:|---:|---:|',
      `| Prior functional core | Subject-declared page and flow states | ${priorCoreMetrics.tools.cognium.defect_cases} | ${priorCoreMetrics.tools.cognium.expected_criteria} | ${priorCoreMetrics.tools.cognium.expected_criteria_matched}/${priorCoreMetrics.tools.cognium.expected_criteria} (${pct(priorCoreMetrics.tools.cognium.expected_criteria_matched, priorCoreMetrics.tools.cognium.expected_criteria)}) |`,
      `| Expanded browser-served | Loaded entry pages; zero declared flows | ${cogniumMetrics.defect_cases} | ${cogniumMetrics.expected_criteria} | ${cogniumMetrics.expected_criteria_matched}/${cogniumMetrics.expected_criteria} (${pct(cogniumMetrics.expected_criteria_matched, cogniumMetrics.expected_criteria)}) |`,
      '',
      `The prior 50% result and the expanded ${pct(cogniumMetrics.expected_criteria_matched, cogniumMetrics.expected_criteria)} result are not a before/after product comparison. The core lane was criterion-isolated and included declared page or flow states; the expanded lane is much broader and declared no flows. Projecting the expanded entry-page evidence onto the prior core IDs yields ${expandedCoreProjection}/${priorCoreMetrics.tools.cognium.expected_criteria}, but that diagnostic is not a release-regression score: the WCAG 2.4.11 focus-obscured state was not exercised, although another focus finding was present on that page.`,
      '',
      'Future release reporting should keep three independent trend lines: a pinned flow-enabled core regression lane, this expanded entry-page lane, and a human/assistive-technology lane. Do not average them into one score.',
      '',
      '## Expanded entry-page lane results',
    ] : ['## Results']),
    '',
    '| Tool | Known-defect criteria detected | Corrected controls target-clean | Completed | Errors |',
    '|---|---:|---:|---:|---:|',
    ...criterionToolIds.map((id) => {
      const item = metrics.tools[id];
      return `| ${item.name} | ${item.expected_criteria_matched}/${item.expected_criteria} (${pct(item.expected_criteria_matched, item.expected_criteria)}) | ${item.controls_target_clean}/${item.control_cases} | ${item.completed}/${item.cases} | ${item.errors} |`;
    }),
    '',
    ...underOtherForBundle(bundle, comparison),
    `The ${unionLabel} union detected the declared target criterion on ${metrics.union.defect_cases_target_detected}/${metrics.union.defect_cases} known-defect cases (${pct(metrics.union.defect_cases_target_detected, metrics.union.defect_cases)}). “Target-clean” means only that a tool did not report the corrected control's declared criterion; it does not establish conformance or a pass.`,
    ...(latestBrowserServed ? [
      '',
      `Across multi-criterion cases, the product union detected ${assertionUnion.size}/${expectedAssertions.length} target assertions and ${detectedDistinctCriteria.size}/${expectedDistinctCriteria.size} distinct WCAG criteria. The detected-criteria count happens to be 18; unlike the earlier fixed 18-scenario denominator, it is computed from this run's mapped findings against a 54-criterion denominator.`,
      '',
      `Cognium Conformis had the highest target-assertion count in this lane with ${cogniumMetrics.expected_criteria_matched}/${cogniumMetrics.expected_criteria}; QualWeb was next at ${metrics.tools.qualweb.expected_criteria_matched}/${metrics.tools.qualweb.expected_criteria}. This finite-corpus result does not establish conformance, a universal ranking or a product trend.`,
    ] : []),
    ...(specialistToolIds.length ? [
      '',
      '## Specialized signal lane',
      '',
      '| Tool | Metric family | Pages with findings | Native findings | Completed | Errors |',
      '|---|---|---:|---:|---:|---:|',
      ...specialistToolIds.map((id) => {
        const item = metrics.tools[id];
        return `| ${item.name} | ${item.metric_family} | ${item.signal_pages_with_findings}/${item.cases} (${pct(item.signal_pages_with_findings, item.cases)}) | ${item.signal_findings} | ${item.completed}/${item.cases} | ${item.errors} |`;
      }),
      '',
      'Specialized signals are not WCAG criterion-recall results and do not contribute to the criterion-mapped union. They are published to compare the tool’s actual signal family without inventing WCAG mappings.',
    ] : []),
    '',
    '## Tool lineage',
    '',
    '| Tool | Version/build | Engine family | Independence | Interface |',
    '|---|---|---|---|---|',
    ...results.map((result) => {
      const tool = result.run.tool;
      return `| ${tool.name} | ${tool.version} | ${tool.engine_family} | ${tool.independence}${tool.wrapper_of ? ` of ${tool.wrapper_of}` : ''} | ${tool.tool_surface} |`;
    }),
    '',
    'Lighthouse uses axe-derived accessibility audits. It is included as a product configuration comparison, not as an independent engine vote.',
    '',
    '## Product surface inventory',
    '',
    'The measured engines and the requested browser extensions are tracked together here, while their evidence lanes and engine lineage remain separate.',
    '',
    '| Product surface | Version | Lane | Engine lineage | Status in this bundle | Metric treatment |',
    '|---|---|---|---|---|---|',
    ...inventory.surfaces.map((surface) => {
      const lineage = surface.lineage;
      const engine = `${lineage.engine_family}${lineage.engine_version ? ` ${lineage.engine_version}` : ' (version not established)'}`;
      const relationship = lineage.wrapper_of ? `${lineage.independence} of ${lineage.wrapper_of}` : lineage.independence;
      return `| ${surface.name} | ${surface.version} | ${surface.measurement_lane} | ${engine}; ${relationship} | ${surface.execution_status} | ${surface.metric_treatment} |`;
    }),
    '',
    'axe DevTools is inventoried but was not separately executed because its free automated checks run on axe-core; counting that surface as another independent engine result would duplicate the axe family. Accessibility Insights for Web is protocol-ready but not executed: its FastPass automated checks are axe-derived, while Needs Review, Tab Stops and Assessment require separate human-guided evidence. See [the Accessibility Insights protocol](manual/accessibility-insights-for-web/PROTOCOL.md) and [run plan](manual/accessibility-insights-for-web/run-plan.json).',
    '',
    '## Execution environments',
    '',
    '| Tool | OS | Runtime | Browser | Viewport | Run window (UTC) |',
    '|---|---|---|---|---|---|',
    ...results.map((result) => {
      const run = result.run;
      const environment = run.environment;
      return `| ${run.tool.name} | ${environment.os} | ${environment.runtime} | ${environment.browser} ${environment.browser_version} | ${environment.viewport.width}×${environment.viewport.height} | ${run.started_at} – ${run.completed_at} |`;
    }),
    '',
    `Cognium Conformis ran in Linux/arm64 while the ${competitorLabel} directly executed competitor adapters ran in macOS/arm64, and the Chromium patch versions differ. The corpus, viewport and criterion mapping were pinned, but this is not a perfectly environment-controlled head-to-head trial. Treat the counts as a reproducible product snapshot, not a claim that OS and browser-build effects are zero.`,
    '',
    '## Case matrix',
    '',
    'Legend: `T` declared target criterion detected; `o` another automated finding only; `.` no automated finding; `E` execution error.',
    '',
    `| Case | Expected | ${toolNames.join(' | ')} |`,
    `|---|---|${toolNames.map(() => '---:').join('|')}|`,
    ...comparison.cases.map((item) => {
      const cells = toolIds.map((id) => {
        const row = comparison.tools[id].cases.find(({ id: caseId }) => caseId === item.id);
        return mark(row);
      });
      return `| \`${item.id}\` | ${item.mode === 'tp' ? 'known defect' : 'corrected control'} | ${cells.join(' | ')} |`;
    }),
    '',
    '## Shared gaps',
    '',
    `No tool mapped the declared criterion on ${metrics.union.common_misses.length} known-defect cases: ${commonMisses}.`,
    '',
    'These misses identify automation and scenario-driver backlog. They are not evidence that the fixtures pass. Some require interaction, state transitions, visual judgment, comprehension or a person using assistive technology.',
    ...(latestBrowserServed ? [
      '',
      'Three corrected-control-clean Conformis gaps were logged before publication: [#288](https://github.com/cogniumhq/conformis/issues/288) for visible-label association mapping, [#289](https://github.com/cogniumhq/conformis/issues/289) for the draggable custom slider, and [#290](https://github.com/cogniumhq/conformis/issues/290) for the unnamed SVG chart.',
      '',
      'An Alfa-only WCAG 2.5.5 signal was not treated as a Conformis defect because Alfa also reports that criterion on the corrected control. Conformis reports WCAG 2.5.8 on the defect and leaves that corrected control target-clean.',
      '',
      '## Defect and backlog ledger',
      '',
      'A missed target is not automatically a product defect. The benchmark routes findings to the product, corpus, state driver, validation harness or adjudication owner according to the evidence. The 60 shared misses above are therefore covered by consolidated issues rather than 60 duplicate tickets.',
      '',
      '### Open actionable work',
      '',
      '| Owner | Issue | Evidence routed there |',
      '|---|---|---|',
      '| Cognium Conformis | [#288](https://github.com/cogniumhq/conformis/issues/288) | Visible-label association mapping |',
      '| Cognium Conformis | [#289](https://github.com/cogniumhq/conformis/issues/289) | Draggable custom slider keyboard and role coverage |',
      '| Cognium Conformis | [#290](https://github.com/cogniumhq/conformis/issues/290) | Bare SVG chart alternative coverage |',
      '| Cognium Conformis | [#307](https://github.com/cogniumhq/conformis/issues/307) | Four flashing-content cases; five target assertions |',
      '| Cognium Conformis | [#308](https://github.com/cogniumhq/conformis/issues/308) | Five media-equivalence cases; six target assertions |',
      '| Cognium Conformis | [#271](https://github.com/cogniumhq/conformis/issues/271) | Broader missing-control coverage, including machine-decidable criteria |',
      '| a11y-benchmark corpus | [#44](https://github.com/cogniumhq/a11y-benchmark/issues/44) | 38 fixtures not served by the corpus server |',
      '| a11y-benchmark corpus | [#46](https://github.com/cogniumhq/a11y-benchmark/issues/46) | Declarative drivers for 38 non-default-state cases |',
      '| a11y-benchmark corpus | [#47](https://github.com/cogniumhq/a11y-benchmark/issues/47) | Adjudication of 13 static-parse assertions missed by six engines |',
      '| a11y-benchmark corpus | [#48](https://github.com/cogniumhq/a11y-benchmark/issues/48) | Twenty-three pairs with possible undeclared confounds |',
      '| a11y-validation harness | [#12](https://github.com/cogniumhq/a11y-validation/issues/12) | Three adapters treated HTTP error pages as benchmark evidence |',
      '',
      '### Resolved or investigated findings',
      '',
      '| Owner | Issues | Outcome |',
      '|---|---|---|',
      '| a11y-benchmark corpus | [#37](https://github.com/cogniumhq/a11y-benchmark/issues/37), [#38](https://github.com/cogniumhq/a11y-benchmark/issues/38), [#39](https://github.com/cogniumhq/a11y-benchmark/issues/39) | Corrected-control scoring, AAA pooling and evidence-ledger defects were resolved before this publication. |',
      '| Cognium Conformis | [#283](https://github.com/cogniumhq/conformis/issues/283), [#284](https://github.com/cogniumhq/conformis/issues/284) | Benchmark-discovered keyboard-trap false positives were fixed and closed. |',
      '| Cognium Conformis | [#295](https://github.com/cogniumhq/conformis/issues/295) | A later 1.3.0 record-count anomaly was logged, did not change benchmark detection counts, was not reproduced in isolated reruns and was closed. |',
      '',
      'Issue status was reconciled on 2026-10-14. Links are authoritative if status changes after this report revision.',
    ] : []),
    '',
    '## Evidence and interpretation limits',
    '',
    '- Every product has one repetition; this bundle does not estimate run-to-run variance.',
    '- Native product outputs are represented by per-case SHA-256 digests. Raw Cognium Conformis proofgraph evidence and raw third-party outputs are not redistributed.',
    '- Criterion credit is conservative and requires an explicit native-rule-to-WCAG mapping. A tool can report another issue and receive no target credit.',
    '- `cannot-tell` is preserved when no mapped finding exists. It is never converted into pass.',
    '- Durations are diagnostic only and are not used as a product speed ranking.',
    latestBrowserServed
      ? '- Thirty-eight automated candidates were outside this lane: 26 AAA and eight pipeline pages were not exposed by the merged server, while four PDF/DOCX cases require native document adapters. They are excluded, not counted as scanner errors.'
      : '- The eight pipeline-integrity cases were outside this lane; the v0.1.0 HTTP server omission is tracked in [a11y-benchmark issue #19](https://github.com/cogniumhq/a11y-benchmark/issues/19).',
    '- Corrections must publish a new immutable revision and retain this bundle with a supersession link.',
    '',
    'See [method.md](method.md), [metrics.json](metrics.json), [comparison.json](comparison.json) and each product’s schema-valid `result.json` for the reproducible evidence.',
    '',
  ];
  return lines.join('\n');
}

function filesRecursively(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) return filesRecursively(file);
    return entry.name === 'SHA256SUMS' ? [] : [file];
  }).sort();
}

const indexEntries = [];
for (const bundle of bundleDirectories()) {
  const metrics = calculateMetrics(bundle);
  const publication = readJson(path.join(bundle, 'publication.json'));
  writeJson(path.join(bundle, 'metrics.json'), metrics);
  fs.writeFileSync(path.join(bundle, 'REPORT.md'), renderReport(bundle, metrics));
  const sums = filesRecursively(bundle).map((file) => {
    const relative = path.relative(bundle, file).split(path.sep).join('/');
    return `${sha256(fs.readFileSync(file)).slice('sha256:'.length)}  ${relative}`;
  });
  fs.writeFileSync(path.join(bundle, 'SHA256SUMS'), `${sums.join('\n')}\n`);
  indexEntries.push({
    id: publication.id,
    classification: publication.classification,
    corpus: publication.corpus,
    suite: metrics.suite,
    selected_cases: metrics.coverage.selected_cases,
    corpus_cases: metrics.coverage.corpus_cases,
    tools: Object.values(metrics.tools).map(({ name, version }) => ({ name, version })),
    supersedes: publication.supersedes,
    bundle: `results/${path.basename(bundle)}`,
    report: `results/${path.basename(bundle)}/REPORT.md`,
  });
  console.log(`Generated metrics, report and checksums for ${path.basename(bundle)}`);
}

const supersededBy = new Map(indexEntries
  .filter(({ supersedes }) => supersedes)
  .map(({ id, supersedes }) => [supersedes, id]));
const index = {
  format: 'cognium-a11y-benchmark-result-index',
  format_version: '1.0.0',
  entries: indexEntries.map((entry) => ({
    ...entry,
    status: supersededBy.has(entry.id) ? 'superseded' : 'current',
    ...(supersededBy.has(entry.id) ? { superseded_by: supersededBy.get(entry.id) } : {}),
  })),
};
writeJson(path.join(ROOT, 'index.json'), index);
const indexLines = [
  '# Public benchmark result index',
  '',
  'A listing means the bundle passes format and disclosure validation. It is not certification, endorsement or a conformance claim.',
  '',
  '| Bundle | Classification | Corpus | Suite | Scope | Products | Status |',
  '|---|---|---|---|---:|---:|---|',
  ...index.entries.map((entry) =>
    `| [\`${entry.id}\`](${entry.report}) | ${entry.classification} | \`${entry.corpus.version}\` | \`${entry.suite}\` | ${entry.selected_cases}/${entry.corpus_cases} | ${entry.tools.length} | ${entry.status}${entry.superseded_by ? ` by \`${entry.superseded_by}\`` : ''} |`),
  '',
  'Classifications are declared by the publisher. Corrections add a new immutable bundle and retain the superseded entry.',
  '',
];
fs.writeFileSync(path.join(ROOT, 'INDEX.md'), indexLines.join('\n'));
console.log(`Generated public index with ${index.entries.length} bundle(s)`);
