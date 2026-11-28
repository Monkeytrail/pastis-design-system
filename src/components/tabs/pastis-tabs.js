import { LitElement, html, css, nothing } from 'lit';

/**
 * Tabs: a tab list and the active tab's panel.
 *
 * - **Tabs:** the `tabs` property, `[{ id, label, icon?, badge?, disabled?, content? }]`. The
 *   panel shows the active tab's `content`, else the slot named after its `id`.
 * - **Keyboard:** Tab reaches the active tab; Arrow Left/Right move to the previous/next enabled
 *   tab and activate it, Home/End the first/last; Enter or Space activate.
 * - **Event:** `pastis-tab-change` with `detail { tab }`, cancelable: `preventDefault()` keeps
 *   `active` as it was, so an app can keep the tabs controlled (for example, following the URL).
 * - **Font:** labels are the component font (`--pastis-control-font`, `--pastis-label-case`:
 *   mono and uppercase in the Pastis look, Inter as written in the calm theme; always as written
 *   with `label-case="none"`); the panel inherits the page's font, so slotted content looks as it
 *   does elsewhere.
 *
 * @fires pastis-tab-change - A tab was activated, detail { tab }; cancelable
 * @csspart tablist - The tab list
 * @csspart tab - Each tab button
 * @csspart panel - The tab panel
 */
export class PastisTabs extends LitElement {
  static properties = {
    /** The tabs: `[{ id, label, icon?, badge?, disabled?, content? }]`. */
    tabs: { type: Array },
    /** The active tab's `id`; the first enabled tab when unset. */
    active: { type: String, reflect: true },
    /** `default` (underlined) or `pills`. */
    variant: { type: String, reflect: true },
    /** `sm`, `md` (default) or `lg`. */
    size: { type: String, reflect: true },
    /** Tabs share the full width. */
    fullWidth: { type: Boolean, attribute: 'full-width', reflect: true },
    /** `none` keeps labels as written in every theme; `upper` (default) follows the theme's `--pastis-label-case`. */
    labelCase: { type: String, attribute: 'label-case', reflect: true },
  };

  static styles = css`
    :host { display: block; }

    .tabs-container { display: flex; flex-direction: column; }

    .tab-list {
      display: flex;
      border-bottom: var(--border-width, 1px) solid var(--border-default, #383c44);
      overflow-x: auto;
      scrollbar-width: none;
      gap: 0;
    }

    .tab-list::-webkit-scrollbar { display: none; }

    :host([variant="pills"]) .tab-list {
      border-bottom: none;
      background: var(--bg-primary, #0d0d0d);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      padding: 4px;
      gap: 4px;
    }

    :host([full-width]) .tab-list { justify-content: stretch; }

    .tab-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 10px 16px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 12px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-tertiary, #909498);
      background: none;
      border: none;
      border-bottom: var(--border-width, 1px) solid transparent;
      margin-bottom: calc(-1 * var(--border-width, 1px));
      cursor: pointer;
      white-space: nowrap;
      position: relative;
      transition: color 120ms ease;
    }

    :host([label-case="none"]) .tab-btn {
      text-transform: none;
      letter-spacing: normal;
    }

    :host([size="sm"]) .tab-btn { padding: 7px 12px; font-size: 11px; }
    :host([size="lg"]) .tab-btn { padding: 13px 20px; font-size: 13px; }

    :host([full-width]) .tab-btn { flex: 1; justify-content: center; }

    .tab-btn:hover { color: var(--text-secondary, #fff); }

    .tab-btn.active {
      color: var(--text-primary, #f9f4da);
      border-bottom-color: var(--text-primary, #f9f4da);
      font-weight: var(--pastis-label-weight, 700);
    }

    .tab-btn:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }

    .tab-btn:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    /* Pills variant */
    :host([variant="pills"]) .tab-btn {
      border-bottom: none;
      border-radius: var(--radius-sm, 4px);
      margin-bottom: 0;
      border: var(--border-width, 1px) solid transparent;
    }

    :host([variant="pills"]) .tab-btn.active {
      background: var(--action-primary, #fcba28);
      color: #000;
      border-color: var(--action-primary, #fcba28);
    }

    .badge {
      background: var(--bg-elevated, #383c44);
      color: var(--text-tertiary, #909498);
      border-radius: var(--radius-full, 9999px);
      border: var(--border-width, 1px) solid currentColor;
      font-size: 10px;
      font-weight: var(--pastis-label-weight, 700);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      padding: 1px 5px;
      line-height: 14px;
    }

    .tab-btn.active .badge {
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-primary, #f9f4da);
      border-color: var(--text-primary, #f9f4da);
    }

    :host([variant="pills"]) .tab-btn.active .badge {
      background: #000;
      color: var(--text-primary, #f9f4da);
      border-color: var(--text-primary, #f9f4da);
    }

    /* The panel inherits the font: slotted content keeps the page's typography */
    .tab-panel {
      padding: 20px 0;
      color: var(--text-secondary, #fff);
    }
  `;

