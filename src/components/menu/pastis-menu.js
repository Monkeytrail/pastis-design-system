import { LitElement, html, css, nothing } from 'lit';
import '../icon/pastis-icon.js';

/** Gap between the trigger and the popup, and the popup's minimum distance to the viewport edge. */
const GAP = 4;
const EDGE = 8;
/** Typed characters within this many milliseconds make one typeahead string. */
const TYPEAHEAD_MS = 500;

const supportsPopover = typeof HTMLElement !== 'undefined' &&
  typeof HTMLElement.prototype.showPopover === 'function';

/**
 * Menu item: one action in a `<pastis-menu>`. The host is the `menuitem` (focused by the menu's
 * arrow keys); its text is the slotted content.
 *
 * @slot - The item's text, as written
 * @csspart item - The item's row
 */
export class PastisMenuItem extends LitElement {
  static properties = {
    /** What `pastis-select` reports when this item is chosen. */
    value: { type: String, reflect: true },
    /** An icon from the Pastis set before the text (decorative). */
    icon: { type: String },
    /** Shown and reachable with the arrow keys, but cannot be chosen. */
    disabled: { type: Boolean, reflect: true },
    /** A destructive action (Delete): drawn in the error colour. */
    destructive: { type: Boolean, reflect: true },
  };

  static styles = css`
    :host {
      display: block;
      border-radius: var(--radius-sm, 4px);
      color: var(--text-primary, #f9f4da);
      cursor: pointer;
      outline: none;
    }
    :host([hidden]) { display: none; }
    :host([destructive]) { color: var(--text-error, #f0505e); }

    .item {
      display: flex;
      align-items: center;
      gap: var(--space-sm, 8px);
      min-height: 44px;
      padding: 0 var(--space-md, 16px) 0 var(--space-sm, 8px);
      box-sizing: border-box;
      font-family: var(--font-family-body, sans-serif);
      font-size: var(--font-size-body-sm, 14px);
      line-height: var(--line-height-body-sm, 1.55);
      white-space: nowrap;
    }

    .lead { flex: none; display: inline-flex; width: 20px; justify-content: center; }

    :host(:hover) .item,
    :host(:focus) .item { background: var(--bg-elevated, #383c44); }
    :host(:focus-visible) {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: -2px;
    }

    :host([disabled]) { cursor: not-allowed; }
    :host([disabled]) .item { color: var(--text-disabled, #4a4139); }
    :host([disabled]:hover) .item { background: transparent; }

    @media (forced-colors: active) {
      :host(:focus) .item { background: Highlight; color: HighlightText; }
    }
  `;

  constructor() {
    super();
    this.value = '';
    this.disabled = false;
    this.destructive = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'menuitem');
    this.setAttribute('tabindex', '-1');
  }

  willUpdate(changed) {
    if (changed.has('disabled')) {
      if (this.disabled) this.setAttribute('aria-disabled', 'true');
      else this.removeAttribute('aria-disabled');
    }
  }

  render() {
    return html`
      <div class="item" part="item">
        ${this.icon ? html`<span class="lead"><pastis-icon name=${this.icon} size="sm"></pastis-icon></span>` : ''}
        <slot></slot>
      </div>
    `;
  }
}

