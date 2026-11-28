import { LitElement, html, css } from 'lit';

/**
 * Progress: a bar (default) or a ring showing how far something is along.
 *
 * The `label` names the progress bar and is shown with it; `label-hidden` keeps it as the
 * accessible name only (for example when the same words are already next to the bar).
 *
 * @csspart progress - The bar variant's wrapper
 * @csspart track - The bar's track (the `progressbar`)
 * @csspart bar - The bar's fill
 * @csspart ring - The ring variant (the `progressbar`)
 */
export class PastisProgress extends LitElement {
  static properties = {
    /** Current value, from 0 to `max`. */
    value: { type: Number, reflect: true },
    /** The value that means complete (default 100). */
    max: { type: Number },
    /** `bar` (default) or `ring`. */
    variant: { type: String, reflect: true },
    /** `xs`, `sm`, `md` (default), `lg` or `xl`. */
    size: { type: String, reflect: true },
    /** Overrides the fill colour (use a token, such as `var(--status-success)`). */
    color: { type: String },
    /** The progress bar's accessible name, shown above the bar (below the ring). */
    label: { type: String },
    /** Keeps the label for assistive technology only. */
    labelHidden: { type: Boolean, attribute: 'label-hidden', reflect: true },
    /** Shows the percentage. */
    showValue: { type: Boolean, attribute: 'show-value', reflect: true },
    /** Marching stripes on the fill. */
    animated: { type: Boolean, reflect: true },
    /** Unknown progress: a moving fill, no value. */
    indeterminate: { type: Boolean, reflect: true },
    /** Ring radius in px. */
    radius: { type: Number },
    /** Ring stroke width in px. */
    strokeWidth: { type: Number, attribute: 'stroke-width' },
  };

  static styles = css`
    :host { display: block; }

    .progress-wrap {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .progress-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-tertiary, #909498);
    }

    .label {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
    }

    .track {
      width: 100%;
      background: var(--bg-elevated, #383c44);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-sm, 4px);
      overflow: hidden;
    }

    /* Sizes */
    :host(:not([size])) .track,
    :host([size="md"]) .track { height: 24px; }
    :host([size="xs"]) .track { height: 12px; border-width: var(--border-width, 1px); }
    :host([size="sm"]) .track { height: 16px; border-width: var(--border-width, 1px); }
    :host([size="lg"]) .track { height: 32px; }
    :host([size="xl"]) .track { height: 40px; }

    .bar {
      height: 100%;
      border-radius: 0;
      transition: width 100ms steps(10);
      background: var(--action-primary, #fcba28);
    }

    :host([animated]) .bar {
      background: repeating-linear-gradient(
        90deg,
        var(--action-primary, #fcba28) 0px,
        var(--action-primary, #fcba28) 8px,
        rgba(252,186,40,0.4) 8px,
        rgba(252,186,40,0.4) 12px
      );
      animation: pixel-march 0.5s steps(4) infinite;
    }

    :host([indeterminate]) .bar {
      width: 40% !important;
      animation: pixel-indeterminate 1s steps(8) infinite;
    }

    @keyframes pixel-march {
      0% { background-position: 0 0; }
      100% { background-position: 12px 0; }
    }

    @keyframes pixel-indeterminate {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(350%); }
    }

    /* Ring variant */
    .ring-wrap {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      position: relative;
      flex-direction: column;
    }

    .ring-svg { transform: rotate(-90deg); }

    .ring-track {
      fill: none;
      stroke: var(--bg-elevated, #383c44);
    }

    .ring-fill {
      fill: none;
      stroke: var(--action-primary, #fcba28);
      stroke-linecap: square;
      transition: stroke-dashoffset 100ms steps(10);
    }

    .ring-value {
      position: absolute;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      color: var(--text-primary, #f9f4da);
    }

    :host([size="sm"]) .ring-value { font-size: 14px; }
    :host(:not([size])) .ring-value, :host([size="md"]) .ring-value { font-size: 18px; }
    :host([size="lg"]) .ring-value { font-size: 24px; }
    :host([size="xl"]) .ring-value { font-size: 32px; }

    @media (prefers-reduced-motion: reduce) {
      .bar {
        transition: none;
        animation: none;
      }
      :host([animated]) .bar {
        animation: none;
      }
      :host([indeterminate]) .bar {
        animation: none;
      }
      .ring-fill {
        transition: none;
      }
    }
  `;

  constructor() {
    super();
    this.value = 0;
    this.max = 100;
    this.variant = 'bar';
    this.size = 'md';
    this.animated = false;
    this.indeterminate = false;
    this.showValue = false;
    this.labelHidden = false;
    this.radius = 36;
    this.strokeWidth = 6;
  }

  _getPercentage() {
    return Math.min(100, Math.max(0, (this.value / this.max) * 100));
  }

  _renderRing() {
    const r = this.radius;
    const sw = this.strokeWidth;
    const size = (r + sw) * 2;
    const circumference = 2 * Math.PI * r;
    const pct = this._getPercentage();
    const offset = circumference - (pct / 100) * circumference;

    return html`
      <div class="ring-wrap" part="ring" role="progressbar" aria-valuenow="${this.indeterminate ? undefined : Math.round(pct)}" aria-valuemin="0" aria-valuemax="100" aria-label="${this.label || 'Progress'}">
        <svg class="ring-svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
          <circle class="ring-track" cx="${size/2}" cy="${size/2}" r="${r}" stroke-width="${sw}" />
          <circle
            class="ring-fill"
            cx="${size/2}" cy="${size/2}" r="${r}"
            stroke-width="${sw}"
            stroke-dasharray="${circumference}"
            stroke-dashoffset="${this.indeterminate ? circumference * 0.6 : offset}"
            style="${this.color ? `stroke:${this.color}` : ''}"
          />
        </svg>
        ${this.showValue && !this.indeterminate
          ? html`<span class="ring-value">${Math.round(pct)}%</span>`
          : ''}
      </div>
      ${this.label && !this.labelHidden ? html`<div class="progress-header"><span class="label">${this.label}</span></div>` : ''}
    `;
  }

  render() {
    if (this.variant === 'ring') return this._renderRing();

    const pct = this._getPercentage();
    // The track carries the name (aria-label); a hidden label is not rendered as text at all.
    const visibleLabel = this.label && !this.labelHidden;
    const valueShown = this.showValue && !this.indeterminate;

    return html`
      <div class="progress-wrap" part="progress">
        ${visibleLabel || valueShown ? html`
          <div class="progress-header">
            ${visibleLabel ? html`<span class="label">${this.label}</span>` : ''}
            ${this.showValue && !this.indeterminate ? html`<span>${Math.round(pct)}%</span>` : ''}
          </div>
        ` : ''}
        <div class="track" role="progressbar" aria-valuenow="${this.indeterminate ? undefined : this.value}" aria-valuemin="0" aria-valuemax="${this.max}" aria-label="${this.label || 'Progress'}" part="track">
          <div
            class="bar"
            style="width:${this.indeterminate ? '40%' : pct + '%'};${this.color ? `background:${this.color}` : ''}"
            part="bar"
          ></div>
        </div>
      </div>
    `;
  }
}

customElements.define('pastis-progress', PastisProgress);
