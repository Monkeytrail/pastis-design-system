import { describe, it, expect, afterEach } from 'vitest';
import './colors.css';
import './typography.css';
import './calm.css';

/** Relative luminance of an `rgb(r, g, b)` colour (WCAG 2). */
function luminance(rgb) {
  const [r, g, b] = rgb.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const BACKGROUNDS = ['--bg-primary', '--bg-secondary', '--bg-card', '--bg-elevated', '--bg-overlay'];

describe('colour tokens', () => {
  let el;
  afterEach(() => el?.remove());

  /** Each token resolved to a computed colour in the given theme. */
  function resolve(theme, tokens) {
    el = document.createElement('div');
    el.dataset.theme = theme;
    el.innerHTML = tokens.map(t => `<span style="color: var(${t})"></span>`).join('');
    document.body.appendChild(el);
    return Object.fromEntries(tokens.map((t, i) => [t, getComputedStyle(el.children[i]).color]));
  }

  it.each(['dark', 'light'])('--text-error is at least 4.5:1 on every background (%s)', (theme) => {
    const colours = resolve(theme, ['--text-error', ...BACKGROUNDS]);
    for (const bg of BACKGROUNDS) {
      expect(ratio(colours['--text-error'], colours[bg]), bg).toBeGreaterThanOrEqual(4.5);
    }
  });

  it.each(['dark', 'light'])('--action-secondary (secondary buttons\' text) is at least 4.5:1 on every background, and its text on it (%s)', (theme) => {
    const colours = resolve(theme, ['--action-secondary', '--action-secondary-text', ...BACKGROUNDS]);
    for (const bg of BACKGROUNDS) {
      expect(ratio(colours['--action-secondary'], colours[bg]), bg).toBeGreaterThanOrEqual(4.5);
    }
    expect(ratio(colours['--action-secondary-text'], colours['--action-secondary'])).toBeGreaterThanOrEqual(4.5);
  });

  it.each(['dark', 'light'])('status text (--text-success, -warning, -info, -error) is at least 4.5:1 on every background (%s)', (theme) => {
    const text = ['--text-success', '--text-warning', '--text-info', '--text-error'];
    const colours = resolve(theme, [...text, ...BACKGROUNDS]);
    for (const t of text) for (const bg of BACKGROUNDS) {
      expect(ratio(colours[t], colours[bg]), `${t} on ${bg}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it.each(['dark', 'light'])('--border-focus is at least 3:1 on every background (%s)', (theme) => {
    const colours = resolve(theme, ['--border-focus', ...BACKGROUNDS]);
    for (const bg of BACKGROUNDS) {
      expect(ratio(colours['--border-focus'], colours[bg]), bg).toBeGreaterThanOrEqual(3);
    }
  });
});

/** [text on top, the colour under it]: buttons and tinted fills. */
const ON_ACTION = [
  ['--action-primary-text', '--action-primary'],
  ['--action-primary-text', '--action-primary-hover'],
  ['--action-primary-text', '--action-primary-pressed'],
  ['--action-secondary-text', '--action-secondary'],
  ['--action-destructive-text', '--action-destructive'],
];

describe('calm theme tokens', () => {
  let el;
  afterEach(() => el?.remove());

  /** Each token resolved inside `<div data-pastis-theme="calm" data-theme=…>` (unset when null). */
  function resolveCalm(theme, tokens, { surface } = {}) {
    el = document.createElement('div');
    el.dataset.pastisTheme = 'calm';
    if (theme) el.dataset.theme = theme;
    const host = surface ? document.createElement('div') : el;
    if (surface) { host.dataset.surface = surface; el.appendChild(host); }
    host.insertAdjacentHTML('beforeend', tokens.map(t => `<span style="color: var(${t})"></span>`).join(''));
    document.body.appendChild(el);
    const spans = host.querySelectorAll('span');
    return Object.fromEntries(tokens.map((t, i) => [t, getComputedStyle(spans[i]).color]));
  }

  // Contrast is the palette's (the tests above): the calm theme sets no colour.
  it.each(['light', 'dark'])('text on action colours is at least 4.5:1 (calm %s)', (theme) => {
    const c = resolveCalm(theme, ON_ACTION.flat());
    for (const [fg, bg] of ON_ACTION) expect(ratio(c[fg], c[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
  });

  it.each([
    ['dark', 'rgb(17, 13, 10)'],
    ['light', 'rgb(244, 241, 234)'],
    [null, 'rgb(17, 13, 10)'],
  ])('uses the Pastis palette: calm %s has its background', (theme, bg) => {
    const c = resolveCalm(theme, ['--bg-primary', '--action-primary']);
    expect(c['--bg-primary']).toBe(bg);
    // The yellow accent.
    expect(c['--action-primary']).toBe('rgb(252, 186, 40)');
  });

  it('data-surface="inverse" flips calm light to the dark palette', () => {
    const c = resolveCalm('light', ['--bg-primary'], { surface: 'inverse' });
    expect(c['--bg-primary']).toBe('rgb(17, 13, 10)');
  });

  it('without the attribute the Pastis palette is unchanged', () => {
    el = document.createElement('div');
    el.innerHTML = `<span style="color: var(--bg-primary)"></span>
      <div data-theme="light"><span style="color: var(--bg-primary)"></span></div>`;
    document.body.appendChild(el);
    const [dark, light] = el.querySelectorAll('span');
    expect(getComputedStyle(dark).color).toBe('rgb(17, 13, 10)');
    expect(getComputedStyle(light).color).toBe('rgb(244, 241, 234)');
  });

  it('sets the personality tokens: Inter, sentence case, no letter-spacing', () => {
    el = document.createElement('div');
    el.dataset.pastisTheme = 'calm';
    el.innerHTML = `<span style="font-family: var(--pastis-control-font); text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, 0.05em)">Label</span>`;
    document.body.appendChild(el);
    const style = getComputedStyle(el.firstElementChild);
    expect(style.fontFamily).toMatch(/^Inter/);
    expect(style.textTransform).toBe('none');
    expect(style.letterSpacing).toBe('normal');
  });
});

