import { LitElement, html, css } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

export class PastisToggle extends LitElement {
  static properties = {
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    label: { type: String },
    labelPosition: { type: String, attribute: 'label-position' },
    size: { type: String, reflect: true },
    name: { type: String },
  };

  static styles = css`
    :host { display: inline-flex; align-items: center; }

    label {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      user-select: none;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-secondary, #fff);
    }

    :host([disabled]) label { cursor: not-allowed; opacity: 0.3; }

    input { position: absolute; opacity: 0; width: 0; height: 0; }

    /* Track size, thumb size and the gap between thumb and track edge, per size. */
    :host { --_track-w: 56px; --_track-h: 28px; --_thumb: 16px; }
    :host([size="sm"]) { --_track-w: 40px; --_track-h: 22px; --_thumb: 10px; }
    :host([size="lg"]) { --_track-w: 64px; --_track-h: 32px; --_thumb: 20px; }

    .track {
      --_pad: 2px;
      /* Inner (padding-box) height minus the thumb, split evenly, so the thumb sits centred
         and keeps the same distance to the track edge on every side. */
      --_gap: calc((var(--_track-h) + 2 * var(--_pad) - var(--_thumb)) / 2);
      display: inline-flex;
      align-items: center;
      position: relative;
      width: var(--_track-w);
      height: var(--_track-h);
      background: var(--bg-elevated, #383c44);
      border: var(--border-width, 1px) solid var(--pastis-control-border, var(--border-subtle, #383c44));
      border-radius: var(--radius-full, 9999px);
      transition: border-color 120ms ease;
      flex-shrink: 0;
      padding: var(--_pad);
    }

    :host([checked]) .track { border-color: var(--action-primary, #fcba28); }

    .thumb {
      position: absolute;
      top: 50%;
      left: var(--_gap);
      width: var(--_thumb);
      height: var(--_thumb);
      background: var(--text-tertiary, #909498);
      border-radius: 50%;
      transform: translateY(-50%);
      transition: transform 120ms ease, background 120ms ease;
    }

    :host([checked]) .thumb {
      transform: translate(
        calc(var(--_track-w) + 2 * var(--_pad) - var(--_thumb) - 2 * var(--_gap)),
        -50%
      );
      background: var(--action-primary, #fcba28);
    }

    input:focus-visible ~ .track {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    .label-text { line-height: 1.4; }
  `;

  constructor() {
    super();
    this.checked = false;
    this.disabled = false;
    this.labelPosition = 'right';
    this.size = 'md';
  }

  render() {
    const labelEl = this.label ? html`<span class="label-text">${this.label}</span>` : '';
    const a11yLabel = this.label ? undefined : (this.getAttribute('aria-label') || 'Toggle');
    return html`
      <label>
        ${this.labelPosition === 'left' ? labelEl : ''}
        <input
          type="checkbox"
          .checked="${this.checked}"
          ?disabled="${this.disabled}"
          name="${this.name || ''}"
          role="switch"
          aria-checked="${this.checked}"
          aria-label="${ifDefined(a11yLabel)}"
          @change="${this._handleChange}"
        />
        <span class="track" aria-hidden="true">
          <span class="thumb"></span>
        </span>
        ${this.labelPosition !== 'left' ? labelEl : ''}
      </label>
    `;
  }

  /**
   * `pastis-change` carries the new state and is cancelable: `preventDefault()` keeps `checked`
   * as it was, so an app can keep the toggle controlled (and set `checked` itself once saved).
   */
  _handleChange(e) {
    if (this.disabled) return;
    const next = e.target.checked;
    const accepted = this.dispatchEvent(new CustomEvent('pastis-change', {
      detail: { checked: next },
      bubbles: true, composed: true, cancelable: true,
    }));
    if (accepted) {
      this.checked = next;
    } else {
      e.target.checked = this.checked;
    }
  }
}

customElements.define('pastis-toggle', PastisToggle);
