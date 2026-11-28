import { describe, it, expect, afterEach } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import axe from 'axe-core';
import '../../tokens/colors.css';
import '../../tokens/spacing.css';
import '../../tokens/typography.css';
import './pastis-tabs.js';

const AXE = { runOnly: ['wcag2a', 'wcag2aa', 'wcag22aa'] };
const TABS = [
  { id: 'items', label: 'Items' },
  { id: 'notes', label: 'Notes', badge: 2 },
  { id: 'archived', label: 'Archived', disabled: true },
  { id: 'files', label: 'Files' },
];

async function mount(attrs = '', active) {
  const container = document.createElement('div');
  container.style.fontFamily = 'serif';
  container.innerHTML = `
    <pastis-tabs ${attrs}>
      <p slot="items">Buy oat milk</p>
      <p slot="notes">Kitchen measurements</p>
      <p slot="files">plan.pdf</p>
    </pastis-tabs>`;
  document.body.appendChild(container);
  const el = container.querySelector('pastis-tabs');
  el.tabs = TABS;
  if (active) el.active = active;
  await el.updateComplete;
  await el.updateComplete;
  const changes = [];
  el.addEventListener('pastis-tab-change', e => changes.push(e.detail.tab));
  const tab = (id) => el.shadowRoot.querySelector(`[data-id="${id}"]`);
  return { container, el, changes, tab };
}

describe('pastis-tabs', () => {
  let container;
  afterEach(() => container?.remove());

  it('activates the first enabled tab and shows its slot in a labelled panel', async () => {
    const m = await mount();
    container = m.container;
    expect(m.el.active).toBe('items');
    await expect.element(page.getByRole('tab', { name: 'Items' })).toHaveAttribute('aria-selected', 'true');
    await expect.element(page.getByRole('tabpanel', { name: 'Items' })).toBeInTheDocument();
    expect(m.el.shadowRoot.querySelector('slot').name).toBe('items');
    expect(m.tab('items').getAttribute('aria-controls')).toBe('panel-items');
    expect(m.tab('notes').hasAttribute('aria-controls')).toBe(false);
  });

  it('activates a tab on click and says so', async () => {
    const m = await mount();
    container = m.container;
    await userEvent.click(m.tab('notes'));
    expect(m.changes).toEqual(['notes']);
    expect(m.el.active).toBe('notes');
  });

  it('keeps the active tab when the change is cancelled (controlled)', async () => {
    const m = await mount();
    container = m.container;
    m.el.addEventListener('pastis-tab-change', e => e.preventDefault());
    await userEvent.click(m.tab('notes'));
    await m.el.updateComplete;
    expect(m.changes).toEqual(['notes']);
    expect(m.el.active).toBe('items');
    expect(m.tab('notes').getAttribute('aria-selected')).toBe('false');
    // The app then sets `active` itself
    m.el.active = 'notes';
    await m.el.updateComplete;
    expect(m.tab('notes').getAttribute('aria-selected')).toBe('true');
  });

  it('cancelled arrow keys move focus but not the selection', async () => {
    const m = await mount();
    container = m.container;
    m.el.addEventListener('pastis-tab-change', e => e.preventDefault());
    m.tab('items').focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(m.el.shadowRoot.activeElement).toBe(m.tab('notes'));
    expect(m.el.active).toBe('items');
  });

  it('arrows skip disabled tabs; Home and End go to the ends', async () => {
    const m = await mount();
    container = m.container;
    m.tab('items').focus();
    await userEvent.keyboard('{ArrowRight}');
    await userEvent.keyboard('{ArrowRight}');
    expect(m.el.active).toBe('files');
    expect(m.el.shadowRoot.activeElement).toBe(m.tab('files'));
    await userEvent.keyboard('{Home}');
    expect(m.el.active).toBe('items');
    await userEvent.keyboard('{End}');
    expect(m.el.active).toBe('files');
    await userEvent.keyboard('{ArrowLeft}');
    expect(m.el.active).toBe('notes');
    expect(m.changes).toEqual(['notes', 'files', 'items', 'files', 'notes']);
  });

  it('does not activate a disabled tab', async () => {
    const m = await mount();
    container = m.container;
    m.tab('archived').click();
    expect(m.changes).toEqual([]);
    expect(m.el.active).toBe('items');
  });

  it('the panel inherits the font; labels are the component font, as written with label-case="none"', async () => {
    const m = await mount();
    container = m.container;
    const panel = m.el.shadowRoot.querySelector('[role="tabpanel"]');
    expect(getComputedStyle(panel).fontFamily).toBe('serif');
    expect(getComputedStyle(m.container.querySelector('p')).fontFamily).toBe('serif');
    expect(getComputedStyle(m.tab('items')).textTransform).toBe('uppercase');
    expect(getComputedStyle(m.tab('items')).fontFamily).toContain('JetBrains Mono');
    m.el.setAttribute('label-case', 'none');
    await m.el.updateComplete;
    expect(getComputedStyle(m.tab('items')).textTransform).toBe('none');
  });

  it.each(['dark', 'light'])('has no axe violations (%s)', async (theme) => {
    const m = await mount('', 'notes');
    container = m.container;
    container.dataset.theme = theme;
    container.style.background = 'var(--bg-primary)';
    expect((await axe.run(container, AXE)).violations.map(v => v.id)).toEqual([]);
  });
});