/**
 * Menu button: a button that opens a short list of actions (the ARIA menu button pattern).
 *
 * - **Trigger:** `label` (the button's text and name) and an optional `icon`; `label-hidden`
 *   makes it icon-only, the label staying its accessible name. The `trigger` slot replaces the
 *   built-in content.
 * - **Items:** slotted `<pastis-menu-item value>`, in a popup with `role="menu"`. The popup is in
 *   the top layer (Popover API) so no ancestor's overflow or opacity clips it, placed below the
 *   trigger (above when there is no room), aligned to its `align` edge, inside the viewport.
 * - **Keyboard:** Enter, Space and Arrow Down open on the first item, Arrow Up on the last;
 *   arrows (wrapping), Home, End and typed characters move; Enter or Space chooses; Escape closes
 *   and returns focus to the trigger; Tab closes and moves on. A click outside closes. Keys the
 *   open menu handles do not propagate past it.
 * - **Event:** choosing an item closes the menu, focuses the trigger, then fires `pastis-select`
 *   with `detail { value }` (so the app may move focus elsewhere, such as into a dialog).
 * - **Open state:** every open and close fires `pastis-menu-toggle` with `detail { open }`, and
 *   `open` is reflected, so a container can react (a compact `pastis-task-row` keeps its actions
 *   shown while one of its menus is open). The open popup always takes pointer events, even
 *   inside an ancestor with `pointer-events: none`.
 *
 * @slot - The items (`<pastis-menu-item>`)
 * @slot trigger - Content of the trigger button instead of `icon` and `label`
 * @fires pastis-select - An item was chosen, detail { value }
 * @fires pastis-menu-toggle - The menu opened or closed, detail { open }
 * @csspart trigger - The trigger button
 * @csspart menu - The popup
 */
export class PastisMenu extends LitElement {
  static properties = {
    /** The trigger's text and accessible name (also names the menu). */
    label: { type: String },
    /** Keeps the label for assistive technology only: an icon-only trigger. */
    labelHidden: { type: Boolean, attribute: 'label-hidden', reflect: true },
    /** An icon from the Pastis set on the trigger, such as `more`. */
    icon: { type: String },
    /** Whether the menu is open. */
    open: { type: Boolean, reflect: true },
    /** The trigger cannot be pressed. */
    disabled: { type: Boolean, reflect: true },
    /** Which edge of the trigger the popup lines up with: `start` (default) or `end`. */
    align: { type: String, reflect: true },
    /** Trigger size: `sm` (32 px) or `md` (40 px, default). */
    size: { type: String, reflect: true },
  };

  static styles = css`
    :host { display: inline-block; }
    :host([hidden]) { display: none; }

    .trigger {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-sm, 8px);
      height: 40px;
      min-width: 40px;
      padding: 0 var(--space-md, 16px);
      box-sizing: border-box;
      margin: 0;
      border: var(--border-width, 1px) solid var(--action-ghost-border, #383c44);
      border-radius: var(--pastis-button-radius, var(--radius-2xl, 24px));
      background: transparent;
      color: var(--text-primary, #f9f4da);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: var(--font-size-body-sm, 14px);
      font-weight: var(--pastis-label-weight, var(--font-weight-bold, 700));
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      white-space: nowrap;
      cursor: pointer;
      transition: background var(--duration-fast, 120ms) var(--ease-standard, ease),
                  color var(--duration-fast, 120ms) var(--ease-standard, ease),
                  border-color var(--duration-fast, 120ms) var(--ease-standard, ease);
    }
    :host([size="sm"]) .trigger {
      height: 32px;
      min-width: 32px;
      padding: 0 var(--space-sm, 8px);
      font-size: var(--font-size-caption, 12px);
    }
    :host([label-hidden]) .trigger { padding: 0; }

    .trigger:hover,
    :host([open]) .trigger {
      background: var(--text-primary, #f9f4da);
      color: var(--bg-primary, #0d0d0d);
      border-color: var(--text-primary, #f9f4da);
    }
    .trigger:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 3px;
    }
    .trigger:disabled { opacity: 0.4; cursor: not-allowed; pointer-events: none; }

    .menu {
      position: fixed;
      inset: auto;
      margin: 0;
      min-width: 180px;
      max-width: min(320px, calc(100vw - 2 * var(--space-sm, 8px)));
      max-height: calc(100vh - 2 * var(--space-sm, 8px));
      overflow-y: auto;
      box-sizing: border-box;
      padding: var(--space-xs, 4px);
      background: var(--bg-card, #1e1e1e);
      color: var(--text-primary, #f9f4da);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      box-shadow: var(--shadow-md, 5px 5px 0 #231f20);
      z-index: 1000;
      /* In the top layer, but still a descendant for inheritance: never inherit an ancestor's
         pointer-events: none (hidden hover actions), or clicks fall through to the page. */
      pointer-events: auto;
    }
    .menu[hidden] { display: none; }
  `;

