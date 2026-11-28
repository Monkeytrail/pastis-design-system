import './pastis-menu.js';
import '../task-row/pastis-task-row.js';
import '../button/pastis-button.js';

const panel = (theme, content) => `
  <section data-theme="${theme}" aria-label="${theme === 'dark' ? 'Dark' : 'Light'} theme" style="background:var(--bg-primary);color:var(--text-primary);padding:16px;flex:1 1 320px;min-width:0">
    ${content}
  </section>`;

const moreItems = `
  <pastis-menu-item value="rename" icon="edit">Rename</pastis-menu-item>
  <pastis-menu-item value="copy" icon="copy">Copy as prompt</pastis-menu-item>
  <pastis-menu-item value="move" icon="folder">Move to project…</pastis-menu-item>
  <pastis-menu-item value="archive" icon="archive" disabled>Archive</pastis-menu-item>
  <pastis-menu-item value="delete" icon="trash" destructive>Delete</pastis-menu-item>`;

/** Shows the last chosen value under the story, as an app would act on `pastis-select`. */
const withLog = (markup) => {
  const wrap = document.createElement('div');
  wrap.style.color = 'var(--text-primary)';
  wrap.innerHTML = `${markup}<p style="font-family:var(--font-family-body);color:var(--text-tertiary);font-size:var(--font-size-caption)" aria-live="polite">Chosen: <output>nothing yet</output></p>`;
  wrap.addEventListener('pastis-select', (e) => { wrap.querySelector('output').textContent = e.detail.value; });
  return wrap;
};

/**
 * A menu button: a button that opens a short list of actions. Items are slotted
 * `<pastis-menu-item value>`; choosing one fires `pastis-select { value }` and closes the menu.
 */
export default {
  title: 'Navigation/Menu',
  component: 'pastis-menu',
  tags: ['autodocs'],
  // axe violations fail the story tests (the addon's default only reports them)
  parameters: { a11y: { test: 'error' } },
  argTypes: {
    label: { control: 'text' },
    labelHidden: { control: 'boolean' },
    icon: { control: 'text' },
    align: { control: 'inline-radio', options: ['start', 'end'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    disabled: { control: 'boolean' },
  },
  args: { label: 'Actions', labelHidden: false, icon: 'more', align: 'start', size: 'md', disabled: false },
  render: ({ label, labelHidden, icon, align, size, disabled }) => withLog(`
    <pastis-menu label="${label}" icon="${icon}" align="${align}" size="${size}" ${labelHidden ? 'label-hidden' : ''} ${disabled ? 'disabled' : ''}>
      ${moreItems}
    </pastis-menu>`),
};

export const Default = {};

/** Icon-only: `label-hidden` keeps the label as the button's accessible name. */
export const IconOnly = { args: { label: 'More actions for Buy oat milk', labelHidden: true, size: 'sm' } };

export const Disabled = { args: { disabled: true } };

/** `align="end"` lines the popup up with the trigger's end edge (a trigger at the right of a row). */
export const AlignEnd = {
  render: () => withLog(`
    <div style="display:flex;justify-content:flex-end;max-width:480px">
      <pastis-menu label="Sort" icon="chevron-down" align="end">
        <pastis-menu-item value="manual">Manual</pastis-menu-item>
        <pastis-menu-item value="due">Due date</pastis-menu-item>
        <pastis-menu-item value="priority">Priority</pastis-menu-item>
        <pastis-menu-item value="title">Title</pastis-menu-item>
      </pastis-menu>
    </div>`),
};

/** The `trigger` slot replaces the built-in icon and label (here an icon and a count). */
export const SlottedTrigger = {
  render: () => withLog(`
    <pastis-menu>
      <span slot="trigger" style="display:inline-flex;gap:8px;align-items:center"><pastis-icon name="attachment" size="sm"></pastis-icon> 3 files</span>
      <pastis-menu-item value="add" icon="plus">Add a file</pastis-menu-item>
      <pastis-menu-item value="open" icon="external-link">Open the latest</pastis-menu-item>
    </pastis-menu>`),
};

const row = (title) => `
  <pastis-task-row density="compact" task-title="${title}" due="Tomorrow">
    <pastis-menu slot="actions" size="sm" icon="calendar" label="Due for ${title}" label-hidden align="end">
      <pastis-menu-item value="today" icon="today">Today</pastis-menu-item>
      <pastis-menu-item value="tomorrow">Tomorrow</pastis-menu-item>
      <pastis-menu-item value="next-week">Next week</pastis-menu-item>
      <pastis-menu-item value="none" icon="close">No due date</pastis-menu-item>
    </pastis-menu>
    <pastis-menu slot="actions" size="sm" icon="more" label="More for ${title}" label-hidden align="end">
      ${moreItems}
    </pastis-menu>
  </pastis-task-row>`;

/** In a compact task row's `actions` slot: Due and More menus, shown on hover and focus. */
export const InTaskRow = {
  render: () => withLog(`
    <div role="list" aria-label="Kitchen" style="max-width:640px;background:var(--bg-primary)">
      ${row('Order tiles')}
      ${row('Book the plumber')}
    </div>`),
};

/** Both themes. */
export const BothThemes = {
  render: () => {
    const menu = (theme) => `<pastis-menu label="Actions (${theme})" icon="more">${moreItems}</pastis-menu>`;
    return `<div style="display:flex;flex-wrap:wrap">${panel('dark', menu('dark'))}${panel('light', menu('light'))}</div>`;
  },
};