  constructor() {
    super();
    this.tabs = [];
    this.variant = 'default';
    this.size = 'md';
    this.fullWidth = false;
    this.labelCase = 'upper';
  }

  updated(changed) {
    if (changed.has('tabs') && this.tabs.length && !this.active) {
      const firstEnabled = this.tabs.find(t => !t.disabled);
      if (firstEnabled) this.active = firstEnabled.id;
    }
  }

  _selectTab(tab) {
    if (tab.disabled) return;
    const accepted = this.dispatchEvent(new CustomEvent('pastis-tab-change', {
      detail: { tab: tab.id },
      bubbles: true, composed: true, cancelable: true,
    }));
    if (accepted) this.active = tab.id;
  }

  _focusTab(tab) {
    this.shadowRoot?.querySelector(`[data-id="${CSS.escape(tab.id)}"]`)?.focus();
  }

  _handleKeydown(e, tab) {
    const enabled = this.tabs.filter(t => !t.disabled);
    const idx = this.tabs.indexOf(tab);
    let target;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this._selectTab(tab);
      return;
    } else if (e.key === 'ArrowRight') {
      target = this.tabs.find((t, i) => i > idx && !t.disabled);
    } else if (e.key === 'ArrowLeft') {
      target = [...this.tabs].reverse().find((t, i) => this.tabs.length - 1 - i < idx && !t.disabled);
    } else if (e.key === 'Home') {
      target = enabled[0];
    } else if (e.key === 'End') {
      target = enabled[enabled.length - 1];
    }
    if (!target || target === tab) return;
    e.preventDefault();
    // Focus moves even when the change is cancelled; the app's new `active` follows.
    this._focusTab(target);
    this._selectTab(target);
  }

  render() {
    const activeTab = this.tabs.find(t => t.id === this.active);

    return html`
      <div class="tabs-container">
        <div class="tab-list" role="tablist" part="tablist">
          ${this.tabs.map(tab => html`
            <button
              class="tab-btn ${tab.id === this.active ? 'active' : ''}"
              role="tab"
              id="tab-${tab.id}"
              aria-selected="${tab.id === this.active}"
              aria-controls=${tab.id === this.active ? `panel-${tab.id}` : nothing}
              data-id="${tab.id}"
              ?disabled="${tab.disabled}"
              @click="${() => this._selectTab(tab)}"
              @keydown="${e => this._handleKeydown(e, tab)}"
              tabindex="${tab.id === this.active ? 0 : -1}"
              part="tab"
            >
              ${tab.icon ? html`<span aria-hidden="true">${tab.icon}</span>` : ''}
              ${tab.label}
              ${tab.badge !== undefined ? html`<span class="badge">${tab.badge}</span>` : ''}
            </button>
          `)}
        </div>
        <div
          class="tab-panel"
          id="panel-${this.active}"
          role="tabpanel"
          aria-labelledby=${activeTab ? `tab-${activeTab.id}` : nothing}
          part="panel"
        >
          ${activeTab?.content ? html`${activeTab.content}` : html`<slot name="${this.active}"></slot>`}
        </div>
      </div>
    `;
  }
}

customElements.define('pastis-tabs', PastisTabs);