  constructor() {
    super();
    this.label = '';
    this.labelHidden = false;
    this.open = false;
    this.disabled = false;
    this.align = 'start';
    this.size = 'md';
    this._focusOnOpen = 'first';
    this._typed = '';
    this._typedAt = 0;
    this._onDocumentPointerDown = this._onDocumentPointerDown.bind(this);
    this._reposition = this._reposition.bind(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._listen(false);
  }

  get _trigger() { return this.shadowRoot?.querySelector('.trigger'); }
  get _popup() { return this.shadowRoot?.querySelector('.menu'); }

  /** Focuses the trigger. */
  focus(options) {
    this._trigger?.focus(options);
  }

  /** Opens the menu and focuses its first (or, with `'last'`, its last) item. */
  show(focus = 'first') {
    if (this.disabled) return;
    this._focusOnOpen = focus;
    if (this.open) this._focusItem(focus === 'last' ? this._items().length - 1 : 0);
    else this.open = true;
  }

  /** Closes the menu; with `{ focusTrigger: true }` focus returns to the trigger. */
  close({ focusTrigger = false } = {}) {
    this.open = false;
    if (focusTrigger) this._trigger?.focus();
  }

  render() {
    const hidden = this.labelHidden && this.label;
    return html`
      <button
        class="trigger"
        id="trigger"
        part="trigger"
        type="button"
        aria-haspopup="menu"
        aria-expanded=${this.open ? 'true' : 'false'}
        aria-controls="menu"
        aria-label=${hidden ? this.label : nothing}
        ?disabled=${this.disabled}
        @click=${this._onTriggerClick}
        @keydown=${this._onTriggerKeydown}
      >
        <slot name="trigger">
          ${this.icon ? html`<pastis-icon name=${this.icon} size=${this.size === 'sm' ? 'sm' : 'md'}></pastis-icon>` : ''}
          ${this.label && !this.labelHidden ? html`<span>${this.label}</span>` : ''}
        </slot>
      </button>
      <div
        class="menu"
        id="menu"
        part="menu"
        role="menu"
        aria-labelledby="trigger"
        popover=${supportsPopover ? 'manual' : nothing}
        ?hidden=${!this.open}
        @keydown=${this._onMenuKeydown}
        @click=${this._onMenuClick}
      ><slot></slot></div>
    `;
  }

  updated(changed) {
    if (!changed.has('open')) return;
    const popup = this._popup;
    if (!popup) return;
    if (this.open) {
      if (supportsPopover && !popup.matches(':popover-open')) popup.showPopover();
      this._reposition();
      this._listen(true);
      const items = this._items();
      this._focusItem(this._focusOnOpen === 'last' ? items.length - 1 : 0);
    } else if (changed.get('open') !== undefined) {
      if (supportsPopover && popup.matches(':popover-open')) popup.hidePopover();
      this._listen(false);
    }
    if (this.open || changed.get('open') !== undefined) {
      this.dispatchEvent(new CustomEvent('pastis-menu-toggle', {
        detail: { open: this.open },
        bubbles: true, composed: true,
      }));
    }
  }

  _listen(on) {
    const method = on ? 'addEventListener' : 'removeEventListener';
    document[method]('pointerdown', this._onDocumentPointerDown, true);
    window[method]('resize', this._reposition);
    window[method]('scroll', this._reposition, true);
  }

  _items() {
    const slot = this.shadowRoot?.querySelector('.menu slot');
    return (slot?.assignedElements({ flatten: true }) ?? [])
      .filter(el => el.getAttribute('role') === 'menuitem' && !el.hidden);
  }

  _focusItem(index) {
    const items = this._items();
    if (!items.length) return;
    items[(index + items.length) % items.length].focus();
  }

  /** Below the trigger (above when only that fits), on its `align` edge, inside the viewport. */
  _reposition() {
    const popup = this._popup;
    const trigger = this._trigger;
    if (!this.open || !popup || !trigger) return;
    const anchor = trigger.getBoundingClientRect();
    const { width, height } = popup.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const rtl = getComputedStyle(this).direction === 'rtl';
    const toEnd = (this.align === 'end') !== rtl;

    let left = toEnd ? anchor.right - width : anchor.left;
    left = Math.max(EDGE, Math.min(left, vw - width - EDGE));

    const below = anchor.bottom + GAP;
    const above = anchor.top - GAP - height;
    let top;
    if (below + height <= vh - EDGE) top = below;
    else if (above >= EDGE) top = above;
    else top = Math.max(EDGE, Math.min(below, vh - height - EDGE));

    popup.style.left = `${Math.round(left)}px`;
    popup.style.top = `${Math.round(top)}px`;
    popup.dataset.placement = top === above ? 'above' : 'below';
  }

  _onTriggerClick() {
    if (this.open) this.close();
    else this.show('first');
  }

  _onTriggerKeydown(event) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      this.show(event.key === 'ArrowUp' ? 'last' : 'first');
    }
    // Enter and Space click the native button, which opens on the first item.
  }

  _onDocumentPointerDown(event) {
    if (!event.composedPath().includes(this)) this.close();
  }

  _onMenuClick(event) {
    const item = event.composedPath().find(node => node instanceof Element && node.getAttribute?.('role') === 'menuitem');
    if (item) this._choose(item);
  }

  _onMenuKeydown(event) {
    const items = this._items();
    const current = items.indexOf(event.composedPath().find(node => items.includes(node)));
    const handled = () => { event.preventDefault(); event.stopPropagation(); };
    switch (event.key) {
      case 'ArrowDown': handled(); this._focusItem(current + 1); return;
      case 'ArrowUp': handled(); this._focusItem(current - 1); return;
      case 'Home': handled(); this._focusItem(0); return;
      case 'End': handled(); this._focusItem(items.length - 1); return;
      case 'Escape': handled(); this.close({ focusTrigger: true }); return;
      case 'Tab':
        // Focus the trigger first, so the browser moves on from there.
        this.close({ focusTrigger: true });
        return;
      case 'Enter':
      case ' ':
        handled();
        if (items[current]) this._choose(items[current]);
        return;
    }
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      handled();
      this._typeahead(event.key, items, current);
    }
  }

  _typeahead(key, items, current) {
    const now = Date.now();
    this._typed = now - this._typedAt > TYPEAHEAD_MS ? key : this._typed + key;
    this._typedAt = now;
    const typed = this._typed.toLowerCase();
    // A new search starts after the focused item; a repeated letter cycles through its items.
    const repeated = typed.length > 1 && [...typed].every(c => c === typed[0]);
    const query = repeated ? typed[0] : typed;
    const start = query.length === 1 ? current + 1 : current;
    for (let i = 0; i < items.length; i++) {
      const index = (start + i + items.length) % items.length;
      if (items[index].textContent.trim().toLowerCase().startsWith(query)) {
        items[index].focus();
        return;
      }
    }
  }

  _choose(item) {
    if (item.disabled || item.getAttribute('aria-disabled') === 'true') return;
    this.close({ focusTrigger: true });
    this.dispatchEvent(new CustomEvent('pastis-select', {
      detail: { value: item.value ?? item.getAttribute('value') ?? '' },
      bubbles: true, composed: true,
    }));
  }
}

customElements.define('pastis-menu-item', PastisMenuItem);
customElements.define('pastis-menu', PastisMenu);
