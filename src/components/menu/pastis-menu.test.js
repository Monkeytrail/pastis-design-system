import { describe, it, expect, afterEach } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import axe from 'axe-core';
import '../../tokens/colors.css';
import '../../tokens/spacing.css';
import '../../tokens/typography.css';
import './pastis-menu.js';
import '../task-row/pastis-task-row.js';
import * as pastis from '../../index.js';

const AXE = { runOnly: ['wcag2a', 'wcag2aa', 'wcag22aa'] };

const ITEMS = `
  <pastis-menu-item value="rename" icon="edit">Rename</pastis-menu-item>
  <pastis-menu-item value="duplicate">Duplicate</pastis-menu-item>
  <pastis-menu-item value="archive" disabled>Archive</pastis-menu-item>
  <pastis-menu-item value="delete" icon="trash" destructive>Delete</pastis-menu-item>`;

async function mount(attrs = 'label="Actions"', items = ITEMS, wrapper = (m) => m) {
  const container = document.createElement('div');
  container.innerHTML = `
    <button id="before">Before</button>
    ${wrapper(`<pastis-menu ${attrs}>${items}</pastis-menu>`)}
    <button id="after">After</button>`;
  document.body.appendChild(container);
  await settle(container);
  const el = container.querySelector('pastis-menu');
  const chosen = [];
  el.addEventListener('pastis-select', e => chosen.push(e.detail.value));
  const trigger = el.shadowRoot.querySelector('.trigger');
  const popup = el.shadowRoot.querySelector('[role="menu"]');
  const item = (value) => el.querySelector(`pastis-menu-item[value="${value}"]`);
  return { container, el, chosen, trigger, popup, item };
}

async function settle(root) {
  await Promise.all([...root.querySelectorAll('*')].map(n => n.updateComplete).filter(Boolean));
  await new Promise(r => requestAnimationFrame(r));
}

const focused = () => {
  let el = document.activeElement;
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
  return el;
};

