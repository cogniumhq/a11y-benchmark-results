import assert from 'node:assert/strict';
import test from 'node:test';

import { underOtherDisclosureLines } from './under-other.mjs';

const headline = '| Corrected controls target-clean | 106/107 (99%) |';

const previous = [
  {
    id: 'scenario-safe_native_button',
    mode: 'safe',
    under_other: [{ control: 'C/1.1.1', criteria: ['1.1.1'] }],
  },
  {
    id: 'scenario-safe_dragging_required',
    mode: 'safe',
    under_other: [],
  },
];

const current = [
  {
    id: 'scenario-safe_native_button',
    mode: 'safe',
    under_other: [{ control: 'C/1.1.1', criteria: ['1.1.1'] }],
  },
  {
    id: 'scenario-safe_dragging_required',
    mode: 'safe',
    under_other: [{ control: 'AX-41/1.3.3', criteria: ['1.3.3'] }],
  },
];

test('the report names underOther controls, calls out a new entry, and leaves the headline', () => {
  const before = structuredClone(current);
  const disclosure = underOtherDisclosureLines({
    cases: current,
    previousCases: previous,
    previousBundleId: '2026-11-24-fixture',
  });
  const report = [headline, '', ...disclosure].join('\n');

  assert.equal(report.startsWith(headline), true);
  assert.equal(report.split('106/107').length - 1, 1);
  assert.match(report, /`C\/1\.1\.1`/);
  assert.match(report, /`AX-41\/1\.3\.3`/);
  assert.match(report, /underOther count: 2/);
  assert.match(report, /Trend against the previous bundle `2026-11-24-fixture`: 1 → 2\./);
  assert.match(report, /Change since the previous bundle: new underOther entry `AX-41\/1\.3\.3` \(1\.3\.3\) on `scenario-safe_dragging_required`\./);
  assert.match(report, /These are not adjudicated false positives\./);
  assert.match(report, /The headline figures are unchanged\./);
  assert.deepEqual(current, before);
});

test('a bundle that never recorded underOther gets no disclosure, so a published report is left alone', () => {
  assert.deepEqual(underOtherDisclosureLines({
    cases: [{ id: 'scenario-safe_native_button', mode: 'safe', automated_findings: 3 }],
  }), []);
});

test('the bench figure names a new control when no earlier published bundle recorded underOther', () => {
  const report = underOtherDisclosureLines({
    cases: current,
    benchFigure: {
      adjudicated: true,
      before: 1,
      previousBundle: 'bench-2026-11-24.json',
      entries: [],
      added: [{ page: 'scenarios/safe_dragging_required.html', control: 'AX-41/1.3.3', criteria: ['1.3.3'] }],
      gone: [],
    },
  }).join('\n');

  assert.match(report, /Trend against the previous bundle `bench-2026-11-24\.json`: 1 → 2\./);
  assert.match(report, /new underOther entry `AX-41\/1\.3\.3`/);
  assert.match(report, /not adjudicated false positives/);
  assert.doesNotMatch(report, /adjudicated: true/);
});
