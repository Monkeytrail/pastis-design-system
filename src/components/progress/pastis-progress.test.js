import { describe, it, expect, afterEach } from 'vitest';
import { page } from 'vitest/browser';
import axe from 'axe-core';
import '../../tokens/colors.css';
import '../../tokens/spacing.css';
import '../../tokens/typography.css';
import './pastis-progress.js';

const AXE = { runOnly: ['wcag2a', 'wcag2aa', 'wcag22aa'] };

async function mount(markup) {
  const container = document.createElement('div');
  container.innerHTML = markup;
  document.body.appendChild(container);
  await Promise.all([...container.querySelectorAll('*')].map(n => n.updateComplete).filter(Boolean));
  return { container, el: container.querySelector('pastis-progress') };
}

const visibleText = (el) => [...el.shadowRoot.querySelectorAll('.progress-header')].map(h => h.textContent.trim()).join('');

describe('pastis-progress', () => {
  let container;
  afterEach(() => container?.remove());

  it('is a progress bar named by its label, which is shown', async () => {
    const m = await mount('<pastis-progress value="3" max="5" label="Kitchen"></pastis-progress>');
    container = m.container;
    const bar = page.getByRole('progressbar', { name: 'Kitchen' });
    await expect.element(bar).toHaveAttribute('aria-valuenow', '3');
    await expect.element(bar).toHaveAttribute('aria-valuemax', '5');
    expect(visibleText(m.el)).toBe('Kitchen');
    expect(m.el.labelHidden).toBe(false);
  });

  it('label-hidden keeps the name but shows no label', async () => {
    const m = await mount('<pastis-progress value="3" max="5" label="Kitchen, 3 of 5 done" label-hidden></pastis-progress>');
    container = m.container;
    await expect.element(page.getByRole('progressbar', { name: 'Kitchen, 3 of 5 done' })).toBeInTheDocument();
    expect(m.el.shadowRoot.querySelector('.label')).toBeNull();
    expect(m.el.shadowRoot.querySelector('.progress-header')).toBeNull();
    expect(m.el.labelHidden).toBe(true);
  });

  it('label-hidden still shows the value when asked', async () => {
    const m = await mount('<pastis-progress value="40" label="Upload" label-hidden show-value></pastis-progress>');
    container = m.container;
    expect(visibleText(m.el)).toBe('40%');
  });

  it('label-hidden hides the ring\'s label too', async () => {
    const m = await mount('<pastis-progress variant="ring" value="72" label="Synced" label-hidden></pastis-progress>');
    container = m.container;
    await expect.element(page.getByRole('progressbar', { name: 'Synced' })).toBeInTheDocument();
    expect(m.el.shadowRoot.querySelector('.label')).toBeNull();
  });

  it.each(['dark', 'light'])('has no axe violations, label shown or hidden (%s)', async (theme) => {
    const m = await mount(`<div data-theme="${theme}" style="background:var(--bg-primary)">
      <pastis-progress value="3" max="5" label="Kitchen"></pastis-progress>
      <pastis-progress value="3" max="5" label="Garden" label-hidden></pastis-progress>
      <pastis-progress variant="ring" value="72" label="Synced" label-hidden></pastis-progress></div>`);
    container = m.container;
    expect((await axe.run(container, AXE)).violations.map(v => v.id)).toEqual([]);
  });
});