describe('pastis-menu', () => {
  let container;
  afterEach(() => container?.remove());

  // ─── Default render ───────────────────────────────────────────────────────

  it('fires pastis-menu-toggle { open } on every open and close, not on first render', async () => {
    const m = await mount();
    container = m.container;
    const toggles = [];
    container.addEventListener('pastis-menu-toggle', e => toggles.push(e.detail.open));
    await settle(container);
    expect(toggles).toEqual([]);
    await userEvent.click(m.trigger);
    await m.el.updateComplete;
    await userEvent.keyboard('{Escape}');
    await m.el.updateComplete;
    expect(toggles).toEqual([true, false]);
  });

  it('the open popup takes pointer events inside an ancestor with pointer-events: none', async () => {
    const m = await mount('label="Actions"', ITEMS, (menu) => `<div style="pointer-events: none">${menu}</div>`);
    container = m.container;
    m.el.show();
    await m.el.updateComplete;
    expect(getComputedStyle(m.popup).pointerEvents).toBe('auto');
    await userEvent.click(page.getByRole('menuitem', { name: 'Delete' }));
    expect(m.chosen).toEqual(['delete']);
  });


  it('is a closed menu button named by its label', async () => {
    const m = await mount('label="Actions" icon="more"');
    container = m.container;
    const button = page.getByRole('button', { name: 'Actions' });
    await expect.element(button).toHaveAttribute('aria-haspopup', 'menu');
    await expect.element(button).toHaveAttribute('aria-expanded', 'false');
    expect(m.popup.hidden).toBe(true);
    expect(m.trigger.querySelector('pastis-icon').getAttribute('name')).toBe('more');
    expect(m.trigger.textContent.trim()).toBe('Actions');
    expect(m.el.open).toBe(false);
    expect(m.el.disabled).toBe(false);
    expect(m.el.labelHidden).toBe(false);
    expect(customElements.get('pastis-menu')).toBe(pastis.PastisMenu);
    expect(customElements.get('pastis-menu-item')).toBe(pastis.PastisMenuItem);
  });

  it('items are menuitems; disabled ones say so', async () => {
    const m = await mount();
    container = m.container;
    expect(m.item('rename').getAttribute('role')).toBe('menuitem');
    expect(m.item('rename').getAttribute('tabindex')).toBe('-1');
    expect(m.item('archive').getAttribute('aria-disabled')).toBe('true');
    expect(m.item('rename').hasAttribute('aria-disabled')).toBe(false);
    expect(m.item('rename').shadowRoot.querySelector('pastis-icon').getAttribute('name')).toBe('edit');
    expect(m.item('duplicate').shadowRoot.querySelector('pastis-icon')).toBeNull();
    m.item('archive').disabled = false;
    await m.item('archive').updateComplete;
    expect(m.item('archive').hasAttribute('aria-disabled')).toBe(false);
  });

  it('label-hidden makes an icon-only trigger that keeps the label as its name', async () => {
    const m = await mount('label="More for Buy oat milk" icon="more" label-hidden');
    container = m.container;
    await expect.element(page.getByRole('button', { name: 'More for Buy oat milk' })).toBeInTheDocument();
    expect(m.trigger.textContent.trim()).toBe('');
    const { width, height } = m.trigger.getBoundingClientRect();
    expect(width).toBeGreaterThanOrEqual(24);
    expect(height).toBeGreaterThanOrEqual(24);
  });

  it('the trigger slot replaces the built-in content', async () => {
    const m = await mount('label="Ignored" icon="more"', `<span slot="trigger">3 files</span>${ITEMS}`);
    container = m.container;
    await expect.element(page.getByRole('button', { name: '3 files' })).toBeInTheDocument();
  });

  // ─── Opening, choosing ────────────────────────────────────────────────────

  it('a click opens the menu on its first item; choosing fires pastis-select, closes, refocuses', async () => {
    const m = await mount();
    container = m.container;
    await userEvent.click(m.trigger);
    await settle(m.container);
    expect(m.el.open).toBe(true);
    expect(m.trigger.getAttribute('aria-expanded')).toBe('true');
    expect(m.popup.matches(':popover-open')).toBe(true);
    await expect.element(page.getByRole('menu', { name: 'Actions' })).toBeVisible();
    expect(focused()).toBe(m.item('rename'));
    await userEvent.click(m.item('delete'));
    await settle(m.container);
    expect(m.chosen).toEqual(['delete']);
    expect(m.el.open).toBe(false);
    expect(m.popup.matches(':popover-open')).toBe(false);
    expect(focused()).toBe(m.trigger);
  });

  it('focus is on the trigger when pastis-select fires, so a handler can move it', async () => {
    const m = await mount();
    container = m.container;
    let focusAtSelect;
    m.el.addEventListener('pastis-select', () => { focusAtSelect = focused(); m.container.querySelector('#after').focus(); });
    await userEvent.click(m.trigger);
    await settle(m.container);
    await userEvent.click(m.item('rename'));
    await settle(m.container);
    expect(focusAtSelect).toBe(m.trigger);
    expect(focused()).toBe(m.container.querySelector('#after'));
  });

  it('a second click on the trigger closes it', async () => {
    const m = await mount();
    container = m.container;
    await userEvent.click(m.trigger);
    await settle(m.container);
    await userEvent.click(m.trigger);
    await settle(m.container);
    expect(m.el.open).toBe(false);
  });

  it('a disabled item is focusable but cannot be chosen', async () => {
    const m = await mount();
    container = m.container;
    await userEvent.click(m.trigger);
    await settle(m.container);
    // Playwright refuses to click an aria-disabled element
    m.item('archive').click();
    await settle(m.container);
    expect(m.chosen).toEqual([]);
    expect(m.el.open).toBe(true);
  });

  it('a click outside closes it without choosing', async () => {
    const m = await mount();
    container = m.container;
    await userEvent.click(m.trigger);
    await settle(m.container);
    await userEvent.click(m.container.querySelector('#after'));
    await settle(m.container);
    expect(m.el.open).toBe(false);
    expect(m.chosen).toEqual([]);
  });

  it('a disabled menu does not open', async () => {
    const m = await mount('label="Actions" disabled');
    container = m.container;
    await expect.element(page.getByRole('button', { name: 'Actions' })).toBeDisabled();
    m.el.show();
    await settle(m.container);
    expect(m.el.open).toBe(false);
  });

  // ─── Keyboard ─────────────────────────────────────────────────────────────

  it.each([['{Enter}'], [' '], ['{ArrowDown}']])('%s on the trigger opens on the first item', async (key) => {
    const m = await mount();
    container = m.container;
    m.el.focus();
    await userEvent.keyboard(key);
    await settle(m.container);
    expect(m.el.open).toBe(true);
    expect(focused()).toBe(m.item('rename'));
  });

  it('ArrowUp on the trigger opens on the last item', async () => {
    const m = await mount();
    container = m.container;
    m.el.focus();
    await userEvent.keyboard('{ArrowUp}');
    await settle(m.container);
    expect(focused()).toBe(m.item('delete'));
  });

  it('arrows wrap, Home and End go to the ends, disabled items included', async () => {
    const m = await mount();
    container = m.container;
    m.el.focus();
    await userEvent.keyboard('{ArrowDown}');
    await settle(m.container);
    await userEvent.keyboard('{ArrowDown}');
    expect(focused()).toBe(m.item('duplicate'));
    await userEvent.keyboard('{ArrowDown}');
    expect(focused()).toBe(m.item('archive'));
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    expect(focused()).toBe(m.item('rename'));
    await userEvent.keyboard('{ArrowUp}');
    expect(focused()).toBe(m.item('delete'));
    await userEvent.keyboard('{Home}');
    expect(focused()).toBe(m.item('rename'));
    await userEvent.keyboard('{End}');
    expect(focused()).toBe(m.item('delete'));
  });

  it('typed characters move to the next item starting with them', async () => {
    const m = await mount('label="Actions"', `
      <pastis-menu-item value="today">Today</pastis-menu-item>
      <pastis-menu-item value="tomorrow">Tomorrow</pastis-menu-item>
      <pastis-menu-item value="next">Next week</pastis-menu-item>
      <pastis-menu-item value="none">No due date</pastis-menu-item>`);
    container = m.container;
    m.el.focus();
    await userEvent.keyboard('{ArrowDown}');
    await settle(m.container);
    await userEvent.keyboard('n');
    expect(focused()).toBe(m.item('next'));
    await new Promise(r => setTimeout(r, 600));
    await userEvent.keyboard('n');
    expect(focused()).toBe(m.item('none'));
    await new Promise(r => setTimeout(r, 600));
    await userEvent.keyboard('tom');
    expect(focused()).toBe(m.item('tomorrow'));
    expect(m.chosen).toEqual([]);
  });

  it('Enter and Space choose the focused item', async () => {
    const m = await mount();
    container = m.container;
    m.el.focus();
    await userEvent.keyboard('{ArrowDown}');
    await settle(m.container);
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await settle(m.container);
    expect(m.chosen).toEqual(['duplicate']);
    expect(m.el.open).toBe(false);
    expect(focused()).toBe(m.trigger);
    await userEvent.keyboard('{ArrowUp}');
    await settle(m.container);
    await userEvent.keyboard(' ');
    await settle(m.container);
    expect(m.chosen).toEqual(['duplicate', 'delete']);
    // Space's keyup on the trigger does not reopen the menu
    expect(m.el.open).toBe(false);
  });

  it('Escape closes, returns focus to the trigger and does not reach the page', async () => {
    const m = await mount();
    container = m.container;
    const escapes = [];
    const onKey = e => { if (e.key === 'Escape') escapes.push(e); };
    document.addEventListener('keydown', onKey);
    try {
      m.el.focus();
      await userEvent.keyboard('{ArrowDown}');
      await settle(m.container);
      await userEvent.keyboard('{Escape}');
      await settle(m.container);
      expect(m.el.open).toBe(false);
      expect(focused()).toBe(m.trigger);
      expect(escapes).toEqual([]);
    } finally {
      document.removeEventListener('keydown', onKey);
    }
  });

  it('Tab closes the menu and moves on past the trigger', async () => {
    const m = await mount();
    container = m.container;
    m.el.focus();
    await userEvent.keyboard('{ArrowDown}');
    await settle(m.container);
    await userEvent.keyboard('{Tab}');
    await settle(m.container);
    expect(m.el.open).toBe(false);
    expect(focused()).toBe(m.container.querySelector('#after'));
  });

  // ─── Position ─────────────────────────────────────────────────────────────

  it('opens below the trigger, lined up with its start edge', async () => {
    const m = await mount();
    container = m.container;
    await userEvent.click(m.trigger);
    await settle(m.container);
    const t = m.trigger.getBoundingClientRect();
    const p = m.popup.getBoundingClientRect();
    expect(p.top).toBeGreaterThanOrEqual(t.bottom);
    expect(Math.abs(p.left - Math.max(8, t.left))).toBeLessThanOrEqual(1);
  });

  it('align="end" lines up with the end edge; it stays inside the viewport', async () => {
    const m = await mount('label="Actions" align="end"', ITEMS,
      menu => `<div style="position:fixed;top:8px;right:8px">${menu}</div>`);
    container = m.container;
    await userEvent.click(m.trigger);
    await settle(m.container);
    const t = m.trigger.getBoundingClientRect();
    const p = m.popup.getBoundingClientRect();
    expect(Math.abs(p.right - t.right)).toBeLessThanOrEqual(1);
    expect(p.right).toBeLessThanOrEqual(document.documentElement.clientWidth);
  });

  it('opens above when there is no room below', async () => {
    const m = await mount('label="Actions"', ITEMS,
      menu => `<div style="position:fixed;bottom:8px;left:8px">${menu}</div>`);
    container = m.container;
    await userEvent.click(m.trigger);
    await settle(m.container);
    const t = m.trigger.getBoundingClientRect();
    const p = m.popup.getBoundingClientRect();
    expect(p.bottom).toBeLessThanOrEqual(t.top);
    expect(p.top).toBeGreaterThanOrEqual(0);
    expect(m.popup.dataset.placement).toBe('above');
  });

  // ─── In a task row ────────────────────────────────────────────────────────

  it('works in a compact task row\'s actions slot, above the row\'s clipping', async () => {
    const m = await mount('slot="actions" size="sm" icon="more" label="More for Order tiles" label-hidden align="end"', ITEMS,
      menu => `<div role="list" aria-label="Kitchen" style="max-width:480px"><pastis-task-row density="compact" task-title="Order tiles" style="overflow:hidden">${menu}</pastis-task-row></div>`);
    container = m.container;
    const row = m.container.querySelector('pastis-task-row');
    await row.updateComplete;
    m.el.focus();
    await userEvent.keyboard('{Enter}');
    await settle(m.container);
    expect(m.el.open).toBe(true);
    await expect.element(page.getByRole('menu', { name: 'More for Order tiles' })).toBeVisible();
    // The focused item keeps the row's actions visible (focus-within)
    expect(row.matches(':focus-within')).toBe(true);
    await userEvent.keyboard('{End}{Enter}');
    await settle(m.container);
    expect(m.chosen).toEqual(['delete']);
    expect(focused()).toBe(m.trigger);
  });

  // ─── Accessibility ────────────────────────────────────────────────────────

  it.each(['dark', 'light'])('has no axe violations, closed and open (%s)', async (theme) => {
    const m = await mount('label="More for Buy oat milk" icon="more" label-hidden', ITEMS,
      menu => `<div data-theme="${theme}" style="background:var(--bg-primary);color:var(--text-primary);padding:8px">${menu}</div>`);
    container = m.container;
    expect((await axe.run(container, AXE)).violations.map(v => v.id)).toEqual([]);
    await userEvent.click(m.trigger);
    await settle(m.container);
    // Focus the destructive item too: its focused background must keep the contrast
    await userEvent.keyboard('{End}');
    expect((await axe.run(container, AXE)).violations.map(v => v.id)).toEqual([]);
  });
});
