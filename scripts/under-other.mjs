// Disclosure of `underOther`: a control firing on a corrected page under a
// criterion the page does not declare. The count, the names and the movement
// against the previous bundle are published. Nothing here is a false positive
// — none of it has been adjudicated — and none of it is an input to a headline
// figure. conformis#1221.

const KEY_SEP = String.fromCharCode(0);

export function bundleRecordsUnderOther(cases) {
  return Array.isArray(cases) && cases.some((row) => row && Object.hasOwn(row, 'under_other'));
}

function wcagCriteria(value) {
  return [...new Set((Array.isArray(value) ? value : []).map(String))]
    .filter((criterion) => /^[0-9]+\.[0-9]+\.[0-9]+$/.test(criterion))
    .sort();
}

function publicToken(value, pattern) {
  return typeof value === 'string' && pattern.test(value) ? value : null;
}

const CONTROL_ID = /^[A-Za-z0-9][A-Za-z0-9._/-]{0,80}$/;
const PAGE_ID = /^(?!\/)(?!.*\.\.)[A-Za-z0-9_./-]{1,200}$/;
const BUNDLE_NAME = /^(?:bench-\d{4}-\d{2}-\d{2}[a-h]?\.json|\d{4}-\d{2}-\d{2}[A-Za-z0-9._-]{0,120})$/;

/** Corrected-page entries from one bench row, one per control. Other expectations contribute nothing. */
export function underOtherFromBenchRow(row) {
  if (row?.expectation !== 'must-not-report') return [];
  const by = new Map();
  for (const item of row.underOther ?? []) {
    const control = publicToken(item?.control, CONTROL_ID);
    if (!control || control.includes('..')) continue;
    const criteria = wcagCriteria(item?.criteria);
    const at = by.get(control);
    if (at) at.criteria = wcagCriteria([...at.criteria, ...criteria]);
    else by.set(control, { control, criteria });
  }
  return [...by.values()].sort((a, b) => (a.control < b.control ? -1 : 1));
}

function entryOf(page, control, criteria) {
  const safePage = publicToken(page, PAGE_ID);
  const safeControl = publicToken(control, CONTROL_ID);
  if (!safePage || !safeControl || safeControl.includes('..')) return null;
  return { page: safePage, control: safeControl, criteria: wcagCriteria(criteria) };
}

/** Named entries on corrected controls (`mode: safe`), in a stable order. */
export function collectUnderOther(cases) {
  const by = new Map();
  for (const row of cases ?? []) {
    if (row?.mode !== 'safe' || !Array.isArray(row.under_other)) continue;
    for (const item of row.under_other) {
      const entry = entryOf(row.id, item?.control, item?.criteria);
      if (!entry) continue;
      const key = `${entry.page}${KEY_SEP}${entry.control}`;
      const at = by.get(key);
      if (at) at.criteria = wcagCriteria([...at.criteria, ...entry.criteria]);
      else by.set(key, entry);
    }
  }
  return [...by.values()].sort((a, b) => (a.page === b.page
    ? (a.control < b.control ? -1 : 1)
    : (a.page < b.page ? -1 : 1)));
}

function criteriaKey(criteria) {
  return wcagCriteria(criteria).join(',');
}

export function diffUnderOther(entries, previous) {
  const key = (entry) => `${entry.page}${KEY_SEP}${entry.control}`;
  const had = new Map(previous.map((entry) => [key(entry), entry]));
  const has = new Set(entries.map(key));
  const recriteria = entries.flatMap((entry) => {
    const before = had.get(key(entry));
    return before && criteriaKey(before.criteria) !== criteriaKey(entry.criteria)
      ? [{ entry, was: wcagCriteria(before.criteria) }]
      : [];
  });
  return {
    added: entries.filter((entry) => !had.has(key(entry))),
    gone: previous.filter((entry) => !has.has(key(entry))),
    recriteria,
  };
}

function figureEntries(value) {
  return (Array.isArray(value) ? value : []).map((entry) => entryOf(entry?.page, entry?.control, entry?.criteria)).filter(Boolean);
}

/**
 * The bench's own `underOther` figure, reduced to public fields. `adjudicated`
 * is always false: this ticket does not assert a verdict the bench did not reach.
 * Returns null when the bench file predates the figure.
 */
