import { LitElement, html, css } from 'lit';

export class PastisDivider extends LitElement {
  static properties = {
    orientation: { type: String, reflect: true },
    variant: { type: String, reflect: true },
    label: { type: String },
    spacing: { type: String, reflect: true },
    color: { type: String },
    thickness: { type: String },
  };

  static styles = css`
    :host { display: block; }

    :host([orientation="vertical"]) {
      display: inline-block;
      height: 100%;
    }

    .divider {
      display: flex;
      align-items: center;
      gap: 12px;
      border: none;
      margin: 0;
    }

    /* Horizontal */
    :host(:not([orientation])) .divider,
    :host([orientation="horizontal"]) .divider {
      width: 100%;
      flex-direction: row;
    }

    /* Vertical */
    :host([orientation="vertical"]) .divider {
      width: auto;
      height: 100%;
      flex-direction: column;
      display: inline-flex;
    }

    .line {
      flex: 1;
      background: var(--border-default, #383c44);
    }

    :host(:not([orientation])) .line,
    :host([orientation="horizontal"]) .line {
      height: var(--border-width, 1px);
    }

    :host([orientation="vertical"]) .line {
      width: var(--border-width, 1px);
      min-height: 16px;
    }

    :host([variant="subtle"]) .line {
      background: var(--border-subtle, #383c44);
      height: var(--border-width, 1px);
    }

    :host([variant="dashed"]) .line {
      background: none;
      border-top: var(--border-width, 1px) dashed var(--text-tertiary, #909498);
      height: 0;
    }

    :host([orientation="vertical"][variant="dashed"]) .line {
      border-top: none;
      border-left: var(--border-width, 1px) dashed var(--text-tertiary, #909498);
      width: 0;
      height: auto;
    }

    :host([variant="dotted"]) .line {
      background: none;
      border-top: var(--border-width, 1px) dotted var(--border-default, #383c44);
      height: 0;
    }

    :host([variant="thick"]) .line { height: 4px; }

    /* Spacing */
    :host([spacing="sm"]) { margin: 8px 0; }
    :host([spacing="md"]) { margin: 16px 0; }
    :host([spacing="lg"]) { margin: 24px 0; }
    :host([spacing="xl"]) { margin: 32px 0; }

    :host([orientation="vertical"][spacing="sm"]) { margin: 0 8px; }
    :host([orientation="vertical"][spacing="md"]) { margin: 0 16px; }
    :host([orientation="vertical"][spacing="lg"]) { margin: 0 24px; }

    .label {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-tertiary, #909498);
      white-space: nowrap;
    }
  `;

  constructor() {
    super();
    this.orientation = 'horizontal';
    this.variant = 'solid';
  }

  _hasSlottedContent() {
    if (this.querySelector('*')) return true;
    return Array.from(this.childNodes).some(
      n => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0
    );
  }

  render() {
    const lineStyle = [
      this.color ? `background:${this.color};border-color:${this.color}` : '',
      this.thickness ? `height:${this.thickness};width:${this.thickness}` : '',
    ].filter(Boolean).join(';');
    const hasContent = this.label || this._hasSlottedContent();

    return html`
      <div class="divider" role="separator" aria-orientation="${this.orientation || 'horizontal'}" part="divider">
        <span class="line" style="${lineStyle}"></span>
        ${this.label ? html`<span class="label">${this.label}</span>` : html`<slot></slot>`}
        ${hasContent ? html`<span class="line" style="${lineStyle}"></span>` : ''}
      </div>
    `;
  }
}

customElements.define('pastis-divider', PastisDivider);
