import { expect } from 'storybook/test';
import '../index.js';

const lists = [
  { value: 'groceries', label: 'Groceries' },
  { value: 'backlog', label: 'Work backlog' },
];
const priorities = [
  { value: '0', label: 'None' },
  { value: '1', label: 'Low' },
  { value: '2', label: 'Medium' },
  { value: '3', label: 'High' },
];
const tabs = [
  { id: 'list', label: 'List', content: '<p style="margin:0">Open items in list order.</p>' },
  { id: 'table', label: 'Table', content: '<p style="margin:0">Every field in a column.</p>' },
  { id: 'board', label: 'Board', badge: 3, content: '<p style="margin:0">One column per status.</p>' },
];

const rowMenu = (title) => `
  <pastis-menu slot="actions" size="sm" icon="more" label="More for ${title}" label-hidden align="end">
    <pastis-menu-item value="rename" icon="edit">Rename</pastis-menu-item>
    <pastis-menu-item value="move" icon="folder">Move to project…</pastis-menu-item>
    <pastis-menu-item value="delete" icon="trash" destructive>Delete</pastis-menu-item>
  </pastis-menu>`;

/**
 * Key components inside one element with `data-pastis-theme="calm"` (and `data-theme` when
 * given), so the story shows the calm look whatever the toolbar says.
 */
function calmPanel(mode) {
  const section = document.createElement('section');
  section.dataset.pastisTheme = 'calm';
  if (mode) section.dataset.theme = mode;
  section.setAttribute('aria-label', `Calm ${mode ?? 'light (data-theme unset)'}`);
  section.style.cssText = 'display:grid;gap:24px;padding:24px;max-width:720px;background:var(--bg-primary);color:var(--text-primary);font-family:var(--font-family-body);font-size:var(--font-size-body);line-height:var(--line-height-body)';
  section.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
      <pastis-button>Add item</pastis-button>
      <pastis-button variant="secondary">Share</pastis-button>
      <pastis-button variant="ghost">Cancel</pastis-button>
      <pastis-button variant="destructive">Delete</pastis-button>
      <pastis-menu label="Sort" icon="chevron-down">
        <pastis-menu-item value="manual">Manual</pastis-menu-item>
        <pastis-menu-item value="due">Due date</pastis-menu-item>
      </pastis-menu>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px">
      <pastis-input label="Title" placeholder="What needs doing?" value="Order tiles for the kitchen"></pastis-input>
      <pastis-select label="List"></pastis-select>
    </div>
    <pastis-segmented-control label="Priority"></pastis-segmented-control>
    <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center">
      <pastis-checkbox label="Remind me"></pastis-checkbox>
      <pastis-toggle label="Show completed" checked></pastis-toggle>
      <pastis-filter-chip label="Flagged" value="flagged" selected></pastis-filter-chip>
      <pastis-filter-chip label="Overdue" value="overdue"></pastis-filter-chip>
      <pastis-badge variant="success">Done</pastis-badge>
      <pastis-tag>groceries</pastis-tag>
    </div>
    <pastis-tabs></pastis-tabs>
    <div role="list" aria-label="Kitchen" style="--pastis-task-row-columns:[due] 7rem">
      <pastis-task-row density="compact" task-title="Order tiles" due="Tomorrow"><span slot="meta" style="grid-column: due" aria-hidden="true">Tomorrow</span>${rowMenu('Order tiles')}</pastis-task-row>
      <pastis-task-row density="compact" task-title="Book the plumber" overdue due="Yesterday" flagged><span slot="meta" style="grid-column: due" aria-hidden="true">Yesterday</span>${rowMenu('Book the plumber')}</pastis-task-row>
      <pastis-task-row density="compact" task-title="Measure the window" done>${rowMenu('Measure the window')}</pastis-task-row>
    </div>
    <pastis-progress label="3 of 5 done" value="60"></pastis-progress>
    <pastis-alert variant="success" title="Saved">Your changes are on this device and will sync.</pastis-alert>
    <pastis-alert variant="error" title="Not synced">The server refused one change.</pastis-alert>
  `;
  Object.assign(section.querySelector('pastis-select'), { options: lists, value: 'groceries' });
  Object.assign(section.querySelector('pastis-segmented-control'), { options: priorities, value: '2' });
  section.querySelector('pastis-tabs').tabs = tabs;
  return section;
}

/** Shared check: the calm personality reached the components (sentence case Inter, no mono). */
async function expectCalm(canvasElement) {
  const button = canvasElement.querySelector('pastis-button');
  await button.updateComplete;
  const native = button.shadowRoot.querySelector('button');
  await expect(getComputedStyle(native).textTransform).toBe('none');
  await expect(getComputedStyle(native).fontFamily).toMatch(/^Inter/);
}

/**
 * The calm theme: `data-pastis-theme="calm"` on `<html>` (or any ancestor) with the usual
 * `data-theme`. See **Theming** for the tokens.
 */
export default {
  title: 'Theming/Calm',
  tags: ['autodocs'],
  // axe violations fail the story tests (the addon's default only reports them)
  parameters: { a11y: { test: 'error' }, layout: 'fullscreen' },
};

/** Calm light: the Pastis paper and yellow, the calm personality. */
export const CalmLight = {
  render: () => calmPanel('light'),
  play: async ({ canvasElement }) => {
    await expectCalm(canvasElement);
    const section = canvasElement.querySelector('section');
    await expect(getComputedStyle(section).backgroundColor).toBe('rgb(244, 241, 234)');
  },
};

/** Calm dark: the Pastis near-black and yellow, the calm personality. */
export const CalmDark = {
  render: () => calmPanel('dark'),
  play: async ({ canvasElement }) => {
    await expectCalm(canvasElement);
    const section = canvasElement.querySelector('section');
    await expect(getComputedStyle(section).backgroundColor).toBe('rgb(17, 13, 10)');
  },
};

/** Both side by side. */
export const LightAndDark = {
  render: () => {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex;flex-wrap:wrap';
    for (const mode of ['light', 'dark']) {
      const panel = calmPanel(mode);
      panel.style.flex = '1 1 360px';
      // Distinct names for the two copies of the same controls
      panel.querySelectorAll('[role="list"]').forEach(l => l.setAttribute('aria-label', `Kitchen (${mode})`));
      wrap.appendChild(panel);
    }
    return wrap;
  },
};

/** A compact row keeps its actions shown while its menu is open, after the pointer leaves. */
export const OpenRowMenu = {
  render: () => calmPanel('light'),
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector('pastis-task-row');
    const menu = row.querySelector('pastis-menu');
    menu.show();
    await menu.updateComplete;
    await row.updateComplete;
    const actions = row.shadowRoot.querySelector('.actions');
    await expect(getComputedStyle(actions).opacity).toBe('1');
    menu.close();
  },
};