export function publicUnderOtherFigure(figure) {
  if (!figure || typeof figure !== 'object' || Array.isArray(figure)) return null;
  const entries = figureEntries(figure.entries);
  const added = figureEntries(figure.added);
  const gone = figureEntries(figure.gone);
  const recriteria = (Array.isArray(figure.recriteria) ? figure.recriteria : []).flatMap((item) => {
    const entry = entryOf(item?.entry?.page, item?.entry?.control, item?.entry?.criteria);
    return entry ? [{ entry, was: wcagCriteria(item.was) }] : [];
  });
  const previous = publicToken(figure.previousBundle ?? figure.previous_bundle, BUNDLE_NAME);
  const before = Number.isInteger(figure.before) && figure.before >= 0 ? figure.before : null;
  if (!entries.length && !added.length && !gone.length && before === null) return null;
  return {
    adjudicated: false,
    count: entries.length,
    previous_bundle: previous,
    before,
    entries,
    added,
    gone,
    recriteria,
  };
}

function nameEntry(entry) {
  const criteria = entry.criteria.length ? entry.criteria.join(', ') : 'no wcag criterion';
  return `\`${entry.control}\` (${criteria}) on \`${entry.page}\``;
}

/**
 * Markdown lines for the bundle report. Empty when this bundle did not record
 * `under_other` (already published bundles) or when there is nothing to disclose.
 * A previous published bundle that recorded the field wins over the bench figure,
 * because the change the report owes is the one between two published bundles.
 */
export function underOtherDisclosureLines({
  cases,
  previousCases = null,
  previousBundleId = null,
  benchFigure = null,
} = {}) {
  if (!bundleRecordsUnderOther(cases)) return [];
  const entries = collectUnderOther(cases);
  const published = previousCases && bundleRecordsUnderOther(previousCases)
    ? diffUnderOther(entries, collectUnderOther(previousCases))
    : null;
  const figure = !published ? publicUnderOtherFigure(benchFigure) : null;
  const before = published ? collectUnderOther(previousCases).length : figure?.before ?? null;
  const added = published ? published.added : figure?.added ?? [];
  const gone = published ? published.gone : figure?.gone ?? [];
  const recriteria = published ? published.recriteria : figure?.recriteria ?? [];
  const previousName = published ? previousBundleId : figure?.previous_bundle ?? null;
  if (!entries.length && !gone.length) return [];

  const lines = [
    '## Undeclared findings on corrected controls (`underOther`)',
    '',
    `underOther count: ${entries.length}.`,
    '',
    'A corrected control that fires under a criterion the page does not declare lands in `underOther`. These are not adjudicated false positives. None has been adjudicated, and this report does not call them false positives. This is a disclosure, not a rescoring. The headline figures are unchanged.',
    '',
  ];
  if (entries.length) {
    lines.push(
      '| Page | Control | Criteria the page does not declare |',
      '|---|---|---|',
      ...entries.map((entry) => `| \`${entry.page}\` | \`${entry.control}\` | ${entry.criteria.join(', ') || 'no wcag criterion'} |`),
      '',
    );
  }
  if (before !== null) {
    const against = previousName ? ` \`${previousName}\`` : '';
    lines.push(`Trend against the previous bundle${against}: ${before} → ${entries.length}.`);
    for (const entry of added) {
      lines.push(`Change since the previous bundle: new underOther entry ${nameEntry(entry)}.`);
    }
    for (const entry of gone) {
      lines.push(`Change since the previous bundle: ${nameEntry(entry)} is gone.`);
    }
    for (const { entry, was } of recriteria) {
      const wasText = was.length ? was.join(', ') : 'no wcag criterion';
      const nowText = entry.criteria.length ? entry.criteria.join(', ') : 'no wcag criterion';
      lines.push(`Change since the previous bundle: \`${entry.control}\` on \`${entry.page}\` was ${wasText}, now ${nowText}.`);
    }
    if (!added.length && !gone.length && !recriteria.length) {
      lines.push('Unchanged since the previous bundle.');
    }
    lines.push('');
  }
  return lines;
}
