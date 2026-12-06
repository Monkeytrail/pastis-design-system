import { LitElement as e, css as t, html as n, nothing as r, svg as i } from "lit";
//#region src/components/button/pastis-button.js
var a = {
	ariaLabelledby: "ariaLabelledByElements",
	ariaDescribedby: "ariaDescribedByElements",
	ariaControls: "ariaControlsElements"
}, o = class extends e {
	static formAssociated = !0;
	static shadowRootOptions = {
		...e.shadowRootOptions,
		delegatesFocus: !0
	};
	static properties = {
		variant: {
			type: String,
			reflect: !0
		},
		size: {
			type: String,
			reflect: !0
		},
		disabled: {
			type: Boolean,
			reflect: !0
		},
		loading: {
			type: Boolean,
			reflect: !0
		},
		href: { type: String },
		target: { type: String },
		copy: { type: String },
		type: { type: String },
		name: { type: String },
		value: { type: String },
		ariaLabel: {
			type: String,
			attribute: "aria-label"
		},
		ariaLabelledby: {
			type: String,
			attribute: "aria-labelledby"
		},
		ariaDescribedby: {
			type: String,
			attribute: "aria-describedby"
		},
		ariaPressed: {
			type: String,
			attribute: "aria-pressed"
		},
		ariaExpanded: {
			type: String,
			attribute: "aria-expanded"
		},
		ariaControls: {
			type: String,
			attribute: "aria-controls"
		},
		ariaHasPopup: {
			type: String,
			attribute: "aria-haspopup"
		},
		ariaCurrent: {
			type: String,
			attribute: "aria-current"
		},
		_copied: {
			type: Boolean,
			state: !0
		},
		_formDisabled: {
			type: Boolean,
			state: !0
		}
	};
	static styles = t`
    :host { display: inline-block; }

    button, a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, 0.05em);
      border: var(--border-width, 1px) solid var(--action-primary, #fcba28);
      border-radius: var(--pastis-button-radius, var(--radius-2xl, 24px));
      cursor: pointer;
      text-decoration: none;
      transition: box-shadow 120ms ease, transform 80ms ease,
                  background var(--duration-fast, 120ms) var(--ease-standard, ease),
                  color      var(--duration-fast, 120ms) var(--ease-standard, ease),
                  border-color var(--duration-fast, 120ms) var(--ease-standard, ease);
      white-space: nowrap;
      background: var(--bg-primary, #0d0d0d);
      color: var(--action-primary, #fcba28);
    }

    button:hover, a:hover { box-shadow: var(--shadow-md, 5px 5px 0 #231f20); }
    button:active, a:active { transform: translate(2px, 2px); box-shadow: var(--shadow-sm, 3px 3px 0 #262522); }

    :host([size="sm"]) button, :host([size="sm"]) a { font-size: 12px; padding: 0 12px; height: 32px; }
    :host([size="lg"]) button, :host([size="lg"]) a { font-size: 18px; padding: 0 24px; height: 56px; }
    button, a { font-size: 14px; padding: 0 16px; height: 40px; }

    :host([variant="primary"]) :is(button, a),
    :host(:not([variant])) :is(button, a) {
      background: var(--action-primary, #fcba28);
      color: var(--action-primary-text, #0d0d0d);
      border-color: var(--action-primary, #fcba28);
    }
    :host([variant="primary"]) :is(button, a):hover,
    :host(:not([variant])) :is(button, a):hover {
      box-shadow: var(--shadow-xl, 5px 5px 0 #fc7428);
    }
    :host([variant="primary"]) :is(button, a):active,
    :host(:not([variant])) :is(button, a):active {
      transform: translate(2px, 2px);
      box-shadow: var(--shadow-lg, 5px 5px 0 #fcba28);
    }

    :host([variant="secondary"]) :is(button, a) {
      background: var(--bg-primary, #0d0d0d);
      color: var(--action-secondary, #fc7428);
      border-color: var(--action-secondary, #fc7428);
    }
    :host([variant="secondary"]) :is(button, a):hover { box-shadow: var(--shadow-xl, 5px 5px 0 #fc7428); }

    :host([variant="ghost"]) :is(button, a) {
      background: transparent;
      color: var(--text-primary, #f9f4da);
      border-color: var(--action-ghost-border, #383c44);
    }
    :host([variant="ghost"]) :is(button, a):hover {
      background: var(--text-primary, #f9f4da);
      color: var(--bg-primary, #0d0d0d);
      border-color: var(--text-primary, #f9f4da);
      box-shadow: none;
    }

    :host([variant="destructive"]) :is(button, a) {
      background: var(--action-destructive, #ed203d);
      color: var(--action-destructive-text, #000000);
      border-color: var(--action-destructive, #ed203d);
    }
    :host([variant="destructive"]) :is(button, a):hover { box-shadow: var(--shadow-lg, 5px 5px 0 #fcba28); }

    :host([disabled]) :is(button, a),
    :host(:disabled) :is(button, a) {
      opacity: 0.4;
      cursor: not-allowed;
      pointer-events: none;
      box-shadow: none;
    }

    .spinner {
      width: 14px; height: 14px;
      border: 2px solid currentColor;
      border-top-color: transparent;
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    button:focus-visible, a:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 3px;
    }
  `;
	constructor() {
		super(), this.variant = "primary", this.size = "md", this.disabled = !1, this.loading = !1, this._copied = !1, this._formDisabled = !1, this.type = "button", this._internals = this.attachInternals();
	}
	get form() {
		return this._internals.form;
	}
	click() {
		let e = this._inner;
		e ? e.click() : super.click();
	}
	formDisabledCallback(e) {
		this._formDisabled = e;
	}
	get _inner() {
		return this.shadowRoot?.querySelector("[part=\"button\"]") ?? null;
	}
	willUpdate(e) {
		e.has("disabled") && this.toggleAttribute("disabled", this.disabled);
	}
	updated() {
		this._syncIdRefs();
	}
	_syncIdRefs() {
		let e = this._inner;
		if (!e) return;
		let t = this.getRootNode(), n = (e) => (e || "").split(/\s+/).filter(Boolean).map((e) => t.getElementById ? t.getElementById(e) : document.getElementById(e)).filter(Boolean), r = (e) => e.map((e) => e.textContent.trim()).join(" ");
		for (let [t, r] of Object.entries(a)) {
			let i = n(this[t]);
			r in e && (e[r] = i.length ? i : null);
		}
		if (!this.ariaLabel) {
			let t = r(n(this.ariaLabelledby));
			t ? e.setAttribute("aria-label", t) : e.removeAttribute("aria-label");
		}
		let i = r(n(this.ariaDescribedby));
		i ? e.setAttribute("aria-description", i) : e.removeAttribute("aria-description");
	}
	_aria() {
		return {
			label: this.ariaLabel || r,
			pressed: this.ariaPressed || r,
			expanded: this.ariaExpanded || r,
			haspopup: this.ariaHasPopup || r,
			current: this.ariaCurrent || r
		};
	}
	render() {
		let e = n`
      ${this.loading ? n`<span class="spinner" aria-hidden="true"></span>` : ""}
      ${this.copy && this._copied ? "✓ Copied" : n`<slot></slot>`}
    `, t = this._aria();
		if (this.href && !this.copy) {
			let i = this.disabled || this._formDisabled || this.loading;
			return n`
        <a
          href=${i ? r : this.href}
          target=${this.target || r}
          rel=${this.target === "_blank" ? "noopener noreferrer" : r}
          aria-disabled=${i ? "true" : r}
          aria-busy=${this.loading ? "true" : r}
          aria-label=${t.label}
          aria-expanded=${t.expanded}
          aria-haspopup=${t.haspopup}
          aria-current=${t.current}
          @click=${this._handleClick}
          part="button"
        >${e}</a>
      `;
		}
		return n`
      <button
        type="button"
        ?disabled=${this.disabled || this._formDisabled || this.loading}
        @click=${this._handleClick}
        aria-busy=${this.loading}
        aria-label=${t.label}
        aria-pressed=${t.pressed}
        aria-expanded=${t.expanded}
        aria-haspopup=${t.haspopup}
        aria-current=${t.current}
        part="button"
      >${e}</button>
    `;
	}
	_handleClick(e) {
		if (this.disabled || this._formDisabled || this.loading) {
			e.preventDefault(), e.stopPropagation();
			return;
		}
		if (!(this.href && !this.copy) && (this.type === "submit" || this.type === "reset") && this._activateAfterDispatch(e), this.copy) {
			this._copyThenNotify();
			return;
		}
		this.dispatchEvent(new CustomEvent("pastis-click", {
			bubbles: !0,
			composed: !0
		}));
	}
	async _copyThenNotify() {
		try {
			await navigator.clipboard.writeText(this.copy);
		} catch {}
		this._copied = !0, setTimeout(() => {
			this._copied = !1;
		}, 2e3), this.dispatchEvent(new CustomEvent("pastis-click", {
			bubbles: !0,
			composed: !0
		}));
	}
	_activateAfterDispatch(e) {
		let t = !1, n = () => {
			t || (t = !0, window.removeEventListener("click", r), clearTimeout(i), !e.defaultPrevented && (this.type === "submit" ? this._submit() : this.type === "reset" && this.form?.reset()));
		}, r = (t) => {
			t === e && n();
		};
		window.addEventListener("click", r);
		let i = setTimeout(n);
	}
	_submit() {
		let e = this.form;
		if (!e) return;
		let t = document.createElement("button");
		t.type = "submit", t.hidden = !0, this.name && (t.name = this.name), this.value != null && (t.value = this.value), e.append(t);
		try {
			e.requestSubmit(t);
		} finally {
			t.remove();
		}
	}
};
customElements.define("pastis-button", o);
//#endregion
//#region src/components/button/pastis-button-split.js
var s = class extends e {
	static properties = {
		href: { type: String },
		copy: { type: String },
		variant: {
			type: String,
			reflect: !0
		},
		size: {
			type: String,
			reflect: !0
		},
		_copied: {
			type: Boolean,
			state: !0
		}
	};
	static styles = t`
    :host { display: inline-flex; }

    .split {
      display: inline-flex;
      align-items: stretch;
      border: var(--border-width, 1px) solid var(--action-ghost-border, #383c44);
      border-radius: var(--pastis-button-radius, var(--radius-2xl, 24px));
      overflow: hidden;
      font-family: var(--pastis-control-font, var(--font-family-mono, monospace));
      font-weight: var(--pastis-label-weight, 700);
      font-size: 14px;
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, 0.05em);
      white-space: nowrap;
      transition: box-shadow 120ms ease;
    }

    .split:focus-within {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 3px;
    }

    /* whole pill border brightens on any hover */
    .split:hover {
      border-color: var(--text-primary, #f9f4da);
    }

    .main, .action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0 16px;
      height: 40px;
      cursor: pointer;
      background: transparent;
      color: var(--text-primary, #f9f4da);
      border: none;
      text-decoration: none;
      transition: background var(--duration-fast, 120ms) var(--ease-standard, ease),
                  color      var(--duration-fast, 120ms) var(--ease-standard, ease);
    }

    :host([size="sm"]) .main,
    :host([size="sm"]) .action { font-size: 12px; padding: 0 12px; height: 32px; }

    :host([size="lg"]) .main,
    :host([size="lg"]) .action { font-size: 18px; padding: 0 24px; height: 56px; }

    /* each half inverts independently */
    .main:hover { background: var(--text-primary, #f9f4da); color: var(--bg-primary, #0d0d0d); }
    .action:hover { background: var(--text-primary, #f9f4da); color: var(--bg-primary, #0d0d0d); }

    .main:active, .action:active { opacity: 0.8; }

    .divider {
      width: 1px;
      background: var(--action-ghost-border, #383c44);
      flex-shrink: 0;
      transition: background var(--duration-fast, 120ms) var(--ease-standard, ease);
    }

    /* divider brightens with the border on hover */
    .split:hover .divider { background: var(--text-primary, #f9f4da); }

    .main:focus-visible, .action:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: -2px;
    }
  `;
	constructor() {
		super(), this.variant = "ghost", this._copied = !1;
	}
	async _handleCopy() {
		if (this.copy) {
			try {
				await navigator.clipboard.writeText(this.copy);
			} catch {}
			this._copied = !0, setTimeout(() => {
				this._copied = !1;
			}, 2e3);
		}
		this.dispatchEvent(new CustomEvent("pastis-copy", {
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		return n`
      <div class="split" role="group">
        ${this.href ? n`
          <a class="main" href=${this.href} part="main">
            <slot></slot>
          </a>
        ` : n`
          <span class="main" part="main"><slot></slot></span>
        `}
        <div class="divider" aria-hidden="true"></div>
        <button class="action" part="action" @click=${this._handleCopy}
          aria-label=${this._copied ? "Copied" : "Copy to clipboard"}>
          ${this._copied ? "✓" : n`<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><rect x="4" y="1" width="9" height="9" rx="1.5" stroke="currentColor" stroke-width="1.25"/><path d="M1 5v8h8" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
        </button>
      </div>
    `;
	}
};
customElements.define("pastis-button-split", s);
//#endregion
//#region src/components/focus-modality.js
var c = !1;
if (typeof document < "u") {
	document.addEventListener("keydown", (e) => {
		!e.metaKey && !e.ctrlKey && !e.altKey && (c = !0);
	}, !0);
	for (let e of [
		"pointerdown",
		"mousedown",
		"touchstart"
	]) document.addEventListener(e, () => {
		c = !1;
	}, !0);
}
function l(e) {
	e.addEventListener("focusin", () => e.toggleAttribute("focus-keyboard", c)), e.addEventListener("focusout", (t) => {
		!e.contains(t.relatedTarget) && !e.shadowRoot?.contains(t.relatedTarget) && e.removeAttribute("focus-keyboard");
	});
}
//#endregion
//#region src/components/input/pastis-input.js
var u = 0;
function d(e) {
	return Array.from(e.elements).find((e) => e.type === "submit" || e instanceof HTMLInputElement && e.type === "image");
}
var ee = (e) => e instanceof HTMLButtonElement || e instanceof HTMLInputElement, te = class extends e {
	static formAssociated = !0;
	static shadowRootOptions = {
		...e.shadowRootOptions,
		delegatesFocus: !0
	};
	static properties = {
		label: { type: String },
		placeholder: { type: String },
		value: {
			type: String,
			reflect: !0
		},
		type: { type: String },
		helper: { type: String },
		error: { type: String },
		disabled: {
			type: Boolean,
			reflect: !0
		},
		readonly: {
			type: Boolean,
			reflect: !0
		},
		required: {
			type: Boolean,
			reflect: !0
		},
		size: {
			type: String,
			reflect: !0
		},
		leadingIcon: {
			type: String,
			attribute: "leading-icon"
		},
		trailingIcon: {
			type: String,
			attribute: "trailing-icon"
		},
		name: { type: String },
		maxlength: { type: Number },
		minlength: { type: Number },
		pattern: { type: String },
		autocomplete: { type: String },
		inputmode: { type: String },
		enterkeyhint: { type: String },
		autofocus: { type: Boolean },
		spellcheck: { type: String },
		autocapitalize: { type: String },
		ariaLabel: {
			type: String,
			attribute: "aria-label"
		},
		_slotted: { state: !0 },
		_formDisabled: { state: !0 }
	};
	static styles = t`
    :host { display: block; background: var(--bg-primary, #0d0d0d); }

    .field { display: flex; flex-direction: column; gap: 6px; }

    label {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .required-dot {
      color: var(--text-error, var(--status-error, #f0505e));
      font-size: 16px;
      line-height: 1;
    }

    .input-wrap {
      position: relative;
      display: flex;
      align-items: center;
    }

    input, ::slotted(input) {
      width: 100%;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: var(--pastis-field-font-size, 14px);
      font-weight: var(--pastis-field-weight, 700);
      color: var(--text-secondary, #fff);
      background: var(--bg-primary, #0d0d0d);
      border: var(--border-width, 1px) solid var(--pastis-field-border, var(--border-subtle, #383c44));
      border-radius: var(--radius-md, 6px);
      padding: 10px 12px;
      height: auto;
      margin: 0;
      outline: none;
      transition: border-color 120ms ease;
      box-sizing: border-box;
    }

    :host([size="sm"]) input, :host([size="sm"]) ::slotted(input) { font-size: 12px; padding: 8px 10px; }
    :host([size="lg"]) input, :host([size="lg"]) ::slotted(input) { font-size: 16px; padding: 12px 16px; }

    input:hover, ::slotted(input:hover) { border-color: var(--text-tertiary, #909498); }

    input:focus, ::slotted(input:focus) {
      border-color: var(--border-focus, #fcba28);
      box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--border-focus, #fcba28);
    }

    input::placeholder { color: var(--text-tertiary, #909498); }

    :host([disabled]) input, :host(:disabled) input,
    :host([disabled]) ::slotted(input), ::slotted(input:disabled) {
      opacity: 0.3;
      cursor: not-allowed;
    }

    :host([readonly]) input, :host([readonly]) ::slotted(input), ::slotted(input[readonly]) {
      opacity: 0.6;
      cursor: default;
    }

    .has-error input, .has-error ::slotted(input) {
      border-color: var(--status-error, #f0505e);
    }

    .has-error input:focus, .has-error ::slotted(input:focus) {
      box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--status-error, #f0505e);
    }

    .leading-icon, .trailing-icon {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-tertiary, #909498);
      display: flex;
      align-items: center;
      pointer-events: none;
    }

    .leading-icon { left: 10px; }
    .trailing-icon { right: 10px; }

    .has-leading input, .has-leading ::slotted(input) { padding-left: 34px; }
    .has-trailing input, .has-trailing ::slotted(input) { padding-right: 34px; }

    .helper-text {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      color: var(--text-tertiary, #909498);
      margin: 0;
    }

    .error-text {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      color: var(--text-error, var(--status-error, #f0505e));
      margin: 0;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    /* The outer ring only for keyboard focus (focus-modality.js): a click shows the border. */
    :host([focus-keyboard]) input:focus, :host([focus-keyboard]) ::slotted(input:focus) {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }
  `;
	constructor() {
		super(), l(this), this.type = "text", this.value = "", this.disabled = !1, this.readonly = !1, this.required = !1, this.size = "md", this.autofocus = !1, this._slotted = null, this._owned = {}, this._slottedObserver = new MutationObserver(() => this.requestUpdate()), this._formDisabled = !1, this._inputId = `pastis-input-${++u}`, this._internals = this.attachInternals(), this.addEventListener("keydown", (e) => this._onKeydown(e));
	}
	get form() {
		return this._internals.form;
	}
	get validity() {
		return this._internals.validity;
	}
	get validationMessage() {
		return this._internals.validationMessage;
	}
	get willValidate() {
		return this._internals.willValidate;
	}
	checkValidity() {
		return this._slotted ? this._slotted.checkValidity() : this._internals.checkValidity();
	}
	reportValidity() {
		return this._slotted ? this._slotted.reportValidity() : this._internals.reportValidity();
	}
	formResetCallback() {
		if (this._slotted) {
			queueMicrotask(() => {
				this._slotted && (this.value = this._slotted.value);
			});
			return;
		}
		this.value = this._defaultValue ?? "";
	}
	formDisabledCallback(e) {
		this._formDisabled = e;
	}
	formStateRestoreCallback(e) {
		typeof e == "string" && (this.value = e);
	}
	focus(e) {
		this._slotted ? this._slotted.focus(e) : super.focus(e);
	}
	get _control() {
		return this._slotted || this.shadowRoot?.querySelector("input") || null;
	}
	willUpdate(e) {
		this._slotted === null && this._adoptSlotted(), this.hasUpdated || (this._defaultValue = this.value), e.has("disabled") && this.toggleAttribute("disabled", this.disabled), e.has("value") && this._slotted && this._slotted.value !== (this.value ?? "") && (this._slotted.value = this.value ?? "");
	}
	firstUpdated() {
		this.autofocus && this.focus();
	}
	updated() {
		if (this._slotted) {
			this._syncSlotted(), this._internals.setValidity({});
			return;
		}
		let e = this.shadowRoot.querySelector("input");
		this._internals.setFormValue(this.value ?? "", this.value ?? ""), e.validity.valid ? this._internals.setValidity({}) : this._internals.setValidity(e.validity, e.validationMessage, e);
	}
	connectedCallback() {
		super.connectedCallback(), this._slotted && this._observeSlotted();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._slottedObserver.disconnect();
	}
	_adoptSlotted() {
		let e = this.querySelector(":scope > input[slot=\"input\"]") || !1;
		e !== this._slotted && (this._slottedObserver.disconnect(), this._slotted = e, this._owned = {}, e && (this.value = e.value, this._internals.setFormValue(null), this._observeSlotted()));
	}
	_observeSlotted() {
		this._slottedObserver.observe(this._slotted, {
			attributes: !0,
			attributeFilter: [
				"required",
				"disabled",
				"readonly",
				"aria-label",
				"aria-labelledby",
				"aria-description",
				"aria-invalid"
			]
		});
	}
	_syncSlotted() {
		let e = this._slotted, t = e.labels?.length > 0 || e.hasAttribute("aria-labelledby");
		this._setOwned(e, "aria-label", t ? null : this.label || this.ariaLabel || null), this._setOwned(e, "aria-description", this.error || this.helper || null), this._setOwned(e, "aria-invalid", this.error ? "true" : null), this._setOwned(e, "required", this.required ? "" : null), this._setOwned(e, "disabled", this.disabled ? "" : null), this._setOwned(e, "readonly", this.readonly ? "" : null), this._slottedObserver.takeRecords();
	}
	_setOwned(e, t, n) {
		let r = e.getAttribute(t), i = Object.hasOwn(this._owned, t);
		r !== null && !(i && r === this._owned[t]) || r !== n && (n === null ? (i && e.removeAttribute(t), delete this._owned[t]) : (e.setAttribute(t, n), this._owned[t] = n));
	}
	_focusSlotted() {
		this._slotted && this._slotted.focus();
	}
	render() {
		let e = !!this.error, t = !!this.leadingIcon, i = !!this.trailingIcon, a = !!this._slotted, o = [
			"input-wrap",
			e ? "has-error" : "",
			t ? "has-leading" : "",
			i ? "has-trailing" : ""
		].filter(Boolean).join(" "), s = this._inputId, c = `${s}-error`, l = `${s}-helper`, u = this.required || a && this._slotted.required;
		return n`
      <div class="field">
        ${this.label ? n`
          <label
            for=${a ? r : s}
            aria-hidden=${a ? "true" : r}
            @click=${this._focusSlotted}
          >
            ${this.label}
            ${u ? n`<span class="required-dot" aria-hidden="true">*</span>` : ""}
          </label>
        ` : ""}
        <div class="${o}">
          ${t ? n`<span class="leading-icon" aria-hidden="true">${this.leadingIcon}</span>` : ""}
          <slot
            name="input"
            @slotchange=${this._adoptSlotted}
            @input=${this._handleSlottedInput}
            @change=${this._handleSlottedChange}
          ></slot>
          ${a ? "" : n`
            <input
              id="${s}"
              type="${this.type}"
              .value="${this.value ?? ""}"
              placeholder="${this.placeholder || ""}"
              ?disabled="${this.disabled || this._formDisabled}"
              ?readonly="${this.readonly}"
              ?required="${this.required}"
              name="${this.name || ""}"
              maxlength=${this.maxlength ?? r}
              minlength=${this.minlength ?? r}
              pattern=${this.pattern || r}
              autocomplete=${this.autocomplete || r}
              inputmode=${this.inputmode || r}
              enterkeyhint=${this.enterkeyhint || r}
              spellcheck=${this.spellcheck ?? r}
              autocapitalize=${this.autocapitalize || r}
              aria-label=${this.label || this.ariaLabel || r}
              aria-invalid="${e}"
              aria-describedby="${e ? c : this.helper ? l : ""}"
              @input="${this._handleInput}"
              @change="${this._handleChange}"
              part="input"
            />
          `}
          ${i ? n`<span class="trailing-icon" aria-hidden="true">${this.trailingIcon}</span>` : ""}
        </div>
        ${e ? n`<p class="error-text" id="${c}" role="alert">⚠ ${this.error}</p>` : this.helper ? n`<p class="helper-text" id="${l}" aria-hidden=${a ? "true" : r}>${this.helper}</p>` : ""}
      </div>
    `;
	}
	_handleInput(e) {
		this.value = e.target.value, this.dispatchEvent(new CustomEvent("pastis-input", {
			detail: { value: this.value },
			bubbles: !0,
			composed: !0
		}));
	}
	_handleChange(e) {
		this.value = e.target.value, this.dispatchEvent(new CustomEvent("pastis-change", {
			detail: { value: this.value },
			bubbles: !0,
			composed: !0
		}));
	}
	_handleSlottedInput(e) {
		e.target === this._slotted && this._handleInput(e);
	}
	_handleSlottedChange(e) {
		e.target === this._slotted && this._handleChange(e);
	}
	_onKeydown(e) {
		if (e.key !== "Enter" || e.isComposing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
		let t = this._control;
		if (!t || e.composedPath()[0] !== t) return;
		let n = this._slotted ? this._slotted.form : this.form;
		if (!n) return;
		let r = d(n);
		if (this._slotted) {
			if (e.defaultPrevented || r && ee(r)) return;
			e.preventDefault(), this._submitVia(n, r);
			return;
		}
		setTimeout(() => {
			e.defaultPrevented || this._submitVia(n, r);
		});
	}
	_submitVia(e, t) {
		if (!t) {
			e.requestSubmit();
			return;
		}
		t.disabled || t.matches(":disabled") || t.click();
	}
};
customElements.define("pastis-input", te);
//#endregion
//#region src/components/checkbox/pastis-checkbox.js
var f = class extends e {
	static formAssociated = !0;
	static shadowRootOptions = {
		...e.shadowRootOptions,
		delegatesFocus: !0
	};
	static properties = {
		label: { type: String },
		checked: {
			type: Boolean,
			reflect: !0
		},
		indeterminate: {
			type: Boolean,
			reflect: !0
		},
		disabled: {
			type: Boolean,
			reflect: !0
		},
		required: {
			type: Boolean,
			reflect: !0
		},
		name: { type: String },
		value: { type: String },
		helper: { type: String },
		labelCase: {
			type: String,
			attribute: "label-case"
		},
		ariaLabel: {
			type: String,
			attribute: "aria-label"
		},
		_formDisabled: { state: !0 }
	};
	static styles = t`
    :host { display: inline-flex; align-items: flex-start; position: relative; }

    label {
      display: inline-flex;
      align-items: flex-start;
      gap: 10px;
      cursor: pointer;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-secondary, #fff);
      user-select: none;
    }

    label.case-none {
      text-transform: none;
      letter-spacing: normal;
    }

    :host([disabled]) label, :host(:disabled) label { cursor: not-allowed; opacity: 0.3; }

    /* Visually hidden but still rendered (1 px clip), so touch exploration and tools find it */
    input[type="checkbox"] {
      position: absolute;
      top: 0;
      left: 0;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      border: 0;
      overflow: hidden;
      clip: rect(0 0 0 0);
      clip-path: inset(50%);
      white-space: nowrap;
    }

    .box {
      width: 20px;
      height: 20px;
      min-width: 20px;
      border-radius: var(--radius-sm, 4px);
      border: var(--border-width, 1px) solid var(--pastis-control-border, var(--border-subtle, #383c44));
      background: var(--bg-primary, #0d0d0d);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: border-color 120ms ease, background 120ms ease;
      /* 20 px box plus 2 px each side: a 24 × 24 px target (WCAG 2.5.8) */
      margin: 2px;
    }

    :host([checked]) .box,
    :host([indeterminate]) .box {
      background: var(--action-primary, #fcba28);
      border-color: var(--action-primary, #fcba28);
    }

    .checkmark {
      display: none;
      width: 10px;
      height: 7px;
      border-left: 3px solid var(--action-primary-text, #0d0d0d);
      border-bottom: 3px solid var(--action-primary-text, #0d0d0d);
      transform: rotate(-45deg) translateY(-1px);
    }

    .indeterminate-mark {
      display: none;
      width: 10px;
      height: 3px;
      background: var(--action-primary-text, #0d0d0d);
      border-radius: 0;
    }

    :host([checked]) .checkmark { display: block; }
    :host([indeterminate]) .indeterminate-mark { display: block; }
    :host([indeterminate]) .checkmark { display: none; }

    label:hover .box { border-color: var(--action-primary, #fcba28); }
    :host([checked]) label:hover .box,
    :host([indeterminate]) label:hover .box { opacity: 0.85; }

    input:focus-visible ~ .box {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    .label-content { display: flex; flex-direction: column; gap: 2px; }
    .helper {
      font-size: 11px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      color: var(--text-tertiary, #909498);
      text-transform: none;
    }
  `;
	constructor() {
		super(), this.checked = !1, this.indeterminate = !1, this.disabled = !1, this.value = "", this.required = !1, this.labelCase = "upper", this._formDisabled = !1, this._internals = this.attachInternals();
	}
	get form() {
		return this._internals.form;
	}
	get validity() {
		return this._internals.validity;
	}
	get validationMessage() {
		return this._internals.validationMessage;
	}
	get willValidate() {
		return this._internals.willValidate;
	}
	checkValidity() {
		return this._internals.checkValidity();
	}
	reportValidity() {
		return this._internals.reportValidity();
	}
	formResetCallback() {
		this.checked = this._defaultChecked, this.indeterminate = !1;
	}
	formDisabledCallback(e) {
		this._formDisabled = e;
	}
	formStateRestoreCallback(e) {
		this.checked = e === "true";
	}
	willUpdate(e) {
		this.hasUpdated || (this._defaultChecked = this.checked), e.has("disabled") && this.toggleAttribute("disabled", this.disabled);
	}
	updated(e) {
		let t = this.shadowRoot.querySelector("input");
		e.has("indeterminate") && (t.indeterminate = this.indeterminate), this._internals.setFormValue(this.checked ? this.value || "on" : null, String(this.checked)), t.validity.valid ? this._internals.setValidity({}) : this._internals.setValidity(t.validity, t.validationMessage, t);
	}
	render() {
		return n`
      <label class=${this.labelCase === "none" ? "case-none" : ""} @click="${this._handleClick}">
        <input
          type="checkbox"
          .checked="${this.checked}"
          ?disabled="${this.disabled || this._formDisabled}"
          ?required="${this.required}"
          name="${this.name || ""}"
          value="${this.value || ""}"
          aria-label=${!this.label && this.ariaLabel ? this.ariaLabel : r}
          aria-checked="${this.indeterminate ? "mixed" : this.checked}"
          aria-describedby=${this.helper && this.label ? "helper" : r}
          @change="${this._handleChange}"
        />
        <span class="box">
          <span class="checkmark"></span>
          <span class="indeterminate-mark"></span>
        </span>
        ${this.label ? n`
          <span class="label-content">
            <span>${this.label}</span>
            ${this.helper ? n`<span class="helper" id="helper" aria-hidden="true">${this.helper}</span>` : ""}
          </span>
        ` : ""}
      </label>
    `;
	}
	_handleClick(e) {
		if (this.disabled || this._formDisabled) {
			e.preventDefault();
			return;
		}
	}
	_handleChange(e) {
		this.checked = e.target.checked, this.indeterminate = !1, this.dispatchEvent(new CustomEvent("pastis-change", {
			detail: {
				checked: this.checked,
				value: this.value
			},
			bubbles: !0,
			composed: !0
		}));
	}
};
customElements.define("pastis-checkbox", f);
//#endregion
//#region node_modules/lit-html/lit-html.js
var p = globalThis, ne = (e) => e, m = p.trustedTypes, re = m ? m.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, h = "$lit$", g = `lit$${Math.random().toFixed(9).slice(2)}$`, ie = "?" + g, ae = `<${ie}>`, _ = document, v = () => _.createComment(""), y = (e) => e === null || typeof e != "object" && typeof e != "function", b = Array.isArray, oe = (e) => b(e) || typeof e?.[Symbol.iterator] == "function", x = "[ 	\n\f\r]", S = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, se = /-->/g, ce = />/g, C = RegExp(`>|${x}(?:([^\\s"'>=/]+)(${x}*=${x}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), le = /'/g, ue = /"/g, de = /^(?:script|style|textarea|title)$/i, w = Symbol.for("lit-noChange"), T = Symbol.for("lit-nothing"), fe = /* @__PURE__ */ new WeakMap(), E = _.createTreeWalker(_, 129);
function pe(e, t) {
	if (!b(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return re === void 0 ? t : re.createHTML(t);
}
var me = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = S;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === S ? c[1] === "!--" ? o = se : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = C) : (de.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = C) : o = ce : o === C ? c[0] === ">" ? (o = i ?? S, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? C : c[3] === "\"" ? ue : le) : o === ue || o === le ? o = C : o === se || o === ce ? o = S : (o = C, i = void 0);
		let d = o === C && e[t + 1].startsWith("/>") ? " " : "";
		a += o === S ? n + ae : l >= 0 ? (r.push(s), n.slice(0, l) + h + n.slice(l) + g + d) : n + g + (l === -2 ? t : d);
	}
	return [pe(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, D = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = me(t, n);
		if (this.el = e.createElement(l, r), E.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = E.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(h)) {
					let t = u[o++], n = i.getAttribute(e).split(g), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ge : r[1] === "?" ? _e : r[1] === "@" ? ve : A
					}), i.removeAttribute(e);
				} else e.startsWith(g) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (de.test(i.tagName)) {
					let e = i.textContent.split(g), t = e.length - 1;
					if (t > 0) {
						i.textContent = m ? m.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], v()), E.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], v());
					}
				}
			} else if (i.nodeType === 8) if (i.data === ie) c.push({
				type: 2,
				index: a
			});
			else {
				let e = -1;
				for (; (e = i.data.indexOf(g, e + 1)) !== -1;) c.push({
					type: 7,
					index: a
				}), e += g.length - 1;
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = _.createElement("template");
		return n.innerHTML = e, n;
	}
};
function O(e, t, n = e, r) {
	if (t === w) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = y(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = O(e, i._$AS(e, t.values), i, r)), t;
}
var he = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? _).importNode(t, !0);
		E.currentNode = r;
		let i = E.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new k(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ye(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = E.nextNode(), a++);
		}
		return E.currentNode = _, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, k = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = T, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = O(this, e, t), y(e) ? e === T || e == null || e === "" ? (this._$AH !== T && this._$AR(), this._$AH = T) : e !== this._$AH && e !== w && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? oe(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== T && y(this._$AH) ? this._$AA.nextSibling.data = e : this.T(_.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = D.createElement(pe(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new he(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = fe.get(e.strings);
		return t === void 0 && fe.set(e.strings, t = new D(e)), t;
	}
	k(t) {
		b(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(v()), this.O(v()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = ne(e).nextSibling;
			ne(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, A = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = T, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = T;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = O(this, e, t, 0), a = !y(e) || e !== this._$AH && e !== w, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = O(this, r[n + o], t, o), s === w && (s = this._$AH[o]), a ||= !y(s) || s !== this._$AH[o], s === T ? e = T : e !== T && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === T ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ge = class extends A {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === T ? void 0 : e;
	}
}, _e = class extends A {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== T);
	}
}, ve = class extends A {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = O(this, e, t, 0) ?? T) === w) return;
		let n = this._$AH, r = e === T && n !== T || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== T && (n === T || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ye = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		O(this, e);
	}
}, be = p.litHtmlPolyfillSupport;
be?.(D, k), (p.litHtmlVersions ??= []).push("3.3.2");
//#endregion
//#region node_modules/lit-html/directives/if-defined.js
var j = (e) => e ?? T, M = class extends e {
	static properties = {
		checked: {
			type: Boolean,
			reflect: !0
		},
		disabled: {
			type: Boolean,
			reflect: !0
		},
		label: { type: String },
		labelPosition: {
			type: String,
			attribute: "label-position"
		},
		size: {
			type: String,
			reflect: !0
		},
		name: { type: String }
	};
	static styles = t`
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
		super(), this.checked = !1, this.disabled = !1, this.labelPosition = "right", this.size = "md";
	}
	render() {
		let e = this.label ? n`<span class="label-text">${this.label}</span>` : "", t = this.label ? void 0 : this.getAttribute("aria-label") || "Toggle";
		return n`
      <label>
        ${this.labelPosition === "left" ? e : ""}
        <input
          type="checkbox"
          .checked="${this.checked}"
          ?disabled="${this.disabled}"
          name="${this.name || ""}"
          role="switch"
          aria-checked="${this.checked}"
          aria-label="${j(t)}"
          @change="${this._handleChange}"
        />
        <span class="track" aria-hidden="true">
          <span class="thumb"></span>
        </span>
        ${this.labelPosition === "left" ? "" : e}
      </label>
    `;
	}
	_handleChange(e) {
		if (this.disabled) return;
		let t = e.target.checked;
		this.dispatchEvent(new CustomEvent("pastis-change", {
			detail: { checked: t },
			bubbles: !0,
			composed: !0,
			cancelable: !0
		})) ? this.checked = t : e.target.checked = this.checked;
	}
};
customElements.define("pastis-toggle", M);
//#endregion
//#region src/components/badge/pastis-badge.js
var N = class extends e {
	static properties = {
		variant: {
			type: String,
			reflect: !0
		},
		size: {
			type: String,
			reflect: !0
		},
		dot: {
			type: Boolean,
			reflect: !0
		},
		count: { type: Number },
		max: { type: Number },
		label: { type: String }
	};
	static styles = t`
    :host { display: inline-flex; align-items: center; }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: 600;
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, 0.05em);
      border: var(--border-width, 1px) solid currentColor;
      border-radius: var(--radius-full, 9999px);
      white-space: nowrap;
      line-height: 1;
    }

    /* Sizes */
    .badge { font-size: 11px; padding: 3px 10px; }
    :host([size="sm"]) .badge { font-size: 10px; padding: 2px 8px; }
    :host([size="lg"]) .badge { font-size: 13px; padding: 4px 12px; }

    /* Dot variant */
    :host([dot]) .badge { padding: 0; width: 10px; height: 10px; border-radius: 50%; }
    :host([dot][size="sm"]) .badge { width: 8px; height: 8px; }
    :host([dot][size="lg"]) .badge { width: 14px; height: 14px; }

    /* Variants */
    :host(:not([variant])) .badge,
    :host([variant="default"]) .badge {
      color: var(--text-primary, #f9f4da);
      background: transparent;
    }

    :host([variant="primary"]) .badge {
      color: var(--action-primary, #fcba28);
      background: transparent;
    }

    :host([variant="success"]) .badge {
      color: var(--text-success, var(--status-success, #0ba95b));
      background: transparent;
    }

    :host([variant="warning"]) .badge {
      color: var(--text-warning, var(--status-warning, #fcba28));
      background: transparent;
    }

    :host([variant="error"]) .badge {
      color: var(--text-error, var(--status-error, #f0505e));
      background: transparent;
    }

    :host([variant="info"]) .badge {
      color: var(--text-info, var(--status-info, #12b5e5));
      background: transparent;
    }

    :host([variant="solid-primary"]) .badge {
      background: var(--action-primary, #fcba28);
      color: var(--action-primary-text, #0d0d0d);
      border-color: var(--action-primary, #fcba28);
    }

    :host([variant="solid-success"]) .badge {
      background: var(--status-success, #0ba95b);
      color: #000000;
      border-color: var(--status-success, #0ba95b);
    }

    :host([variant="solid-error"]) .badge {
      background: var(--status-error, #f0505e);
      color: #000000;
      border-color: var(--status-error, #f0505e);
    }

    :host([variant="solid-warning"]) .badge {
      background: var(--status-warning, #fcba28);
      color: var(--action-primary-text, #0d0d0d);
      border-color: var(--status-warning, #fcba28);
    }

    .dot-indicator {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: currentColor;
      flex-shrink: 0;
    }
  `;
	constructor() {
		super(), this.variant = "default", this.size = "md", this.dot = !1, this.max = 99;
	}
	render() {
		if (this.dot) return n`<span class="badge" role="status" part="badge" aria-label="${this.label || "indicator"}"></span>`;
		let e;
		return this.count !== void 0 && (e = this.count > this.max ? `${this.max}+` : `${this.count}`), n`
      <span class="badge" part="badge">
        ${e === void 0 ? n`<slot></slot>` : e}
      </span>
    `;
	}
};
customElements.define("pastis-badge", N);
//#endregion
//#region src/components/avatar/pastis-avatar.js
var P = class extends e {
	static properties = {
		src: { type: String },
		alt: { type: String },
		name: { type: String },
		size: {
			type: String,
			reflect: !0
		},
		shape: {
			type: String,
			reflect: !0
		},
		status: {
			type: String,
			reflect: !0
		},
		color: { type: String }
	};
	static styles = t`
    :host {
      display: inline-flex;
      position: relative;
      --avatar-color-1: #0071E3;
      --avatar-color-2: #34C759;
      --avatar-color-3: #FF9500;
      --avatar-color-4: #FF3B30;
      --avatar-color-5: #AF52DE;
      --avatar-color-6: #5856D6;
      --avatar-color-7: #5AC8FA;
      --avatar-color-8: #FF2D55;
    }

    .avatar {
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      flex-shrink: 0;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-primary, #f9f4da);
      user-select: none;
    }

    /* Shape variants */
    :host([shape="circle"]) .avatar,
    :host(:not([shape])) .avatar { border-radius: 50%; }

    :host([shape="rounded"]) .avatar { border-radius: var(--radius-lg, 8px); }

    :host([shape="square"]) .avatar { border-radius: 0; }

    /* Sizes */
    .avatar { width: 40px; height: 40px; font-size: 14px; }
    :host([size="xs"]) .avatar { width: 24px; height: 24px; font-size: 9px; }
    :host([size="sm"]) .avatar { width: 32px; height: 32px; font-size: 11px; }
    :host([size="lg"]) .avatar { width: 56px; height: 56px; font-size: 18px; }
    :host([size="xl"]) .avatar { width: 72px; height: 72px; font-size: 22px; }
    :host([size="2xl"]) .avatar { width: 96px; height: 96px; font-size: 28px; }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .status-dot {
      position: absolute;
      bottom: 0;
      right: 0;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      border: var(--border-width, 1px) solid var(--bg-primary, #0d0d0d);
    }

    :host([size="xs"]) .status-dot { width: 6px; height: 6px; }
    :host([size="sm"]) .status-dot { width: 8px; height: 8px; }
    :host([size="lg"]) .status-dot { width: 12px; height: 12px; }
    :host([size="xl"]) .status-dot { width: 14px; height: 14px; }
    :host([size="2xl"]) .status-dot { width: 18px; height: 18px; }

    :host([status="online"]) .status-dot { background: var(--status-success, #fcba28); }
    :host([status="away"]) .status-dot { background: var(--status-warning, #fcba28); }
    :host([status="busy"]) .status-dot { background: var(--status-error, #f0505e); }
    :host([status="offline"]) .status-dot { background: var(--text-tertiary, #909498); }

    .icon { font-size: 1.2em; }
  `;
	constructor() {
		super(), this.size = "md", this.shape = "circle", this.alt = "";
	}
	_getInitials() {
		if (!this.name) return "?";
		let e = this.name.trim().split(/\s+/);
		return e.length === 1 ? e[0][0].toUpperCase() : (e[0][0] + e[e.length - 1][0]).toUpperCase();
	}
	_getColorFromName() {
		if (this.color) return this.color;
		let e = [
			"var(--avatar-color-1)",
			"var(--avatar-color-2)",
			"var(--avatar-color-3)",
			"var(--avatar-color-4)",
			"var(--avatar-color-5)",
			"var(--avatar-color-6)",
			"var(--avatar-color-7)",
			"var(--avatar-color-8)"
		];
		if (!this.name) return e[0];
		let t = 0;
		for (let e = 0; e < this.name.length; e++) t = this.name.charCodeAt(e) + ((t << 5) - t);
		return e[Math.abs(t) % e.length];
	}
	render() {
		let e = this._getColorFromName();
		return n`
      <div class="avatar" part="avatar" style="background:${this.src ? "transparent" : e}" role="img" aria-label="${this.alt || this.name || "Avatar"}${this.status ? ", status: " + this.status : ""}">
        ${this.src ? n`<img src="${this.src}" alt="${this.alt || this.name || "User avatar"}" />` : this.name ? n`<span>${this._getInitials()}</span>` : n`<span class="icon">👤</span>`}
      </div>
      ${this.status ? n`<span class="status-dot" aria-hidden="true"></span>` : ""}
    `;
	}
};
customElements.define("pastis-avatar", P);
//#endregion
//#region src/components/card/pastis-card.js
var F = class extends e {
	static properties = {
		variant: {
			type: String,
			reflect: !0
		},
		padding: {
			type: String,
			reflect: !0
		},
		hoverable: {
			type: Boolean,
			reflect: !0
		},
		clickable: {
			type: Boolean,
			reflect: !0
		},
		selected: {
			type: Boolean,
			reflect: !0
		}
	};
	static styles = t`
    :host {
      display: block;
    }

    .card {
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      overflow: hidden;
      transition:
        box-shadow 120ms ease,
        transform 120ms ease;
      font-family: var(--pastis-control-font, var(--font-family-mono, "Fira Code", monospace));
      padding: 16px;
    }

    :host([variant="elevated"]) .card {
      border-color: var(--text-primary, #f9f4da);
    }

    :host([variant="outlined"]) .card {
      box-shadow: none;
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
    }

    :host([variant="ghost"]) .card {
      background: var(--bg-primary, #0d0d0d);
      border-color: var(--text-tertiary, #909498);
    }

    :host([hoverable]) .card:hover,
    :host([clickable]) .card:hover {
      box-shadow: var(--shadow-md, 5px 5px 0 #231f20);
      transform: translate(-2px, -2px);
    }

    :host([clickable]) .card {
      cursor: pointer;
      width: 100%;
      text-align: left;
    }

    :host([clickable]) .card:active {
      transform: translate(2px, 2px);
      box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--action-secondary, #fc7428);
    }

    button.card {
      appearance: none;
      -webkit-appearance: none;
    }

    button.card:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    :host([selected]) .card {
      border-color: var(--action-primary, #fcba28);
    }

    .card-header {
      padding: 16px;
    }

    .card-body {
      color: var(--text-secondary, #fff);
      font-size: 14px;
    }

    :host([padding="sm"]) .card-header {
      padding: 12px 12px 0;
    }
    :host([padding="sm"]) .card-body {
      padding: 12px;
    }
    :host([padding="lg"]) .card-header {
      padding: 28px 28px 0;
    }
    :host([padding="lg"]) .card-body {
      padding: 28px;
    }
    :host([padding="none"]) .card-header {
      padding: 0;
    }
    :host([padding="none"]) .card-body {
      padding: 0;
    }

    .card-footer {
      padding: 16px 24px;
      border-top: var(--border-width, 1px) solid var(--border-default, #383c44);
      background: var(--bg-primary, #0d0d0d);
    }

    :host([padding="sm"]) .card-footer {
      padding: 8px 16px;
    }
    :host([padding="lg"]) .card-footer {
      padding: 16px 24px;
    }

    slot[name="header"]::slotted(*) {
      margin: 0;
      font-family: var(--pastis-control-font, var(--font-family-mono, "Fira Code", monospace));
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
    }

    slot[name="media"]::slotted(*) {
      display: block;
      width: 100%;
    }

    /* ── Cover variant ─────────────────────────────────────────── */

    :host([variant="cover"]) .card {
      position: relative;
      min-height: var(--card-cover-min-height, 320px);
      padding: 0;
      border-color: var(--border-default, #383c44);
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
    }

    .cover-bg {
      display: none;
    }

    :host([variant="cover"]) .cover-bg {
      display: block;
      position: absolute;
      inset: 0;
      z-index: 0;
      overflow: hidden;
      border-radius: inherit;
    }

    :host([variant="cover"]) .cover-bg::slotted(*),
    :host([variant="cover"]) slot[name="media"]::slotted(*) {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    :host([variant="cover"]) .cover-overlay {
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      border-radius: inherit;
      background: linear-gradient(
        to top,
        rgba(0, 0, 0, 0.88) 0%,
        rgba(0, 0, 0, 0.5) 45%,
        rgba(0, 0, 0, 0.08) 100%
      );
    }

    .cover-overlay {
      display: none;
    }

    :host([variant="cover"]) .cover-content {
      position: relative;
      z-index: 2;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .cover-content {
      display: none;
    }

    :host([variant="cover"]) .cover-content .card-header {
      padding: 0;
    }

    :host([variant="cover"]) .cover-content .card-body {
      color: rgba(255, 255, 255, 0.75);
      font-size: 13px;
    }

    :host([variant="cover"]) .cover-content .card-footer {
      padding: 16px 0 0;
      background: none;
      border-top-color: rgba(255, 255, 255, 0.15);
    }

    :host([variant="cover"]) slot[name="header"]::slotted(*) {
      color: var(--text-primary, #f9f4da);
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
    }

    :host([variant="cover"][hoverable]) .card:hover,
    :host([variant="cover"][clickable]) .card:hover {
      transform: translate(-2px, -2px);
      box-shadow: var(--shadow-md, 5px 5px 0 #231f20);
    }
  `;
	constructor() {
		super(), this.variant = "default", this.padding = "md", this.hoverable = !1, this.clickable = !1, this.selected = !1;
	}
	render() {
		if (this.variant === "cover") {
			let e = n`
        <div class="cover-bg"><slot name="media"></slot></div>
        <div class="cover-overlay"></div>
        <div class="cover-content">
          <slot name="header" class="card-header"></slot>
          <div class="card-body"><slot></slot></div>
          <slot name="footer" class="card-footer"></slot>
        </div>
      `;
			return this.clickable ? n`
          <button class="card" part="card" aria-pressed="${this.selected}" @click="${this._handleClick}">
            ${e}
          </button>
        ` : n`
        <div class="card" part="card" aria-selected="${this.selected || void 0}">
          ${e}
        </div>
      `;
		}
		return this.clickable ? n`
        <button
          class="card"
          part="card"
          aria-pressed="${this.selected}"
          @click="${this._handleClick}"
        >
          <slot name="media"></slot>
          <slot name="header" class="card-header"></slot>
          <div class="card-body">
            <slot></slot>
          </div>
          <slot name="footer" class="card-footer"></slot>
        </button>
      ` : n`
      <div
        class="card"
        part="card"
        aria-selected="${this.selected || void 0}"
      >
        <slot name="media"></slot>
        <slot name="header" class="card-header"></slot>
        <div class="card-body">
          <slot></slot>
        </div>
        <slot name="footer" class="card-footer"></slot>
      </div>
    `;
	}
	_handleClick() {
		this.clickable && this.dispatchEvent(new CustomEvent("pastis-click", {
			bubbles: !0,
			composed: !0
		}));
	}
};
customElements.define("pastis-card", F);
//#endregion
//#region src/components/alert/pastis-alert.js
var I = class extends e {
	static properties = {
		variant: {
			type: String,
			reflect: !0
		},
		title: { type: String },
		dismissible: {
			type: Boolean,
			reflect: !0
		},
		visible: {
			type: Boolean,
			reflect: !0
		},
		icon: { type: String }
	};
	static styles = t`
    :host { display: block; }
    :host([visible="false"]) { display: none; }

    .alert {
      display: flex;
      gap: 12px;
      padding: 14px 16px;
      border-radius: var(--radius-md, 6px);
      border: var(--border-width, 1px) solid currentColor;
      border-left: 4px solid currentColor;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      background: var(--bg-primary, #0d0d0d);
    }

    :host([variant="success"]) .alert {
      color: var(--text-success, var(--status-success, #fcba28));
    }

    :host([variant="warning"]) .alert {
      color: var(--text-warning, var(--status-warning, #fcba28));
    }

    :host([variant="error"]) .alert {
      color: var(--text-error, var(--status-error, #f0505e));
    }

    :host([variant="info"]) .alert,
    :host(:not([variant])) .alert {
      color: var(--text-info, var(--status-info, #fc7428));
    }

    .alert-icon {
      font-size: 18px;
      flex-shrink: 0;
      line-height: 1.4;
    }

    .alert-content {
      flex: 1;
      min-width: 0;
    }

    .alert-title {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      font-size: 13px;
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      margin: 0 0 4px;
      color: inherit;
    }

    .alert-body {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      color: var(--text-secondary, #fff);
      margin: 0;
    }

    .dismiss-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: inherit;
      font-size: 16px;
      padding: 0;
      line-height: 1;
      flex-shrink: 0;
      align-self: flex-start;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }
    .dismiss-btn:focus-visible { outline: 2px solid var(--border-focus, #fcba28); outline-offset: 2px; }
  `;
	constructor() {
		super(), this.variant = "info", this.dismissible = !1, this.visible = !0;
	}
	_getIcon() {
		return this.icon ? this.icon : {
			success: "✓",
			warning: "⚠",
			error: "✕",
			info: "ℹ"
		}[this.variant] || "ℹ";
	}
	render() {
		return this.visible ? n`
      <div class="alert" role="alert" part="alert">
        <span class="alert-icon" aria-hidden="true">${this._getIcon()}</span>
        <div class="alert-content">
          ${this.title ? n`<p class="alert-title">${this.title}</p>` : ""}
          <div class="alert-body"><slot></slot></div>
        </div>
        ${this.dismissible ? n`
          <button class="dismiss-btn" @click="${this._dismiss}" aria-label="Dismiss">✕</button>
        ` : ""}
      </div>
    ` : n``;
	}
	_dismiss() {
		this.visible = !1, this.dispatchEvent(new CustomEvent("pastis-dismiss", {
			bubbles: !0,
			composed: !0
		}));
	}
};
customElements.define("pastis-alert", I);
//#endregion
//#region src/components/modal/pastis-modal.js
function L() {
	let e = document.activeElement;
	for (; e?.shadowRoot?.activeElement;) e = e.shadowRoot.activeElement;
	return e;
}
function xe(e) {
	for (let t = L(); t; t = t.getRootNode().host) if (t === e || e.contains(t)) return !0;
	return !1;
}
function Se(e) {
	return e.tabIndex < 0 || e.localName === "slot" || e.localName === "a" && !e.hasAttribute("href") && !e.hasAttribute("tabindex") || e.disabled || e.matches(":disabled") || e.inert || e.closest("[inert]") ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility({ visibilityProperty: !0 }) : e.getClientRects().length > 0;
}
function Ce(e) {
	let t = (e) => e instanceof HTMLInputElement && e.type === "radio" && e.name ? e.name : null, n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = t(r);
		if (!e) continue;
		let i = r.form ?? r.getRootNode(), a = n.get(i) ?? /* @__PURE__ */ new Map();
		n.set(i, a);
		let o = a.get(e) ?? [];
		a.set(e, o), o.push(r);
	}
	let r = /* @__PURE__ */ new Set();
	for (let e of n.values()) for (let t of e.values()) r.add(t.find((e) => e.checked) ?? t[0]);
	return e.filter((e) => !t(e) || r.has(e));
}
function* R(e) {
	for (let t of e) if (t instanceof HTMLElement) if (Se(t) && (yield t), t.localName === "slot") {
		let e = t.assignedElements({ flatten: !0 });
		yield* R(e.length ? e : t.children);
	} else t.shadowRoot ? yield* R(t.shadowRoot.children) : yield* R(t.children);
}
var z = class extends e {
	static properties = {
		open: {
			type: Boolean,
			reflect: !0
		},
		title: { type: String },
		size: {
			type: String,
			reflect: !0
		},
		closable: {
			type: Boolean,
			reflect: !0
		},
		persistent: {
			type: Boolean,
			reflect: !0
		},
		role: { type: String }
	};
	static styles = t`
    :host { display: contents; }
    :host(:not([open])) { display: none; }

    /* The <dialog> covers the viewport and is the dimmed backdrop; the panel sits inside it */
    .backdrop {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      max-width: none;
      max-height: none;
      margin: 0;
      border: 0;
      box-sizing: border-box;
      background: rgba(0, 0, 0, 0.85);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      color: inherit;
    }

    .backdrop:not([open]) { display: none; }
    .backdrop::backdrop { background: transparent; }
    .backdrop:focus-visible { outline: none; }

    .dialog {
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-lg, 8px);
      width: 100%;
      max-height: calc(100vh - 32px);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      position: relative;
    }

    :host(:not([size])) .dialog,
    :host([size="md"]) .dialog { max-width: 540px; }
    :host([size="sm"]) .dialog { max-width: 380px; }
    :host([size="lg"]) .dialog { max-width: 720px; }
    :host([size="xl"]) .dialog { max-width: 960px; }
    :host([size="full"]) .dialog { max-width: calc(100vw - 32px); height: calc(100vh - 32px); }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 24px 16px;
      border-bottom: var(--border-width, 1px) solid var(--border-default, #383c44);
      flex-shrink: 0;
    }

    .modal-title {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 18px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
      margin: 0;
    }

    .close-btn {
      background: var(--bg-primary, #0d0d0d);
      border: var(--border-width, 1px) solid var(--text-primary, #f9f4da);
      border-radius: var(--radius-sm, 4px);
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--text-primary, #f9f4da);
      font-size: 14px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      transition: box-shadow 120ms ease;
      flex-shrink: 0;
    }

    .close-btn:hover {
      box-shadow: var(--shadow-xl, 5px 5px 0 #fc7428);
    }

    .close-btn:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    .modal-body {
      padding: 24px;
      overflow-y: auto;
      flex: 1;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      color: var(--text-secondary, #fff);
      font-size: 14px;
    }

    .modal-footer {
      padding: 16px 24px;
      border-top: var(--border-width, 1px) solid var(--border-default, #383c44);
      display: flex;
      gap: 8px;
      justify-content: flex-end;
      flex-shrink: 0;
    }
  `;
	constructor() {
		super(), this.open = !1, this.closable = !0, this.persistent = !1, this.size = "md", this.role = "dialog", this._boundKeydown = this._handleKeydown.bind(this), this._previousFocus = null, this._dialogFocus = null, this._openGeneration = 0;
	}
	connectedCallback() {
		super.connectedCallback(), document.addEventListener("keydown", this._boundKeydown), this.open && this.hasUpdated && this.updateComplete.then(() => {
			if (!this.open || !this.isConnected) return;
			let e = this._dialog;
			e && !e.matches(":modal") && (e.removeAttribute("open"), e.showModal()), document.body.style.overflow = "hidden", this._focusInitial();
		});
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("keydown", this._boundKeydown), this.open && (document.body.style.overflow = "");
	}
	attributeChangedCallback(e, t, n) {
		if (e !== "role") {
			super.attributeChangedCallback(e, t, n);
			return;
		}
		this._consumingRole || (this.role = n ?? "dialog", n !== null && (this._consumingRole = !0, this.removeAttribute("role"), this._consumingRole = !1));
	}
	get _dialog() {
		return this.shadowRoot?.querySelector("dialog") ?? null;
	}
	_getFocusableElements() {
		let e = this.shadowRoot?.querySelector(".dialog");
		return e ? Ce([...R(e.children)]) : [];
	}
	willUpdate(e) {
		e.has("open") && !this.open && this._dialog?.close();
	}
	updated(e) {
		if (e.has("open")) if (this._openGeneration++, this.open) {
			this._previousFocus = L(), document.body.style.overflow = "hidden";
			let e = this._dialog;
			e && !e.open && e.isConnected && e.showModal(), this._dialogFocus = L(), this._focusInitialWhenReady();
		} else e.get("open") && (document.body.style.overflow = "", this._previousFocus?.isConnected && L() !== this._previousFocus && this._previousFocus.focus(), this._previousFocus = null, this._dialogFocus = null);
	}
	async _focusInitialWhenReady() {
		let e = this._openGeneration, t = [...this.querySelectorAll("*")].map((e) => e.updateComplete).filter((e) => e && typeof e.then == "function");
		if (t.length && await Promise.all(t), e !== this._openGeneration || !this.open || !this.isConnected) return;
		let n = L();
		n && (this.contains(n) || this.shadowRoot.contains(n) || this.contains(n.getRootNode().host)) && n !== this._dialogFocus && n !== this._dialog || this._focusInitial();
	}
	_focusInitial() {
		let e = this._getFocusableElements().filter((e) => e.getRootNode() !== this.shadowRoot), t = [
			...this.querySelectorAll("[autofocus]"),
			...e,
			this.shadowRoot.querySelector(".close-btn"),
			this.shadowRoot.querySelector(".modal-body")
		];
		for (let e of t) if (e && (e.focus(), xe(e))) return;
	}
	render() {
		if (!this.open) return n``;
		let e = this.role === "alertdialog" ? "alertdialog" : "dialog";
		return n`
      <dialog
        class="backdrop"
        @click="${this._handleBackdropClick}"
        @cancel="${this._handleCancel}"
        @close="${this._handleNativeClose}"
        @keydown="${this._handleTab}"
        role="${e}"
        aria-modal="true"
        aria-label="${this.title || "Dialog"}"
        aria-describedby="modal-body"
        part="backdrop"
      >
        <div class="dialog" part="dialog">
          <div class="modal-header">
            <h2 class="modal-title">${this.title || ""}</h2>
            ${this.closable ? n`
              <button class="close-btn" @click="${this.close}" aria-label="Close dialog">✕</button>
            ` : ""}
          </div>
          <div class="modal-body" id="modal-body" tabindex="0">
            <slot></slot>
          </div>
          <slot name="footer" class="modal-footer"></slot>
        </div>
      </dialog>
    `;
	}
	_handleBackdropClick(e) {
		e.target === e.currentTarget && (this.persistent || this.close());
	}
	_handleKeydown(e) {
		!this.open || e.key !== "Escape" || e.defaultPrevented || (e.preventDefault(), this.persistent || this.close());
	}
	_handleCancel(e) {
		e.preventDefault(), this.persistent || this.close();
	}
	_handleNativeClose(e) {
		e.target !== this._dialog || e.target.open || this.open && this.close();
	}
	_handleTab(e) {
		if (e.key !== "Tab" || e.altKey || e.ctrlKey || e.metaKey) return;
		let t = this._getFocusableElements();
		if (!t.length) {
			e.preventDefault();
			return;
		}
		let n = t[0], r = t[t.length - 1], i = L(), a = t.includes(i);
		e.shiftKey && (i === n || !a) ? (e.preventDefault(), r.focus()) : !e.shiftKey && (i === r || !a) && (e.preventDefault(), n.focus());
	}
	open_() {
		this.open = !0, this.dispatchEvent(new CustomEvent("pastis-open", {
			bubbles: !0,
			composed: !0
		}));
	}
	close() {
		this.open = !1, this.dispatchEvent(new CustomEvent("pastis-close", {
			bubbles: !0,
			composed: !0
		}));
	}
};
customElements.define("pastis-modal", z);
//#endregion
//#region src/components/toast/pastis-toast.js
var B = class extends e {
	static properties = {
		message: { type: String },
		variant: {
			type: String,
			reflect: !0
		},
		duration: { type: Number },
		position: {
			type: String,
			reflect: !0
		},
		visible: {
			type: Boolean,
			reflect: !0
		},
		title: { type: String },
		dismissible: {
			type: Boolean,
			reflect: !0
		},
		_hiding: { state: !0 }
	};
	static styles = t`
    :host { display: block; }

    .toast-container {
      position: fixed;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 10px;
      pointer-events: none;
    }

    :host([position="top-right"]) .toast-container,
    :host(:not([position])) .toast-container {
      top: 20px; right: 20px; align-items: flex-end;
    }
    :host([position="top-left"]) .toast-container { top: 20px; left: 20px; align-items: flex-start; }
    :host([position="bottom-right"]) .toast-container { bottom: 20px; right: 20px; align-items: flex-end; }
    :host([position="bottom-left"]) .toast-container { bottom: 20px; left: 20px; align-items: flex-start; }
    :host([position="top-center"]) .toast-container { top: 20px; left: 50%; transform: translateX(-50%); align-items: center; }
    :host([position="bottom-center"]) .toast-container { bottom: 20px; left: 50%; transform: translateX(-50%); align-items: center; }

    .toast {
      pointer-events: all;
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 14px 16px;
      border-radius: var(--radius-md, 6px);
      border: var(--border-width, 1px) solid currentColor;
      max-width: 360px;
      min-width: 280px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      background: var(--bg-primary, #0d0d0d);
      position: relative;
      overflow: hidden;
    }

    .toast.hiding {
      opacity: 0;
    }

    :host([variant="success"]) .toast { color: var(--text-success, var(--status-success, #fcba28)); }
    :host([variant="error"]) .toast { color: var(--text-error, var(--status-error, #f0505e)); }
    :host([variant="warning"]) .toast { color: var(--text-warning, var(--status-warning, #fcba28)); }
    :host([variant="info"]) .toast,
    :host(:not([variant])) .toast { color: var(--text-info, var(--status-info, #fc7428)); }
    :host([variant="default"]) .toast {
      color: var(--text-primary, #f9f4da);
    }

    .toast-icon { font-size: 16px; flex-shrink: 0; margin-top: 1px; }

    .toast-content { flex: 1; min-width: 0; }

    .toast-title {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      font-size: 13px;
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      margin: 0 0 4px;
      color: inherit;
    }

    .toast-message {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 12px;
      color: var(--text-secondary, #fff);
      margin: 0;
      line-height: 1.4;
    }

    .dismiss-btn {
      background: none;
      border: none;
      cursor: pointer;
      color: inherit;
      font-size: 14px;
      padding: 0;
      flex-shrink: 0;
      line-height: 1;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }

    .progress-bar {
      position: absolute;
      bottom: 0;
      left: 0;
      height: var(--border-width, 1px);
      background: currentColor;
      opacity: 0.6;
      border-radius: 0;
      animation: progress linear forwards;
    }

    @keyframes progress {
      from { width: 100%; }
      to { width: 0%; }
    }
  `;
	constructor() {
		super(), this.variant = "default", this.duration = 4e3, this.position = "top-right", this.visible = !1, this.dismissible = !0, this._hiding = !1, this._timer = null, this._hideTimer = null;
	}
	_getIcon() {
		return {
			success: "✓",
			error: "✕",
			warning: "⚠",
			info: "ℹ",
			default: "🔔"
		}[this.variant] || "🔔";
	}
	show() {
		this.visible = !0, this.duration > 0 && (clearTimeout(this._timer), this._timer = setTimeout(() => this.hide(), this.duration)), this.dispatchEvent(new CustomEvent("pastis-show", {
			bubbles: !0,
			composed: !0
		}));
	}
	hide() {
		clearTimeout(this._hideTimer), this._hiding = !0, this._hideTimer = setTimeout(() => {
			this._hiding = !1, this.visible = !1, this.dispatchEvent(new CustomEvent("pastis-hide", {
				bubbles: !0,
				composed: !0
			}));
		}, 200);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), clearTimeout(this._timer), clearTimeout(this._hideTimer);
	}
	render() {
		return this.visible ? n`
      <div class="toast-container" part="container">
        <div class="toast ${this._hiding ? "hiding" : ""}" role="alert" aria-live="${this.variant === "error" ? "assertive" : "polite"}" part="toast">
          <span class="toast-icon" aria-hidden="true">${this._getIcon()}</span>
          <div class="toast-content">
            ${this.title ? n`<p class="toast-title">${this.title}</p>` : ""}
            <p class="toast-message">${this.message || ""}<slot></slot></p>
          </div>
          ${this.dismissible ? n`
            <button class="dismiss-btn" @click="${this.hide}" aria-label="Dismiss">✕</button>
          ` : ""}
          ${this.duration > 0 ? n`
            <div class="progress-bar" style="animation-duration:${this.duration}ms"></div>
          ` : ""}
        </div>
      </div>
    ` : n``;
	}
};
customElements.define("pastis-toast", B);
//#endregion
//#region src/components/spinner/pastis-spinner.js
var we = class extends e {
	static properties = {
		size: {
			type: String,
			reflect: !0
		},
		color: { type: String },
		variant: {
			type: String,
			reflect: !0
		},
		label: { type: String }
	};
	static styles = t`
    :host { display: inline-flex; align-items: center; justify-content: center; }

    .spinner-wrap {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex-direction: column;
    }

    .spinner-wrap.inline { flex-direction: row; }

    .ring {
      border-radius: var(--radius-sm, 4px);
      border: var(--border-width, 1px) solid var(--text-primary, #f9f4da);
      border-top-color: transparent;
      animation: pixel-spin 0.5s steps(8) infinite;
      flex-shrink: 0;
    }

    :host([variant="dots"]) .ring { display: none; }

    .dots {
      display: none;
      gap: 4px;
      align-items: center;
    }

    :host([variant="dots"]) .dots { display: flex; }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: var(--radius-sm, 4px);
      background: var(--text-primary, #f9f4da);
      animation: pixel-blink 0.8s steps(2) infinite;
    }

    .dot:nth-child(2) { animation-delay: 0.2s; }
    .dot:nth-child(3) { animation-delay: 0.4s; }

    :host([size="xs"]) .ring { width: 16px; height: 16px; border-width: var(--border-width, 1px); }
    :host([size="sm"]) .ring { width: 20px; height: 20px; border-width: var(--border-width, 1px); }
    :host(:not([size])) .ring,
    :host([size="md"]) .ring { width: 32px; height: 32px; }
    :host([size="lg"]) .ring { width: 44px; height: 44px; border-width: 2px; }
    :host([size="xl"]) .ring { width: 60px; height: 60px; border-width: 3px; }

    :host([size="xs"]) .dot { width: 5px; height: 5px; }
    :host([size="sm"]) .dot { width: 6px; height: 6px; }
    :host([size="lg"]) .dot { width: 10px; height: 10px; }
    :host([size="xl"]) .dot { width: 14px; height: 14px; }

    @keyframes pixel-spin { to { transform: rotate(360deg); } }

    @keyframes pixel-blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.2; }
    }

    @media (prefers-reduced-motion: reduce) {
      .ring {
        animation: none;
        animation-duration: 0.001ms;
      }
      .dot {
        animation: none;
        animation-duration: 0.001ms;
      }
    }

    .label {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-tertiary, #909498);
    }
  `;
	constructor() {
		super(), this.size = "md", this.variant = "ring";
	}
	render() {
		return n`
      <div class="spinner-wrap" role="status" aria-label="${this.label || "Loading"}">
        <span class="ring" style="${this.color ? `border-top-color:${this.color}` : ""}"></span>
        <span class="dots">
          <span class="dot" style="${this.color ? `background:${this.color}` : ""}"></span>
          <span class="dot" style="${this.color ? `background:${this.color}` : ""}"></span>
          <span class="dot" style="${this.color ? `background:${this.color}` : ""}"></span>
        </span>
        ${this.label ? n`<span class="label">${this.label}</span>` : ""}
        <slot></slot>
      </div>
    `;
	}
};
customElements.define("pastis-spinner", we);
//#endregion
//#region src/components/skeleton/pastis-skeleton.js
var Te = class extends e {
	static properties = {
		variant: {
			type: String,
			reflect: !0
		},
		width: { type: String },
		height: { type: String },
		lines: { type: Number },
		animated: {
			type: Boolean,
			reflect: !0
		},
		borderRadius: {
			type: String,
			attribute: "border-radius"
		}
	};
	static styles = t`
    :host { display: block; }

    .skeleton {
      background: var(--bg-elevated, #383c44);
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      border-radius: var(--radius-sm, 4px);
    }

    :host([animated]) .skeleton {
      animation: pixel-pulse 1s steps(2) infinite;
    }

    @keyframes pixel-pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }

    @media (prefers-reduced-motion: reduce) {
      :host([animated]) .skeleton {
        animation: none;
      }
    }

    :host([variant="circle"]) .skeleton {
      border-radius: 50%;
    }

    :host([variant="text"]) .skeleton {
      height: 14px;
      border-radius: var(--radius-sm, 4px);
    }

    .lines-wrap {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .line { height: 14px; border-radius: var(--radius-sm, 4px); border: var(--border-width, 1px) solid var(--border-subtle, #383c44); background: var(--bg-elevated, #383c44); }
    .line:last-child { width: 70% !important; }
  `;
	constructor() {
		super(), this.variant = "rect", this.animated = !0, this.lines = 3;
	}
	render() {
		if (this.variant === "lines") return n`
        <div class="lines-wrap" part="skeleton">
          ${Array.from({ length: this.lines }, (e, t) => n`
            <div
              class="skeleton line"
              style="width:${t === this.lines - 1 ? "70%" : "100%"}"
            ></div>
          `)}
        </div>
      `;
		let e = [
			this.width ? `width:${this.width}` : "",
			this.height ? `height:${this.height}` : "",
			this.borderRadius ? `border-radius:${this.borderRadius}` : ""
		].filter(Boolean).join(";");
		if (this.variant === "circle") {
			let e = this.width || this.height || "40px";
			return n`<div class="skeleton" style="width:${e};height:${e};border-radius:50%${this.borderRadius ? ";border-radius:" + this.borderRadius : ""}" part="skeleton"></div>`;
		}
		return n`<div class="skeleton" style="${e || "width:100%;height:16px"}" part="skeleton"></div>`;
	}
};
customElements.define("pastis-skeleton", Te);
//#endregion
//#region src/components/tooltip/pastis-tooltip.js
var Ee = class extends e {
	static properties = {
		content: { type: String },
		position: {
			type: String,
			reflect: !0
		},
		visible: {
			type: Boolean,
			reflect: !0
		},
		delay: { type: Number },
		maxWidth: {
			type: String,
			attribute: "max-width"
		},
		variant: {
			type: String,
			reflect: !0
		}
	};
	static styles = t`
    :host { display: inline-flex; position: relative; }

    .trigger { display: contents; }

    .tooltip {
      position: absolute;
      z-index: 9000;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--bg-primary, #0d0d0d);
      background: var(--text-primary, #f9f4da);
      border: var(--border-width, 1px) solid var(--text-primary, #f9f4da);
      border-radius: var(--radius-md, 6px);
      padding: 6px 10px;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      transition: opacity 120ms ease;
      max-width: 240px;
      line-height: 1.4;
    }

    :host([variant="light"]) .tooltip {
      background: var(--bg-card, #1e1e1e);
      color: var(--text-primary, #f9f4da);
      border: var(--border-width, 1px) solid var(--text-primary, #f9f4da);
    }

    /* Top */
    :host(:not([position])) .tooltip,
    :host([position="top"]) .tooltip {
      bottom: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%);
    }

    /* Bottom */
    :host([position="bottom"]) .tooltip {
      top: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%);
    }

    /* Left */
    :host([position="left"]) .tooltip {
      right: calc(100% + 8px);
      top: 50%;
      transform: translateY(-50%);
    }

    /* Right */
    :host([position="right"]) .tooltip {
      left: calc(100% + 8px);
      top: 50%;
      transform: translateY(-50%);
    }

    :host([visible]) .tooltip {
      opacity: 1;
    }
  `;
	constructor() {
		super(), this.position = "top", this.visible = !1, this.delay = 300, this._showTimer = null, this._hideTimer = null;
	}
	render() {
		return n`
      <span
        class="trigger"
        @mouseenter="${this._show}"
        @mouseleave="${this._hide}"
        @focusin="${this._show}"
        @focusout="${this._hide}"
      >
        <slot></slot>
      </span>
      <div
        class="tooltip"
        role="tooltip"
        aria-hidden="${!this.visible}"
        style="${this.maxWidth ? `max-width:${this.maxWidth}` : ""}"
        part="tooltip"
      >
        ${this.content || ""}
        <slot name="content"></slot>
      </div>
    `;
	}
	_show() {
		clearTimeout(this._hideTimer), this._showTimer = setTimeout(() => {
			this.visible = !0;
		}, this.delay);
	}
	_hide() {
		clearTimeout(this._showTimer), this._hideTimer = setTimeout(() => {
			this.visible = !1;
		}, 100);
	}
};
customElements.define("pastis-tooltip", Ee);
//#endregion
//#region src/components/dropdown/pastis-dropdown.js
var De = class extends e {
	static properties = {
		label: { type: String },
		placeholder: { type: String },
		options: { type: Array },
		value: {
			type: String,
			reflect: !0
		},
		open: {
			type: Boolean,
			reflect: !0
		},
		disabled: {
			type: Boolean,
			reflect: !0
		},
		searchable: {
			type: Boolean,
			reflect: !0
		},
		multiple: {
			type: Boolean,
			reflect: !0
		},
		size: {
			type: String,
			reflect: !0
		},
		error: { type: String }
	};
	static styles = t`
    :host { display: block; background: var(--bg-primary, #0d0d0d); }

    .field { display: flex; flex-direction: column; gap: 6px; }

    label {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
    }

    .trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 12px;
      height: auto;
      background: var(--bg-primary, #0d0d0d);
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      border-radius: var(--radius-md, 6px);
      cursor: pointer;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 14px;
      font-weight: var(--pastis-label-weight, 700);
      color: var(--text-secondary, #fff);
      transition: border-color 120ms ease;
      user-select: none;
    }

    :host([size="sm"]) .trigger { font-size: 12px; padding: 8px 10px; }
    :host([size="lg"]) .trigger { font-size: 16px; padding: 12px 16px; }

    .trigger:hover { border-color: var(--text-tertiary, #909498); }

    :host([open]) .trigger {
      border-color: var(--border-focus, #fcba28);
    }

    :host([disabled]) .trigger {
      opacity: 0.3;
      cursor: not-allowed;
    }

    .trigger-text { flex: 1; text-align: left; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .placeholder { color: var(--text-tertiary, #909498); }

    .chevron {
      flex-shrink: 0;
      color: var(--text-tertiary, #909498);
      transition: transform 120ms ease;
      font-size: 12px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }

    :host([open]) .chevron { transform: rotate(180deg); }

    .dropdown {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      z-index: 1000;
      overflow: hidden;
      max-height: 260px;
      display: flex;
      flex-direction: column;
    }

    .search-wrap {
      padding: 8px;
      border-bottom: var(--border-width, 1px) solid var(--border-default, #383c44);
      flex-shrink: 0;
    }

    .search-input {
      width: 100%;
      padding: 6px 10px;
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      border-radius: var(--radius-md, 6px);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 12px;
      font-weight: var(--pastis-label-weight, 700);
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-secondary, #fff);
      outline: none;
      box-sizing: border-box;
    }

    .search-input:focus { border-color: var(--border-focus, #fcba28); }

    .options-list {
      min-height: 0;
      overflow-y: auto;
      padding: 4px;
    }

    .option {
      padding: 8px 12px;
      border-radius: var(--radius-md, 6px);
      cursor: pointer;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      font-weight: var(--pastis-label-weight, 700);
      color: var(--text-secondary, #fff);
      transition: background 120ms ease;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .option:hover { background: rgba(252, 186, 40, 0.1); color: var(--text-primary, #f9f4da); }

    .option.selected {
      background: var(--action-primary, #fcba28);
      color: #000;
    }

    .option.disabled {
      opacity: 0.3;
      cursor: not-allowed;
      pointer-events: none;
    }

    .check { margin-left: auto; font-size: 12px; }

    .no-options {
      padding: 16px;
      text-align: center;
      color: var(--text-tertiary, #909498);
      font-size: 12px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
    }

    .wrap {
      position: relative;
    }

    .error-text {
      font-size: 11px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      color: var(--text-error, var(--status-error, #f0505e));
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
    }
  `;
	constructor() {
		super(), this.options = [], this.open = !1, this.disabled = !1, this.searchable = !1, this.multiple = !1, this.size = "md", this._search = "", this._selectedValues = [], this._boundClose = this._handleOutsideClick.bind(this), this._focusedIndex = -1, this._labelId = `pastis-dropdown-label-${Math.random().toString(36).slice(2, 9)}`, this._listboxId = `pastis-dropdown-listbox-${Math.random().toString(36).slice(2, 9)}`;
	}
	connectedCallback() {
		super.connectedCallback(), document.addEventListener("click", this._boundClose);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("click", this._boundClose);
	}
	_handleOutsideClick(e) {
		this.contains(e.target) || (this.open = !1);
	}
	_toggle() {
		this.disabled || (this.open = !this.open, this.open && (this._focusedIndex = -1, this.searchable ? requestAnimationFrame(() => this.shadowRoot?.querySelector(".search-input")?.focus()) : requestAnimationFrame(() => this._focusOptionAt(0))));
	}
	_getOptionElements() {
		return Array.from(this.shadowRoot?.querySelectorAll(".option") || []);
	}
	_focusOptionAt(e) {
		let t = this._getOptionElements();
		if (!t.length) return;
		let n = Math.max(0, Math.min(e, t.length - 1));
		this._focusedIndex = n, t[n]?.focus();
	}
	_handleTriggerKeydown(e) {
		e.key === "ArrowDown" ? (e.preventDefault(), this.open ? this._focusOptionAt(this._focusedIndex + 1) : (this.open = !0, this._focusedIndex = -1, requestAnimationFrame(() => this._focusOptionAt(0)))) : e.key === "ArrowUp" ? (e.preventDefault(), this.open && this._focusOptionAt(this._focusedIndex - 1)) : e.key === "Escape" ? this.open && (this.open = !1, this.shadowRoot?.querySelector(".trigger")?.focus()) : (e.key === "Enter" || e.key === " ") && this._toggle();
	}
	_handleOptionKeydown(e, t, n) {
		e.key === "ArrowDown" ? (e.preventDefault(), this._focusOptionAt(n + 1)) : e.key === "ArrowUp" ? (e.preventDefault(), n === 0 ? this.shadowRoot?.querySelector(".trigger")?.focus() : this._focusOptionAt(n - 1)) : e.key === "Escape" ? (this.open = !1, this.shadowRoot?.querySelector(".trigger")?.focus()) : (e.key === "Enter" || e.key === " ") && (e.preventDefault(), this._selectOption(t));
	}
	_selectOption(e) {
		e.disabled || (this.multiple ? (this._selectedValues.indexOf(e.value) > -1 ? this._selectedValues = this._selectedValues.filter((t) => t !== e.value) : this._selectedValues = [...this._selectedValues, e.value], this.requestUpdate()) : (this.value = e.value, this.open = !1, this._search = ""), this.dispatchEvent(new CustomEvent("pastis-change", {
			detail: {
				value: this.multiple ? this._selectedValues : e.value,
				option: e
			},
			bubbles: !0,
			composed: !0
		})));
	}
	_getLabel() {
		return this.multiple ? this._selectedValues.length ? this._selectedValues.map((e) => this.options.find((t) => t.value === e)?.label || e).join(", ") : null : this.options.find((e) => e.value === this.value)?.label || null;
	}
	_isSelected(e) {
		return this.multiple ? this._selectedValues.includes(e.value) : e.value === this.value;
	}
	_getFilteredOptions() {
		return this._search ? this.options.filter((e) => e.label.toLowerCase().includes(this._search.toLowerCase())) : this.options;
	}
	render() {
		let e = this._getLabel(), t = this._getFilteredOptions();
		return n`
      <div class="field">
        ${this.label ? n`<label id="${this._labelId}">${this.label}</label>` : ""}
        <div class="wrap">
          <div
            class="trigger"
            @click="${this._toggle}"
            @keydown="${this._handleTriggerKeydown}"
            tabindex="${this.disabled ? -1 : 0}"
            role="combobox"
            aria-expanded="${this.open}"
            aria-haspopup="listbox"
            aria-labelledby="${this.label ? this._labelId : ""}"
            aria-controls="${this._listboxId}"
            part="trigger"
          >
            <span class="trigger-text">
              ${e ? n`${e}` : n`<span class="placeholder">${this.placeholder || "Select an option"}</span>`}
            </span>
            <span class="chevron">▾</span>
          </div>

          ${this.open ? n`
            <div class="dropdown" part="dropdown">
              ${this.searchable ? n`
                <div class="search-wrap">
                  <input
                    class="search-input"
                    type="text"
                    placeholder="Search…"
                    .value="${this._search}"
                    @input="${(e) => {
			this._search = e.target.value, this.requestUpdate();
		}}"
                    @click="${(e) => e.stopPropagation()}"
                  />
                </div>
              ` : ""}
              <div class="options-list" role="listbox" id="${this._listboxId}" aria-label="${this.label || "Options"}">
                ${t.length ? t.map((e, t) => n`
                  <div
                    class="option ${this._isSelected(e) ? "selected" : ""} ${e.disabled ? "disabled" : ""}"
                    role="option"
                    aria-selected="${this._isSelected(e) ? "true" : "false"}"
                    aria-disabled="${e.disabled ? "true" : "false"}"
                    @click="${(t) => {
			t.stopPropagation(), this._selectOption(e);
		}}"
                    @keydown="${(n) => this._handleOptionKeydown(n, e, t)}"
                    tabindex="${e.disabled ? -1 : 0}"
                  >
                    ${e.icon ? n`<span>${e.icon}</span>` : ""}
                    ${e.label}
                    ${this._isSelected(e) ? n`<span class="check">✓</span>` : ""}
                  </div>
                `) : n`<div class="no-options">No options found</div>`}
              </div>
            </div>
          ` : ""}
        </div>
        ${this.error ? n`<span class="error-text">⚠ ${this.error}</span>` : ""}
      </div>
    `;
	}
};
customElements.define("pastis-dropdown", De);
//#endregion
//#region src/components/tabs/pastis-tabs.js
var Oe = class extends e {
	static properties = {
		tabs: { type: Array },
		active: {
			type: String,
			reflect: !0
		},
		variant: {
			type: String,
			reflect: !0
		},
		size: {
			type: String,
			reflect: !0
		},
		fullWidth: {
			type: Boolean,
			attribute: "full-width",
			reflect: !0
		},
		labelCase: {
			type: String,
			attribute: "label-case",
			reflect: !0
		}
	};
	static styles = t`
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
		super(), this.tabs = [], this.variant = "default", this.size = "md", this.fullWidth = !1, this.labelCase = "upper";
	}
	updated(e) {
		if (e.has("tabs") && this.tabs.length && !this.active) {
			let e = this.tabs.find((e) => !e.disabled);
			e && (this.active = e.id);
		}
	}
	_selectTab(e) {
		e.disabled || this.dispatchEvent(new CustomEvent("pastis-tab-change", {
			detail: { tab: e.id },
			bubbles: !0,
			composed: !0,
			cancelable: !0
		})) && (this.active = e.id);
	}
	_focusTab(e) {
		this.shadowRoot?.querySelector(`[data-id="${CSS.escape(e.id)}"]`)?.focus();
	}
	_handleKeydown(e, t) {
		let n = this.tabs.filter((e) => !e.disabled), r = this.tabs.indexOf(t), i;
		if (e.key === "Enter" || e.key === " ") {
			e.preventDefault(), this._selectTab(t);
			return;
		} else e.key === "ArrowRight" ? i = this.tabs.find((e, t) => t > r && !e.disabled) : e.key === "ArrowLeft" ? i = [...this.tabs].reverse().find((e, t) => this.tabs.length - 1 - t < r && !e.disabled) : e.key === "Home" ? i = n[0] : e.key === "End" && (i = n[n.length - 1]);
		!i || i === t || (e.preventDefault(), this._focusTab(i), this._selectTab(i));
	}
	render() {
		let e = this.tabs.find((e) => e.id === this.active);
		return n`
      <div class="tabs-container">
        <div class="tab-list" role="tablist" part="tablist">
          ${this.tabs.map((e) => n`
            <button
              class="tab-btn ${e.id === this.active ? "active" : ""}"
              role="tab"
              id="tab-${e.id}"
              aria-selected="${e.id === this.active}"
              aria-controls=${e.id === this.active ? `panel-${e.id}` : r}
              data-id="${e.id}"
              ?disabled="${e.disabled}"
              @click="${() => this._selectTab(e)}"
              @keydown="${(t) => this._handleKeydown(t, e)}"
              tabindex="${e.id === this.active ? 0 : -1}"
              part="tab"
            >
              ${e.icon ? n`<span aria-hidden="true">${e.icon}</span>` : ""}
              ${e.label}
              ${e.badge === void 0 ? "" : n`<span class="badge">${e.badge}</span>`}
            </button>
          `)}
        </div>
        <div
          class="tab-panel"
          id="panel-${this.active}"
          role="tabpanel"
          aria-labelledby=${e ? `tab-${e.id}` : r}
          part="panel"
        >
          ${e?.content ? n`${e.content}` : n`<slot name="${this.active}"></slot>`}
        </div>
      </div>
    `;
	}
};
customElements.define("pastis-tabs", Oe);
//#endregion
//#region src/components/accordion/pastis-accordion.js
var ke = class extends e {
	static properties = {
		items: { type: Array },
		multiple: {
			type: Boolean,
			reflect: !0
		},
		variant: {
			type: String,
			reflect: !0
		},
		openItems: {
			type: Array,
			attribute: !1
		}
	};
	static styles = t`
    :host { display: block; }

    .accordion {
      display: flex;
      flex-direction: column;
      gap: 0;
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      overflow: hidden;
    }

    :host([variant="flush"]) .accordion {
      border: none;
      border-radius: 0;
      box-shadow: none;
    }

    :host([variant="separated"]) .accordion {
      gap: 8px;
      border: none;
      background: none;
      overflow: visible;
      box-shadow: none;
    }

    .item {
      background: var(--bg-card, #1e1e1e);
      border-bottom: var(--border-width, 1px) solid var(--border-default, #383c44);
    }

    .item:last-child { border-bottom: none; }

    :host([variant="flush"]) .item {
      border-radius: 0;
      border-bottom: var(--border-width, 1px) solid var(--border-default, #383c44);
    }

    :host([variant="separated"]) .item {
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      overflow: hidden;
      margin-bottom: 4px;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      width: 100%;
      padding: 16px 20px;
      background: none;
      border: none;
      cursor: pointer;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
      text-align: left;
      transition: background 120ms ease;
    }

    .header:hover { background: rgba(252, 186, 40, 0.05); }

    .header:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    .header-content { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }

    .icon { font-size: 16px; flex-shrink: 0; }

    .chevron {
      flex-shrink: 0;
      color: var(--text-tertiary, #909498);
      font-size: 12px;
      transition: transform 120ms ease;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }

    .item.open .chevron { transform: rotate(180deg); }

    .body {
      overflow: hidden;
      height: 0;
      transition: height 100ms;
    }

    .body-inner {
      padding: 0 20px 16px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      color: var(--text-secondary, #fff);
      line-height: 1.6;
      text-transform: none;
      letter-spacing: normal;
    }

    .badge {
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-tertiary, #909498);
      border: var(--border-width, 1px) solid var(--text-tertiary, #909498);
      border-radius: var(--radius-full, 9999px);
      font-size: 10px;
      font-weight: var(--pastis-label-weight, 700);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      padding: 1px 6px;
    }
  `;
	constructor() {
		super(), this.items = [], this.multiple = !1, this.openItems = [], this.variant = "default";
	}
	_isOpen(e) {
		return this.openItems.includes(e);
	}
	_toggle(e) {
		this.multiple ? this.openItems = this._isOpen(e) ? this.openItems.filter((t) => t !== e) : [...this.openItems, e] : this.openItems = this._isOpen(e) ? [] : [e], this.requestUpdate(), this.dispatchEvent(new CustomEvent("pastis-toggle", {
			detail: {
				id: e,
				open: this._isOpen(e)
			},
			bubbles: !0,
			composed: !0
		}));
	}
	updated(e) {
		!e.has("openItems") && !e.has("items") || this.shadowRoot?.querySelectorAll(".body").forEach((e) => {
			let t = e.closest(".item"), n = e.querySelector(".body-inner");
			t?.classList.contains("open") ? e.style.height = n.scrollHeight + "px" : e.style.height = "0px";
		});
	}
	render() {
		return n`
      <div class="accordion" part="accordion">
        ${this.items.map((e) => n`
          <div class="item ${this._isOpen(e.id) ? "open" : ""}" part="item">
            <button
              id="header-${e.id}"
              class="header"
              @click="${() => this._toggle(e.id)}"
              aria-expanded="${this._isOpen(e.id)}"
              aria-controls="body-${e.id}"
              part="header"
            >
              <span class="header-content">
                ${e.icon ? n`<span class="icon" aria-hidden="true">${e.icon}</span>` : ""}
                <span>${e.title}</span>
                ${e.badge === void 0 ? "" : n`<span class="badge">${e.badge}</span>`}
              </span>
              <span class="chevron" aria-hidden="true">▾</span>
            </button>
            <div class="body" id="body-${e.id}" role="region" aria-labelledby="header-${e.id}" part="body">
              <div class="body-inner">${e.content}</div>
            </div>
          </div>
        `)}
      </div>
    `;
	}
};
customElements.define("pastis-accordion", ke);
//#endregion
//#region src/components/breadcrumb/pastis-breadcrumb.js
var Ae = class extends e {
	static properties = {
		items: { type: Array },
		separator: { type: String },
		maxItems: {
			type: Number,
			attribute: "max-items"
		}
	};
	static styles = t`
    :host { display: block; }

    nav {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0;
    }

    ol {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0;
    }

    li {
      display: inline-flex;
      align-items: center;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 12px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
    }

    .crumb {
      color: var(--text-tertiary, #909498);
      text-decoration: none;
      transition: color 120ms ease;
      padding: 4px 2px;
      border-radius: var(--radius-md, 6px);
    }

    .crumb:hover { color: var(--text-primary, #f9f4da); }

    .crumb:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    .crumb.active {
      color: var(--text-primary, #f9f4da);
      font-weight: var(--pastis-label-weight, 700);
      cursor: default;
      pointer-events: none;
    }

    .crumb-icon { margin-right: 4px; font-size: 11px; }

    .separator {
      color: var(--text-tertiary, #909498);
      font-size: 12px;
      margin: 0 8px;
      user-select: none;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }

    .ellipsis {
      color: var(--text-tertiary, #909498);
      cursor: pointer;
      padding: 4px 6px;
      border-radius: var(--radius-md, 6px);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      font-size: 12px;
      transition: color 120ms ease;
      background: none;
      border: none;
    }

    .ellipsis:hover { color: var(--text-secondary, #fff); }

    .ellipsis:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }
  `;
	constructor() {
		super(), this.items = [], this.separator = "/", this._expanded = !1;
	}
	_getVisibleItems() {
		return !this.maxItems || this.items.length <= this.maxItems || this._expanded ? this.items : [
			this.items[0],
			{
				id: "__ellipsis__",
				label: "…"
			},
			...this.items.slice(-Math.min(2, this.maxItems - 1))
		];
	}
	render() {
		let e = this._getVisibleItems();
		return n`
      <nav aria-label="Breadcrumb">
        <ol>
          ${e.map((t, r) => {
			let i = r === e.length - 1;
			return n`
              <li>
                ${t.id === "__ellipsis__" ? n`
                    <button class="ellipsis" @click="${() => {
				this._expanded = !0, this.requestUpdate();
			}}" aria-label="Show all breadcrumb items" aria-expanded="false">…</button>
                  ` : i ? n`<span class="crumb active" aria-current="page">${t.icon ? n`<span class="crumb-icon">${t.icon}</span>` : ""}${t.label}</span>` : n`<a class="crumb" href="${t.href || "#"}">${t.icon ? n`<span class="crumb-icon">${t.icon}</span>` : ""}${t.label}</a>`}
                ${i ? "" : n`<span class="separator" aria-hidden="true">${this.separator}</span>`}
              </li>
            `;
		})}
        </ol>
      </nav>
    `;
	}
};
customElements.define("pastis-breadcrumb", Ae);
//#endregion
//#region src/components/pagination/pastis-pagination.js
var je = class extends e {
	static properties = {
		total: { type: Number },
		page: {
			type: Number,
			reflect: !0
		},
		pageSize: {
			type: Number,
			attribute: "page-size"
		},
		siblingCount: {
			type: Number,
			attribute: "sibling-count"
		},
		variant: {
			type: String,
			reflect: !0
		},
		showInfo: {
			type: Boolean,
			attribute: "show-info"
		}
	};
	static styles = t`
    :host { display: block; }

    .pagination {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-wrap: wrap;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }

    .info {
      font-size: 11px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-tertiary, #909498);
      margin-left: auto;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 36px;
      height: 36px;
      padding: 0 6px;
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      border-radius: var(--radius-md, 6px);
      background: var(--bg-primary, #0d0d0d);
      cursor: pointer;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 12px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      color: var(--text-tertiary, #909498);
      transition: border-color 120ms ease, color 120ms ease, box-shadow 120ms ease;
      user-select: none;
    }

    .btn:hover:not(:disabled) {
      border-color: var(--text-primary, #f9f4da);
      color: var(--text-primary, #f9f4da);
    }

    .btn.active {
      background: var(--action-primary, #fcba28);
      border-color: var(--action-primary, #fcba28);
      color: #000;
      font-weight: var(--pastis-label-weight, 700);
    }

    .btn:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }

    .btn:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    .ellipsis {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      color: var(--text-tertiary, #909498);
      font-size: 12px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
    }

    .nav-btn {
      font-size: 14px;
      min-width: 36px;
    }

    /* Pills variant */
    :host([variant="pills"]) .btn {
      border-radius: var(--radius-full, 9999px);
    }

    /* Minimal variant */
    :host([variant="minimal"]) .btn {
      border-color: transparent;
      background: none;
    }

    :host([variant="minimal"]) .btn:hover:not(:disabled) {
      background: rgba(252, 186, 40, 0.05);
      border-color: var(--text-primary, #f9f4da);
    }

    :host([variant="minimal"]) .btn.active {
      background: rgba(252, 186, 40, 0.15);
      color: var(--text-primary, #f9f4da);
      border-color: var(--text-primary, #f9f4da);
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
    }
  `;
	constructor() {
		super(), this.page = 1, this.pageSize = 10, this.total = 0, this.siblingCount = 1, this.variant = "default", this.showInfo = !1;
	}
	get totalPages() {
		return Math.max(1, Math.ceil(this.total / this.pageSize));
	}
	_getPages() {
		let e = this.totalPages, t = this.page, n = this.siblingCount;
		if (e <= 7) return Array.from({ length: e }, (e, t) => t + 1);
		let r = Math.max(2, t - n), i = Math.min(e - 1, t + n), a = [1];
		r > 2 && a.push("...");
		for (let e = r; e <= i; e++) a.push(e);
		return i < e - 1 && a.push("..."), a.push(e), a;
	}
	_goTo(e) {
		e < 1 || e > this.totalPages || e === this.page || (this.page = e, this.dispatchEvent(new CustomEvent("pastis-page-change", {
			detail: {
				page: this.page,
				pageSize: this.pageSize
			},
			bubbles: !0,
			composed: !0
		})));
	}
	render() {
		let e = this._getPages(), t = (this.page - 1) * this.pageSize + 1, r = Math.min(this.page * this.pageSize, this.total);
		return n`
      <nav aria-label="Pagination">
        <span class="sr-only" aria-live="polite" aria-atomic="true">Page ${this.page} of ${this.totalPages}</span>
        <div class="pagination">
          <button
            class="btn nav-btn"
            @click="${() => this._goTo(this.page - 1)}"
            ?disabled="${this.page <= 1}"
            aria-label="Previous page"
          >←</button>

          ${e.map((e) => e === "..." ? n`<span class="ellipsis">…</span>` : n`
                <button
                  class="btn ${e === this.page ? "active" : ""}"
                  @click="${() => this._goTo(e)}"
                  aria-label="Page ${e}"
                  aria-current="${e === this.page ? "page" : void 0}"
                >${e}</button>
              `)}

          <button
            class="btn nav-btn"
            @click="${() => this._goTo(this.page + 1)}"
            ?disabled="${this.page >= this.totalPages}"
            aria-label="Next page"
          >→</button>

          ${this.showInfo ? n`
            <span class="info">${t}–${r} of ${this.total}</span>
          ` : ""}
        </div>
      </nav>
    `;
	}
};
customElements.define("pastis-pagination", je);
//#endregion
//#region src/components/progress/pastis-progress.js
var Me = class extends e {
	static properties = {
		value: {
			type: Number,
			reflect: !0
		},
		max: { type: Number },
		variant: {
			type: String,
			reflect: !0
		},
		size: {
			type: String,
			reflect: !0
		},
		color: { type: String },
		label: { type: String },
		labelHidden: {
			type: Boolean,
			attribute: "label-hidden",
			reflect: !0
		},
		showValue: {
			type: Boolean,
			attribute: "show-value",
			reflect: !0
		},
		animated: {
			type: Boolean,
			reflect: !0
		},
		indeterminate: {
			type: Boolean,
			reflect: !0
		},
		radius: { type: Number },
		strokeWidth: {
			type: Number,
			attribute: "stroke-width"
		}
	};
	static styles = t`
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
		super(), this.value = 0, this.max = 100, this.variant = "bar", this.size = "md", this.animated = !1, this.indeterminate = !1, this.showValue = !1, this.labelHidden = !1, this.radius = 36, this.strokeWidth = 6;
	}
	_getPercentage() {
		return Math.min(100, Math.max(0, this.value / this.max * 100));
	}
	_renderRing() {
		let e = this.radius, t = this.strokeWidth, r = (e + t) * 2, i = 2 * Math.PI * e, a = this._getPercentage(), o = i - a / 100 * i;
		return n`
      <div class="ring-wrap" part="ring" role="progressbar" aria-valuenow="${this.indeterminate ? void 0 : Math.round(a)}" aria-valuemin="0" aria-valuemax="100" aria-label="${this.label || "Progress"}">
        <svg class="ring-svg" width="${r}" height="${r}" viewBox="0 0 ${r} ${r}" aria-hidden="true">
          <circle class="ring-track" cx="${r / 2}" cy="${r / 2}" r="${e}" stroke-width="${t}" />
          <circle
            class="ring-fill"
            cx="${r / 2}" cy="${r / 2}" r="${e}"
            stroke-width="${t}"
            stroke-dasharray="${i}"
            stroke-dashoffset="${this.indeterminate ? i * .6 : o}"
            style="${this.color ? `stroke:${this.color}` : ""}"
          />
        </svg>
        ${this.showValue && !this.indeterminate ? n`<span class="ring-value">${Math.round(a)}%</span>` : ""}
      </div>
      ${this.label && !this.labelHidden ? n`<div class="progress-header"><span class="label">${this.label}</span></div>` : ""}
    `;
	}
	render() {
		if (this.variant === "ring") return this._renderRing();
		let e = this._getPercentage(), t = this.label && !this.labelHidden, r = this.showValue && !this.indeterminate;
		return n`
      <div class="progress-wrap" part="progress">
        ${t || r ? n`
          <div class="progress-header">
            ${t ? n`<span class="label">${this.label}</span>` : ""}
            ${this.showValue && !this.indeterminate ? n`<span>${Math.round(e)}%</span>` : ""}
          </div>
        ` : ""}
        <div class="track" role="progressbar" aria-valuenow="${this.indeterminate ? void 0 : this.value}" aria-valuemin="0" aria-valuemax="${this.max}" aria-label="${this.label || "Progress"}" part="track">
          <div
            class="bar"
            style="width:${this.indeterminate ? "40%" : e + "%"};${this.color ? `background:${this.color}` : ""}"
            part="bar"
          ></div>
        </div>
      </div>
    `;
	}
};
customElements.define("pastis-progress", Me);
//#endregion
//#region src/components/tag/pastis-tag.js
var Ne = class extends e {
	static properties = {
		variant: {
			type: String,
			reflect: !0
		},
		size: {
			type: String,
			reflect: !0
		},
		removable: {
			type: Boolean,
			reflect: !0
		},
		disabled: {
			type: Boolean,
			reflect: !0
		},
		icon: { type: String },
		color: { type: String }
	};
	static styles = t`
    :host { display: inline-flex; align-items: center; }

    .tag {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      border-radius: var(--radius-full, 9999px);
      border: var(--border-width, 1px) solid currentColor;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      cursor: default;
      user-select: none;
      transition: box-shadow 120ms ease;
    }

    /* Sizes */
    .tag { font-size: 11px; padding: 3px 10px; }
    :host([size="sm"]) .tag { font-size: 10px; padding: 2px 7px; }
    :host([size="lg"]) .tag { font-size: 13px; padding: 5px 14px; }

    /* Default variant */
    :host(:not([variant])) .tag,
    :host([variant="default"]) .tag {
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-primary, #f9f4da);
    }

    :host([variant="primary"]) .tag {
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-primary, #f9f4da);
    }

    :host([variant="success"]) .tag {
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-success, var(--status-success, #fcba28));
    }

    :host([variant="warning"]) .tag {
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-warning, var(--status-warning, #fcba28));
    }

    :host([variant="error"]) .tag {
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-error, var(--status-error, #f0505e));
    }

    :host([variant="info"]) .tag {
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-info, var(--status-info, #fc7428));
    }

    :host([variant="solid"]) .tag {
      background: var(--action-primary, #fcba28);
      color: #000;
      border-color: var(--action-primary, #fcba28);
    }

    :host([variant="outline"]) .tag {
      background: transparent;
      color: var(--text-tertiary, #909498);
      border-color: var(--text-tertiary, #909498);
    }

    :host([disabled]) .tag { opacity: 0.3; pointer-events: none; }

    .remove-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: none;
      border: none;
      cursor: pointer;
      color: inherit;
      padding: 0;
      font-size: 12px;
      line-height: 1;
      margin-left: 1px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }

    .remove-btn:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    .tag-icon { font-size: 11px; }
  `;
	constructor() {
		super(), this.variant = "default", this.size = "md", this.removable = !1, this.disabled = !1;
	}
	render() {
		return n`
      <span
        class="tag"
        part="tag"
        style="${this.color ? `background:${this.color}20;color:${this.color};border:1.5px solid ${this.color}40` : ""}"
      >
        ${this.icon ? n`<span class="tag-icon" aria-hidden="true">${this.icon}</span>` : ""}
        <slot></slot>
        ${this.removable ? n`
          <button
            class="remove-btn"
            @click="${this._remove}"
            aria-label="Remove tag"
            ?disabled="${this.disabled}"
          >✕</button>
        ` : ""}
      </span>
    `;
	}
	_remove(e) {
		e.stopPropagation(), this.dispatchEvent(new CustomEvent("pastis-remove", {
			bubbles: !0,
			composed: !0,
			detail: { value: this.textContent.trim() }
		}));
	}
};
customElements.define("pastis-tag", Ne);
//#endregion
//#region src/components/divider/pastis-divider.js
var Pe = class extends e {
	static properties = {
		orientation: {
			type: String,
			reflect: !0
		},
		variant: {
			type: String,
			reflect: !0
		},
		label: { type: String },
		spacing: {
			type: String,
			reflect: !0
		},
		color: { type: String },
		thickness: { type: String }
	};
	static styles = t`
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
		super(), this.orientation = "horizontal", this.variant = "solid";
	}
	_hasSlottedContent() {
		return this.querySelector("*") ? !0 : Array.from(this.childNodes).some((e) => e.nodeType === Node.TEXT_NODE && e.textContent.trim().length > 0);
	}
	render() {
		let e = [this.color ? `background:${this.color};border-color:${this.color}` : "", this.thickness ? `height:${this.thickness};width:${this.thickness}` : ""].filter(Boolean).join(";"), t = this.label || this._hasSlottedContent();
		return n`
      <div class="divider" role="separator" aria-orientation="${this.orientation || "horizontal"}" part="divider">
        <span class="line" style="${e}"></span>
        ${this.label ? n`<span class="label">${this.label}</span>` : n`<slot></slot>`}
        ${t ? n`<span class="line" style="${e}"></span>` : ""}
      </div>
    `;
	}
};
customElements.define("pastis-divider", Pe);
//#endregion
//#region src/components/hero/pastis-hero.js
var Fe = class extends e {
	static properties = {
		heading: { type: String },
		subheading: { type: String },
		cta: { type: String },
		ctaSecondary: {
			type: String,
			attribute: "cta-secondary"
		},
		image: { type: String },
		imageAlt: {
			type: String,
			attribute: "image-alt"
		},
		align: {
			type: String,
			reflect: !0
		},
		variant: {
			type: String,
			reflect: !0
		},
		badge: { type: String },
		fullHeight: {
			type: Boolean,
			attribute: "full-height",
			reflect: !0
		},
		bgColor: {
			type: String,
			attribute: "bg-color"
		},
		gradient: {
			type: Boolean,
			reflect: !0
		}
	};
	static styles = t`
    :host { display: block; }

    .hero {
      padding: 80px 40px;
      display: flex;
      align-items: center;
      position: relative;
      overflow: hidden;
      background: var(--bg-primary, #0d0d0d);
    }

    :host([full-height]) .hero { min-height: 100vh; }
    :host([variant="dark"]) .hero { background: var(--bg-primary, #0d0d0d); }
    :host([variant="light"]) .hero { background: var(--bg-card, #1e1e1e); }

    :host([gradient]) .hero {
      background: var(--bg-primary, #0d0d0d);
    }

    .content {
      max-width: 1100px;
      margin: 0 auto;
      width: 100%;
      display: flex;
      align-items: center;
      gap: 60px;
    }

    :host([align="center"]) .content {
      flex-direction: column;
      text-align: center;
      align-items: center;
    }

    :host([align="right"]) .content { flex-direction: row-reverse; }

    .text-col { flex: 1; min-width: 0; }
    .image-col { flex: 1; display: flex; justify-content: center; }

    .badge-wrap {
      display: inline-flex;
      margin-bottom: 20px;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-primary, #f9f4da);
      border: var(--border-width, 1px) solid var(--text-primary, #f9f4da);
      border-radius: var(--radius-full, 9999px);
      padding: 4px 12px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
    }

    h1 {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: clamp(28px, 5vw, 56px);
      font-weight: var(--pastis-label-weight, 700);
      line-height: 1.1;
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      text-transform: var(--pastis-label-case, uppercase);
      color: var(--text-primary, #f9f4da);
      margin: 0 0 20px;
      text-shadow: 4px 4px 0 rgba(252, 186, 40, 0.2);
    }

    p {
      font-family: var(--font-family-body, 'Outfit', sans-serif);
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-secondary, #fff);
      margin: 0 0 36px;
      max-width: 540px;
    }

    :host([align="center"]) p { margin-left: auto; margin-right: auto; }

    .cta-group {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    :host([align="center"]) .cta-group { justify-content: center; }

    .cta-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 14px 28px;
      border-radius: var(--radius-md, 6px);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 14px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      cursor: pointer;
      text-decoration: none;
      border: var(--border-width, 1px) solid currentColor;
      transition: box-shadow 120ms ease, transform 120ms ease;
    }

    .cta-btn.primary {
      background: var(--action-primary, #fcba28);
      color: #000;
      border-color: var(--action-primary, #fcba28);
    }

    .cta-btn.primary:hover {
      box-shadow: var(--shadow-xl, 5px 5px 0 #fc7428);
    }

    .cta-btn.primary:active {
      transform: translate(2px, 2px);
      box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--action-primary, #fcba28);
    }

    .cta-btn.secondary {
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-secondary, #fff);
      border-color: var(--text-secondary, #fff);
    }

    .cta-btn.secondary:hover {
      box-shadow: var(--pastis-offset-shadow, 6px 6px 0) var(--text-secondary, #fff);
    }

    .cta-btn.secondary:active {
      transform: translate(2px, 2px);
      box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--text-secondary, #fff);
    }

    .hero-image {
      width: 100%;
      max-width: 500px;
      border-radius: var(--radius-md, 6px);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      box-shadow: var(--pastis-offset-shadow, 8px 8px 0) var(--text-primary, #f9f4da);
    }

    @media (max-width: 768px) {
      .hero { padding: 60px 20px; }
      .content { flex-direction: column !important; }
      .image-col { display: none; }
    }
  `;
	constructor() {
		super(), this.align = "left", this.variant = "light", this.gradient = !1, this.fullHeight = !1;
	}
	render() {
		return n`
      <section class="hero" part="hero" style="${this.bgColor ? `background:${this.bgColor}` : ""}">
        <div class="content">
          <div class="text-col">
            ${this.badge ? n`
              <div class="badge-wrap">
                <span class="badge">✨ ${this.badge}</span>
              </div>
            ` : ""}
            <h1>${this.heading || ""}<slot name="heading"></slot></h1>
            ${this.subheading ? n`<p>${this.subheading}</p>` : n`<slot name="subheading"></slot>`}
            <div class="cta-group">
              ${this.cta ? n`<button class="cta-btn primary" @click="${() => this.dispatchEvent(new CustomEvent("pastis-cta", {
			bubbles: !0,
			composed: !0
		}))}">${this.cta} <span aria-hidden="true">→</span></button>` : ""}
              ${this.ctaSecondary ? n`<button class="cta-btn secondary" @click="${() => this.dispatchEvent(new CustomEvent("pastis-cta-secondary", {
			bubbles: !0,
			composed: !0
		}))}">${this.ctaSecondary}</button>` : ""}
              <slot name="cta"></slot>
            </div>
          </div>
          ${this.image ? n`
            <div class="image-col">
              <img class="hero-image" src="${this.image}" alt="${this.imageAlt || this.heading || "Hero image"}" part="image" />
            </div>
          ` : n`<slot name="image"></slot>`}
        </div>
      </section>
    `;
	}
};
customElements.define("pastis-hero", Fe);
//#endregion
//#region src/components/search/pastis-search.js
var Ie = class extends e {
	static properties = {
		placeholder: { type: String },
		value: {
			type: String,
			reflect: !0
		},
		suggestions: { type: Array },
		loading: {
			type: Boolean,
			reflect: !0
		},
		disabled: {
			type: Boolean,
			reflect: !0
		},
		size: {
			type: String,
			reflect: !0
		},
		open: {
			type: Boolean,
			reflect: !0
		},
		label: { type: String },
		minChars: {
			type: Number,
			attribute: "min-chars"
		},
		noResultsText: {
			type: String,
			attribute: "no-results-text"
		}
	};
	static styles = t`
    :host { display: block; }

    .field { display: flex; flex-direction: column; gap: 6px; }

    label {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
    }

    .wrap { position: relative; }

    .search-input {
      width: 100%;
      padding: 10px 40px 10px 38px;
      height: auto;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: var(--pastis-field-font-size, 14px);
      font-weight: var(--pastis-field-weight, 700);
      color: var(--text-secondary, #fff);
      background: var(--bg-primary, #0d0d0d);
      border: var(--border-width, 1px) solid var(--pastis-field-border, var(--border-subtle, #383c44));
      border-radius: var(--radius-md, 6px);
      outline: none;
      transition: border-color 120ms ease;
      box-sizing: border-box;
    }

    :host([size="sm"]) .search-input { font-size: 12px; padding: 7px 32px 7px 30px; }
    :host([size="lg"]) .search-input { font-size: 16px; padding: 13px 48px 13px 44px; }

    .search-input:focus {
      border-color: var(--border-focus, #fcba28);
      box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--border-focus, #fcba28);
    }

    .search-input::placeholder { color: var(--text-tertiary, #909498); }

    :host([disabled]) .search-input { opacity: 0.3; cursor: not-allowed; }

    .icon-wrap {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      align-items: center;
      color: var(--text-tertiary, #909498);
      pointer-events: none;
    }

    .search-icon { left: 12px; font-size: 14px; }
    :host([size="sm"]) .search-icon { left: 9px; font-size: 12px; }
    :host([size="lg"]) .search-icon { left: 14px; font-size: 16px; }

    .clear-btn {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      background: var(--bg-elevated, #383c44);
      border: var(--border-width, 1px) solid var(--text-tertiary, #909498);
      border-radius: var(--radius-sm, 4px);
      width: 22px;
      height: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--text-tertiary, #909498);
      font-size: 11px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      transition: color 120ms ease, border-color 120ms ease;
      pointer-events: all;
    }

    .clear-btn:hover { color: var(--text-primary, #f9f4da); border-color: var(--text-primary, #f9f4da); }

    .spinner-icon {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      width: 16px;
      height: 16px;
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      border-top-color: var(--text-primary, #f9f4da);
      border-radius: var(--radius-sm, 4px);
      animation: pixel-spin 0.5s steps(8) infinite;
    }

    @keyframes pixel-spin { to { transform: translateY(-50%) rotate(360deg); } }

    .dropdown {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      z-index: 1000;
      max-height: 300px;
      overflow-y: auto;
      padding: 4px;
    }

    .suggestion {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 12px;
      border-radius: var(--radius-md, 6px);
      cursor: pointer;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      font-weight: var(--pastis-label-weight, 700);
      color: var(--text-secondary, #fff);
      transition: background 120ms ease;
    }

    .suggestion:hover, .suggestion.focused {
      background: rgba(252, 186, 40, 0.1);
      color: var(--text-primary, #f9f4da);
    }

    .suggestion-icon { color: var(--text-tertiary, #909498); font-size: 13px; }

    .suggestion-label { flex: 1; }

    .suggestion-sub {
      font-size: 11px;
      color: var(--text-tertiary, #909498);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }

    .no-results {
      padding: 16px;
      text-align: center;
      color: var(--text-tertiary, #909498);
      font-size: 11px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
    }

    mark {
      background: var(--action-primary, #fcba28);
      color: #000;
      border-radius: var(--radius-xs, 2px);
      padding: 0 2px;
      font-weight: var(--pastis-label-weight, 700);
    }
  `;
	constructor() {
		super(), this.value = "", this.suggestions = [], this.open = !1, this.loading = !1, this.disabled = !1, this.size = "md", this.minChars = 1, this.noResultsText = "No results found", this._focusedIndex = -1, this._boundClose = this._handleOutsideClick.bind(this), this._listboxId = `pastis-search-listbox-${Math.random().toString(36).slice(2, 9)}`;
	}
	_optionId(e) {
		return `${this._listboxId}-option-${e}`;
	}
	connectedCallback() {
		super.connectedCallback(), document.addEventListener("click", this._boundClose);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("click", this._boundClose);
	}
	_handleOutsideClick(e) {
		this.contains(e.target) || (this.open = !1);
	}
	_handleInput(e) {
		this.value = e.target.value, this._focusedIndex = -1, this.open = this.value.length >= this.minChars, this.dispatchEvent(new CustomEvent("pastis-search", {
			detail: { value: this.value },
			bubbles: !0,
			composed: !0
		}));
	}
	_handleKeydown(e) {
		let t = this.suggestions;
		e.key === "ArrowDown" ? (e.preventDefault(), this._focusedIndex = Math.min(this._focusedIndex + 1, t.length - 1), this.requestUpdate()) : e.key === "ArrowUp" ? (e.preventDefault(), this._focusedIndex = Math.max(this._focusedIndex - 1, -1), this.requestUpdate()) : e.key === "Enter" ? this._focusedIndex >= 0 && t[this._focusedIndex] ? this._select(t[this._focusedIndex]) : (this.dispatchEvent(new CustomEvent("pastis-submit", {
			detail: { value: this.value },
			bubbles: !0,
			composed: !0
		})), this.open = !1) : e.key === "Escape" && (this.open = !1);
	}
	_select(e) {
		this.value = e.label || e.value || e, this.open = !1, this.dispatchEvent(new CustomEvent("pastis-select", {
			detail: { item: e },
			bubbles: !0,
			composed: !0
		}));
	}
	_clear() {
		this.value = "", this.open = !1, this.shadowRoot?.querySelector(".search-input")?.focus(), this.dispatchEvent(new CustomEvent("pastis-clear", {
			bubbles: !0,
			composed: !0
		}));
	}
	_highlight(e) {
		if (!this.value) return n`${e}`;
		let t = e.toLowerCase().indexOf(this.value.toLowerCase());
		return t === -1 ? n`${e}` : n`${e.slice(0, t)}<mark>${e.slice(t, t + this.value.length)}</mark>${e.slice(t + this.value.length)}`;
	}
	render() {
		return n`
      <div class="field">
        ${this.label ? n`<label>${this.label}</label>` : ""}
        <div class="wrap" @click="${(e) => e.stopPropagation()}">
          <span class="icon-wrap search-icon" aria-hidden="true">🔍</span>
          <input
            class="search-input"
            type="search"
            placeholder="${this.placeholder || "Search…"}"
            .value="${this.value}"
            ?disabled="${this.disabled}"
            autocomplete="off"
            role="combobox"
            aria-expanded="${this.open}"
            aria-autocomplete="list"
            aria-controls="${this._listboxId}"
            aria-activedescendant="${j(this._focusedIndex >= 0 ? this._optionId(this._focusedIndex) : void 0)}"
            @input="${this._handleInput}"
            @focus="${() => {
			this.value.length >= this.minChars && (this.open = !0);
		}}"
            @keydown="${this._handleKeydown}"
            part="input"
          />
          ${this.loading ? n`<span class="spinner-icon"></span>` : ""}
          ${this.value && !this.loading ? n`
            <button class="clear-btn" @click="${this._clear}" aria-label="Clear search">✕</button>
          ` : ""}

          ${this.open ? n`
            <div class="dropdown" role="listbox" id="${this._listboxId}" part="dropdown">
              ${this.suggestions.length ? this.suggestions.map((e, t) => n`
                <div
                  id="${this._optionId(t)}"
                  class="suggestion ${t === this._focusedIndex ? "focused" : ""}"
                  role="option"
                  aria-selected="${t === this._focusedIndex}"
                  @click="${() => this._select(e)}"
                >
                  ${e.icon ? n`<span class="suggestion-icon">${e.icon}</span>` : ""}
                  <span class="suggestion-label">${this._highlight(e.label || e)}</span>
                  ${e.sub ? n`<span class="suggestion-sub">${e.sub}</span>` : ""}
                </div>
              `) : n`
                <div class="no-results">${this.noResultsText}</div>
              `}
            </div>
          ` : ""}
        </div>
      </div>
    `;
	}
};
customElements.define("pastis-search", Ie);
//#endregion
//#region src/components/drawer/pastis-drawer.js
var Le = class extends e {
	static properties = {
		open: {
			type: Boolean,
			reflect: !0
		},
		position: {
			type: String,
			reflect: !0
		},
		title: { type: String },
		size: {
			type: String,
			reflect: !0
		},
		closable: {
			type: Boolean,
			reflect: !0
		},
		persistent: {
			type: Boolean,
			reflect: !0
		},
		overlay: {
			type: Boolean,
			reflect: !0
		}
	};
	static styles = t`
    :host { display: contents; }

    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: flex;
    }

    .overlay {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.8);
    }

    .drawer {
      position: absolute;
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-lg, 8px);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      z-index: 1;
    }

    /* Right */
    :host(:not([position])) .drawer,
    :host([position="right"]) .drawer {
      top: 0; right: 0; bottom: 0;
      width: 400px;
      border-right: none;
    }

    /* Left */
    :host([position="left"]) .drawer {
      top: 0; left: 0; bottom: 0;
      width: 400px;
      border-left: none;
      box-shadow: 6px 0 0 var(--text-primary, #f9f4da);
    }

    /* Bottom */
    :host([position="bottom"]) .drawer {
      bottom: 0; left: 0; right: 0;
      height: auto;
      max-height: 90vh;
      border-bottom: none;
      box-shadow: 0 -6px 0 var(--text-primary, #f9f4da);
    }

    /* Top */
    :host([position="top"]) .drawer {
      top: 0; left: 0; right: 0;
      height: auto;
      max-height: 70vh;
      border-top: none;
      box-shadow: 0 6px 0 var(--text-primary, #f9f4da);
    }

    /* Sizes */
    :host([size="sm"]:not([position="bottom"]):not([position="top"])) .drawer { width: 280px; }
    :host([size="lg"]:not([position="bottom"]):not([position="top"])) .drawer { width: 560px; }
    :host([size="xl"]:not([position="bottom"]):not([position="top"])) .drawer { width: 720px; }
    :host([size="full"]:not([position="bottom"]):not([position="top"])) .drawer { width: 100vw; border-radius: 0; }

    :host([size="sm"][position="bottom"]) .drawer { max-height: 40vh; }
    :host([size="lg"][position="bottom"]) .drawer { max-height: 80vh; }

    .drawer-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 24px;
      border-bottom: var(--border-width, 1px) solid var(--border-default, #383c44);
      flex-shrink: 0;
    }

    :host([position="bottom"]) .drawer-header { padding-top: 8px; }

    .handle {
      width: 36px;
      height: 4px;
      background: var(--text-tertiary, #909498);
      border-radius: var(--radius-sm, 4px);
      margin: 0 auto 8px;
      flex-shrink: 0;
    }

    .drawer-title {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 16px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
      margin: 0;
    }

    .close-btn {
      background: var(--bg-primary, #0d0d0d);
      border: var(--border-width, 1px) solid var(--text-primary, #f9f4da);
      border-radius: var(--radius-sm, 4px);
      width: 40px; height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--text-primary, #f9f4da);
      font-size: 13px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      transition: box-shadow 120ms ease;
    }

    .close-btn:hover { box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--text-primary, #f9f4da); }
    .close-btn:focus-visible { outline: 2px solid var(--border-focus, #fcba28); outline-offset: 2px; }

    .drawer-body {
      flex: 1;
      overflow-y: auto;
      padding: 24px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      color: var(--text-secondary, #fff);
      font-size: 14px;
    }

    .drawer-footer {
      padding: 16px 24px;
      border-top: var(--border-width, 1px) solid var(--border-default, #383c44);
      flex-shrink: 0;
    }
  `;
	constructor() {
		super(), this.open = !1, this.position = "right", this.closable = !0, this.persistent = !1, this.overlay = !0, this.size = "md", this._boundKeydown = this._handleKeydown.bind(this), this._previousFocus = null;
	}
	connectedCallback() {
		super.connectedCallback(), document.addEventListener("keydown", this._boundKeydown);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("keydown", this._boundKeydown);
	}
	_getFocusableElements() {
		let e = this.shadowRoot?.querySelector(".drawer");
		if (!e) return [];
		let t = [
			"a[href]",
			"button:not([disabled])",
			"input:not([disabled])",
			"select:not([disabled])",
			"textarea:not([disabled])",
			"[tabindex]:not([tabindex=\"-1\"])"
		].join(",");
		return Array.from(e.querySelectorAll(t)).filter((e) => !e.closest("[hidden]") && e.offsetParent !== null);
	}
	updated(e) {
		e.has("open") && (this.open ? (this._previousFocus = document.activeElement, document.body.style.overflow = "hidden", requestAnimationFrame(() => {
			(this._getFocusableElements()[0] || this.shadowRoot?.querySelector(".close-btn"))?.focus();
		})) : (document.body.style.overflow = "", this._previousFocus?.focus(), this._previousFocus = null));
	}
	close() {
		this.open = !1, document.body.style.overflow = "", this.dispatchEvent(new CustomEvent("pastis-close", {
			bubbles: !0,
			composed: !0
		}));
	}
	_handleKeydown(e) {
		if (this.open) {
			if (e.key === "Escape" && !this.persistent) {
				this.close();
				return;
			}
			if (e.key === "Tab") {
				let t = this._getFocusableElements();
				if (!t.length) {
					e.preventDefault();
					return;
				}
				let n = t[0], r = t[t.length - 1];
				e.shiftKey ? (document.activeElement === n || this.shadowRoot.activeElement === n) && (e.preventDefault(), r.focus()) : (document.activeElement === r || this.shadowRoot.activeElement === r) && (e.preventDefault(), n.focus());
			}
		}
	}
	render() {
		return this.open ? n`
      <div class="backdrop" part="backdrop">
        ${this.overlay ? n`
          <div class="overlay" @click="${() => !this.persistent && this.close()}"></div>
        ` : ""}
        <div class="drawer" role="dialog" aria-modal="true" aria-label="${this.title || "Drawer"}" part="drawer">
          ${this.position === "bottom" || this.position === "top" ? n`<div class="handle"></div>` : ""}
          <div class="drawer-header">
            <h2 class="drawer-title">${this.title || ""}</h2>
            ${this.closable ? n`
              <button class="close-btn" @click="${this.close}" aria-label="Close">✕</button>
            ` : ""}
          </div>
          <div class="drawer-body" tabindex="0">
            <slot></slot>
          </div>
          <slot name="footer" class="drawer-footer"></slot>
        </div>
      </div>
    ` : n``;
	}
};
customElements.define("pastis-drawer", Le);
//#endregion
//#region src/components/file-upload/pastis-file-upload.js
var Re = class extends e {
	static properties = {
		accept: { type: String },
		multiple: {
			type: Boolean,
			reflect: !0
		},
		maxSize: {
			type: Number,
			attribute: "max-size"
		},
		disabled: {
			type: Boolean,
			reflect: !0
		},
		label: { type: String },
		helper: { type: String },
		dragover: {
			type: Boolean,
			reflect: !0
		},
		files: {
			type: Array,
			attribute: !1
		},
		variant: {
			type: String,
			reflect: !0
		},
		error: {
			type: String,
			attribute: !1
		},
		maxFiles: {
			type: Number,
			attribute: "max-files"
		}
	};
	static styles = t`
    :host { display: block; }

    .field { display: flex; flex-direction: column; gap: 6px; }

    .field-label {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
    }

    .dropzone {
      border: var(--border-width, 1px) dashed var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      padding: 40px 20px;
      text-align: center;
      cursor: pointer;
      transition: background 120ms ease, box-shadow 120ms ease;
      background: var(--bg-card, #1e1e1e);
    }

    .dropzone:hover, :host([dragover]) .dropzone {
      background: rgba(252, 186, 40, 0.05);
      box-shadow: var(--shadow-xl, 5px 5px 0 #fc7428);
    }

    :host([disabled]) .dropzone {
      opacity: 0.3;
      cursor: not-allowed;
      pointer-events: none;
    }

    .has-error .dropzone {
      border-color: var(--status-error, #f0505e);
    }

    .upload-icon {
      font-size: 28px;
      margin-bottom: 12px;
      display: block;
    }

    .upload-text {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      font-weight: var(--pastis-label-weight, 700);
      color: var(--text-secondary, #fff);
      margin: 0 0 6px;
    }

    .upload-sub {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      color: var(--text-tertiary, #909498);
      margin: 0;
    }

    .browse-link {
      color: var(--text-primary, #f9f4da);
      font-weight: var(--pastis-label-weight, 700);
      cursor: pointer;
      text-decoration: underline;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }

    input[type="file"] { display: none; }

    .file-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 12px;
    }

    .file-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      background: var(--bg-primary, #0d0d0d);
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      border-radius: var(--radius-md, 6px);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }

    .file-icon { font-size: 18px; flex-shrink: 0; }

    .file-info { flex: 1; min-width: 0; }

    .file-name {
      font-size: 12px;
      font-weight: var(--pastis-label-weight, 700);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      color: var(--text-secondary, #fff);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .file-size {
      font-size: 10px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      color: var(--text-tertiary, #909498);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
    }

    .remove-file {
      background: none;
      border: var(--border-width, 1px) solid var(--text-tertiary, #909498);
      border-radius: var(--radius-sm, 4px);
      cursor: pointer;
      color: var(--text-tertiary, #909498);
      font-size: 12px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      padding: 4px 6px;
      transition: color 120ms ease, border-color 120ms ease;
    }

    .remove-file:hover { color: var(--text-error, var(--status-error, #f0505e)); border-color: var(--status-error, #f0505e); }

    .error-text {
      font-size: 11px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-error, var(--status-error, #f0505e));
    }

    .helper-text {
      font-size: 11px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      color: var(--text-tertiary, #909498);
    }

    .progress-bar {
      height: 8px;
      background: var(--bg-elevated, #383c44);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-sm, 4px);
      overflow: hidden;
      margin-top: 4px;
    }

    .progress-fill {
      height: 100%;
      background: var(--action-primary, #fcba28);
      border-radius: 0;
      transition: width 100ms steps(10);
    }
  `;
	constructor() {
		super(), this.files = [], this.multiple = !1, this.disabled = !1, this.dragover = !1, this.maxSize = 10, this.maxFiles = 10, this.error = "";
	}
	_formatSize(e) {
		return e < 1024 ? e + " B" : e < 1024 * 1024 ? (e / 1024).toFixed(1) + " KB" : (e / (1024 * 1024)).toFixed(1) + " MB";
	}
	_getFileIcon(e) {
		let t = e.type;
		return t.startsWith("image/") ? "🖼" : t.startsWith("video/") ? "🎬" : t.startsWith("audio/") ? "🎵" : t.includes("pdf") ? "📄" : t.includes("zip") || t.includes("rar") ? "📦" : t.includes("spreadsheet") || t.includes("excel") || t.name?.endsWith(".xlsx") ? "📊" : "📎";
	}
	_processFiles(e) {
		this.error = "";
		let t = Array.from(e);
		for (let e of t) if (e.size > this.maxSize * 1024 * 1024) {
			this.error = `File "${e.name}" exceeds the ${this.maxSize}MB limit.`;
			return;
		}
		if (!this.multiple) this.files = t.slice(0, 1);
		else {
			let e = [...this.files, ...t];
			if (e.length > this.maxFiles) {
				this.error = `Maximum ${this.maxFiles} files allowed.`;
				return;
			}
			this.files = e;
		}
		this.dispatchEvent(new CustomEvent("pastis-files-change", {
			detail: { files: this.files },
			bubbles: !0,
			composed: !0
		})), this.requestUpdate();
	}
	_handleDrop(e) {
		e.preventDefault(), this.dragover = !1, !this.disabled && this._processFiles(e.dataTransfer.files);
	}
	_handleFileInput(e) {
		this._processFiles(e.target.files), e.target.value = "";
	}
	_removeFile(e) {
		this.files = this.files.filter((t, n) => n !== e), this.dispatchEvent(new CustomEvent("pastis-files-change", {
			detail: { files: this.files },
			bubbles: !0,
			composed: !0
		})), this.requestUpdate();
	}
	_openPicker() {
		this.disabled || this.shadowRoot?.querySelector("input[type=\"file\"]")?.click();
	}
	render() {
		return n`
      <div class="field ${this.error ? "has-error" : ""}">
        ${this.label ? n`<span class="field-label">${this.label}</span>` : ""}

        <div
          class="dropzone"
          @click="${this._openPicker}"
          @dragover="${(e) => {
			e.preventDefault(), this.dragover = !0;
		}}"
          @dragleave="${() => {
			this.dragover = !1;
		}}"
          @drop="${this._handleDrop}"
          role="button"
          tabindex="${this.disabled ? -1 : 0}"
          @keydown="${(e) => (e.key === "Enter" || e.key === " ") && this._openPicker()}"
          aria-label="Upload files"
          part="dropzone"
        >
          <span class="upload-icon" aria-hidden="true">📁</span>
          <p class="upload-text">
            <span class="browse-link">Choose files</span> or drag & drop
          </p>
          <p class="upload-sub">
            ${this.accept ? `Supported: ${this.accept}` : "Any file type accepted"}
            · Max ${this.maxSize}MB${this.multiple ? ` · Up to ${this.maxFiles} files` : ""}
          </p>
        </div>

        <input
          type="file"
          accept="${this.accept || ""}"
          ?multiple="${this.multiple}"
          @change="${this._handleFileInput}"
        />

        ${this.files.length ? n`
          <div class="file-list">
            ${this.files.map((e, t) => n`
              <div class="file-item" part="file-item">
                <span class="file-icon">${this._getFileIcon(e)}</span>
                <div class="file-info">
                  <div class="file-name">${e.name}</div>
                  <div class="file-size">${this._formatSize(e.size)}</div>
                </div>
                <button
                  class="remove-file"
                  @click="${(e) => {
			e.stopPropagation(), this._removeFile(t);
		}}"
                  aria-label="Remove ${e.name}"
                >✕</button>
              </div>
            `)}
          </div>
        ` : ""}

        ${this.error ? n`<p class="error-text" aria-live="polite" role="alert">⚠ ${this.error}</p>` : ""}
        ${this.helper && !this.error ? n`<p class="helper-text">${this.helper}</p>` : ""}
      </div>
    `;
	}
};
customElements.define("pastis-file-upload", Re);
//#endregion
//#region src/components/cookie-banner/pastis-cookie-banner.js
var ze = class extends e {
	static properties = {
		visible: {
			type: Boolean,
			reflect: !0
		},
		position: {
			type: String,
			reflect: !0
		},
		title: { type: String },
		message: { type: String },
		acceptText: {
			type: String,
			attribute: "accept-text"
		},
		rejectText: {
			type: String,
			attribute: "reject-text"
		},
		settingsText: {
			type: String,
			attribute: "settings-text"
		},
		privacyUrl: {
			type: String,
			attribute: "privacy-url"
		},
		showSettings: {
			type: Boolean,
			attribute: "show-settings",
			reflect: !0
		},
		categories: { type: Array },
		_showDetails: {
			type: Boolean,
			attribute: !1
		}
	};
	static styles = t`
    :host { display: block; }
    :host(:not([visible])) { display: none; }

    .banner {
      position: fixed;
      z-index: 9999;
      max-width: 480px;
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-lg, 8px);
      padding: 24px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }

    :host([position="bottom-left"]) .banner,
    :host(:not([position])) .banner { bottom: 24px; left: 24px; }
    :host([position="bottom-right"]) .banner { bottom: 24px; right: 24px; }
    :host([position="bottom-center"]) .banner {
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      max-width: 600px;
    }
    :host([position="top-left"]) .banner { top: 24px; left: 24px; }
    :host([position="top-right"]) .banner { top: 24px; right: 24px; }

    .cookie-icon { font-size: 24px; margin-bottom: 12px; display: block; }

    .banner-title {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 14px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
      margin: 0 0 8px;
    }

    .banner-message {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 12px;
      color: var(--text-secondary, #fff);
      line-height: 1.6;
      margin: 0 0 16px;
    }

    .privacy-link {
      color: var(--text-primary, #f9f4da);
      text-decoration: underline;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }

    .categories {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-bottom: 16px;
      padding: 12px;
      background: var(--bg-primary, #0d0d0d);
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      border-radius: var(--radius-md, 6px);
    }

    .category {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .category-info {}

    .category-name {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-secondary, #fff);
      margin: 0;
    }

    .category-desc {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 10px;
      color: var(--text-tertiary, #909498);
      margin: 2px 0 0;
    }

    .required-badge {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 10px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      background: var(--bg-elevated, #383c44);
      color: var(--text-tertiary, #909498);
      border: var(--border-width, 1px) solid var(--text-tertiary, #909498);
      border-radius: var(--radius-full, 9999px);
      padding: 2px 6px;
      white-space: nowrap;
    }

    .actions {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .btn-row {
      display: flex;
      gap: 8px;
    }

    .btn {
      flex: 1;
      padding: 10px 16px;
      border-radius: var(--radius-md, 6px);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 12px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      cursor: pointer;
      border: var(--border-width, 1px) solid currentColor;
      transition: box-shadow 120ms ease, transform 120ms ease;
      text-align: center;
    }

    .btn-primary:hover  { box-shadow: var(--shadow-xl, 5px 5px 0 #fc7428); }
    .btn-primary:active { transform: translate(2px, 2px); box-shadow: var(--pastis-offset-shadow, 2px 2px 0) var(--action-secondary, #fc7428); }
    .btn-secondary:hover  { box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--action-primary, #fcba28); }
    .btn-secondary:active { transform: translate(2px, 2px); box-shadow: var(--pastis-offset-shadow, 2px 2px 0) var(--action-primary, #fcba28); }

    .btn-primary {
      background: var(--action-primary, #fcba28);
      color: #000;
      border-color: var(--action-primary, #fcba28);
    }

    .btn-secondary {
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-secondary, #fff);
      border-color: var(--text-secondary, #fff);
    }

    .btn-ghost {
      background: none;
      color: var(--text-tertiary, #909498);
      border-color: var(--text-tertiary, #909498);
      font-weight: var(--pastis-label-weight, 700);
      font-size: 11px;
      padding: 6px;
    }

    .btn-ghost:hover { color: var(--text-secondary, #fff); border-color: var(--text-secondary, #fff); box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--action-primary, #fcba28); }

    .details-toggle {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
      text-decoration: underline;
      margin-bottom: 8px;
      display: block;
    }
  `;
	constructor() {
		super(), this.visible = !0, this.position = "bottom-left", this.title = "We use cookies 🍪", this.message = "We use cookies to improve your experience and analyze site traffic. By clicking \"Accept All\", you consent to our use of cookies.", this.acceptText = "Accept All", this.rejectText = "Reject All", this.settingsText = "Manage Preferences", this.showSettings = !1, this._showDetails = !1, this._titleId = `pastis-cookie-banner-title-${Math.random().toString(36).slice(2, 9)}`, this.categories = [
			{
				id: "necessary",
				name: "Necessary",
				description: "Required for the site to function.",
				required: !0,
				enabled: !0
			},
			{
				id: "analytics",
				name: "Analytics",
				description: "Help us understand how visitors use the site.",
				required: !1,
				enabled: !1
			},
			{
				id: "marketing",
				name: "Marketing",
				description: "Used for personalized advertisements.",
				required: !1,
				enabled: !1
			}
		];
	}
	_accept() {
		this.visible = !1, this.dispatchEvent(new CustomEvent("pastis-cookie-accept", {
			detail: { categories: this.categories.map((e) => ({
				...e,
				enabled: !0
			})) },
			bubbles: !0,
			composed: !0
		}));
	}
	_reject() {
		this.visible = !1, this.dispatchEvent(new CustomEvent("pastis-cookie-reject", {
			detail: { categories: this.categories.map((e) => ({
				...e,
				enabled: e.required
			})) },
			bubbles: !0,
			composed: !0
		}));
	}
	_savePreferences() {
		this.visible = !1, this.dispatchEvent(new CustomEvent("pastis-cookie-save", {
			detail: { categories: this.categories },
			bubbles: !0,
			composed: !0
		}));
	}
	_toggleCategory(e) {
		this.categories = this.categories.map((t) => t.id === e ? {
			...t,
			enabled: !t.enabled
		} : t), this.requestUpdate();
	}
	render() {
		return n`
      <div class="banner" role="region" aria-live="polite" aria-labelledby="${this._titleId}" part="banner">
        <span class="cookie-icon" aria-hidden="true">🍪</span>
        <h2 class="banner-title" id="${this._titleId}">${this.title}</h2>
        <p class="banner-message">
          ${this.message}
          ${this.privacyUrl ? n` <a class="privacy-link" href="${this.privacyUrl}" target="_blank">Privacy Policy</a>` : ""}
        </p>

        ${this._showDetails ? n`
          <div class="categories">
            ${this.categories.map((e) => n`
              <div class="category">
                <div class="category-info">
                  <p class="category-name">${e.name}</p>
                  <p class="category-desc">${e.description}</p>
                </div>
                ${e.required ? n`<span class="required-badge">Required</span>` : n`
                    <pastis-toggle
                      size="sm"
                      aria-label="${e.name}"
                      ?checked="${e.enabled}"
                      @pastis-change="${() => this._toggleCategory(e.id)}"
                    ></pastis-toggle>
                  `}
              </div>
            `)}
          </div>
          <div class="actions">
            <div class="btn-row">
              <button class="btn btn-primary" @click="${this._savePreferences}">Save Preferences</button>
            </div>
          </div>
        ` : n`
          <div class="actions">
            <div class="btn-row">
              <button class="btn btn-secondary" @click="${this._reject}">${this.rejectText}</button>
              <button class="btn btn-primary" @click="${this._accept}">${this.acceptText}</button>
            </div>
            ${this.showSettings ? n`
              <button class="btn btn-ghost" @click="${() => {
			this._showDetails = !0, this.requestUpdate();
		}}">${this.settingsText}</button>
            ` : ""}
          </div>
        `}
      </div>
    `;
	}
};
customElements.define("pastis-cookie-banner", ze);
//#endregion
//#region src/components/radio/pastis-radio.js
var Be = class extends e {
	static properties = {
		label: { type: String },
		value: { type: String },
		name: { type: String },
		checked: {
			type: Boolean,
			reflect: !0
		},
		disabled: {
			type: Boolean,
			reflect: !0
		},
		helper: { type: String }
	};
	static styles = t`
    :host { display: block; }

    label {
      display: inline-flex;
      align-items: flex-start;
      gap: 10px;
      cursor: pointer;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 14px;
      color: var(--text-secondary, #fff);
      user-select: none;
    }

    :host([disabled]) label { opacity: 0.4; cursor: not-allowed; }

    input[type="radio"] {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      margin: 0;
    }

    .radio-visual {
      width: 20px;
      height: 20px;
      border: var(--border-width, 1px) solid var(--pastis-control-border, var(--border-default, #383c44));
      background: var(--bg-primary, #0d0d0d);
      border-radius: 50%;
      flex-shrink: 0;
      margin-top: 1px;
      position: relative;
      transition: box-shadow 120ms ease;
    }

    :host([checked]) .radio-visual {
      border-color: var(--action-primary, #fcba28);
    }

    :host([checked]) .radio-visual::after {
      content: '';
      position: absolute;
      inset: 2px;
      background: var(--action-primary, #fcba28);
      border-radius: 50%;
    }

    label:hover .radio-visual { box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--action-secondary, #fc7428); }
    :host([disabled]) label:hover .radio-visual { box-shadow: none; }

    :host(:focus-within) .radio-visual { outline: 2px solid var(--border-focus, #fcba28); outline-offset: 2px; }

    .label-wrap { display: flex; flex-direction: column; gap: 2px; }
    .label-text { line-height: 1.4; }
    .helper { font-size: 12px; color: var(--text-tertiary, #909498); margin: 0; }
  `;
	constructor() {
		super(), this.checked = !1, this.disabled = !1;
	}
	render() {
		return n`
      <label @keydown="${this._handleKey}">
        <input
          type="radio"
          .name=${this.name || ""}
          .value=${this.value || ""}
          ?checked=${this.checked}
          ?disabled=${this.disabled}
          @change=${this._handleChange}
        />
        <span class="radio-visual" aria-hidden="true"></span>
        ${this.label || this.helper ? n`
          <span class="label-wrap">
            ${this.label ? n`<span class="label-text">${this.label}</span>` : ""}
            ${this.helper ? n`<span class="helper">${this.helper}</span>` : ""}
          </span>
        ` : ""}
      </label>
    `;
	}
	_handleChange(e) {
		this.checked = e.target.checked, this.dispatchEvent(new CustomEvent("pastis-change", {
			detail: {
				checked: this.checked,
				value: this.value
			},
			bubbles: !0,
			composed: !0
		}));
	}
	_handleKey(e) {
		(e.key === " " || e.key === "Enter") && (e.preventDefault(), this.disabled || (this.checked = !0, this._handleChange({ target: { checked: !0 } })));
	}
};
customElements.define("pastis-radio", Be);
//#endregion
//#region src/components/stat-card/pastis-stat-card.js
var Ve = class extends e {
	static properties = {
		label: { type: String },
		value: { type: String },
		delta: { type: String },
		trend: { type: String },
		icon: { type: String },
		variant: {
			type: String,
			reflect: !0
		}
	};
	static styles = t`
    :host { display: block; }

    .stat-card {
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      padding: 20px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: box-shadow 120ms ease;
    }

    .stat-card:hover {
      box-shadow: var(--shadow-md, 5px 5px 0 #231f20);
    }

    :host([variant="primary"]) .stat-card { border-color: var(--action-primary, #fcba28); }
    :host([variant="success"]) .stat-card { border-color: var(--status-success, #fcba28); }
    :host([variant="warning"]) .stat-card { border-color: var(--status-warning, #fcba28); }
    :host([variant="error"]) .stat-card   { border-color: var(--status-error, #f0505e); }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .label {
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, 1.5px);
      color: var(--text-secondary, #f9f4da);
    }

    .icon {
      font-size: 18px;
      opacity: 0.8;
    }

    .value {
      font-size: 32px;
      font-weight: var(--pastis-label-weight, 700);
      color: var(--text-primary, #f9f4da);
      line-height: 1;
    }

    .footer {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
    }

    .delta {
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
    }

    .trend-up   { color: var(--text-success, var(--status-success, #fcba28)); }
    .trend-down { color: var(--text-error, var(--status-error, #f0505e)); }
    .trend-neutral { color: var(--text-tertiary, #909498); }

    .delta-label { color: var(--text-tertiary, #909498); }
  `;
	constructor() {
		super(), this.variant = "default", this.trend = "neutral";
	}
	render() {
		let e = this.trend === "up" ? "▲" : this.trend === "down" ? "▼" : "─", t = `delta trend-${this.trend}`, r = this.delta ? `${this.trend === "up" ? "up" : this.trend === "down" ? "down" : "no change"} ${this.delta} vs last period` : "";
		return n`
      <div class="stat-card" part="stat-card" role="region" aria-label="${[
			this.label || "Metric",
			this.value || "0",
			r
		].filter(Boolean).join(", ")}">
        <div class="header">
          <span class="label" aria-hidden="true">${this.label || "Metric"}</span>
          ${this.icon ? n`<span class="icon" aria-hidden="true">${this.icon}</span>` : ""}
        </div>
        <div class="value" aria-hidden="true">${this.value || "0"}</div>
        ${this.delta ? n`
          <div class="footer">
            <span class=${t} aria-hidden="true">${e} ${this.delta}</span>
            <span class="delta-label" aria-hidden="true">vs last period</span>
          </div>
        ` : ""}
      </div>
    `;
	}
};
customElements.define("pastis-stat-card", Ve);
//#endregion
//#region src/components/table-row/pastis-table-row.js
var He = class extends e {
	static properties = {
		columns: { type: Array },
		rows: { type: Array },
		selectable: {
			type: Boolean,
			reflect: !0
		},
		selected: { type: Array },
		striped: {
			type: Boolean,
			reflect: !0
		},
		hoverable: {
			type: Boolean,
			reflect: !0
		},
		loading: {
			type: Boolean,
			reflect: !0
		},
		emptyText: { type: String }
	};
	static styles = t`
    :host { display: block; overflow-x: auto; }

    table {
      width: 100%;
      border-collapse: collapse;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
    }

    thead { background: var(--bg-elevated, #383c44); }

    th {
      text-align: left;
      padding: 10px 14px;
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, 1.5px);
      color: var(--text-primary, #f9f4da);
      border-bottom: var(--border-width, 1px) solid var(--border-default, #383c44);
      white-space: nowrap;
    }

    td {
      padding: 10px 14px;
      color: var(--text-secondary, #fff);
      border-bottom: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      vertical-align: middle;
    }

    tr:last-child td { border-bottom: none; }

    :host([striped]) tr:nth-child(even) td { background: var(--bg-secondary, #1e1e1e); }

    :host([hoverable]) tbody tr:hover td { background: var(--bg-elevated, #383c44); cursor: pointer; }

    .row-selected td { background: color-mix(in srgb, var(--action-primary, #fcba28) 12%, transparent); }

    .checkbox-cell {
      width: 44px;
      padding: 10px;
    }

    .checkbox-wrapper {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
    }

    .checkbox-real {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: pointer;
      margin: 0;
    }

    .checkbox-visual {
      width: 16px;
      height: 16px;
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-sm, 4px);
      background: var(--bg-primary, #0d0d0d);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--action-primary, #fcba28);
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      pointer-events: none;
    }

    .checkbox-real:focus-visible + .checkbox-visual {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    .empty-row td {
      text-align: center;
      color: var(--text-tertiary, #909498);
      padding: 32px;
    }

    .skeleton-cell {
      height: 12px;
      background: var(--bg-elevated, #383c44);
      border-radius: var(--radius-sm, 4px);
      animation: pulse 1s steps(2) infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 0.4; }
      50% { opacity: 1; }
    }
  `;
	constructor() {
		super(), this.columns = [], this.rows = [], this.selected = [], this.striped = !1, this.hoverable = !1, this.loading = !1, this.emptyText = "No data found.";
	}
	_isSelected(e) {
		return this.selected.includes(e);
	}
	_toggleRow(e) {
		let t = this._isSelected(e) ? this.selected.filter((t) => t !== e) : [...this.selected, e];
		this.selected = t, this.dispatchEvent(new CustomEvent("pastis-select", {
			detail: { selected: t },
			bubbles: !0,
			composed: !0
		}));
	}
	_toggleAll() {
		let e = this.rows.map((e) => e.id);
		this.selected = e.every((e) => this.selected.includes(e)) ? [] : e, this.dispatchEvent(new CustomEvent("pastis-select", {
			detail: { selected: this.selected },
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		let e = this.rows.length > 0 && this.rows.every((e) => this._isSelected(e.id));
		return n`
      <table part="table">
        <thead>
          <tr>
            ${this.selectable ? n`
              <th class="checkbox-cell">
                <label class="checkbox-wrapper">
                  <input
                    class="checkbox-real"
                    type="checkbox"
                    .checked=${e}
                    aria-label="Select all rows"
                    @change=${this._toggleAll}
                  />
                  <span class="checkbox-visual" aria-hidden="true">${e ? "✓" : ""}</span>
                </label>
              </th>
            ` : ""}
            ${this.columns.map((e) => n`<th>${e.label || e.key}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${this.loading ? [
			,
			,
			,
			,
		].fill(0).map(() => n`
            <tr>
              ${this.selectable ? n`<td class="checkbox-cell"></td>` : ""}
              ${this.columns.map(() => n`<td><div class="skeleton-cell"></div></td>`)}
            </tr>
          `) : this.rows.length === 0 ? n`
            <tr class="empty-row">
              <td colspan=${this.columns.length + (this.selectable ? 1 : 0)}>${this.emptyText}</td>
            </tr>
          ` : this.rows.map((e) => n`
            <tr class=${this._isSelected(e.id) ? "row-selected" : ""}>
              ${this.selectable ? n`
                <td class="checkbox-cell">
                  <label class="checkbox-wrapper">
                    <input
                      class="checkbox-real"
                      type="checkbox"
                      .checked=${this._isSelected(e.id)}
                      aria-label="Select row"
                      @change=${() => this._toggleRow(e.id)}
                    />
                    <span class="checkbox-visual" aria-hidden="true">${this._isSelected(e.id) ? "✓" : ""}</span>
                  </label>
                </td>
              ` : ""}
              ${this.columns.map((t) => n`<td>${e[t.key] ?? "—"}</td>`)}
            </tr>
          `)}
        </tbody>
      </table>
    `;
	}
};
customElements.define("pastis-table", He);
//#endregion
//#region src/components/code-block/pastis-code-block.js
var Ue = class extends e {
	static properties = {
		code: { type: String },
		language: { type: String },
		filename: { type: String },
		copyable: {
			type: Boolean,
			reflect: !0
		},
		lineNumbers: {
			type: Boolean,
			reflect: !0
		},
		_copied: {
			type: Boolean,
			state: !0
		}
	};
	static styles = t`
    :host { display: block; }

    .code-block {
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      font-family: var(--font-family-mono, 'Fira Code', monospace);
      overflow: hidden;
    }

    .code-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 14px;
      border-bottom: var(--border-width, 1px) solid var(--border-default, #383c44);
      background: var(--bg-elevated, #383c44);
      gap: 12px;
    }

    .code-meta {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .filename {
      font-size: 12px;
      font-weight: var(--pastis-label-weight, 700);
      color: var(--text-secondary, #fff);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, 0.5px);
    }

    .lang-badge {
      font-size: 10px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-full, 9999px);
      padding: 1px 6px;
    }

    .copy-btn {
      background: none;
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-sm, 4px);
      color: var(--text-primary, #f9f4da);
      font-family: var(--font-family-mono, 'Fira Code', monospace);
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, 0.5px);
      padding: 4px 10px;
      cursor: pointer;
      transition: background 120ms ease;
    }

    .copy-btn:hover { background: var(--action-primary, #fcba28); color: var(--action-primary-text, #000); }
    .copy-btn.copied { border-color: var(--status-success, #fcba28); color: var(--status-success, #fcba28); }

    .code-scroll { overflow-x: auto; }

    pre {
      margin: 0;
      padding: 16px;
      color: var(--text-code, #fc7428);
      font-size: 13px;
      line-height: 1.6;
      display: flex;
      gap: 0;
    }

    .line-numbers {
      display: flex;
      flex-direction: column;
      min-width: 36px;
      text-align: right;
      padding-right: 16px;
      border-right: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      margin-right: 16px;
      user-select: none;
      color: var(--text-tertiary, #909498);
      font-size: 12px;
      line-height: 1.6;
    }

    code { white-space: pre; flex: 1; }
  `;
	constructor() {
		super(), this.code = "", this.language = "text", this.copyable = !0, this.lineNumbers = !1, this._copied = !1;
	}
	async _copy() {
		try {
			await navigator.clipboard.writeText(this.code), this._copied = !0, setTimeout(() => {
				this._copied = !1;
			}, 2e3);
		} catch (e) {
			console.warn("Copy failed", e);
		}
	}
	render() {
		let e = (this.code || "").split("\n");
		return n`
      <div class="code-block" part="code-block">
        ${this.filename || this.language !== "text" || this.copyable ? n`
          <div class="code-header">
            <div class="code-meta">
              ${this.filename ? n`<span class="filename">${this.filename}</span>` : ""}
              ${this.language && this.language !== "text" ? n`<span class="lang-badge">${this.language}</span>` : ""}
            </div>
            ${this.copyable ? n`
              <button
                class="copy-btn ${this._copied ? "copied" : ""}"
                @click=${this._copy}
                aria-label="${this._copied ? "Copied to clipboard" : "Copy code"}"
              >
                ${this._copied ? "✓ Copied" : "⎘ Copy"}
              </button>
              <span aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;">
                ${this._copied ? "Copied to clipboard" : ""}
              </span>
            ` : ""}
          </div>
        ` : ""}
        <div class="code-scroll">
          <pre part="pre"><slot>
            ${this.lineNumbers ? n`
              <span class="line-numbers">
                ${e.map((e, t) => n`${t + 1}\n`)}
              </span>
            ` : ""}
            <code>${this.code}</code>
          </slot></pre>
        </div>
      </div>
    `;
	}
};
customElements.define("pastis-code-block", Ue);
//#endregion
//#region src/components/empty-state/pastis-empty-state.js
var We = class extends e {
	static properties = {
		icon: { type: String },
		heading: { type: String },
		body: { type: String },
		cta: { type: String },
		ctaSecondary: { type: String },
		variant: {
			type: String,
			reflect: !0
		}
	};
	static styles = t`
    :host { display: block; }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 48px 32px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      border-radius: var(--radius-md, 6px);
      background: var(--bg-card, #1e1e1e);
      gap: 16px;
    }

    .icon-wrap {
      font-size: 48px;
      line-height: 1;
      opacity: 0.6;
    }

    .heading {
      font-size: 16px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
      margin: 0;
    }

    .body {
      font-size: 13px;
      color: var(--text-tertiary, #909498);
      max-width: 320px;
      line-height: 1.6;
      margin: 0;
    }

    .actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      justify-content: center;
      margin-top: 4px;
    }

    .cta-primary {
      background: var(--action-primary, #fcba28);
      color: var(--action-primary-text, #000);
      border: var(--border-width, 1px) solid var(--action-primary, #fcba28);
      border-radius: var(--radius-md, 6px);
      padding: 0 20px;
      height: 44px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      cursor: pointer;
      transition: box-shadow 120ms ease;
    }
    /* primary CTA hover shadow */
    .cta-primary:hover { box-shadow: var(--shadow-xl, 5px 5px 0 #fc7428); filter: brightness(0.9); }

    .cta-secondary {
      background: transparent;
      color: var(--text-tertiary, #909498);
      border: var(--border-width, 1px) solid var(--action-ghost-border, #909498);
      border-radius: var(--radius-md, 6px);
      padding: 0 20px;
      height: 44px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      cursor: pointer;
      transition: box-shadow 120ms ease;
    }
    /* secondary CTA hover shadow */
    .cta-secondary:hover { box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--action-primary, #fcba28); }

    :host([variant="error"]) .heading { color: var(--text-error, var(--status-error, #f0505e)); }
    :host([variant="error"]) .empty-state { border-color: var(--status-error, #f0505e); }

    .pixel-deco {
      width: 80px;
      height: var(--border-width, 1px);
      background: var(--border-default, #383c44);
      opacity: 0.3;
    }
  `;
	constructor() {
		super(), this.variant = "default";
	}
	_getDefaultIcon() {
		let e = {
			search: "🔍",
			error: "✕",
			loading: "⟳",
			default: "□"
		};
		return e[this.variant] || e.default;
	}
	render() {
		return n`
      <div class="empty-state" part="empty-state">
        <span class="icon-wrap" aria-hidden="true">${this.icon || this._getDefaultIcon()}</span>
        <div class="pixel-deco"></div>
        ${this.heading ? n`<h3 class="heading">${this.heading}</h3>` : ""}
        ${this.body ? n`<p class="body">${this.body}</p>` : ""}
        ${this.cta || this.ctaSecondary ? n`
          <div class="actions">
            ${this.cta ? n`<button class="cta-primary" aria-label="${this.cta || "Action"}" @click=${() => this.dispatchEvent(new CustomEvent("pastis-cta", {
			bubbles: !0,
			composed: !0
		}))}>${this.cta}</button>` : ""}
            ${this.ctaSecondary ? n`<button class="cta-secondary" aria-label="${this.ctaSecondary || "Action"}" @click=${() => this.dispatchEvent(new CustomEvent("pastis-cta-secondary", {
			bubbles: !0,
			composed: !0
		}))}>${this.ctaSecondary}</button>` : ""}
          </div>
        ` : ""}
        <slot></slot>
      </div>
    `;
	}
};
customElements.define("pastis-empty-state", We);
//#endregion
//#region src/components/filter-chip/pastis-filter-chip.js
var Ge = class extends e {
	static properties = {
		label: { type: String },
		value: { type: String },
		selected: {
			type: Boolean,
			reflect: !0
		},
		disabled: {
			type: Boolean,
			reflect: !0
		},
		removable: {
			type: Boolean,
			reflect: !0
		},
		icon: { type: String },
		count: { type: Number },
		labelCase: {
			type: String,
			attribute: "label-case",
			reflect: !0
		}
	};
	static styles = t`
    :host { display: inline-block; }

    .chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 0 12px;
      height: 34px;
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      color: var(--text-tertiary, #909498);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 12px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, 0.5px);
      cursor: pointer;
      border-radius: var(--radius-full, 9999px);
      transition: border-color 120ms ease, color 120ms ease;
      white-space: nowrap;
    }

    :host([removable]) .chip {
      padding-right: 6px;
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
      border-right: none;
    }

    :host([label-case="none"]) .chip {
      text-transform: none;
      letter-spacing: normal;
    }

    .chip:hover {
      border-color: var(--action-primary, #fcba28);
      color: var(--text-secondary, #fff);
    }

    /* Hovered too: the hover colour above is for the unselected chip and is unreadable here. */
    :host([selected]) .chip,
    :host([selected]) .chip:hover {
      background: var(--action-primary, #fcba28);
      border-color: var(--action-primary, #fcba28);
      color: var(--action-primary-text, #000);
      filter: brightness(0.9);
    }

    :host([disabled]) .chip,
    :host([disabled]) .remove {
      opacity: 0.4;
      cursor: not-allowed;
      pointer-events: none;
    }

    .icon { font-size: 14px; }
    .count {
      background: var(--bg-elevated, #383c44);
      color: var(--text-tertiary, #909498);
      font-size: 10px;
      padding: 1px 5px;
      min-width: 18px;
      text-align: center;
      border-radius: var(--radius-full, 9999px);
    }

    :host([selected]) .count {
      background: var(--action-primary-text, #000);
      color: var(--action-primary, #fcba28);
    }

    .remove {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 34px;
      width: 28px;
      padding: 0;
      margin: 0;
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      border-left: none;
      border-top-right-radius: var(--radius-full, 9999px);
      border-bottom-right-radius: var(--radius-full, 9999px);
      color: var(--text-tertiary, #909498);
      font-size: 13px;
      line-height: 1;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      cursor: pointer;
      transition: border-color 120ms ease, color 120ms ease;
    }
    .remove:hover { color: var(--text-secondary, #fff); border-color: var(--action-primary, #fcba28); }

    :host([selected]) .remove {
      background: var(--action-primary, #fcba28);
      border-color: var(--action-primary, #fcba28);
      color: var(--action-primary-text, #000);
      filter: brightness(0.9);
    }

    .chip:focus-visible,
    .remove:focus-visible { outline: 2px solid var(--border-focus, #fcba28); outline-offset: 2px; }
  `;
	constructor() {
		super(), this.selected = !1, this.disabled = !1, this.removable = !1, this.labelCase = "upper";
	}
	_toggle() {
		if (this.disabled) return;
		let e = !this.selected;
		this.dispatchEvent(new CustomEvent("pastis-toggle", {
			detail: {
				selected: e,
				value: this.value
			},
			bubbles: !0,
			composed: !0,
			cancelable: !0
		})) && (this.selected = e);
	}
	_remove(e) {
		e.stopPropagation(), this.dispatchEvent(new CustomEvent("pastis-remove", {
			detail: { value: this.value },
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		let e = this.label || this.value || "";
		return n`
      <span part="filter-chip">
        <button class="chip" @click=${this._toggle} aria-pressed="${this.selected}" ?disabled=${this.disabled}>
          ${this.icon ? n`<span class="icon" aria-hidden="true">${this.icon}</span>` : ""}
          ${e}
          ${this.count == null ? "" : n`<span class="count">${this.count}</span>`}
        </button>
        ${this.removable ? n`
          <button class="remove" @click=${this._remove} aria-label="Remove ${e}" ?disabled=${this.disabled}>✕</button>
        ` : ""}
      </span>
    `;
	}
};
customElements.define("pastis-filter-chip", Ge);
var Ke = class extends e {
	static properties = {
		filters: { type: Array },
		active: { type: Array },
		label: { type: String }
	};
	static styles = t`
    :host { display: block; }

    .filter-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      padding: 12px 0;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }

    .filter-label {
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, 1.5px);
      color: var(--text-tertiary, #909498);
      margin-right: 4px;
      white-space: nowrap;
    }

    .clear-btn {
      background: none;
      border: var(--border-width, 1px) solid var(--action-ghost-border, #909498);
      border-radius: var(--radius-full, 9999px);
      color: var(--text-tertiary, #909498);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, 0.5px);
      padding: 4px 10px;
      height: 34px;
      cursor: pointer;
    }

    .clear-btn:hover { border-color: var(--status-error, #f0505e); color: var(--status-error, #f0505e); }
  `;
	constructor() {
		super(), this.filters = [], this.active = [], this.label = "Filter";
	}
	_isActive(e) {
		return this.active.includes(e);
	}
	_handleToggle(e) {
		let { value: t, selected: n } = e.detail;
		this.active = n ? [...this.active, t] : this.active.filter((e) => e !== t), this.dispatchEvent(new CustomEvent("pastis-filter-change", {
			detail: { active: this.active },
			bubbles: !0,
			composed: !0
		}));
	}
	_clearAll() {
		this.active = [], this.dispatchEvent(new CustomEvent("pastis-filter-change", {
			detail: { active: [] },
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		return n`
      <div class="filter-bar" part="filter-bar">
        ${this.label ? n`<span class="filter-label">${this.label}:</span>` : ""}
        ${this.filters.map((e) => n`
          <pastis-filter-chip
            .label=${e.label}
            .value=${e.value}
            .icon=${e.icon || ""}
            .count=${e.count}
            ?selected=${this._isActive(e.value)}
            @pastis-toggle=${this._handleToggle}
          ></pastis-filter-chip>
        `)}
        ${this.active.length > 0 ? n`
          <button class="clear-btn" @click=${this._clearAll}>✕ Clear</button>
        ` : ""}
      </div>
    `;
	}
};
customElements.define("pastis-filter-bar", Ke);
//#endregion
//#region src/components/theme-toggle/pastis-theme-toggle.js
var qe = class extends e {
	static properties = {
		theme: {
			type: String,
			reflect: !0
		},
		size: {
			type: String,
			reflect: !0
		},
		label: {
			type: Boolean,
			reflect: !0
		},
		target: { type: String }
	};
	static styles = t`
    :host { display: inline-block; }

    button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      color: var(--text-primary, #f9f4da);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      cursor: pointer;
      padding: 0 14px;
      height: 40px;
      transition: box-shadow 120ms ease, background 120ms ease;
    }

    button:hover {
      box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--action-primary, #fcba28);
      background: var(--bg-elevated, #383c44);
    }

    button:focus-visible { outline: 2px solid var(--border-focus, #fcba28); outline-offset: 2px; }

    :host([size="sm"]) button { height: 32px; padding: 0 10px; font-size: 11px; }
    :host([size="lg"]) button { height: 48px; padding: 0 20px; font-size: 15px; }

    .icon { font-size: 16px; line-height: 1; }
    :host([size="sm"]) .icon { font-size: 13px; }
    :host([size="lg"]) .icon { font-size: 20px; }

    .label-text { }
  `;
	constructor() {
		super(), this.theme = "dark", this.size = "md", this.label = !0;
	}
	connectedCallback() {
		super.connectedCallback();
		let e = this._getTarget();
		e && (this.theme = e.getAttribute("data-theme") || "dark"), this._observer = new MutationObserver(() => {
			let e = this._getTarget()?.getAttribute("data-theme") || "dark";
			e !== this.theme && (this.theme = e);
		}), this._observer.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: ["data-theme"]
		});
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._observer?.disconnect();
	}
	_getTarget() {
		return this.target ? document.querySelector(this.target) : document.documentElement;
	}
	_toggle() {
		let e = this.theme === "dark" ? "light" : "dark", t = () => {
			this.theme = e;
			let t = this._getTarget();
			t && t.setAttribute("data-theme", e), this.dispatchEvent(new CustomEvent("pastis-theme-change", {
				detail: { theme: e },
				bubbles: !0,
				composed: !0
			}));
		};
		if (!document.startViewTransition) {
			t();
			return;
		}
		let n = this.getBoundingClientRect(), r = n.left + n.width / 2, i = n.top + n.height / 2, a = Math.hypot(Math.max(r, window.innerWidth - r), Math.max(i, window.innerHeight - i));
		document.startViewTransition(t).ready.then(() => {
			document.documentElement.animate({ clipPath: [`circle(0px at ${r}px ${i}px)`, `circle(${a}px at ${r}px ${i}px)`] }, {
				duration: 500,
				easing: "ease-in-out",
				pseudoElement: "::view-transition-new(root)"
			});
		});
	}
	render() {
		let e = this.theme === "dark", t = e ? "☀" : "◑", r = e ? "Light" : "Dark";
		return n`
      <button @click=${this._toggle} aria-label="Toggle theme: switch to ${r} mode" part="theme-toggle">
        <span class="icon" aria-hidden="true">${t}</span>
        ${this.label ? n`<span class="label-text">${r} Mode</span>` : ""}
      </button>
    `;
	}
};
customElements.define("pastis-theme-toggle", qe);
//#endregion
//#region src/components/carousel/pastis-carousel.js
var Je = class extends e {
	static properties = {
		slides: { type: Array },
		active: {
			type: Number,
			reflect: !0
		},
		autoplay: { type: Number },
		loop: {
			type: Boolean,
			reflect: !0
		},
		showDots: {
			type: Boolean,
			reflect: !0
		},
		showArrows: {
			type: Boolean,
			reflect: !0
		},
		variant: {
			type: String,
			reflect: !0
		},
		_timer: { state: !0 },
		_paused: { state: !0 }
	};
	static styles = t`
    :host { display: block; }

    .carousel {
      position: relative;
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      overflow: hidden;
      background: var(--bg-card, #1e1e1e);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
    }

    .slides-track {
      display: flex;
      transition: transform 0.25s steps(5);
    }

    :host([variant="fade"]) .slides-track {
      display: block;
      position: relative;
    }

    .slide {
      flex-shrink: 0;
      width: 100%;
      min-height: 200px;
      position: relative;
    }

    :host([variant="fade"]) .slide {
      position: absolute;
      inset: 0;
      opacity: 0;
      transition: opacity 0.2s steps(4);
      pointer-events: none;
    }

    :host([variant="fade"]) .slide.active-slide {
      opacity: 1;
      position: relative;
      pointer-events: auto;
    }

    .slide-content {
      padding: 32px;
    }

    .slide-image {
      width: 100%;
      display: block;
    }

    .slide-caption {
      padding: 16px;
      border-top: var(--border-width, 1px) solid var(--border-subtle, #383c44);
    }

    .slide-title {
      font-size: 14px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
      margin: 0 0 4px;
    }

    .slide-body {
      font-size: 12px;
      color: var(--text-tertiary, #909498);
      margin: 0;
    }

    /* Arrows */
    .arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: var(--bg-elevated, #383c44);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-sm, 4px);
      color: var(--text-primary, #f9f4da);
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 18px;
      font-weight: var(--pastis-label-weight, 700);
      z-index: 10;
      transition: background 120ms ease;
    }
    .arrow:hover { background: var(--action-primary, #fcba28); color: var(--action-primary-text, #000); }
    .arrow:focus-visible { outline: 2px solid var(--border-focus, #fcba28); outline-offset: 2px; }
    .arrow.prev { left: 8px; }
    .arrow.next { right: 8px; }
    .arrow[disabled] { opacity: 0.3; cursor: not-allowed; pointer-events: none; }

    /* Dots */
    .dots {
      display: flex;
      justify-content: center;
      padding: 12px;
      border-top: var(--border-width, 1px) solid var(--border-subtle, #383c44);
    }

    .dot {
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: none;
      background: transparent;
      cursor: pointer;
      flex-shrink: 0;
    }

    .dot::after {
      content: '';
      width: 10px;
      height: 10px;
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-sm, 4px);
      background: transparent;
      transition: background 120ms ease;
    }

    .dot:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: -2px;
    }

    .dot.active-dot::after {
      background: var(--action-primary, #fcba28);
    }

    /* Counter */
    .counter {
      position: absolute;
      top: 8px;
      right: 8px;
      background: var(--bg-elevated, #383c44);
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      border-radius: var(--radius-sm, 4px);
      color: var(--text-primary, #f9f4da);
      font-size: 10px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      padding: 3px 8px;
    }

    .play-pause {
      position: absolute;
      top: 8px;
      left: 8px;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-elevated, #383c44);
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      border-radius: var(--radius-sm, 4px);
      color: var(--text-primary, #f9f4da);
      font-size: 12px;
      cursor: pointer;
      z-index: 10;
      transition: background 120ms ease;
    }
    .play-pause:hover { background: var(--action-primary, #fcba28); color: var(--action-primary-text, #000); }
    .play-pause:focus-visible { outline: 2px solid var(--border-focus, #fcba28); outline-offset: 2px; }

    @media (prefers-reduced-motion: reduce) {
      .slides-track {
        transition: none;
      }
      .slide {
        transition: none;
      }
      .arrow {
        transition: none;
      }
      .dot {
        transition: none;
      }
    }
  `;
	constructor() {
		super(), this.slides = [], this.active = 0, this.autoplay = 0, this.loop = !0, this.showDots = !0, this.showArrows = !0, this.variant = "default", this._paused = !1;
	}
	connectedCallback() {
		super.connectedCallback();
		let e = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
		this.autoplay > 0 && !e && this._startAutoplay();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._stopAutoplay();
	}
	_startAutoplay() {
		this._stopAutoplay(), this._timer = setInterval(() => this._next(), this.autoplay);
	}
	_stopAutoplay() {
		this._timer &&= (clearInterval(this._timer), null);
	}
	_togglePause() {
		this._paused = !this._paused, this._paused ? this._stopAutoplay() : this.autoplay > 0 && this._startAutoplay();
	}
	_handlePointerEnter() {
		this.autoplay > 0 && !this._paused && this._stopAutoplay();
	}
	_handlePointerLeave() {
		this.autoplay > 0 && !this._paused && this._startAutoplay();
	}
	_goTo(e) {
		let t = this.slides.length;
		t && (this.active = (e % t + t) % t, this.dispatchEvent(new CustomEvent("pastis-slide-change", {
			detail: { index: this.active },
			bubbles: !0,
			composed: !0
		})));
	}
	_prev() {
		this._goTo(this.active - 1);
	}
	_next() {
		this._goTo(this.active + 1);
	}
	render() {
		let e = this.slides.length, t = this.loop || this.active > 0, r = this.loop || this.active < e - 1;
		return n`
      <div
        class="carousel"
        part="carousel"
        @pointerenter=${this._handlePointerEnter}
        @pointerleave=${this._handlePointerLeave}
        @focusin=${this._handlePointerEnter}
        @focusout=${this._handlePointerLeave}
      >
        <div
          class="slides-track"
          style=${this.variant === "fade" ? "" : `transform: translateX(-${this.active * 100}%)`}
        >
          ${this.slides.map((e, t) => n`
            <div class="slide ${t === this.active ? "active-slide" : ""}" part="slide">
              ${e.image ? n`<img class="slide-image" src=${e.image} alt=${e.title || "Slide " + (t + 1)} />` : ""}
              ${e.title || e.body ? n`
                <div class="slide-caption">
                  ${e.title ? n`<p class="slide-title">${e.title}</p>` : ""}
                  ${e.body ? n`<p class="slide-body">${e.body}</p>` : ""}
                </div>
              ` : n`<div class="slide-content"><slot name="slide-${t}"></slot></div>`}
            </div>
          `)}
        </div>

        <span class="counter" aria-live="polite" aria-atomic="true">${this.active + 1} / ${e}</span>

        ${this.autoplay > 0 ? n`
          <button
            class="play-pause"
            @click=${this._togglePause}
            aria-label="${this._paused ? "Play slideshow" : "Pause slideshow"}"
            aria-pressed="${this._paused}"
          >${this._paused ? "▶" : "❚❚"}</button>
        ` : ""}

        ${this.showArrows ? n`
          <button class="arrow prev" ?disabled=${!t} @click=${this._prev} aria-label="Previous">◀</button>
          <button class="arrow next" ?disabled=${!r} @click=${this._next} aria-label="Next">▶</button>
        ` : ""}

        ${this.showDots ? n`
          <div class="dots">
            ${this.slides.map((e, t) => n`
              <button
                class="dot ${t === this.active ? "active-dot" : ""}"
                aria-label="Go to slide ${t + 1}"
                aria-pressed=${t === this.active}
                @click=${() => this._goTo(t)}
              ></button>
            `)}
          </div>
        ` : ""}
      </div>
    `;
	}
};
customElements.define("pastis-carousel", Je);
//#endregion
//#region src/components/timeline/pastis-timeline.js
var Ye = class extends e {
	static properties = {
		items: { type: Array },
		variant: {
			type: String,
			reflect: !0
		}
	};
	static styles = t`
    :host {
      display: block;
      container-type: inline-size;
    }

    .timeline {
      padding: 0;
      margin: 0;
      list-style: none;
    }

    .item {
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: baseline;
      gap: var(--space-lg, 24px);
      padding: var(--space-lg, 24px) 0;
      border-top: var(--border-width, 1px) solid var(--border-default, #383c44);
      transition: opacity var(--duration-base, 200ms) var(--ease-standard, ease);
    }

    .item:last-child {
      border-bottom: var(--border-width, 1px) solid var(--border-default, #383c44);
    }

    /* Dim the other rows while one is hovered */
    .timeline:has(.item:hover) .item { opacity: 0.35; }
    .timeline:has(.item:hover) .item:hover { opacity: 1; }

    .title {
      font-family: var(--pastis-heading-font, var(--font-family-display, 'Instrument Serif', serif));
      font-size: clamp(var(--font-size-h5, 19px), 2.5vw, var(--font-size-h3, 26px));
      font-weight: var(--pastis-heading-weight, var(--font-weight-display, 400));
      line-height: var(--line-height-h3, 1.25);
      color: var(--text-primary, #f9f4da);
      margin: 0;
    }

    .detail {
      font-family: var(--font-family-body, 'Inter', sans-serif);
      font-size: var(--font-size-body-sm, 14px);
      line-height: var(--line-height-body-sm, 1.55);
      color: var(--text-tertiary, #909498);
    }

    .meta { margin: 0; }

    .body {
      margin: var(--space-xs, 4px) 0 0;
      color: var(--text-secondary, #f9f4da);
    }

    :host([variant="compact"]) .item {
      padding: var(--space-md, 16px) 0;
    }

    @container (max-width: 560px) {
      .item {
        grid-template-columns: 1fr;
        gap: var(--space-xs, 4px);
      }
    }
  `;
	constructor() {
		super(), this.items = [], this.variant = "default";
	}
	render() {
		return n`
      <ol class="timeline" part="timeline">
        ${this.items.map((e) => {
			let t = [e.tag, e.date].filter(Boolean).join(" · ");
			return n`
            <li class="item" part="item">
              <p class="title">${e.title}</p>
              <div class="detail" part="detail">
                ${t ? n`<p class="meta">${t}</p>` : ""}
                ${e.body ? n`<p class="body">${e.body}</p>` : ""}
                <slot name="item-${e.title}"></slot>
              </div>
            </li>
          `;
		})}
      </ol>
    `;
	}
};
customElements.define("pastis-timeline", Ye);
//#endregion
//#region src/components/testimonial/pastis-testimonial.js
var Xe = class extends e {
	static properties = {
		quote: { type: String },
		name: { type: String },
		role: { type: String },
		company: { type: String },
		src: { type: String },
		rating: { type: Number },
		variant: {
			type: String,
			reflect: !0
		}
	};
	static styles = t`
    :host { display: block; }

    .testimonial {
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      padding: var(--space-xl, 32px);
      position: relative;
      transition: box-shadow 120ms ease, transform 120ms ease;
    }

    .testimonial:hover {
      box-shadow: var(--shadow-md, 5px 5px 0 #231f20);
      transform: translate(-2px, -2px);
    }

    :host([variant="featured"]) .testimonial {
      border-color: var(--action-primary, #fcba28);
      box-shadow: var(--shadow-lg, 5px 5px 0 #fcba28);
    }

    :host([variant="featured"]) .testimonial:hover {
      box-shadow: var(--shadow-xl, 5px 5px 0 #fc7428);
    }

    .mark {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 64px;
      line-height: 1;
      color: var(--action-primary, #fcba28);
      margin: 0 0 var(--space-md, 16px);
      display: block;
      user-select: none;
    }

    .rating {
      display: flex;
      gap: 2px;
      margin-bottom: var(--space-md, 16px);
    }

    .star {
      font-size: 14px;
      color: var(--text-disabled, #383c44);
    }

    .star.filled {
      color: var(--action-primary, #fcba28);
    }

    blockquote {
      margin: 0 0 var(--space-xl, 32px);
      padding: 0;
    }

    .quote-text {
      font-family: var(--font-family-body, 'Outfit', sans-serif);
      font-size: 16px;
      line-height: 1.7;
      color: var(--text-secondary, #f9f4da);
      font-style: italic;
    }

    :host([variant="featured"]) .quote-text {
      font-size: 18px;
    }

    .author {
      display: flex;
      align-items: center;
      gap: var(--space-md, 16px);
    }

    .avatar {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: var(--bg-primary, #0d0d0d);
      border: var(--border-width, 1px) solid var(--action-primary, #fcba28);
      overflow: hidden;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 14px;
      font-weight: 700;
      color: var(--text-primary, #f9f4da);
      text-transform: var(--pastis-label-case, uppercase);
    }

    .avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .author-info { display: flex; flex-direction: column; gap: 2px; }

    .author-name {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      font-weight: 700;
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
    }

    .author-meta {
      font-family: var(--font-family-body, 'Outfit', sans-serif);
      font-size: 12px;
      color: var(--text-tertiary, #909498);
    }
  `;
	constructor() {
		super(), this.rating = 0, this.variant = "default";
	}
	_initials() {
		if (!this.name) return "?";
		let e = this.name.trim().split(/\s+/);
		return e.length === 1 ? e[0][0].toUpperCase() : (e[0][0] + e[e.length - 1][0]).toUpperCase();
	}
	render() {
		let e = [this.role, this.company].filter(Boolean);
		return n`
      <figure class="testimonial" part="testimonial">
        <span class="mark" aria-hidden="true">"</span>

        ${this.rating > 0 ? n`
          <div class="rating" role="img" aria-label="Rating: ${this.rating} out of 5 stars">
            ${[
			1,
			2,
			3,
			4,
			5
		].map((e) => n`
              <span class="star ${e <= this.rating ? "filled" : ""}" aria-hidden="true">★</span>
            `)}
          </div>
        ` : ""}

        <blockquote>
          <p class="quote-text">
            <slot>${this.quote || ""}</slot>
          </p>
        </blockquote>

        <figcaption class="author">
          <div class="avatar" aria-hidden="true">
            ${this.src ? n`<img src="${this.src}" alt="${this.name || "Author"}" />` : this._initials()}
          </div>
          <div class="author-info">
            <span class="author-name">${this.name || ""}</span>
            ${e.length ? n`<span class="author-meta">${e.join(" · ")}</span>` : ""}
          </div>
        </figcaption>
      </figure>
    `;
	}
};
customElements.define("pastis-testimonial", Xe);
//#endregion
//#region src/components/section/pastis-section.js
var Ze = class extends e {
	static properties = {
		label: { type: String },
		heading: { type: String },
		subheading: { type: String },
		align: {
			type: String,
			reflect: !0
		},
		padding: {
			type: String,
			reflect: !0
		},
		background: {
			type: String,
			reflect: !0
		},
		hasDivider: {
			type: Boolean,
			attribute: "has-divider",
			reflect: !0
		},
		maxWidth: {
			type: String,
			attribute: "max-width"
		}
	};
	static styles = t`
    :host { display: block; }

    section {
      background: var(--bg-primary, #0d0d0d);
      padding: var(--space-4xl, 96px) var(--grid-margin, 40px);
    }

    :host([background="card"]) section     { background: var(--bg-card, #1e1e1e); }
    :host([background="elevated"]) section { background: var(--bg-elevated, #262522); }
    :host([background="none"]) section     { background: transparent; }

    :host([padding="sm"]) section  { padding-top: var(--space-2xl, 48px); padding-bottom: var(--space-2xl, 48px); }
    :host([padding="lg"]) section  { padding-top: var(--space-5xl, 128px); padding-bottom: var(--space-5xl, 128px); }
    :host([padding="none"]) section { padding-top: 0; padding-bottom: 0; }

    :host([has-divider]) section {
      border-top: var(--border-width, 1px) solid var(--border-default, #383c44);
    }

    .container {
      max-width: var(--section-max-width, 1100px);
      margin: 0 auto;
      width: 100%;
    }

    .header {
      margin-bottom: var(--space-3xl, 64px);
    }

    :host([align="center"]) .header { text-align: center; }
    :host([align="right"])  .header { text-align: right; }

    .label {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--bg-primary, #0d0d0d);
      color: var(--action-primary, #fcba28);
      border: var(--border-width, 1px) solid var(--action-primary, #fcba28);
      border-radius: var(--radius-full, 9999px);
      padding: 4px 12px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      margin-bottom: var(--space-md, 16px);
    }

    /* Light backgrounds need adjusted label */
    :host([background="card"]) .label,
    :host([background="elevated"]) .label {
      background: var(--bg-elevated, #262522);
    }

    h2 {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: clamp(22px, 4vw, 40px);
      font-weight: var(--pastis-label-weight, 700);
      line-height: 1.1;
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      text-transform: var(--pastis-label-case, uppercase);
      color: var(--text-primary, #f9f4da);
      margin: 0 0 var(--space-md, 16px);
    }

    p {
      font-family: var(--font-family-body, 'Outfit', sans-serif);
      font-size: 16px;
      line-height: 1.6;
      color: var(--text-secondary, #f9f4da);
      margin: 0;
      max-width: 640px;
    }

    :host([align="center"]) p { margin-left: auto; margin-right: auto; }
    :host([align="right"])  p { margin-left: auto; }

    @media (max-width: 768px) {
      section { padding: var(--space-3xl, 64px) var(--grid-margin-mobile, 16px); }
    }
  `;
	constructor() {
		super(), this.align = "left", this.padding = "md", this.background = "primary", this.hasDivider = !1;
	}
	render() {
		let e = this.label || this.heading || this.subheading;
		return n`
      <section part="section" style="${this.maxWidth ? `--section-max-width:${this.maxWidth}` : ""}">
        <div class="container" part="container">
          ${e ? n`
            <header class="header" part="header">
              ${this.label ? n`<div class="label">${this.label}</div>` : ""}
              ${this.heading ? n`<h2>${this.heading}</h2>` : n`<slot name="heading"></slot>`}
              ${this.subheading ? n`<p>${this.subheading}</p>` : n`<slot name="subheading"></slot>`}
            </header>
          ` : ""}
          <slot></slot>
        </div>
      </section>
    `;
	}
};
customElements.define("pastis-section", Ze);
//#endregion
//#region src/components/footer/pastis-footer.js
var Qe = class extends e {
	static properties = {
		brand: { type: String },
		tagline: { type: String },
		copyright: { type: String },
		links: { type: Array },
		socials: { type: Array },
		variant: {
			type: String,
			reflect: !0
		}
	};
	static styles = t`
    :host { display: block; }

    footer {
      margin: var(--space-lg, 24px);
      border-radius: var(--radius-2xl, 2px);
      background: var(--bg-card, #1e1e1e);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      padding: var(--space-4xl, 96px) var(--grid-margin, 40px) var(--space-xl, 32px);
    }

    :host([variant="minimal"]) footer {
      padding: var(--space-xl, 32px) var(--grid-margin, 40px);
      border-radius: 16px;
    }

    .inner {
      max-width: 1100px;
      margin: 0 auto;
    }

    /* ── Main row ─────────────────────────────────────── */
    .main {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: var(--space-3xl, 64px);
      margin-bottom: var(--space-3xl, 64px);
      align-items: start;
    }

    :host([variant="minimal"]) .main { display: none; }

    .brand-col {}

    .brand-name {
      font-size: 20px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
      margin: 0 0 var(--space-xs, 4px);
    }

    .tagline {
      font-family: var(--font-family-body, 'Outfit', sans-serif);
      font-size: 14px;
      color: var(--text-tertiary, #909498);
      margin: 0 0 var(--space-lg, 24px);
    }

    .socials {
      display: flex;
      gap: var(--space-sm, 8px);
      flex-wrap: wrap;
    }

    .social-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: var(--radius-2xl, 24px);
      background: var(--bg-primary, #0d0d0d);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      color: var(--text-secondary, #f9f4da);
      text-decoration: none;
      font-size: 16px;
      transition: box-shadow 120ms ease, transform 120ms ease, border-color 120ms ease;
    }

    .social-link:hover {
      border-color: var(--action-primary, #fcba28);
      box-shadow: var(--shadow-md, 5px 5px 0 #231f20);
      transform: translate(-2px, -2px);
    }

    .social-link:active {
      transform: translate(2px, 2px);
      box-shadow: none;
    }

    .social-link:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    /* ── Link columns ─────────────────────────────────── */
    .link-columns {
      display: flex;
      gap: var(--space-3xl, 64px);
    }

    .link-col {}

    .col-heading {
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-tertiary, #909498);
      margin: 0 0 var(--space-md, 16px);
    }

    .col-links {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: var(--space-sm, 8px);
    }

    .col-links a {
      font-size: 13px;
      color: var(--text-secondary, #f9f4da);
      text-decoration: none;
      transition: color 120ms ease;
    }

    .col-links a:hover {
      color: var(--action-primary, #fcba28);
    }

    .col-links a:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
      border-radius: var(--radius-xs, 2px);
    }

    /* ── Bottom bar ───────────────────────────────────── */
    .bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: var(--space-xl, 32px);
      border-top: var(--border-width, 1px) solid var(--border-default, #383c44);
      gap: var(--space-md, 16px);
      flex-wrap: wrap;
    }

    .copyright {
      font-size: 12px;
      color: var(--text-tertiary, #909498);
    }

    .slot-actions {
      display: flex;
      align-items: center;
      gap: var(--space-sm, 8px);
    }

    /* ── Minimal variant ──────────────────────────────── */
    :host([variant="minimal"]) .bottom {
      border-top: none;
      padding-top: 0;
      justify-content: center;
    }

    @media (max-width: 768px) {
      footer { padding: var(--space-3xl, 64px) var(--grid-margin-mobile, 16px) var(--space-xl, 32px); }
      .main { grid-template-columns: 1fr; }
      .link-columns { flex-wrap: wrap; gap: var(--space-xl, 32px); }
    }
  `;
	constructor() {
		super(), this.links = [], this.socials = [], this.variant = "default";
	}
	render() {
		return n`
      <footer part="footer">
        <div class="inner">
          <div class="main" part="main">
            <div class="brand-col">
              <slot name="brand">
                <p class="brand-name">${this.brand || ""}</p>
              </slot>
              ${this.tagline ? n`<p class="tagline">${this.tagline}</p>` : ""}
              ${this.socials.length ? n`
                <nav class="socials" aria-label="Social links">
                  ${this.socials.map((e) => n`
                    <a class="social-link" href="${e.href}" aria-label="${e.label}" target="_blank" rel="noopener noreferrer">
                      ${e.icon}
                    </a>
                  `)}
                </nav>
              ` : n`<slot name="socials"></slot>`}
            </div>

            ${this.links.length ? n`
              <nav class="link-columns" aria-label="Footer navigation">
                ${this.links.map((e) => n`
                  <div class="link-col">
                    <h3 class="col-heading">${e.heading}</h3>
                    <ul class="col-links">
                      ${e.items.map((e) => n`
                        <li><a href="${e.href}">${e.label}</a></li>
                      `)}
                    </ul>
                  </div>
                `)}
              </nav>
            ` : n`<slot name="links"></slot>`}
          </div>

          <div class="bottom" part="bottom">
            <span class="copyright">${this.copyright || ""}</span>
            <div class="slot-actions">
              <slot name="actions"></slot>
            </div>
          </div>
        </div>
      </footer>
    `;
	}
};
customElements.define("pastis-footer", Qe);
//#endregion
//#region src/components/nav/pastis-nav.js
var $e = class extends e {
	static properties = {
		brand: { type: String },
		items: { type: Array },
		active: { type: String },
		sticky: {
			type: Boolean,
			reflect: !0
		},
		variant: {
			type: String,
			reflect: !0
		},
		_mobileOpen: { state: !0 },
		_openDropdown: { state: !0 }
	};
	static styles = t`
    :host { display: block; }

    nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0;
      background: var(--bg-card, #1e1e1e);
      border-bottom: var(--border-width, 1px) solid var(--border-default, #383c44);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      padding: 0 24px;
      height: 64px;
      position: relative;
      z-index: 100;
    }

    /* Stick the host, not the inner nav — a sticky child can't outlive its host box */
    :host([sticky]) {
      position: sticky;
      top: 0;
      z-index: 100;
    }

    :host([variant="minimal"]) nav {
      background: transparent;
      border-bottom-color: var(--border-subtle, #383c44);
    }

    :host([variant="overlay"]) nav {
      background: color-mix(in srgb, var(--bg-primary, #0d0d0d) 72%, transparent);
      -webkit-backdrop-filter: blur(14px);
      backdrop-filter: blur(14px);
      border-bottom-color: var(--border-subtle, #383c44);
    }

    /* ── Brand ── */
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--text-primary, #f9f4da);
      font-size: 16px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      white-space: nowrap;
      flex-shrink: 0;
    }

    .brand:hover { color: var(--text-primary, #f9f4da); }

    .brand-icon { font-size: 20px; line-height: 1; }

    /* ── Desktop links ── */
    .nav-links {
      display: flex;
      align-items: stretch;
      gap: 0;
      height: 100%;
      flex: 1;
      padding: 0 24px;
    }

    .nav-item {
      position: relative;
    }

    .nav-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 0 16px;
      height: 100%;
      color: var(--text-primary, #f9f4da);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 12px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      text-decoration: none;
      background: none;
      border: none;
      cursor: pointer;
      white-space: nowrap;
      position: relative;
      transition: color 120ms ease;
      border-bottom: var(--border-width, 1px) solid transparent;
      margin-bottom: calc(-1 * var(--border-width, 1px));
    }

    .nav-link:hover {
      color: var(--text-secondary, #fff);
      border-bottom-color: var(--action-secondary, #fc7428);
    }

    .nav-link.active {
      color: var(--text-primary, #f9f4da);
      border-bottom-color: var(--action-primary, #fcba28);
    }

    .nav-link:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: -4px;
    }

    .chevron {
      font-size: 9px;
      transition: transform 100ms;
      line-height: 1;
    }

    .chevron-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      padding: 0 8px 0 0;
      background: none;
      border: none;
      cursor: pointer;
      color: inherit;
      font-size: 9px;
      line-height: 1;
    }

    .chevron-btn:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: -4px;
    }

    .nav-item.dropdown-open > .nav-link-wrap .chevron-btn .chevron { transform: rotate(180deg); }

    .nav-link-wrap {
      display: inline-flex;
      align-items: stretch;
      height: 100%;
    }

    /* ── Dropdown ── */
    .dropdown {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      min-width: 200px;
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      z-index: 200;
      display: none;
      flex-direction: column;
    }

    .nav-item.dropdown-open > .dropdown { display: flex; }

    .dropdown-link {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 14px;
      color: var(--text-primary, #f9f4da);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 12px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      text-decoration: none;
      background: none;
      border: none;
      cursor: pointer;
      border-bottom: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      width: 100%;
      text-align: left;
      transition: background 120ms ease, color 120ms ease;
    }

    .dropdown-link:last-child { border-bottom: none; }

    .dropdown-link:hover {
      background: var(--bg-elevated, #383c44);
      color: var(--text-secondary, #fff);
      box-shadow: inset 4px 0 0 var(--action-secondary, #fc7428);
    }

    .dropdown-link.active {
      color: var(--text-primary, #f9f4da);
      box-shadow: inset 4px 0 0 var(--action-primary, #fcba28);
    }

    /* ── Actions slot ── */
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    /* ── Hamburger ── */
    .hamburger {
      display: none;
      flex-direction: column;
      justify-content: center;
      gap: 5px;
      width: 40px;
      height: 40px;
      padding: 8px;
      background: none;
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-sm, 4px);
      cursor: pointer;
      color: var(--text-primary, #f9f4da);
      flex-shrink: 0;
      transition: box-shadow 120ms ease;
    }

    .hamburger:hover { box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--action-secondary, #fc7428); }
    .hamburger:focus-visible { outline: 2px solid var(--border-focus, #fcba28); outline-offset: 2px; }

    .bar {
      display: block;
      width: 100%;
      height: 3px;
      background: var(--text-primary, #f9f4da);
      transition: transform 100ms, opacity 100ms;
    }

    .hamburger[aria-expanded="true"] .bar:nth-child(1) { transform: translateY(8px) rotate(45deg); }
    .hamburger[aria-expanded="true"] .bar:nth-child(2) { opacity: 0; }
    .hamburger[aria-expanded="true"] .bar:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

    /* ── Mobile menu ── */
    .mobile-menu {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: var(--bg-card, #1e1e1e);
      border-bottom: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-top: none;
      flex-direction: column;
      z-index: 99;
      max-height: calc(100vh - 64px);
      overflow-y: auto;
    }

    .mobile-menu.open { display: flex; }

    .mobile-link {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px 24px;
      color: var(--text-primary, #f9f4da);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: 13px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      text-decoration: none;
      background: none;
      border: none;
      cursor: pointer;
      border-bottom: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      width: 100%;
      text-align: left;
      transition: background 120ms ease, color 120ms ease;
    }

    .mobile-link:last-child { border-bottom: none; }
    .mobile-link:hover { background: var(--bg-elevated, #383c44); color: var(--text-secondary, #fff); }
    .mobile-link.active { color: var(--text-primary, #f9f4da); border-left: 4px solid var(--action-primary, #fcba28); padding-left: 20px; }

    .mobile-sub-link {
      padding-left: 48px;
      font-size: 11px;
      background: var(--bg-secondary, #1e1e1e);
    }

    .mobile-sub-link:hover { background: var(--bg-elevated, #383c44); }

    ::slotted([slot="mobile-actions"]) {
      display: block;
      width: 100%;
      margin: 0;
      border-top: var(--border-width, 1px) solid var(--border-subtle, #383c44);
    }

    /* ── Responsive breakpoint ── */
    @media (max-width: 768px) {
      .nav-links { display: none; }
      .nav-actions { display: none; }
      .hamburger { display: flex; }
    }

    @media (min-width: 769px) {
      .mobile-menu { display: none !important; }
    }
  `;
	constructor() {
		super(), this.items = [], this.variant = "default", this.sticky = !1, this._mobileOpen = !1, this._openDropdown = null, this._boundClose = this._handleOutsideClick.bind(this);
	}
	connectedCallback() {
		super.connectedCallback(), document.addEventListener("click", this._boundClose);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("click", this._boundClose);
	}
	_handleOutsideClick(e) {
		this.contains(e.target) || (this._openDropdown = null);
	}
	_toggleMobile() {
		this._mobileOpen = !this._mobileOpen;
	}
	_toggleDropdown(e) {
		this._openDropdown = this._openDropdown === e ? null : e;
	}
	_handleNavClick(e, t) {
		if (e.children?.length) {
			t.preventDefault(), this._toggleDropdown(e.id);
			return;
		}
		this._mobileOpen = !1, this._openDropdown = null, this.dispatchEvent(new CustomEvent("pastis-nav-click", {
			detail: { item: e },
			bubbles: !0,
			composed: !0
		}));
	}
	_renderDropdownLink(e) {
		return n`
      <a
        class="dropdown-link ${this.active === e.id ? "active" : ""}"
        href=${e.href || "#"}
        @click=${(t) => this._handleNavClick(e, t)}
      >
        ${e.icon ? n`<span aria-hidden="true">${e.icon}</span>` : ""}
        ${e.label}
      </a>
    `;
	}
	_renderDesktopItem(e) {
		let t = this.active === e.id || e.children?.some((e) => e.id === this.active), r = e.children?.length > 0, i = this._openDropdown === e.id;
		return n`
      <div class="nav-item ${i ? "dropdown-open" : ""}">
        ${r ? n`
          <div class="nav-link-wrap">
            <a
              class="nav-link ${t ? "active" : ""}"
              href=${e.href || "#"}
              @click=${(t) => this._handleNavClick(e, t)}
            >
              ${e.icon ? n`<span aria-hidden="true">${e.icon}</span>` : ""}
              ${e.label}
            </a>
            <button
              class="chevron-btn"
              aria-haspopup="true"
              aria-expanded=${String(i)}
              aria-label="Toggle ${e.label} submenu"
              @click=${(t) => {
			t.preventDefault(), this._toggleDropdown(e.id);
		}}
            ><span class="chevron" aria-hidden="true">▼</span></button>
          </div>
        ` : n`
          <a
            class="nav-link ${t ? "active" : ""}"
            href=${e.href || "#"}
            @click=${(t) => this._handleNavClick(e, t)}
          >
            ${e.icon ? n`<span aria-hidden="true">${e.icon}</span>` : ""}
            ${e.label}
          </a>
        `}
        ${r ? n`
          <div class="dropdown" role="menu">
            ${e.children.map((e) => this._renderDropdownLink(e))}
          </div>
        ` : ""}
      </div>
    `;
	}
	_renderMobileItem(e) {
		return n`
      <a
        class="mobile-link ${this.active === e.id ? "active" : ""}"
        href=${e.href || "#"}
        @click=${(t) => this._handleNavClick(e, t)}
      >
        ${e.icon ? n`<span aria-hidden="true">${e.icon}</span>` : ""}
        ${e.label}
      </a>
      ${e.children?.map((e) => n`
        <a
          class="mobile-link mobile-sub-link ${this.active === e.id ? "active" : ""}"
          href=${e.href || "#"}
          @click=${(t) => this._handleNavClick(e, t)}
        >
          ${e.icon ? n`<span aria-hidden="true">${e.icon}</span>` : ""}
          ${e.label}
        </a>
      `)}
    `;
	}
	render() {
		return n`
      <nav part="nav" role="navigation" aria-label="Main navigation">
        <!-- Brand -->
        <a class="brand" href="/" part="brand">
          <slot name="brand-icon">
            ${this.brand ? n`<span class="brand-icon">▶</span>` : ""}
          </slot>
          <slot name="brand">${this.brand || ""}</slot>
        </a>

        <!-- Desktop links -->
        <div class="nav-links">
          ${this.items.map((e) => this._renderDesktopItem(e))}
          <slot name="links"></slot>
        </div>

        <!-- Actions -->
        <div class="nav-actions">
          <slot name="actions"></slot>
        </div>

        <!-- Hamburger -->
        <button
          class="hamburger"
          aria-label=${this._mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded=${String(this._mobileOpen)}
          aria-controls="mobile-menu"
          @click=${this._toggleMobile}
        >
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </button>
      </nav>

      <!-- Mobile menu -->
      <div
        id="mobile-menu"
        class="mobile-menu ${this._mobileOpen ? "open" : ""}"
        part="mobile-menu"
        role="dialog"
        aria-label="Mobile navigation"
      >
        ${this.items.map((e) => this._renderMobileItem(e))}
        <slot name="mobile-links"></slot>
        <slot name="mobile-actions"></slot>
      </div>
    `;
	}
};
customElements.define("pastis-nav", $e);
//#endregion
//#region src/components/project-card/pastis-project-card.js
var et = class extends e {
	static properties = {
		href: { type: String },
		heading: { type: String },
		client: { type: String },
		year: { type: String },
		summary: { type: String },
		image: { type: String },
		imageAlt: {
			type: String,
			attribute: "image-alt"
		},
		video: { type: String },
		tags: { type: Array },
		index: { type: String },
		size: {
			type: String,
			reflect: !0
		},
		reveal: {
			type: Boolean,
			reflect: !0
		},
		revealed: {
			type: Boolean,
			reflect: !0
		}
	};
	static styles = t`
    :host {
      display: block;
      --_ratio: 1 / 1;
    }

    :host([size="wide"]) { --_ratio: 16 / 9; }
    :host([size="tall"]) { --_ratio: 4 / 5; }

    a {
      display: flex;
      flex-direction: column;
      gap: 14px;
      color: var(--text-primary, #f9f4da);
      text-decoration: none;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'JetBrains Mono', monospace));
    }

    a:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 6px;
      border-radius: var(--radius-md, 6px);
    }

    /* Perspective lives on the parent so the media can lean in 3D */
    .stage { perspective: 1500px; }

    .media {
      position: relative;
      aspect-ratio: var(--pastis-project-card-ratio, var(--_ratio));
      overflow: hidden;
      border-radius: var(--radius-md, 6px);
      background: var(--bg-card, #1e1e1e);
      clip-path: inset(0 0 0 0 round var(--radius-md, 6px));
      transform-origin: center bottom;
      will-change: transform;
      transition:
        transform var(--duration-tilt, 800ms) var(--ease-out-expo, cubic-bezier(0.19, 1, 0.22, 1)),
        clip-path var(--duration-tilt, 800ms) var(--ease-out-expo, cubic-bezier(0.19, 1, 0.22, 1)),
        opacity var(--duration-base, 200ms) var(--ease-standard, ease);
    }

    .media img,
    .media video,
    ::slotted([slot="media"]) {
      position: absolute !important;
      inset: 0;
      width: 100% !important;
      height: 100% !important;
      object-fit: cover;
    }

    /* Hover: the card leans its top edge toward the viewer; pressing flattens it */
    @media (any-pointer: fine) {
      a:hover .media { transform: rotateX(-10deg); }
      a:hover:active .media { transform: rotateX(0deg); }
    }

    a:focus-visible .media { transform: rotateX(-10deg); }
    a:focus-visible:active .media { transform: rotateX(0deg); }

    /* Entrance: rise out of a clip mask while untilting */
    :host([reveal]:not([revealed])) .media {
      clip-path: inset(100% 0 0 0 round var(--radius-md, 6px));
      opacity: 0;
      transform: rotateX(50deg);
    }

    :host([reveal]:not([revealed])) .info { opacity: 0; }

    .info {
      --_title-size: clamp(24px, 1.4rem + 0.7vw, 32px);
      --_meta-gap: 8px;
      /* Reserve title lines (e.g. 2) plus the meta row (~1.4em), so media bottoms line up
         across cards in a row while the meta stays directly under the title */
      min-height: calc(var(--pastis-project-card-title-lines, 0) * 1.15 * var(--_title-size) + var(--_meta-gap) + 1.4em);
      transition: opacity var(--duration-slow, 400ms) var(--ease-standard, ease) 150ms;
    }

    @media (prefers-reduced-motion: reduce) {
      a:hover .media,
      a:focus-visible .media { transform: none; }

      :host([reveal]:not([revealed])) .media {
        clip-path: inset(0 0 0 0 round var(--radius-md, 6px));
        opacity: 1;
        transform: none;
      }

      :host([reveal]:not([revealed])) .info { opacity: 1; }
    }

    .tags {
      position: absolute;
      left: 12px;
      bottom: 12px;
      right: 12px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      opacity: 0;
      transform: translateY(6px);
      transition:
        opacity var(--duration-base, 200ms) var(--ease-standard, ease),
        transform var(--duration-base, 200ms) var(--ease-standard, ease);
    }

    a:hover .tags,
    a:focus-visible .tags {
      opacity: 1;
      transform: none;
    }

    .tag {
      font-size: 10px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      padding: 4px 9px;
      border-radius: var(--radius-full, 9999px);
      background: var(--bg-primary, #0d0d0d);
      color: var(--text-primary, #f9f4da);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
    }

    .meta {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: baseline;
      gap: 12px;
      margin-top: var(--_meta-gap);
    }

    .index,
    .year,
    .client {
      font-size: 11px;
      font-weight: 500;
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-tertiary, #909498);
    }

    .title {
      font-family: var(--pastis-heading-font, var(--font-family-display, 'Instrument Serif', serif));
      font-size: var(--_title-size);
      font-weight: var(--pastis-heading-weight, var(--font-weight-display, 400));
      line-height: 1.1;
      letter-spacing: -0.01em;
      margin: 0;
    }

    .arrow {
      display: inline-block;
      color: var(--action-primary, #fcba28);
      transform: translateX(-4px);
      opacity: 0;
      transition:
        opacity var(--duration-base, 200ms) var(--ease-standard, ease),
        transform var(--duration-base, 200ms) var(--ease-standard, ease);
    }

    a:hover .arrow,
    a:focus-visible .arrow {
      opacity: 1;
      transform: none;
    }

    .summary {
      margin: 4px 0 0;
      font-family: var(--font-family-body, 'Inter', sans-serif);
      font-size: 15px;
      line-height: 1.5;
      color: var(--text-tertiary, #909498);
      min-height: calc(var(--pastis-project-card-summary-lines, 0) * 1.5em);
    }

    /* Touch devices never see hover — keep tags visible */
    @media (hover: none) {
      .tags { opacity: 1; transform: none; }
    }
  `;
	constructor() {
		super(), this.tags = [], this.size = "square";
	}
	willUpdate() {
		if (typeof this.tags == "string") try {
			this.tags = JSON.parse(this.tags);
		} catch {
			this.tags = [];
		}
	}
	updated(e) {
		e.has("reveal") && this.reveal && !this.revealed && !this._observer && (this._observer = new IntersectionObserver((e) => {
			if (!e.some((e) => e.isIntersecting)) return;
			this._observer.disconnect();
			let t = parseFloat(getComputedStyle(this).getPropertyValue("--pastis-reveal-delay")) || 0;
			setTimeout(() => {
				this.revealed = !0;
			}, t);
		}, { threshold: .2 }), this._observer.observe(this));
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._observer?.disconnect(), this._observer = null;
	}
	_renderMedia() {
		return this.video ? n`<video src=${this.video} poster=${this.image || ""} autoplay muted loop playsinline aria-hidden="true"></video>` : this.image ? n`<img src=${this.image} alt=${this.imageAlt || ""} loading="lazy" decoding="async" />` : "";
	}
	render() {
		return n`
      <a href=${this.href || "#"} part="link">
        <div class="stage">
          <div class="media" part="media">
            <slot name="media">${this._renderMedia()}</slot>
            ${this.tags?.length ? n`
              <div class="tags" aria-hidden="true">
                ${this.tags.map((e) => n`<span class="tag">${e}</span>`)}
              </div>
            ` : ""}
          </div>
        </div>
        <div class="info">
          <h3 class="title">${this.heading || ""} <span class="arrow" aria-hidden="true">→</span></h3>
          <div class="meta">
            ${this.index ? n`<span class="index">${this.index}</span>` : n`<span></span>`}
            <span class="client">${this.client || ""}</span>
            ${this.year ? n`<span class="year">${this.year}</span>` : ""}
          </div>
          ${this.summary ? n`<p class="summary">${this.summary}</p>` : ""}
        </div>
      </a>
    `;
	}
};
customElements.define("pastis-project-card", et);
//#endregion
//#region src/components/statement/pastis-statement.js
var tt = class extends e {
	static properties = {
		eyebrow: { type: String },
		size: {
			type: String,
			reflect: !0
		},
		reveal: {
			type: Boolean,
			reflect: !0
		},
		_visible: { state: !0 }
	};
	static styles = t`
    :host {
      display: block;
      --_size: var(--font-size-statement-lg, clamp(2.25rem, 1.4rem + 3.6vw, 5.5rem));
    }

    :host([size="md"]) { --_size: var(--font-size-statement-md, clamp(1.75rem, 1.3rem + 1.9vw, 3.25rem)); }
    :host([size="xl"]) { --_size: var(--font-size-statement-xl, clamp(3rem, 1.5rem + 6.4vw, 8.5rem)); }

    .eyebrow {
      display: block;
      margin-bottom: 20px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'JetBrains Mono', monospace));
      font-size: 12px;
      font-weight: 500;
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-tertiary, #909498);
    }

    .body {
      font-family: var(--pastis-heading-font, var(--font-family-display, 'Instrument Serif', serif));
      font-size: var(--_size);
      font-weight: var(--pastis-heading-weight, var(--font-weight-display, 400));
      line-height: var(--line-height-statement, 1);
      letter-spacing: var(--letter-spacing-statement, -0.035em);
      color: var(--text-primary, #f9f4da);
      text-wrap: balance;
    }

    ::slotted(*) {
      font: inherit !important;
      letter-spacing: inherit !important;
      color: inherit;
      margin: 0 !important;
    }

    /* Nested <em> accents can't be reached through ::slotted — consumers load
       this from pastis-tokens.css (see tokens/index.css). */
    ::slotted(em) {
      font-style: italic;
      color: var(--text-accent, #fcba28);
    }

    :host([reveal]) .eyebrow,
    :host([reveal]) .body {
      opacity: 0;
      transform: translateY(var(--motion-reveal-offset, 24px));
      transition:
        opacity var(--duration-reveal, 700ms) var(--ease-enter, ease),
        transform var(--duration-reveal, 700ms) var(--ease-enter, ease);
    }

    :host([reveal]) .body { transition-delay: 80ms; }

    :host([reveal]) .visible {
      opacity: 1;
      transform: none;
    }

    @media (prefers-reduced-motion: reduce) {
      :host([reveal]) .eyebrow,
      :host([reveal]) .body {
        opacity: 1;
        transform: none;
      }
    }
  `;
	constructor() {
		super(), this.size = "lg", this.reveal = !1, this._visible = !1;
	}
	updated(e) {
		e.has("reveal") && this.reveal && !this._observer && (this._observer = new IntersectionObserver((e) => {
			e.some((e) => e.isIntersecting) && (this._visible = !0, this._observer.disconnect());
		}, { threshold: .15 }), this._observer.observe(this));
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._observer?.disconnect(), this._observer = null;
	}
	render() {
		let e = this._visible ? "visible" : "";
		return n`
      ${this.eyebrow ? n`<span class="eyebrow ${e}" part="eyebrow">${this.eyebrow}</span>` : ""}
      <div class="body ${e}" part="body"><slot></slot></div>
    `;
	}
};
customElements.define("pastis-statement", tt);
//#endregion
//#region src/components/token-swatch/pastis-token-swatch.js
var nt = class extends e {
	static properties = {
		token: { type: String },
		label: { type: String },
		_value: { state: !0 }
	};
	static styles = t`
    :host { display: block; }

    figure {
      margin: 0;
      display: flex;
      flex-direction: column;
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      border-radius: var(--radius-md, 6px);
      overflow: hidden;
      background: var(--bg-card, #1e1e1e);
      font-family: var(--font-family-mono, 'JetBrains Mono', monospace);
    }

    .chip {
      aspect-ratio: 3 / 2;
      border-bottom: var(--border-width, 1px) solid var(--border-default, #383c44);
      transition: background var(--duration-base, 200ms) var(--ease-standard, ease);
    }

    figcaption {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 10px 12px;
    }

    .label {
      font-size: 12px;
      font-weight: var(--pastis-label-weight, 700);
      color: var(--text-primary, #f9f4da);
    }

    .token,
    .value {
      font-size: 11px;
      color: var(--text-tertiary, #909498);
      overflow-wrap: anywhere;
    }
  `;
	connectedCallback() {
		super.connectedCallback(), this._read(), this._themeObserver = new MutationObserver(() => this._read()), this._themeObserver.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: ["data-theme"]
		});
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._themeObserver?.disconnect();
	}
	updated(e) {
		e.has("token") && this._read();
	}
	_read() {
		this.token && (this._value = getComputedStyle(document.documentElement).getPropertyValue(this.token).trim());
	}
	render() {
		return n`
      <figure part="swatch">
        <div class="chip" style="background: var(${this.token})" aria-hidden="true"></div>
        <figcaption>
          <span class="label">${this.label || this.token}</span>
          <code class="token">${this.token}</code>
          <code class="value">${this._value || "—"}</code>
        </figcaption>
      </figure>
    `;
	}
};
customElements.define("pastis-token-swatch", nt);
//#endregion
//#region src/components/spec-table/pastis-spec-table.js
var rt = class extends e {
	static properties = {
		tokens: { type: Array },
		kind: {
			type: String,
			reflect: !0
		},
		caption: { type: String },
		sample: { type: String },
		_values: { state: !0 }
	};
	static styles = t`
    :host { display: block; }

    table {
      width: 100%;
      border-collapse: collapse;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'JetBrains Mono', monospace));
      font-size: 12px;
      color: var(--text-primary, #f9f4da);
    }

    caption {
      text-align: left;
      padding-bottom: 12px;
      font-size: 11px;
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-tertiary, #909498);
    }

    th {
      text-align: left;
      font-weight: 500;
      color: var(--text-tertiary, #909498);
      padding: 8px 12px 8px 0;
      border-bottom: var(--border-width, 1px) solid var(--border-default, #383c44);
    }

    td {
      padding: 14px 12px 14px 0;
      border-bottom: var(--border-width, 1px) solid var(--border-subtle, #1e1e1e);
      vertical-align: middle;
    }

    td.value { color: var(--text-tertiary, #909498); white-space: nowrap; }

    .preview { width: 55%; }

    .type-sample {
      font-family: var(--pastis-heading-font, var(--font-family-display, 'Instrument Serif', serif));
      line-height: 1.1;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    .bar {
      height: 10px;
      background: var(--action-primary, #fcba28);
      border-radius: var(--radius-xs, 2px);
    }

    .radius {
      width: 48px;
      height: 48px;
      border: 2px solid var(--action-primary, #fcba28);
      background: var(--bg-card, #1e1e1e);
    }

    .motion {
      position: relative;
      height: 10px;
      background: var(--bg-elevated, #262522);
      border-radius: var(--radius-full, 9999px);
    }

    .motion::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--action-primary, #fcba28);
      transition-property: left;
      transition-duration: var(--_d);
      transition-timing-function: var(--ease-standard, ease);
    }

    tr:hover .motion::after { left: calc(100% - 10px); }

    .color {
      width: 48px;
      height: 24px;
      border-radius: var(--radius-sm, 4px);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
    }

    @media (max-width: 560px) {
      td.value { display: none; }
      th.value { display: none; }
    }
  `;
	constructor() {
		super(), this.tokens = [], this.kind = "space", this.sample = "Design systems, Figma ↔ code", this._values = {};
	}
	willUpdate() {
		if (typeof this.tokens == "string") try {
			this.tokens = JSON.parse(this.tokens);
		} catch {
			this.tokens = [];
		}
	}
	connectedCallback() {
		super.connectedCallback(), this._read(), this._themeObserver = new MutationObserver(() => this._read()), this._themeObserver.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: ["data-theme"]
		});
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._themeObserver?.disconnect();
	}
	updated(e) {
		e.has("tokens") && this._read();
	}
	_read() {
		let e = getComputedStyle(document.documentElement);
		this._values = Object.fromEntries((Array.isArray(this.tokens) ? this.tokens : []).map((t) => [t, e.getPropertyValue(t).trim()]));
	}
	_renderPreview(e) {
		switch (this.kind) {
			case "type": return n`<div class="type-sample" style="font-size: var(${e})">${this.sample}</div>`;
			case "radius": return n`<div class="radius" style="border-radius: var(${e})"></div>`;
			case "motion": return n`<div class="motion" style="--_d: var(${e})"></div>`;
			case "color": return n`<div class="color" style="background: var(${e})"></div>`;
			default: return n`<div class="bar" style="width: var(${e})"></div>`;
		}
	}
	render() {
		return n`
      <table part="table">
        ${this.caption ? n`<caption>${this.caption}</caption>` : ""}
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col" class="value">Value</th>
            <th scope="col" class="preview">Preview</th>
          </tr>
        </thead>
        <tbody>
          ${(this.tokens || []).map((e) => n`
            <tr>
              <td><code>${e}</code></td>
              <td class="value"><code>${this._values[e] || "—"}</code></td>
              <td class="preview">${this._renderPreview(e)}</td>
            </tr>
          `)}
        </tbody>
      </table>
    `;
	}
};
customElements.define("pastis-spec-table", rt);
//#endregion
//#region src/components/icon/icons.js
var V = {
	today: i`<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />`,
	calendar: i`<path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" />`,
	list: i`<path d="M3 5h.01" /><path d="M3 12h.01" /><path d="M3 19h.01" /><path d="M8 5h13" /><path d="M8 12h13" /><path d="M8 19h13" />`,
	search: i`<path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" />`,
	grip: i`<circle cx="9" cy="12" r="1" /><circle cx="9" cy="5" r="1" /><circle cx="9" cy="19" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="15" cy="5" r="1" /><circle cx="15" cy="19" r="1" />`,
	flag: i`<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />`,
	repeat: i`<path d="m17 2 4 4-4 4" /><path d="M3 11v-1a4 4 0 0 1 4-4h14" /><path d="m7 22-4-4 4-4" /><path d="M21 13v1a4 4 0 0 1-4 4H3" />`,
	clock: i`<circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />`,
	tag: i`<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" /><circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />`,
	subtasks: i`<path d="M8 5h13" /><path d="M13 12h8" /><path d="M13 19h8" /><path d="M3 10a2 2 0 0 0 2 2h3" /><path d="M3 5v12a2 2 0 0 0 2 2h3" />`,
	alert: i`<circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" />`,
	plus: i`<path d="M5 12h14" /><path d="M12 5v14" />`,
	check: i`<path d="M20 6 9 17l-5-5" />`,
	close: i`<path d="M18 6 6 18" /><path d="m6 6 12 12" />`,
	more: i`<circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />`,
	edit: i`<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /><path d="m15 5 4 4" />`,
	trash: i`<path d="M10 11v6" /><path d="M14 11v6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />`,
	"chevron-right": i`<path d="m9 18 6-6-6-6" />`,
	"chevron-left": i`<path d="m15 18-6-6 6-6" />`,
	"arrow-left": i`<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />`,
	"arrow-right": i`<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />`,
	"chevron-down": i`<path d="m6 9 6 6 6-6" />`,
	inbox: i`<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />`,
	"trash-restore": i`<path d="M9 14 4 9l5-5" /><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />`,
	"panel-left": i`<rect width="18" height="18" x="3" y="3" rx="2" /><path d="M9 3v18" />`,
	settings: i`<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" />`,
	board: i`<rect width="18" height="18" x="3" y="3" rx="2" /><path d="M8 7v7" /><path d="M12 7v4" /><path d="M16 7v9" />`,
	layers: i`<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />`,
	keyboard: i`<path d="M10 8h.01" /><path d="M12 12h.01" /><path d="M14 8h.01" /><path d="M16 12h.01" /><path d="M18 8h.01" /><path d="M6 8h.01" /><path d="M7 16h10" /><path d="M8 12h.01" /><rect width="20" height="16" x="2" y="4" rx="2" />`,
	folder: i`<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />`,
	"folder-open": i`<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />`,
	notebook: i`<path d="M2 6h4" /><path d="M2 10h4" /><path d="M2 14h4" /><path d="M2 18h4" /><rect width="16" height="20" x="4" y="2" rx="2" /><path d="M16 2v20" />`,
	note: i`<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />`,
	link: i`<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />`,
	attachment: i`<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" />`,
	copy: i`<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />`,
	"external-link": i`<path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />`,
	archive: i`<rect width="20" height="5" x="2" y="3" rx="1" /><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /><path d="M10 12h4" />`
}, it = Object.keys(V), at = class extends e {
	static properties = {
		name: {
			type: String,
			reflect: !0
		},
		size: {
			type: String,
			reflect: !0
		},
		label: { type: String }
	};
	static styles = t`
    :host {
      --_size: calc(var(--space-md, 16px) + var(--space-xs, 4px));
      display: inline-flex;
      flex-shrink: 0;
      width: var(--pastis-icon-size, var(--_size));
      height: var(--pastis-icon-size, var(--_size));
      vertical-align: middle;
    }
    :host([size="sm"]) { --_size: var(--space-md, 16px); }
    :host([size="lg"]) { --_size: var(--space-lg, 24px); }
    :host([hidden]) { display: none; }

    svg { display: block; width: 100%; height: 100%; }
  `;
	constructor() {
		super(), this.size = "md";
	}
	willUpdate(e) {
		e.has("name") && !Object.hasOwn(V, this.name ?? "") && console.warn(`pastis-icon: unknown icon name "${this.name ?? ""}"`), this.label ? (this.setAttribute("role", "img"), this.setAttribute("aria-label", this.label), this.removeAttribute("aria-hidden")) : (this.removeAttribute("role"), this.removeAttribute("aria-label"), this.setAttribute("aria-hidden", "true"));
	}
	render() {
		let e = Object.hasOwn(V, this.name ?? "") ? V[this.name] : null;
		return e ? n`<svg
      part="svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >${e}</svg>` : r;
	}
};
customElements.define("pastis-icon", at);
//#endregion
//#region src/components/shelf/pastis-shelf.js
var ot = class extends e {
	static properties = {
		label: { type: String },
		stagger: { type: Number },
		_progress: { state: !0 },
		_atStart: { state: !0 },
		_atEnd: { state: !0 },
		_dragging: { state: !0 }
	};
	static styles = t`
    :host {
      display: block;
      --_inset: var(--pastis-shelf-inset, var(--layout-gutter, 24px));
      --_gap: var(--pastis-shelf-gap, 16px);
    }

    .track {
      display: flex;
      align-items: flex-end;
      gap: var(--_gap);
      overflow-x: auto;
      overscroll-behavior-x: contain;
      scroll-snap-type: x mandatory;
      scroll-padding-inline: var(--_inset);
      padding-inline: var(--_inset);
      /* Room for the hover tilt so it isn't clipped by the scroller */
      padding-block: 48px 8px;
      scrollbar-width: none;
      cursor: grab;
    }

    .track::-webkit-scrollbar { display: none; }

    .track.dragging {
      cursor: grabbing;
      scroll-snap-type: none;
      user-select: none;
    }

    ::slotted(*) {
      flex: 0 0 var(--pastis-shelf-item-width, clamp(260px, 26vw, 380px));
      scroll-snap-align: start;
    }

    .controls {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-top: 32px;
      padding-inline: var(--_inset);
    }

    .progress {
      flex: 1;
      height: 2px;
      background: var(--border-default, #383c44);
      border-radius: var(--radius-full, 9999px);
      overflow: hidden;
    }

    .progress-bar {
      height: 100%;
      background: var(--action-primary, #fcba28);
      transform-origin: left center;
      transition: transform var(--duration-fast, 120ms) linear;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: var(--radius-full, 9999px);
      border: var(--border-width, 1px) solid var(--border-default, #383c44);
      background: transparent;
      color: var(--text-primary, #f9f4da);
      padding: 0;
      cursor: pointer;
      transition:
        border-color var(--duration-fast, 120ms) var(--ease-standard, ease),
        opacity var(--duration-fast, 120ms) var(--ease-standard, ease),
        transform var(--duration-tilt, 800ms) var(--ease-out-expo, ease);
    }

    button:hover:not(:disabled) { border-color: var(--action-primary, #fcba28); }
    button:active:not(:disabled) { transform: scale(0.92); }

    button:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    button:disabled {
      opacity: 0.35;
      cursor: default;
    }

    @media (hover: none) {
      .track { cursor: auto; }
    }
  `;
	constructor() {
		super(), this.label = "Carousel", this.stagger = 90, this._progress = 0, this._atStart = !0, this._atEnd = !1, this._dragging = !1, this._drag = null, this._suppressClick = !1;
	}
	get _track() {
		return this.renderRoot?.querySelector(".track");
	}
	firstUpdated() {
		this._resizeObserver = new ResizeObserver(() => this._updateScrollState()), this._resizeObserver.observe(this._track);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._resizeObserver?.disconnect();
	}
	_onSlotChange(e) {
		e.target.assignedElements().forEach((e, t) => e.style.setProperty("--pastis-reveal-delay", `${t * this.stagger}ms`)), this._updateScrollState();
	}
	_updateScrollState() {
		let e = this._track;
		if (!e) return;
		let t = e.scrollWidth - e.clientWidth;
		this._progress = t > 0 ? e.scrollLeft / t : 1, this._atStart = e.scrollLeft <= 1, this._atEnd = e.scrollLeft >= t - 1;
	}
	_scrollByPage(e) {
		let t = this._track, n = this.querySelector(":scope > *"), r = n ? n.getBoundingClientRect().width + parseFloat(getComputedStyle(t).columnGap || 0) : t.clientWidth, i = Math.max(1, Math.floor((t.clientWidth - 1) / r)), a = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		t.scrollBy({
			left: e * i * r,
			behavior: a ? "smooth" : "auto"
		});
	}
	_onPointerDown(e) {
		e.pointerType !== "mouse" || e.button !== 0 || (this._drag = {
			x: e.clientX,
			scrollLeft: this._track.scrollLeft,
			moved: !1
		});
	}
	_onPointerMove(e) {
		if (!this._drag) return;
		let t = e.clientX - this._drag.x;
		!this._drag.moved && Math.abs(t) < 5 || (this._drag.moved || (this._drag.moved = !0, this._dragging = !0, this._track.setPointerCapture(e.pointerId)), this._track.scrollLeft = this._drag.scrollLeft - t);
	}
	_onPointerUp() {
		if (!this._drag) return;
		let { moved: e, scrollLeft: t } = this._drag;
		if (this._drag = null, !e) return;
		this._suppressClick = !0, setTimeout(() => {
			this._suppressClick = !1;
		}, 0), this._snapToNearest(this._track.scrollLeft > t ? 1 : -1);
		let n = () => {
			this._dragging = !1;
		};
		this._track.addEventListener("scrollend", n, { once: !0 }), setTimeout(n, 700);
	}
	_snapToNearest(e) {
		let t = this._track, n = parseFloat(getComputedStyle(t).scrollPaddingInlineStart) || 0, r = t.getBoundingClientRect().left, i = [...this.children].map((e) => e.getBoundingClientRect().left - r - n), a = e > 0 ? i.find((e) => e > 8) ?? i.at(-1) : [...i].reverse().find((e) => e < -8) ?? i[0];
		a !== void 0 && t.scrollBy({
			left: a,
			behavior: "smooth"
		});
	}
	_onClickCapture(e) {
		this._suppressClick && (e.preventDefault(), e.stopPropagation());
	}
	render() {
		return n`
      <div
        class="track ${this._dragging ? "dragging" : ""}"
        part="track"
        role="region"
        aria-label=${this.label}
        @scroll=${this._updateScrollState}
        @pointerdown=${this._onPointerDown}
        @pointermove=${this._onPointerMove}
        @pointerup=${this._onPointerUp}
        @pointercancel=${this._onPointerUp}
        @click=${{
			handleEvent: (e) => this._onClickCapture(e),
			capture: !0
		}}
        @dragstart=${(e) => e.preventDefault()}
      >
        <slot @slotchange=${this._onSlotChange}></slot>
      </div>
      <div class="controls" part="controls">
        <div class="progress" aria-hidden="true">
          <div class="progress-bar" style="transform: scaleX(${Math.max(this._progress, .04)})"></div>
        </div>
        <button aria-label="Previous" ?disabled=${this._atStart} @click=${() => this._scrollByPage(-1)}><pastis-icon name="arrow-left" size="sm"></pastis-icon></button>
        <button aria-label="Next" ?disabled=${this._atEnd} @click=${() => this._scrollByPage(1)}><pastis-icon name="arrow-right" size="sm"></pastis-icon></button>
      </div>
    `;
	}
};
customElements.define("pastis-shelf", ot);
//#endregion
//#region src/components/task-row/pastis-task-row.js
var st = [
	"",
	"low",
	"medium",
	"high"
], H = "Untitled task", ct = class extends e {
	static properties = {
		taskTitle: {
			type: String,
			attribute: "task-title"
		},
		done: {
			type: Boolean,
			reflect: !0
		},
		toggleLabel: {
			type: String,
			attribute: "toggle-label"
		},
		due: { type: String },
		overdue: {
			type: Boolean,
			reflect: !0
		},
		repeats: {
			type: Boolean,
			reflect: !0
		},
		flagged: {
			type: Boolean,
			reflect: !0
		},
		priority: {
			type: Number,
			reflect: !0
		},
		subtasks: { type: String },
		tags: { type: Array },
		indent: {
			type: Boolean,
			reflect: !0
		},
		disabled: {
			type: Boolean,
			reflect: !0
		},
		reorderable: {
			type: Boolean,
			reflect: !0
		},
		reorderLabel: {
			type: String,
			attribute: "reorder-label"
		},
		density: {
			type: String,
			reflect: !0
		},
		selected: {
			type: Boolean,
			reflect: !0
		},
		_hasMeta: { state: !0 },
		_hasActions: { state: !0 },
		_menuOpen: { state: !0 }
	};
	static styles = t`
    :host { display: block; }
    :host([hidden]) { display: none; }

    .row {
      display: flex;
      align-items: flex-start;
      gap: var(--space-xs, 4px);
      padding-block: var(--space-xs, 4px);
      padding-inline-end: var(--space-sm, 8px);
      border-bottom: var(--border-width, 1px) solid var(--border-subtle, #221c17);
      font-family: var(--font-family-body, sans-serif);
      color: var(--text-primary, #f4eee3);
    }

    :host([indent]) .row { padding-inline-start: var(--space-xl, 32px); }

    /* ── Toggle: a 44 × 44 px target around a 20 px circle ── */
    .toggle {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      width: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
      height: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--radius-full, 9999px);
      background: none;
      color: inherit;
      cursor: pointer;
    }

    /* ── Reorder handle (with <pastis-sortable>): 44 × 44 px, never scrolls the page on touch ── */
    .handle {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      width: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
      height: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--radius-md, 6px);
      background: none;
      color: var(--text-tertiary, #a39b90);
      cursor: grab;
      touch-action: none;
    }

    .handle:hover:not(:disabled) { color: var(--text-primary, #f4eee3); }

    .handle:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: -2px;
    }

    .handle:disabled { cursor: not-allowed; opacity: 0.4; }

    :host([data-picked]) .handle {
      color: var(--action-primary-text, #0d0d0d);
      background: var(--action-primary, #fcba28);
    }

    .circle {
      display: flex;
      align-items: center;
      justify-content: center;
      width: calc(var(--space-md, 16px) + var(--space-xs, 4px));
      height: calc(var(--space-md, 16px) + var(--space-xs, 4px));
      border: calc(var(--border-width, 1px) * 2) solid var(--text-tertiary, #a39b90);
      border-radius: var(--radius-full, 9999px);
      color: var(--action-primary-text, #0d0d0d);
      transition: background var(--transition-fast, 120ms ease), border-color var(--transition-fast, 120ms ease);
    }

    .circle pastis-icon { --pastis-icon-size: calc(var(--space-sm, 8px) * 1.5); }

    .toggle:hover .circle { border-color: var(--action-primary, #fcba28); }

    :host([done]) .circle {
      background: var(--action-primary, #fcba28);
      border-color: var(--action-primary, #fcba28);
    }

    .toggle:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: -2px;
    }

    /* ── Title and meta ── */
    .body {
      position: relative;
      flex: 1;
      min-width: 0;
      min-height: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding-block: var(--space-xs, 4px);
    }

    .title {
      display: block;
      width: 100%;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: var(--radius-xs, 2px);
      background: none;
      font: inherit;
      font-size: var(--font-size-body, 16px);
      line-height: var(--line-height-h4, 1.3);
      text-align: start;
      text-transform: none;
      color: var(--text-primary, #f4eee3);
      cursor: pointer;
    }

    /* The whole body (title and meta) is the title's click target */
    .title::after {
      content: '';
      position: absolute;
      inset: 0;
    }

    .title:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    .title-text {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      overflow: hidden;
      overflow-wrap: anywhere;
    }

    :host([done]) .title { color: var(--text-tertiary, #a39b90); }
    :host([done]) .title-text { text-decoration: line-through; }

    .meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-xs, 4px) var(--space-sm, 8px);
      font-size: var(--font-size-caption, 12px);
      line-height: var(--line-height-caption, 1.4);
      color: var(--text-tertiary, #a39b90);
    }

    .meta-item {
      display: inline-flex;
      align-items: center;
      gap: var(--space-xs, 4px);
    }

    .meta-item.overdue { color: var(--text-error, #f45f6b); }
    .meta-item.flagged,
    .meta-item.priority { color: var(--text-accent, #fcba28); }
    .meta-item.priority { font-weight: var(--pastis-label-weight, var(--font-weight-bold, 700)); }
    .meta-item.tags { flex-wrap: wrap; }

    .tags pastis-tag::part(tag) {
      text-transform: none;
      letter-spacing: normal;
    }

    /* ── Actions ── */
    .actions {
      flex: none;
      display: flex;
      align-items: center;
      align-self: center;
      gap: var(--space-xs, 4px);
    }

    /* ── Disabled ── */
    button:disabled { cursor: not-allowed; }
    :host([disabled]) .title { color: var(--text-disabled, #4a4139); }
    :host([disabled]) .circle { border-color: var(--text-disabled, #4a4139); }
    :host([disabled][done]) .circle { background: var(--text-disabled, #4a4139); }
    :host([disabled]) .toggle:hover .circle { border-color: var(--text-disabled, #4a4139); }

    /* ── Selected ── */
    :host([selected]) .row {
      background: var(--bg-elevated, #251f1a);
      box-shadow: inset calc(var(--border-width, 1px) * 2) 0 0 var(--action-primary, #fcba28);
    }

    /* ── Compact density: one line, aligned meta columns, hover actions ── */
    .row.compact {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      /* A reorder handle is a fourth child: an extra auto column, never a second line */
      grid-auto-flow: column;
      grid-auto-columns: auto;
      align-items: center;
      gap: 0 var(--space-sm, 8px);
      padding-block: 0;
    }
    .row.compact:hover { background: var(--bg-card, #1b1612); }
    :host([selected]) .row.compact,
    :host([selected]) .row.compact:hover { background: var(--bg-elevated, #251f1a); }

    .compact .toggle,
    .compact .handle {
      width: var(--space-xl, 32px);
      height: var(--space-xl, 32px);
    }
    .compact .circle {
      width: var(--space-md, 16px);
      height: var(--space-md, 16px);
    }

    .compact .body {
      flex-direction: row;
      align-items: center;
      justify-content: flex-start;
      gap: var(--space-sm, 8px);
      min-height: var(--space-xl, 32px);
      padding-block: 0;
    }
    .compact .title {
      flex: 0 1 auto;
      width: auto;
      min-width: 0;
      font-size: var(--font-size-body-sm, 14px);
      line-height: var(--line-height-body-sm, 1.5);
    }
    .compact .title-text {
      display: block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .compact .meta {
      flex: none;
      flex-wrap: nowrap;
      white-space: nowrap;
    }
    .compact .meta.slotted { display: none; }

    .trail { display: grid; align-items: center; min-width: 0; }
    .trail > * { grid-area: 1 / 1; }

    .columns {
      display: grid;
      grid-template-columns: var(--pastis-task-row-columns, none);
      grid-auto-flow: column;
      grid-auto-columns: auto;
      align-items: center;
      column-gap: var(--pastis-task-row-column-gap, var(--space-md, 16px));
      min-width: 0;
      font-size: var(--font-size-caption, 12px);
      line-height: var(--line-height-caption, 1.4);
      color: var(--text-tertiary, #a39b90);
    }
    ::slotted([slot="meta"]) {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .compact .actions {
      justify-self: end;
      opacity: 0;
      pointer-events: none;
    }
    :host(:hover) .compact .actions,
    :host(:focus-within) .compact .actions,
    .compact.menu-open .actions {
      opacity: 1;
      pointer-events: auto;
    }
    :host(:hover) .compact.with-actions .columns,
    :host(:focus-within) .compact.with-actions .columns,
    .compact.with-actions.menu-open .columns { visibility: hidden; }

    @media (hover: none) {
      .compact .actions { opacity: 1; pointer-events: auto; }
      .compact.with-actions .columns { visibility: hidden; }
    }

    @media (forced-colors: active) {
      :host([done]) .circle { background: CanvasText; border-color: CanvasText; color: Canvas; }
      :host([selected]) .row { outline: 2px solid Highlight; outline-offset: -2px; }
    }
  `;
	constructor() {
		super(), this.taskTitle = "", this.done = !1, this.overdue = !1, this.repeats = !1, this.flagged = !1, this.priority = 0, this.tags = [], this.indent = !1, this.disabled = !1, this.reorderable = !1, this.selected = !1, this._hasMeta = !1, this._hasActions = !1, this._menuOpen = !1, this._openMenus = /* @__PURE__ */ new Set(), this.addEventListener("pastis-menu-toggle", this._onMenuToggle.bind(this));
	}
	connectedCallback() {
		super.connectedCallback(), this.hasAttribute("role") || this.setAttribute("role", "listitem");
	}
	_metaItems() {
		let e = [];
		(this.due || this.overdue) && e.push({
			text: this.overdue ? this.due ? `Overdue: ${this.due}` : "Overdue" : this.due,
			view: n`<span class="meta-item due ${this.overdue ? "overdue" : ""}">
          <pastis-icon name=${this.overdue ? "alert" : "clock"} size="sm"></pastis-icon>
          <span>${this.due || "Overdue"}</span>
        </span>`
		}), this.repeats && e.push({
			text: "Repeats",
			view: n`<span class="meta-item repeats"><pastis-icon name="repeat" size="sm"></pastis-icon></span>`
		}), this.flagged && e.push({
			text: "Flagged",
			view: n`<span class="meta-item flagged"><pastis-icon name="flag" size="sm"></pastis-icon></span>`
		});
		let t = Math.trunc(Number(this.priority));
		t >= 1 && t <= 3 && e.push({
			text: `Priority ${st[t]}`,
			view: n`<span class="meta-item priority">${"!".repeat(t)}</span>`
		}), this.subtasks && e.push({
			text: `Subtasks ${this.subtasks}`,
			view: n`<span class="meta-item subtasks">
          <pastis-icon name="subtasks" size="sm"></pastis-icon><span>${this.subtasks}</span>
        </span>`
		});
		let r = Array.isArray(this.tags) ? this.tags.filter(Boolean).map(String) : [];
		return r.length && e.push({
			text: `Tags: ${r.join(", ")}`,
			view: n`<span class="meta-item tags">
          ${r.map((e) => n`<pastis-tag size="sm">${e}</pastis-tag>`)}
        </span>`
		}), e;
	}
	render() {
		if (this.density === "compact") return this._renderCompact();
		let e = this._metaItems(), t = !!String(this.taskTitle ?? "").trim(), i = t ? this.taskTitle : H;
		return n`
      <div class="row" part="row">
        <button
          class="toggle"
          part="toggle"
          type="button"
          role="checkbox"
          aria-checked=${this.done ? "true" : "false"}
          aria-label=${this.toggleLabel || `Complete ${i}`}
          ?disabled=${this.disabled}
          @click=${this._onToggle}
          @keydown=${this._onToggleKeydown}
        >
          <span class="circle" part="circle">
            ${this.done ? n`<pastis-icon name="check"></pastis-icon>` : r}
          </span>
        </button>
        <div class="body">
          <button
            class="title"
            part="title"
            type="button"
            aria-label=${t ? r : H}
            aria-describedby=${e.length ? "description" : r}
            ?disabled=${this.disabled}
            @click=${this._onOpen}
          ><span class="title-text">${this.taskTitle}</span></button>
          ${e.length ? n`
            <div class="meta" part="meta" aria-hidden="true">${e.map((e) => e.view)}</div>
            <span id="description" hidden>${e.map((e) => e.text).join(", ")}</span>
          ` : r}
        </div>
        <div class="actions" part="actions"><slot name="actions"></slot></div>
        ${this.reorderable ? n`
          <button
            class="handle"
            part="handle"
            type="button"
            aria-label=${this.reorderLabel || `Reorder ${i}`}
            ?disabled=${this.disabled}
          ><pastis-icon name="grip"></pastis-icon></button>
        ` : r}
      </div>
    `;
	}
	_renderCompact() {
		let e = this._metaItems(), t = !!String(this.taskTitle ?? "").trim(), i = t ? this.taskTitle : H;
		return n`
      <div class="row compact ${this._hasActions ? "with-actions" : ""} ${this._menuOpen ? "menu-open" : ""}" part="row">
        <button
          class="toggle"
          part="toggle"
          type="button"
          role="checkbox"
          aria-checked=${this.done ? "true" : "false"}
          aria-label=${this.toggleLabel || `Complete ${i}`}
          ?disabled=${this.disabled}
          @click=${this._onToggle}
          @keydown=${this._onToggleKeydown}
        >
          <span class="circle" part="circle">
            ${this.done ? n`<pastis-icon name="check"></pastis-icon>` : r}
          </span>
        </button>
        <div class="body">
          <button
            class="title"
            part="title"
            type="button"
            aria-label=${t ? r : H}
            aria-describedby=${e.length ? "description" : r}
            ?disabled=${this.disabled}
            @click=${this._onOpen}
          ><span class="title-text">${this.taskTitle}</span></button>
          ${e.length ? n`
            <div class="meta ${this._hasMeta ? "slotted" : ""}" part="meta" aria-hidden="true">${e.map((e) => e.view)}</div>
            <span id="description" hidden>${e.map((e) => e.text).join(", ")}</span>
          ` : r}
        </div>
        <div class="trail">
          <div class="columns" part="columns"><slot name="meta" @slotchange=${this._onMetaSlotChange}></slot></div>
          <div class="actions" part="actions"><slot name="actions" @slotchange=${this._onActionsSlotChange}></slot></div>
        </div>
        ${this.reorderable ? n`
          <button
            class="handle"
            part="handle"
            type="button"
            aria-label=${this.reorderLabel || `Reorder ${i}`}
            ?disabled=${this.disabled}
          ><pastis-icon name="grip"></pastis-icon></button>
        ` : r}
      </div>
    `;
	}
	_onMetaSlotChange(e) {
		this._hasMeta = e.target.assignedElements().length > 0;
	}
	_onActionsSlotChange(e) {
		this._hasActions = e.target.assignedElements().length > 0, this._syncOpenMenus();
	}
	_onMenuToggle(e) {
		let t = e.composedPath()[0];
		e.detail?.open ? this._openMenus.add(t) : this._openMenus.delete(t), this._syncOpenMenus();
	}
	_syncOpenMenus() {
		for (let e of this._openMenus) (!e.isConnected || !e.open) && this._openMenus.delete(e);
		this._menuOpen = this._openMenus.size > 0;
	}
	_onToggleKeydown(e) {
		e.key === "Enter" && e.preventDefault();
	}
	_onToggle() {
		if (this.disabled) return;
		let e = !this.done, t = new CustomEvent("pastis-toggle", {
			detail: { done: e },
			bubbles: !0,
			composed: !0,
			cancelable: !0
		});
		this.dispatchEvent(t) && (this.done = e);
	}
	_onOpen() {
		this.disabled || this.dispatchEvent(new CustomEvent("pastis-open", {
			bubbles: !0,
			composed: !0
		}));
	}
};
customElements.define("pastis-task-row", ct);
//#endregion
//#region src/components/tab-bar/pastis-tab-bar.js
var lt = class extends e {
	static properties = { label: { type: String } };
	static styles = t`
    :host {
      position: fixed;
      inset-inline: 0;
      bottom: 0;
      z-index: 100;
      display: block;
    }
    :host([hidden]) { display: none; }

    nav {
      display: flex;
      align-items: stretch;
      box-sizing: border-box;
      height: var(--pastis-tab-bar-height, calc(56px + env(safe-area-inset-bottom, 0px)));
      padding-bottom: env(safe-area-inset-bottom, 0px);
      padding-left: max(var(--space-xs, 4px), env(safe-area-inset-left, 0px));
      padding-right: max(var(--space-xs, 4px), env(safe-area-inset-right, 0px));
      background: var(--bg-secondary, #16110d);
      border-top: var(--border-width, 1px) solid var(--border-default, #3a322b);
    }

    ::slotted(*) { flex: 1 1 0; min-width: 0; }
  `;
	render() {
		return n`<nav part="nav" aria-label=${this.label || r}><slot></slot></nav>`;
	}
}, ut = class extends e {
	static properties = {
		href: { type: String },
		icon: { type: String },
		label: { type: String },
		current: {
			type: Boolean,
			reflect: !0
		},
		badge: { type: String },
		badgeLabel: {
			type: String,
			attribute: "badge-label"
		}
	};
	static styles = t`
    :host { display: block; }
    :host([hidden]) { display: none; }

    a {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0;
      box-sizing: border-box;
      height: 100%;
      min-height: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
      padding: var(--space-xs, 4px);
      border-radius: var(--radius-md, 6px);
      color: var(--text-tertiary, #a39b90);
      font-family: var(--font-family-body, sans-serif);
      font-size: var(--font-size-micro, 11px);
      font-weight: var(--font-weight-medium, 500);
      line-height: var(--line-height-caption, 1.4);
      text-decoration: none;
      -webkit-tap-highlight-color: transparent;
    }

    a:not([href]) { cursor: pointer; }

    a:hover { color: var(--text-primary, #f4eee3); }

    :host([current]) a { color: var(--text-accent, #fcba28); }

    a:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: -2px;
    }

    .icon-wrap { position: relative; display: inline-flex; }

    .label {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .badge {
      position: absolute;
      top: calc(var(--space-xs, 4px) * -1);
      left: calc(100% - var(--space-sm, 8px));
      min-width: var(--space-md, 16px);
      height: var(--space-md, 16px);
      padding-inline: var(--space-xs, 4px);
      box-sizing: border-box;
      border-radius: var(--radius-full, 9999px);
      background: var(--action-primary, #fcba28);
      color: var(--action-primary-text, #0d0d0d);
      font-size: var(--font-size-micro, 11px);
      font-weight: var(--pastis-label-weight, var(--font-weight-bold, 700));
      line-height: var(--space-md, 16px);
      text-align: center;
      white-space: nowrap;
    }
  `;
	constructor() {
		super(), this.current = !1;
	}
	willUpdate(e) {
		!this.href && (!this.hasUpdated || e.has("href")) && console.warn(`pastis-tab-bar-item: "${this.label ?? ""}" has no href; it is rendered as role="link" with tabindex="0"`);
	}
	get _hasBadge() {
		return this.badge !== void 0 && this.badge !== null && String(this.badge) !== "";
	}
	render() {
		let e = this._hasBadge;
		return n`
      <a
        part="link"
        href=${this.href || r}
        role=${this.href ? r : "link"}
        tabindex=${this.href ? r : "0"}
        aria-current=${this.current ? "page" : r}
        aria-label=${e ? `${this.label ?? ""}, ${this.badgeLabel || this.badge}` : r}
        @click=${this._onClick}
        @keydown=${this._onKeydown}
      >
        <span class="icon-wrap">
          ${this.icon ? n`<pastis-icon part="icon" name=${this.icon} size="lg"></pastis-icon>` : r}
          ${e ? n`<span class="badge" part="badge" aria-hidden="true">${this.badge}</span>` : r}
        </span>
        <span class="label" part="label">${this.label}</span>
      </a>
    `;
	}
	_onKeydown(e) {
		e.key !== "Enter" || this.href || (e.preventDefault(), e.currentTarget.click());
	}
	_onClick(e) {
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		let t = new CustomEvent("pastis-navigate", {
			detail: { href: this.href },
			bubbles: !0,
			composed: !0,
			cancelable: !0
		});
		this.dispatchEvent(t) || e.preventDefault();
	}
};
customElements.define("pastis-tab-bar", lt), customElements.define("pastis-tab-bar-item", ut);
//#endregion
//#region src/components/date-field/pastis-date-time-field-base.js
var dt = 0, U = {};
function W(e, t) {
	return t == null || t === "" ? "" : (U[e] ??= Object.assign(document.createElement("input"), { type: e }), U[e].value = String(t), U[e].value);
}
function ft(e) {
	return Array.from(e.elements).find((e) => e.type === "submit" || e instanceof HTMLInputElement && e.type === "image");
}
var G = class extends e {
	static formAssociated = !0;
	static shadowRootOptions = {
		...e.shadowRootOptions,
		delegatesFocus: !0
	};
	static inputType = "text";
	static properties = {
		label: { type: String },
		value: {
			type: String,
			reflect: !0
		},
		min: { type: String },
		max: { type: String },
		helper: { type: String },
		error: { type: String },
		disabled: {
			type: Boolean,
			reflect: !0
		},
		required: {
			type: Boolean,
			reflect: !0
		},
		name: { type: String },
		chips: { type: Array },
		_formDisabled: { state: !0 }
	};
	static styles = t`
    :host { display: block; }
    :host([hidden]) { display: none; }

    .field {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm, 8px);
      font-family: var(--pastis-control-font, var(--font-family-mono, monospace));
    }

    label {
      display: flex;
      align-items: center;
      gap: var(--space-xs, 4px);
      font-size: var(--font-size-micro, 11px);
      font-weight: var(--pastis-label-weight, var(--font-weight-bold, 700));
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      text-transform: var(--pastis-label-case, uppercase);
      color: var(--text-primary, #f4eee3);
    }

    .required-dot {
      color: var(--text-error, #f45f6b);
      font-size: var(--font-size-body, 16px);
      line-height: 1;
    }

    .control {
      display: flex;
      align-items: center;
      gap: var(--space-xs, 4px);
    }

    input {
      flex: 1;
      min-width: 0;
      box-sizing: border-box;
      min-height: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
      margin: 0;
      padding: var(--space-sm, 8px) calc(var(--space-sm, 8px) * 1.5);
      font: inherit;
      font-size: var(--pastis-field-font-size, var(--font-size-body-sm, 14px));
      font-weight: var(--pastis-field-weight, var(--font-weight-bold, 700));
      color: var(--text-secondary, #e6dfd2);
      background: var(--bg-primary, #110d0a);
      border: var(--border-width, 1px) solid var(--border-default, #3a322b);
      border-radius: var(--radius-md, 6px);
      /* Native picker icon and popup follow the theme */
      color-scheme: var(--color-scheme, dark);
      transition: border-color var(--transition-fast, 120ms ease);
    }

    input:hover { border-color: var(--text-tertiary, #a39b90); }

    input:focus { border-color: var(--border-focus, #fcba28); outline: none; }

    /* The outer ring only for keyboard focus (focus-modality.js). */
    :host([focus-keyboard]) input:focus {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    .has-error input { border-color: var(--text-error, #f45f6b); }

    input:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    button {
      box-sizing: border-box;
      margin: 0;
      font: inherit;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    button:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    button:disabled { cursor: not-allowed; opacity: 0.4; }

    .clear {
      flex: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--space-xl, 32px);
      height: var(--space-xl, 32px);
      padding: 0;
      border: 0;
      border-radius: var(--radius-full, 9999px);
      background: none;
      color: var(--text-tertiary, #a39b90);
    }

    .clear:hover { color: var(--text-primary, #f4eee3); background: var(--bg-elevated, #251f1a); }

    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-sm, 8px);
    }

    .chip {
      display: inline-flex;
      align-items: center;
      min-height: var(--space-xl, 32px);
      padding: 0 calc(var(--space-sm, 8px) * 1.5);
      border: var(--border-width, 1px) solid var(--border-default, #3a322b);
      border-radius: var(--radius-full, 9999px);
      background: var(--bg-card, #1b1612);
      color: var(--text-secondary, #e6dfd2);
      font-size: var(--font-size-caption, 12px);
      font-weight: var(--pastis-label-weight, var(--font-weight-bold, 700));
      white-space: nowrap;
      transition: border-color var(--transition-fast, 120ms ease);
    }

    .chip:hover:not(:disabled) { border-color: var(--action-primary, #fcba28); }

    .chip[aria-pressed="true"] {
      background: var(--action-primary, #fcba28);
      border-color: var(--action-primary, #fcba28);
      color: var(--action-primary-text, #0d0d0d);
    }

    /* 44 × 44 px targets on touch screens */
    @media (pointer: coarse) {
      .clear {
        width: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
        height: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
      }
      .chip { min-height: calc(var(--space-2xl, 48px) - var(--space-xs, 4px)); }
    }

    .helper-text, .error-text {
      margin: 0;
      font-size: var(--font-size-micro, 11px);
      line-height: var(--line-height-caption, 1.4);
    }

    .helper-text { color: var(--text-tertiary, #a39b90); }
    .error-text { color: var(--text-error, #f45f6b); }

    @media (forced-colors: active) {
      .chip[aria-pressed="true"] { background: Highlight; color: HighlightText; border-color: Highlight; }
    }
  `;
	constructor() {
		super(), l(this), this.value = "", this.disabled = !1, this.required = !1, this.chips = [], this._formDisabled = !1, this._id = `pastis-dt-field-${++dt}`, this._internals = this.attachInternals(), this.addEventListener("keydown", (e) => this._onKeydown(e));
	}
	get form() {
		return this._internals.form;
	}
	get validity() {
		return this._internals.validity;
	}
	get validationMessage() {
		return this._internals.validationMessage;
	}
	get willValidate() {
		return this._internals.willValidate;
	}
	checkValidity() {
		return this._internals.checkValidity();
	}
	reportValidity() {
		return this._internals.reportValidity();
	}
	formResetCallback() {
		this.value = this._defaultValue ?? "", this._input && (this._input.value = this.value), this._syncForm();
	}
	formDisabledCallback(e) {
		this._formDisabled = e;
	}
	formStateRestoreCallback(e) {
		typeof e == "string" && (this.value = e);
	}
	focus(e) {
		this._input ? this._input.focus(e) : super.focus(e);
	}
	get _input() {
		return this.shadowRoot?.querySelector("input") ?? null;
	}
	get _isDisabled() {
		return this.disabled || this._formDisabled;
	}
	willUpdate(e) {
		e.has("value") && (this.value = W(this.constructor.inputType, this.value)), this.hasUpdated || (this._defaultValue = this.value), e.has("disabled") && this.toggleAttribute("disabled", this.disabled);
	}
	updated() {
		this._syncForm();
	}
	_syncForm() {
		let e = this._input;
		e && (this._internals.setFormValue(this.value, this.value), e.validity.valid ? this._internals.setValidity({}) : this._internals.setValidity(e.validity, e.validationMessage, e));
	}
	_inputAttributes() {
		return {};
	}
	render() {
		let e = this._id, t = !!this.error, i = this._isDisabled, a = Array.isArray(this.chips) ? this.chips.filter((e) => e && e.label) : [], o = !this.required && !i && this.value !== "", s = this._inputAttributes();
		return n`
      <div class="field ${t ? "has-error" : ""}">
        ${this.label ? n`
          <label for="${e}">
            ${this.label}
            ${this.required ? n`<span class="required-dot" aria-hidden="true">*</span>` : r}
          </label>
        ` : r}
        <div class="control">
          <input
            id="${e}"
            part="input"
            type="${this.constructor.inputType}"
            .value="${this.value}"
            min=${this.min || r}
            max=${this.max || r}
            step=${s.step ?? r}
            ?disabled=${i}
            ?required=${this.required}
            aria-label=${this.label || r}
            aria-invalid="${t ? "true" : "false"}"
            aria-describedby=${t ? `${e}-error` : this.helper ? `${e}-helper` : r}
            @input=${this._onInput}
            @change=${this._onChange}
            @keyup=${this._syncForm}
            @blur=${this._syncForm}
          />
          ${o ? n`
            <button
              class="clear"
              part="clear"
              type="button"
              aria-label=${this.label ? `Clear ${this.label}` : "Clear"}
              @click=${this._onClear}
            ><pastis-icon name="close" size="sm"></pastis-icon></button>
          ` : r}
        </div>
        ${t ? n`<p class="error-text" id="${e}-error" role="alert">${this.error}</p>` : this.helper ? n`<p class="helper-text" id="${e}-helper">${this.helper}</p>` : r}
        ${a.length ? n`
          <div class="chips" part="chips" role="group" aria-label=${this.label || r}>
            ${a.map((e) => n`
              <button
                class="chip"
                part="chip"
                type="button"
                aria-pressed=${W(this.constructor.inputType, e.value) === this.value ? "true" : "false"}
                ?disabled=${i}
                @click=${() => this._pick(e.value)}
              >${e.label}</button>
            `)}
          </div>
        ` : r}
      </div>
    `;
	}
	_emit(e) {
		this.dispatchEvent(new CustomEvent(e, {
			detail: { value: this.value },
			bubbles: !0,
			composed: !0
		}));
	}
	_onInput(e) {
		this.value = e.target.value, this._syncForm(), this._emit("pastis-input");
	}
	_onChange(e) {
		this.value = e.target.value, this._syncForm(), this._emit("pastis-change");
	}
	_setByUser(e) {
		let t = W(this.constructor.inputType, e);
		return t === this.value && (!this._input || this._input.value === t) ? !1 : (this.value = t, this._input && (this._input.value = t), this._syncForm(), this._emit("pastis-input"), this._emit("pastis-change"), !0);
	}
	_pick(e) {
		this._isDisabled || this._setByUser(e);
	}
	_onClear() {
		this._isDisabled || (this._setByUser(""), this._input?.focus());
	}
	_onKeydown(e) {
		if (e.key !== "Enter" || e.isComposing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.composedPath()[0] !== this._input) return;
		let t = this.form;
		t && setTimeout(() => {
			if (e.defaultPrevented) return;
			let n = ft(t);
			n ? !n.disabled && !n.matches(":disabled") && n.click() : t.requestSubmit();
		});
	}
}, pt = class extends G {
	static inputType = "date";
};
customElements.define("pastis-date-field", pt);
//#endregion
//#region src/components/time-field/pastis-time-field.js
var mt = class extends G {
	static inputType = "time";
	static properties = {
		...G.properties,
		step: { type: Number }
	};
	_inputAttributes() {
		return { step: this.step };
	}
};
customElements.define("pastis-time-field", mt);
//#endregion
//#region src/components/quick-add/pastis-quick-add.js
var ht = 0, gt = class extends e {
	static shadowRootOptions = {
		...e.shadowRootOptions,
		delegatesFocus: !0
	};
	static properties = {
		label: { type: String },
		value: { type: String },
		placeholder: { type: String },
		maxlength: { type: Number },
		submitLabel: {
			type: String,
			attribute: "submit-label"
		},
		tokensLabel: {
			type: String,
			attribute: "tokens-label"
		},
		tokens: { type: Array },
		disabled: {
			type: Boolean,
			reflect: !0
		}
	};
	static styles = t`
    :host { display: block; }
    :host([hidden]) { display: none; }

    form {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm, 8px);
      margin: 0;
      font-family: var(--pastis-control-font, var(--font-family-mono, monospace));
    }

    label {
      font-size: var(--font-size-micro, 11px);
      font-weight: var(--pastis-label-weight, var(--font-weight-bold, 700));
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      text-transform: var(--pastis-label-case, uppercase);
      color: var(--text-primary, #f4eee3);
    }

    .control {
      display: flex;
      align-items: stretch;
      gap: var(--space-sm, 8px);
    }

    input {
      flex: 1;
      min-width: 0;
      box-sizing: border-box;
      min-height: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
      margin: 0;
      padding: var(--space-sm, 8px) calc(var(--space-sm, 8px) * 1.5);
      font: inherit;
      font-size: var(--pastis-field-font-size, var(--font-size-body-sm, 14px));
      font-weight: var(--pastis-field-weight, var(--font-weight-bold, 700));
      color: var(--text-secondary, #e6dfd2);
      background: var(--bg-primary, #110d0a);
      border: var(--border-width, 1px) solid var(--border-default, #3a322b);
      border-radius: var(--radius-md, 6px);
      transition: border-color var(--transition-fast, 120ms ease);
    }

    input::placeholder { color: var(--text-tertiary, #a39b90); font-weight: 400; }
    input:hover { border-color: var(--text-tertiary, #a39b90); }
    input:focus { border-color: var(--border-focus, #fcba28); outline: none; }
    /* The outer ring only for keyboard focus (focus-modality.js). */
    :host([focus-keyboard]) input:focus { outline: 2px solid var(--border-focus, #fcba28); outline-offset: 2px; }
    input:disabled { opacity: 0.4; cursor: not-allowed; }

    button {
      box-sizing: border-box;
      margin: 0;
      font: inherit;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    button:focus-visible { outline: 2px solid var(--border-focus, #fcba28); outline-offset: 2px; }
    button:disabled { cursor: not-allowed; opacity: 0.4; }

    .submit {
      flex: none;
      min-height: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
      padding: 0 var(--space-md, 16px);
      border: var(--border-width, 1px) solid var(--action-primary, #fcba28);
      border-radius: var(--radius-md, 6px);
      background: var(--action-primary, #fcba28);
      color: var(--action-primary-text, #0d0d0d);
      font-size: var(--font-size-caption, 12px);
      font-weight: var(--pastis-label-weight, var(--font-weight-bold, 700));
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      text-transform: var(--pastis-label-case, uppercase);
    }

    .submit:hover:not(:disabled) { filter: brightness(1.08); }

    .tokens {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-xs, 4px) var(--space-sm, 8px);
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .token {
      display: inline-flex;
      align-items: center;
      gap: var(--space-xs, 4px);
      min-height: var(--space-xl, 32px);
      padding-left: calc(var(--space-sm, 8px) * 1.25);
      border: var(--border-width, 1px) solid var(--border-default, #3a322b);
      border-radius: var(--radius-full, 9999px);
      background: var(--bg-card, #1b1612);
      color: var(--text-secondary, #e6dfd2);
      font-size: var(--font-size-caption, 12px);
      font-weight: var(--pastis-label-weight, var(--font-weight-bold, 700));
      white-space: nowrap;
    }

    .remove {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--space-xl, 32px);
      height: var(--space-xl, 32px);
      padding: 0;
      border: 0;
      border-radius: var(--radius-full, 9999px);
      background: none;
      color: var(--text-tertiary, #a39b90);
    }

    .remove:hover:not(:disabled) { color: var(--text-primary, #f4eee3); background: var(--bg-elevated, #251f1a); }

    /* 44 × 44 px targets on touch screens */
    @media (pointer: coarse) {
      .remove {
        width: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
        height: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
      }
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
    }
  `;
	constructor() {
		super(), l(this), this.value = "", this.tokens = [], this.disabled = !1, this._id = `pastis-quick-add-${++ht}`;
	}
	focus(e) {
		let t = this.shadowRoot?.querySelector("input");
		t ? t.focus(e) : super.focus(e);
	}
	_tokens() {
		return Array.isArray(this.tokens) ? this.tokens.filter((e) => e && e.label) : [];
	}
	render() {
		let e = this._id, t = this._tokens(), i = this.tokensLabel || "Will set";
		return n`
      <form @submit=${this._onSubmit} novalidate>
        ${this.label ? n`<label for="${e}">${this.label}</label>` : r}
        <div class="control">
          <input
            id="${e}"
            part="input"
            type="text"
            autocomplete="off"
            enterkeyhint="done"
            .value="${this.value ?? ""}"
            placeholder=${this.placeholder || r}
            maxlength=${this.maxlength ?? r}
            aria-label=${this.label || r}
            aria-describedby=${t.length ? `${e}-summary` : r}
            ?disabled=${this.disabled}
            @input=${this._onInput}
          />
          <!-- aria-label: Chrome would name it by its uppercased rendering -->
          <button
            class="submit"
            part="submit"
            type="submit"
            aria-label=${this.submitLabel || "Add"}
            ?disabled=${this.disabled}
          >${this.submitLabel || "Add"}</button>
        </div>
        ${t.length ? n`
          <p class="sr-only" id="${e}-summary">${i}: ${t.map((e) => e.label).join(", ")}</p>
          <ul class="tokens" part="tokens" aria-label=${i}>
            ${t.map((e) => n`
              <li class="token" part="token">
                ${e.icon ? n`<pastis-icon name=${e.icon} size="sm"></pastis-icon>` : r}
                <span>${e.label}</span>
                <button
                  class="remove"
                  type="button"
                  aria-label="Remove ${e.label}"
                  ?disabled=${this.disabled}
                  @click=${() => this._remove(e.id)}
                ><pastis-icon name="close" size="sm"></pastis-icon></button>
              </li>
            `)}
          </ul>
        ` : r}
      </form>
    `;
	}
	_onInput(e) {
		this.value = e.target.value, this.dispatchEvent(new CustomEvent("pastis-input", {
			detail: { value: this.value },
			bubbles: !0,
			composed: !0
		}));
	}
	_onSubmit(e) {
		e.preventDefault(), !(this.disabled || (this.value ?? "").trim() === "") && this.dispatchEvent(new CustomEvent("pastis-submit", {
			detail: { value: this.value },
			bubbles: !0,
			composed: !0
		}));
	}
	_remove(e) {
		this.dispatchEvent(new CustomEvent("pastis-token-remove", {
			detail: { id: e },
			bubbles: !0,
			composed: !0
		})), this.focus();
	}
};
customElements.define("pastis-quick-add", gt);
//#endregion
//#region src/components/recurrence-picker/pastis-recurrence-picker.js
var _t = 0, vt = [
	["", "Never"],
	["daily", "Daily"],
	["weekly", "Weekly"],
	["monthly", "Monthly"],
	["yearly", "Yearly"]
], yt = {
	daily: ["day", "days"],
	weekly: ["week", "weeks"],
	monthly: ["month", "months"],
	yearly: ["year", "years"]
}, bt = [
	"MO",
	"TU",
	"WE",
	"TH",
	"FR",
	"SA",
	"SU"
], K = 99;
function q(e) {
	if (!e || !yt[e.freq]) return null;
	let t = Math.min(K, Math.max(1, Math.trunc(Number(e.interval)) || 1)), n = bt.filter((t) => Array.isArray(e.byDay) && e.byDay.includes(t));
	return {
		freq: e.freq,
		interval: t,
		byDay: n,
		mode: e.mode === "completion" ? "completion" : "schedule",
		until: typeof e.until == "string" && /^\d{4}-\d{2}-\d{2}$/.test(e.until) ? e.until : null
	};
}
var xt = class extends e {
	static shadowRootOptions = {
		...e.shadowRootOptions,
		delegatesFocus: !0
	};
	static properties = {
		label: { type: String },
		value: { type: Object },
		weekdayLabels: {
			type: Array,
			attribute: "weekday-labels"
		},
		helper: { type: String },
		disabled: {
			type: Boolean,
			reflect: !0
		}
	};
	static styles = t`
    :host { display: block; }
    :host([hidden]) { display: none; }

    .picker {
      display: flex;
      flex-direction: column;
      gap: var(--space-md, 16px);
      font-family: var(--pastis-control-font, var(--font-family-mono, monospace));
    }

    fieldset {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-sm, 8px);
      margin: 0;
      padding: 0;
      border: 0;
      min-width: 0;
    }

    legend {
      width: 100%;
      padding: 0;
      margin-bottom: var(--space-sm, 8px);
      font-size: var(--font-size-micro, 11px);
      font-weight: var(--pastis-label-weight, var(--font-weight-bold, 700));
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      text-transform: var(--pastis-label-case, uppercase);
      color: var(--text-primary, #f4eee3);
    }

    .choice { position: relative; display: inline-flex; }

    /* The native control stays in the tree (1 px clip), the label is the visible chip */
    .choice input {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: 0;
      opacity: 0;
      clip-path: inset(50%);
    }

    .choice span {
      display: inline-flex;
      align-items: center;
      min-height: var(--space-xl, 32px);
      padding: 0 calc(var(--space-sm, 8px) * 1.5);
      border: var(--border-width, 1px) solid var(--border-default, #3a322b);
      border-radius: var(--radius-full, 9999px);
      background: var(--bg-card, #1b1612);
      color: var(--text-secondary, #e6dfd2);
      font-size: var(--font-size-caption, 12px);
      font-weight: var(--pastis-label-weight, var(--font-weight-bold, 700));
      white-space: nowrap;
      cursor: pointer;
      transition: border-color var(--transition-fast, 120ms ease);
    }

    .choice span:hover { border-color: var(--action-primary, #fcba28); }

    .choice input:checked + span {
      background: var(--action-primary, #fcba28);
      border-color: var(--action-primary, #fcba28);
      color: var(--action-primary-text, #0d0d0d);
    }

    .choice input:focus-visible + span {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    .choice input:disabled + span { opacity: 0.4; cursor: not-allowed; }

    .every {
      display: inline-flex;
      align-items: center;
      gap: var(--space-sm, 8px);
      font-size: var(--font-size-body-sm, 14px);
      color: var(--text-secondary, #e6dfd2);
    }

    input[type='number'], input[type='date'] {
      box-sizing: border-box;
      min-height: var(--space-xl, 32px);
      padding: 0 var(--space-sm, 8px);
      font: inherit;
      font-size: var(--pastis-field-font-size, var(--font-size-body-sm, 14px));
      font-weight: var(--pastis-field-weight, var(--font-weight-bold, 700));
      color: var(--text-secondary, #e6dfd2);
      background: var(--bg-primary, #110d0a);
      border: var(--border-width, 1px) solid var(--border-default, #3a322b);
      border-radius: var(--radius-md, 6px);
      color-scheme: var(--color-scheme, dark);
    }

    input[type='number'] { width: 4.5em; }

    input[type='number']:focus-visible, input[type='date']:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    input:disabled { opacity: 0.4; cursor: not-allowed; }

    .helper {
      margin: 0;
      font-size: var(--font-size-micro, 11px);
      line-height: var(--line-height-caption, 1.4);
      color: var(--text-tertiary, #a39b90);
    }

    /* 44 px targets on touch screens */
    @media (pointer: coarse) {
      .choice span, input[type='number'], input[type='date'] {
        min-height: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
      }
    }

    @media (forced-colors: active) {
      .choice input:checked + span { background: Highlight; color: HighlightText; border-color: Highlight; }
    }
  `;
	constructor() {
		super(), this.value = null, this.disabled = !1, this._id = `pastis-recurrence-${++_t}`;
	}
	_labels() {
		return Array.isArray(this.weekdayLabels) && this.weekdayLabels.length === 7 ? this.weekdayLabels : [
			"Mon",
			"Tue",
			"Wed",
			"Thu",
			"Fri",
			"Sat",
			"Sun"
		];
	}
	_choice({ type: e, name: t, checked: r, label: i, onChange: a, value: o = "" }) {
		return n`
      <label class="choice">
        <input
          type=${e}
          name=${t}
          .value=${o}
          .checked=${r}
          ?disabled=${this.disabled}
          @change=${a}
        /><span>${i}</span>
      </label>
    `;
	}
	render() {
		let e = this._id, t = q(this.value), i = t?.freq ?? "", a = t ? yt[t.freq] : null, o = this._labels();
		return n`
      <div class="picker">
        <!-- aria-label on each fieldset: Chrome would name it by the uppercased legend -->
        <fieldset part="group" aria-label=${this.label || "Repeat"}>
          <legend>${this.label || "Repeat"}</legend>
          ${vt.map(([t, n]) => this._choice({
			type: "radio",
			name: `${e}-freq`,
			value: t,
			checked: i === t,
			label: n,
			onChange: () => this._setFreq(t)
		}))}
        </fieldset>
        ${t ? n`
          <div class="every">
            <label for="${e}-interval">Every</label>
            <input
              id="${e}-interval"
              type="number"
              min="1"
              max="${K}"
              inputmode="numeric"
              .value=${String(t.interval)}
              aria-describedby="${e}-unit"
              ?disabled=${this.disabled}
              @change=${this._onInterval}
            />
            <span id="${e}-unit">${t.interval === 1 ? a[0] : a[1]}</span>
          </div>
          <fieldset part="group" aria-label="Next one counts from">
            <legend>Next one counts from</legend>
            ${this._choice({
			type: "radio",
			name: `${e}-mode`,
			value: "schedule",
			checked: t.mode === "schedule",
			label: "The schedule",
			onChange: () => this._update({ mode: "schedule" })
		})}
            ${this._choice({
			type: "radio",
			name: `${e}-mode`,
			value: "completion",
			checked: t.mode === "completion",
			label: "Completion",
			onChange: () => this._update({ mode: "completion" })
		})}
          </fieldset>
          ${t.freq === "weekly" && t.mode === "schedule" ? n`
            <fieldset part="group" aria-label="On">
              <legend>On</legend>
              ${bt.map((n, r) => this._choice({
			type: "checkbox",
			name: `${e}-day`,
			value: n,
			checked: t.byDay.includes(n),
			label: o[r],
			onChange: (e) => this._toggleDay(n, e.target.checked)
		}))}
            </fieldset>
          ` : r}
          <fieldset part="group" aria-label="Ends">
            <legend>Ends</legend>
            ${this._choice({
			type: "radio",
			name: `${e}-end`,
			value: "never",
			checked: t.until === null,
			label: "Never",
			onChange: () => this._update({ until: null })
		})}
            ${this._choice({
			type: "radio",
			name: `${e}-end`,
			value: "on",
			checked: t.until !== null,
			label: "On a date",
			onChange: () => this._endOn()
		})}
            ${t.until === null ? r : n`
              <input
                type="date"
                aria-label="End date"
                .value=${t.until}
                ?disabled=${this.disabled}
                @change=${this._onUntil}
              />
            `}
          </fieldset>
        ` : r}
        ${this.helper ? n`<p class="helper">${this.helper}</p>` : r}
      </div>
    `;
	}
	_emit(e) {
		this.value = e, this.dispatchEvent(new CustomEvent("pastis-change", {
			detail: { value: e },
			bubbles: !0,
			composed: !0
		}));
	}
	_update(e) {
		let t = q(this.value);
		t && this._emit(q({
			...t,
			...e
		}));
	}
	_setFreq(e) {
		if (!e) {
			this._emit(null);
			return;
		}
		let t = q(this.value);
		this._emit(q({
			interval: 1,
			byDay: [],
			mode: "schedule",
			until: null,
			...t,
			freq: e,
			...e === "weekly" ? {} : { byDay: [] }
		}));
	}
	_onInterval(e) {
		let t = Math.min(K, Math.max(1, Math.trunc(Number(e.target.value)) || 1));
		e.target.value = String(t), this._update({ interval: t });
	}
	_toggleDay(e, t) {
		let n = q(this.value);
		if (!n) return;
		let r = t ? [...n.byDay, e] : n.byDay.filter((t) => t !== e);
		this._update({ byDay: r });
	}
	_endOn() {
		let e = /* @__PURE__ */ new Date();
		e.setDate(e.getDate() + 28);
		let t = `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
		this._update({ until: t });
	}
	_onUntil(e) {
		if (!e.target.value) {
			e.target.value = q(this.value)?.until ?? "";
			return;
		}
		this._update({ until: e.target.value });
	}
};
customElements.define("pastis-recurrence-picker", xt);
//#endregion
//#region src/components/sortable/announcer.js
var J = null;
function St() {
	return J?.isConnected ? J : (J = document.createElement("div"), J.setAttribute("aria-live", "polite"), J.setAttribute("aria-atomic", "true"), J.dataset.pastisAnnouncer = "", Object.assign(J.style, {
		position: "absolute",
		width: "1px",
		height: "1px",
		padding: "0",
		margin: "-1px",
		overflow: "hidden",
		clip: "rect(0, 0, 0, 0)",
		whiteSpace: "nowrap",
		border: "0"
	}), document.body.append(J), J);
}
function Y(e) {
	let t = St();
	t.textContent = "", setTimeout(() => {
		t.textContent = e;
	}, 50);
}
function X(e) {
	return e.getAttribute("data-sortable-label") || e.getAttribute("aria-label") || e.taskTitle || e.textContent.trim().replace(/\s+/g, " ") || "Item";
}
//#endregion
//#region src/components/sortable/pastis-sortable.js
var Ct = 6, wt = class extends e {
	static properties = { disabled: {
		type: Boolean,
		reflect: !0
	} };
	static styles = t`
    :host { display: block; position: relative; }
    :host([hidden]) { display: none; }

    ::slotted([data-dragging]) {
      position: relative;
      z-index: 1;
      opacity: 0.9;
      box-shadow: var(--shadow-md, 0 4px 12px rgba(0, 0, 0, 0.35));
      background: var(--bg-elevated, #251f1a);
    }

    ::slotted([data-picked]) {
      outline: 2px solid var(--action-primary, #fcba28);
      outline-offset: -2px;
    }

    .indicator {
      position: absolute;
      inset-inline: 0;
      height: 2px;
      margin-top: -1px;
      background: var(--action-primary, #fcba28);
      pointer-events: none;
    }

    .indicator[hidden] { display: none; }

  `;
	constructor() {
		super(), this.disabled = !1, this._press = null, this._picked = null, this._onPointerDown = this._onPointerDown.bind(this), this._onPointerMove = this._onPointerMove.bind(this), this._onPointerUp = this._onPointerUp.bind(this), this._onClick = this._onClick.bind(this), this._onKeydown = this._onKeydown.bind(this);
	}
	connectedCallback() {
		super.connectedCallback(), this.addEventListener("pointerdown", this._onPointerDown), this.addEventListener("click", this._onClick), this.addEventListener("keydown", this._onKeydown);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.removeEventListener("pointerdown", this._onPointerDown), this.removeEventListener("click", this._onClick), this.removeEventListener("keydown", this._onKeydown), this._endPress();
	}
	render() {
		return n`
      <slot></slot>
      <div class="indicator" part="indicator" aria-hidden="true" hidden></div>
    `;
	}
	_items() {
		return [...this.children].filter((e) => !e.hidden);
	}
	_childOfHandle(e) {
		let t = e.composedPath(), n = t.findIndex((e) => e instanceof Element && (e.hasAttribute("data-sortable-handle") || (e.getAttribute("part") ?? "").split(/\s+/).includes("handle")));
		return n === -1 || t[n].disabled ? null : t.slice(n).find((e) => e instanceof Element && e.parentElement === this) ?? null;
	}
	_move(e, t) {
		let n = this._items();
		e === t || e < 0 || t < 0 || t >= n.length || (this.dispatchEvent(new CustomEvent("pastis-reorder", {
			detail: {
				from: e,
				to: t
			},
			bubbles: !0,
			composed: !0
		})), Y(`${X(n[e])}, ${t + 1} of ${n.length}`));
	}
	_setPicked(e, { announced: t = !0 } = {}) {
		let n = this._picked;
		n?.removeAttribute("data-picked"), this._picked = e, e?.setAttribute("data-picked", ""), t && (e ? Y(`${X(e)} picked up. Choose its place with another handle, or press Escape.`) : n && Y(`${X(n)} put back`));
	}
	_onClick(e) {
		if (this.disabled) return;
		let t = this._childOfHandle(e);
		if (!t) return;
		if (this._suppressClick) {
			this._suppressClick = !1;
			return;
		}
		if (!this._picked) {
			this._setPicked(t);
			return;
		}
		let n = this._items(), r = n.indexOf(this._picked), i = n.indexOf(t);
		this._setPicked(null, { announced: r === i }), r !== i && this._move(r, i);
	}
	_onKeydown(e) {
		if (this.disabled) return;
		if (e.key === "Escape" && this._picked) {
			this._setPicked(null);
			return;
		}
		if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
		let t = this._childOfHandle(e);
		if (!t) return;
		e.preventDefault();
		let n = e.composedPath()[0], r = this._items().indexOf(t);
		this._move(r, r + (e.key === "ArrowUp" ? -1 : 1)), requestAnimationFrame(() => {
			n instanceof HTMLElement && n.isConnected && !n.matches(":focus") && n.focus();
		});
	}
	_onPointerDown(e) {
		if (this.disabled || e.button !== 0 || this._press) return;
		let t = this._childOfHandle(e);
		t && (this._press = {
			child: t,
			pointerId: e.pointerId,
			startY: e.clientY,
			dragging: !1,
			to: null
		}, this.addEventListener("pointermove", this._onPointerMove), this.addEventListener("pointerup", this._onPointerUp), this.addEventListener("pointercancel", this._onPointerUp));
	}
	_onPointerMove(e) {
		let t = this._press;
		if (!t || e.pointerId !== t.pointerId) return;
		let n = e.clientY - t.startY;
		if (!t.dragging) {
			if (Math.abs(n) < Ct) return;
			t.dragging = !0;
			try {
				this.setPointerCapture(t.pointerId);
			} catch {}
			this._setPicked(null, { announced: !1 }), t.child.setAttribute("data-dragging", "");
		}
		e.preventDefault(), t.child.style.transform = `translateY(${n}px)`, t.to = this._dropIndex(e.clientY, t.child), this._showIndicator(t.to, t.child);
	}
	_onPointerUp(e) {
		let t = this._press;
		if (!t || e.pointerId !== t.pointerId) return;
		let { child: n, dragging: r, to: i } = t;
		this._endPress(), r && (this._suppressClick = !0, setTimeout(() => {
			this._suppressClick = !1;
		}, 0), !(e.type === "pointercancel" || i === null) && this._move(this._items().indexOf(n), i));
	}
	_endPress() {
		let e = this._press;
		if (e) {
			this._press = null, e.child.removeAttribute("data-dragging"), e.child.style.transform = "", this.shadowRoot?.querySelector(".indicator")?.setAttribute("hidden", ""), this.removeEventListener("pointermove", this._onPointerMove), this.removeEventListener("pointerup", this._onPointerUp), this.removeEventListener("pointercancel", this._onPointerUp);
			try {
				this.hasPointerCapture(e.pointerId) && this.releasePointerCapture(e.pointerId);
			} catch {}
		}
	}
	_dropIndex(e, t) {
		let n = this._items().filter((e) => e !== t), r = 0;
		for (let t of n) {
			let n = t.getBoundingClientRect();
			e > n.top + n.height / 2 && r++;
		}
		return r;
	}
	_showIndicator(e, t) {
		let n = this.shadowRoot?.querySelector(".indicator");
		if (!n) return;
		let r = this._items().filter((e) => e !== t), i = this.getBoundingClientRect(), a = e < r.length ? r[e].getBoundingClientRect().top : r.at(-1)?.getBoundingClientRect().bottom ?? i.top;
		n.style.top = `${a - i.top}px`, n.removeAttribute("hidden");
	}
};
customElements.define("pastis-sortable", wt);
//#endregion
//#region src/components/editor/pastis-editor.js
var Tt = class extends e {
	static properties = {
		label: { type: String },
		helper: { type: String },
		error: { type: String },
		disabled: {
			type: Boolean,
			reflect: !0
		},
		fill: {
			type: Boolean,
			reflect: !0
		}
	};
	static styles = t`
    :host { display: block; }
    :host([hidden]) { display: none; }

    .field {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm, 8px);
      font-family: var(--pastis-control-font, var(--font-family-mono, monospace));
    }

    .label {
      font-size: var(--font-size-micro, 11px);
      font-weight: var(--pastis-label-weight, var(--font-weight-bold, 700));
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      text-transform: var(--pastis-label-case, uppercase);
      color: var(--text-primary, #f4eee3);
    }

    .frame {
      display: flex;
      flex-direction: column;
      border: var(--border-width, 1px) solid var(--border-default, #3a322b);
      border-radius: var(--radius-md, 6px);
      background: var(--bg-primary, #110d0a);
      transition: border-color var(--transition-fast, 120ms ease);
    }

    .frame:hover { border-color: var(--text-tertiary, #a39b90); }

    .frame:focus-within { border-color: var(--border-focus, #fcba28); }
    /* The outer ring only for keyboard focus (focus-modality.js): a click shows the border. */
    :host([focus-keyboard]) .frame:focus-within {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: 2px;
    }

    .has-error .frame { border-color: var(--text-error, #f45f6b); }

    :host([disabled]) .frame { opacity: 0.4; }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-xs, 4px);
      padding: var(--space-xs, 4px);
      border-bottom: var(--border-width, 1px) solid var(--border-subtle, #2a241f);
    }

    .toolbar:not(.filled) { display: none; }

    :host([fill]) { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; }
    :host([fill]) .field { flex: 1 1 auto; min-height: 0; }
    :host([fill]) .frame { flex: 1 1 auto; min-height: 0; }
    :host([fill]) .content { flex: 1 1 auto; }

    .content {
      display: flex;
      flex-direction: column;
      padding: var(--space-sm, 8px) calc(var(--space-sm, 8px) * 1.5);
      min-height: calc(var(--space-2xl, 48px) * 3);
      cursor: text;
    }

    .helper-text, .error-text {
      margin: 0;
      font-size: var(--font-size-micro, 11px);
      line-height: var(--line-height-caption, 1.4);
    }

    .helper-text { color: var(--text-tertiary, #a39b90); }
    .error-text { color: var(--text-error, #f45f6b); }
  `;
	constructor() {
		super(), l(this), this.disabled = !1, this.fill = !1, this._toolbarFilled = !1;
	}
	render() {
		let e = !!this.error;
		return n`
      <div class="field ${e ? "has-error" : ""}">
        ${this.label ? n`<span class="label">${this.label}</span>` : r}
        <div class="frame" part="frame">
          <div class="toolbar ${this._toolbarFilled ? "filled" : ""}" part="toolbar">
            <slot name="toolbar" @slotchange=${this._onToolbarChange}></slot>
          </div>
          <div class="content" @click=${this._focusEditor}><slot @slotchange=${this._applyDisabled}></slot></div>
        </div>
        ${e ? n`<p class="error-text" role="alert">${this.error}</p>` : this.helper ? n`<p class="helper-text">${this.helper}</p>` : r}
      </div>
    `;
	}
	updated(e) {
		e.has("disabled") && this._applyDisabled();
	}
	_applyDisabled() {
		for (let e of this.children) e.inert = this.disabled;
	}
	_focusEditor(e) {
		if (this.disabled) return;
		let t = this.querySelector("[contenteditable=\"true\"]");
		t && !t.contains(e.target) && t.focus();
	}
	_onToolbarChange(e) {
		let t = e.target.assignedElements().length > 0;
		t !== this._toolbarFilled && (this._toolbarFilled = t, this.requestUpdate());
	}
};
customElements.define("pastis-editor", Tt);
//#endregion
//#region src/components/kanban/pastis-kanban-column.js
var Et = class extends e {
	static properties = {
		value: {
			type: String,
			reflect: !0
		},
		label: { type: String },
		dropTarget: {
			type: Boolean,
			reflect: !0,
			attribute: "drop-target"
		},
		over: {
			type: Boolean,
			reflect: !0
		},
		_count: { state: !0 }
	};
	static styles = t`
    :host {
      display: flex;
      flex-direction: column;
      min-width: 0;
      border: var(--border-width, 1px) solid var(--border-subtle, #2a241f);
      border-radius: var(--radius-lg, 10px);
      background: var(--bg-secondary, #16110d);
      transition: border-color var(--transition-fast, 120ms ease);
    }
    :host([hidden]) { display: none; }
    :host([over]) { border-color: var(--action-primary, #fcba28); }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-sm, 8px);
      min-height: calc(var(--space-2xl, 48px) - var(--space-xs, 4px));
      padding: 0 var(--space-sm, 8px) 0 var(--space-md, 16px);
      font-family: var(--pastis-control-font, var(--font-family-mono, monospace));
    }

    h3 {
      margin: 0;
      font-size: var(--font-size-micro, 11px);
      font-weight: var(--pastis-label-weight, var(--font-weight-bold, 700));
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      text-transform: var(--pastis-label-case, uppercase);
      color: var(--text-primary, #f4eee3);
    }

    .count {
      color: var(--text-tertiary, #a39b90);
      font-size: var(--font-size-caption, 12px);
    }

    .move {
      margin: 0;
      min-height: var(--space-xl, 32px);
      padding: 0 var(--space-sm, 8px);
      border: var(--border-width, 1px) solid var(--action-primary, #fcba28);
      border-radius: var(--radius-full, 9999px);
      background: none;
      color: var(--text-primary, #f4eee3);
      font: inherit;
      font-size: var(--font-size-caption, 12px);
      font-weight: var(--pastis-label-weight, var(--font-weight-bold, 700));
      cursor: pointer;
    }
    .move:focus-visible { outline: 2px solid var(--border-focus, #fcba28); outline-offset: 2px; }

    @media (pointer: coarse) {
      .move { min-height: calc(var(--space-2xl, 48px) - var(--space-xs, 4px)); }
    }

    .cards {
      display: flex;
      flex-direction: column;
      gap: var(--space-xs, 4px);
      flex: 1;
      min-height: var(--space-2xl, 48px);
      padding: 0 var(--space-xs, 4px) var(--space-xs, 4px);
    }
  `;
	constructor() {
		super(), this.dropTarget = !1, this.over = !1, this._count = 0;
	}
	render() {
		let e = this.label || this.value || "";
		return n`
      <div class="header" part="header">
        <h3>${e} <span class="count" aria-hidden="true">${this._count}</span></h3>
        ${this.dropTarget ? n`
          <button class="move" type="button" aria-label="Move here: ${e}" @click=${this._moveHere}>Move here</button>
        ` : r}
      </div>
      <div class="cards" part="cards" role="list" aria-label="${e}, ${this._count} ${this._count === 1 ? "item" : "items"}">
        <slot @slotchange=${this._onSlotChange}></slot>
      </div>
    `;
	}
	_onSlotChange(e) {
		this._count = e.target.assignedElements().length;
	}
	_moveHere() {
		this.dispatchEvent(new CustomEvent("pastis-kanban-move-here", {
			bubbles: !0,
			composed: !0
		}));
	}
};
customElements.define("pastis-kanban-column", Et);
//#endregion
//#region src/components/kanban/pastis-kanban-board.js
var Dt = 6, Z = class extends e {
	static properties = { disabled: {
		type: Boolean,
		reflect: !0
	} };
	static styles = t`
    :host { display: block; position: relative; }
    :host([hidden]) { display: none; }

    .columns {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: minmax(16rem, 1fr);
      gap: var(--space-sm, 8px);
      overflow-x: auto;
      padding-bottom: var(--space-xs, 4px);
      scroll-snap-type: x proximity;
    }

    ::slotted(pastis-kanban-column) { scroll-snap-align: start; }

    ::slotted([data-dragging]) { opacity: 0.4; }

    .indicator {
      position: absolute;
      height: 2px;
      margin-top: -1px;
      background: var(--action-primary, #fcba28);
      pointer-events: none;
    }
    .indicator[hidden] { display: none; }
  `;
	constructor() {
		super(), this.disabled = !1, this._press = null, this._picked = null, this._onPointerDown = this._onPointerDown.bind(this), this._onPointerMove = this._onPointerMove.bind(this), this._onPointerUp = this._onPointerUp.bind(this), this._onClick = this._onClick.bind(this), this._onKeydown = this._onKeydown.bind(this), this._onMoveHere = this._onMoveHere.bind(this);
	}
	connectedCallback() {
		super.connectedCallback(), this.addEventListener("pointerdown", this._onPointerDown), this.addEventListener("click", this._onClick), this.addEventListener("keydown", this._onKeydown), this.addEventListener("pastis-kanban-move-here", this._onMoveHere);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.removeEventListener("pointerdown", this._onPointerDown), this.removeEventListener("click", this._onClick), this.removeEventListener("keydown", this._onKeydown), this.removeEventListener("pastis-kanban-move-here", this._onMoveHere), this._endPress();
	}
	render() {
		return n`
      <div class="columns"><slot></slot></div>
      <div class="indicator" part="indicator" aria-hidden="true" hidden></div>
    `;
	}
	_columns() {
		return [...this.children].filter((e) => e.localName === "pastis-kanban-column" && !e.hidden);
	}
	_cards(e) {
		return [...e.children].filter((e) => !e.hidden);
	}
	_cardOfHandle(e) {
		let t = e.composedPath(), n = t.findIndex((e) => e instanceof Element && (e.hasAttribute("data-sortable-handle") || (e.getAttribute("part") ?? "").split(/\s+/).includes("handle")));
		if (n === -1 || t[n].disabled) return null;
		let r = t.slice(n), i = r.find((e) => e instanceof Element && e.localName === "pastis-kanban-column" && e.parentElement === this);
		if (!i) return null;
		let a = r.find((e) => e instanceof Element && e.parentElement === i);
		return a ? {
			card: a,
			column: i
		} : null;
	}
	_where(e, t) {
		return {
			column: t.value,
			index: this._cards(t).indexOf(e)
		};
	}
	_move(e, t) {
		if (e.column === t.column && e.index === t.index) return;
		let n = this._columns().find((t) => t.value === e.column), r = this._columns().find((e) => e.value === t.column), i = n ? this._cards(n)[e.index] : null;
		if (this.dispatchEvent(new CustomEvent("pastis-kanban-move", {
			detail: {
				from: e,
				to: t
			},
			bubbles: !0,
			composed: !0
		})), i && r) {
			let e = this._cards(r).length + (n === r ? 0 : 1);
			Y(`${X(i)}, ${r.label || r.value}, ${t.index + 1} of ${e}`);
		}
	}
	_setPicked(e) {
		this._picked && this._picked.card.removeAttribute("data-picked"), e && Y(`${X(e.card)} picked up. Choose its place with another handle or a column's Move here, or press Escape.`), this._picked = e, e && e.card.setAttribute("data-picked", "");
		for (let t of this._columns()) t.dropTarget = !!e && t !== e.column;
	}
	_onClick(e) {
		if (this.disabled) return;
		let t = this._cardOfHandle(e);
		if (!t) return;
		if (this._suppressClick) {
			this._suppressClick = !1;
			return;
		}
		if (!this._picked) {
			this._setPicked(t);
			return;
		}
		let n = this._picked;
		if (this._setPicked(null), n.card === t.card) return;
		let r = this._where(n.card, n.column), i = this._where(t.card, t.column);
		this._move(r, i);
	}
	_onMoveHere(e) {
		if (this.disabled || !this._picked) return;
		let t = e.composedPath().find((e) => e instanceof Element && e.localName === "pastis-kanban-column");
		if (!t) return;
		let n = this._picked;
		this._setPicked(null), this._move(this._where(n.card, n.column), {
			column: t.value,
			index: this._cards(t).length
		});
	}
	_onKeydown(e) {
		if (this.disabled) return;
		if (e.key === "Escape" && this._picked) {
			this._setPicked(null);
			return;
		}
		if (![
			"ArrowUp",
			"ArrowDown",
			"ArrowLeft",
			"ArrowRight"
		].includes(e.key)) return;
		let t = this._cardOfHandle(e);
		if (!t) return;
		e.preventDefault();
		let n = this._where(t.card, t.column);
		if (e.key === "ArrowUp" || e.key === "ArrowDown") {
			let r = n.index + (e.key === "ArrowUp" ? -1 : 1);
			if (r < 0 || r >= this._cards(t.column).length) return;
			this._move(n, {
				column: n.column,
				index: r
			});
			return;
		}
		let r = this._columns(), i = r[r.indexOf(t.column) + (e.key === "ArrowLeft" ? -1 : 1)];
		i && this._move(n, {
			column: i.value,
			index: this._cards(i).length
		});
	}
	_onPointerDown(e) {
		if (this.disabled || e.button !== 0 || this._press) return;
		let t = this._cardOfHandle(e);
		t && (this._press = {
			...t,
			pointerId: e.pointerId,
			startX: e.clientX,
			startY: e.clientY,
			dragging: !1,
			to: null
		}, this.addEventListener("pointermove", this._onPointerMove), this.addEventListener("pointerup", this._onPointerUp), this.addEventListener("pointercancel", this._onPointerUp));
	}
	_onPointerMove(e) {
		let t = this._press;
		if (!t || e.pointerId !== t.pointerId) return;
		if (!t.dragging) {
			if (Math.hypot(e.clientX - t.startX, e.clientY - t.startY) < Dt) return;
			t.dragging = !0;
			try {
				this.setPointerCapture(t.pointerId);
			} catch {}
			this._setPicked(null), t.card.setAttribute("data-dragging", "");
		}
		e.preventDefault();
		let n = this._columnAt(e.clientX);
		for (let e of this._columns()) e.over = e === n;
		if (!n) {
			t.to = null, this.shadowRoot?.querySelector(".indicator")?.setAttribute("hidden", "");
			return;
		}
		let r = this._dropIndex(n, e.clientY, t.card);
		t.to = {
			column: n.value,
			index: r
		}, this._showIndicator(n, r, t.card);
	}
	_onPointerUp(e) {
		let t = this._press;
		if (!t || e.pointerId !== t.pointerId) return;
		let { card: n, column: r, dragging: i, to: a } = t;
		this._endPress(), i && (this._suppressClick = !0, setTimeout(() => {
			this._suppressClick = !1;
		}, 0), !(e.type === "pointercancel" || !a) && this._move(this._where(n, r), a));
	}
	_endPress() {
		let e = this._press;
		if (e) {
			this._press = null, e.card.removeAttribute("data-dragging");
			for (let e of this._columns()) e.over = !1;
			this.shadowRoot?.querySelector(".indicator")?.setAttribute("hidden", ""), this.removeEventListener("pointermove", this._onPointerMove), this.removeEventListener("pointerup", this._onPointerUp), this.removeEventListener("pointercancel", this._onPointerUp);
			try {
				this.hasPointerCapture(e.pointerId) && this.releasePointerCapture(e.pointerId);
			} catch {}
		}
	}
	_columnAt(e) {
		return this._columns().find((t) => {
			let n = t.getBoundingClientRect();
			return e >= n.left && e <= n.right;
		}) ?? null;
	}
	_dropIndex(e, t, n) {
		let r = 0;
		for (let i of this._cards(e)) {
			if (i === n) continue;
			let e = i.getBoundingClientRect();
			t > e.top + e.height / 2 && r++;
		}
		return r;
	}
	_showIndicator(e, t, n) {
		let r = this.shadowRoot?.querySelector(".indicator");
		if (!r) return;
		let i = this._cards(e).filter((e) => e !== n), a = this.getBoundingClientRect(), o = e.getBoundingClientRect(), s = t < i.length ? i[t].getBoundingClientRect().top : i.at(-1)?.getBoundingClientRect().bottom ?? o.top + o.height / 2;
		r.style.top = `${s - a.top}px`, r.style.left = `${o.left - a.left + 8}px`, r.style.width = `${o.width - 16}px`, r.removeAttribute("hidden");
	}
};
customElements.define("pastis-kanban-board", Z);
//#endregion
//#region src/components/select/pastis-select.js
var Ot = 0, kt = class extends e {
	static formAssociated = !0;
	static properties = {
		label: { type: String },
		value: { type: String },
		options: {
			type: Array,
			attribute: !1
		},
		required: {
			type: Boolean,
			reflect: !0
		},
		disabled: {
			type: Boolean,
			reflect: !0
		},
		helper: { type: String },
		error: { type: String },
		name: {
			type: String,
			reflect: !0
		},
		ariaLabel: {
			type: String,
			attribute: "aria-label"
		},
		_formDisabled: { state: !0 }
	};
	static styles = t`
    :host { display: block; }
    :host([hidden]) { display: none; }

    .field { display: flex; flex-direction: column; gap: var(--space-xs, 6px); }

    label {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: var(--font-size-caption, 11px);
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
    }

    .wrap { position: relative; display: flex; align-items: center; }

    select {
      appearance: none;
      width: 100%;
      min-height: 44px;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: var(--pastis-field-font-size, var(--font-size-body-sm, 14px));
      font-weight: var(--pastis-field-weight, 700);
      color: var(--text-secondary, #fff);
      background: var(--bg-primary, #0d0d0d);
      border: var(--border-width, 1px) solid var(--pastis-field-border, var(--border-subtle, #383c44));
      border-radius: var(--radius-md, 6px);
      padding: var(--space-sm, 8px) 40px var(--space-sm, 8px) var(--space-md, 12px);
      margin: 0;
      cursor: pointer;
      transition: border-color 120ms ease;
    }

    select:hover { border-color: var(--text-tertiary, #909498); }

    select:focus-visible {
      outline: none;
      border-color: var(--border-focus, #fcba28);
      box-shadow: var(--pastis-offset-shadow, 4px 4px 0) var(--border-focus, #fcba28);
    }

    select:disabled { opacity: 0.3; cursor: not-allowed; }

    .has-error select { border-color: var(--status-error, #f0505e); }

    pastis-icon {
      position: absolute;
      right: var(--space-md, 12px);
      color: var(--text-tertiary, #909498);
      pointer-events: none;
    }

    .helper, .error {
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: var(--font-size-caption, 11px);
      margin: 0;
    }
    .helper { color: var(--text-tertiary, #909498); }
    .error { color: var(--text-error, var(--status-error, #f0505e)); }
  `;
	constructor() {
		super(), this.label = "", this.value = "", this.options = [], this.required = !1, this.disabled = !1, this._formDisabled = !1, this._id = `pastis-select-${++Ot}`, this._internals = this.attachInternals();
	}
	get form() {
		return this._internals.form;
	}
	get validity() {
		return this._internals.validity;
	}
	get validationMessage() {
		return this._internals.validationMessage;
	}
	checkValidity() {
		return this._internals.checkValidity();
	}
	reportValidity() {
		return this._internals.reportValidity();
	}
	formResetCallback() {
		this.value = this._defaultValue ?? "";
	}
	formDisabledCallback(e) {
		this._formDisabled = e;
	}
	formStateRestoreCallback(e) {
		typeof e == "string" && (this.value = e);
	}
	focus(e) {
		this.shadowRoot?.querySelector("select")?.focus(e);
	}
	willUpdate(e) {
		this.hasUpdated || (this._defaultValue = this.value), e.has("disabled") && this.toggleAttribute("disabled", this.disabled);
	}
	updated() {
		let e = this.shadowRoot.querySelector("select");
		e.value !== (this.value ?? "") && (e.value = this.value ?? ""), this._internals.setFormValue(this.value ?? "", this.value ?? ""), e.validity.valid || e.disabled ? this._internals.setValidity({}) : this._internals.setValidity(e.validity, e.validationMessage || "Choose an option", e);
	}
	render() {
		let e = this.error ? `${this._id}-error` : this.helper ? `${this._id}-helper` : null;
		return n`
      <div class="field ${this.error ? "has-error" : ""}">
        ${this.label ? n`<label for=${this._id}>${this.label}</label>` : ""}
        <div class="wrap">
          <select
            id=${this._id}
            part="select"
            name=${this.name || r}
            ?required=${this.required}
            ?disabled=${this.disabled || this._formDisabled}
            aria-label=${this.label || this.ariaLabel || r}
            aria-invalid=${this.error ? "true" : r}
            aria-describedby=${e ?? r}
            @change=${this._onChange}
          >
            ${this.options.map((e) => n`
              <option
                value=${e.value}
                ?disabled=${e.disabled}
                ?selected=${e.value === this.value}
              >${e.label}</option>
            `)}
          </select>
          <pastis-icon name="chevron-down" size="sm" aria-hidden="true"></pastis-icon>
        </div>
        ${this.error ? n`<p class="error" id="${this._id}-error" role="alert">${this.error}</p>` : this.helper ? n`<p class="helper" id="${this._id}-helper">${this.helper}</p>` : ""}
      </div>
    `;
	}
	_onChange(e) {
		this.value = e.target.value, this.dispatchEvent(new CustomEvent("pastis-change", {
			detail: { value: this.value },
			bubbles: !0,
			composed: !0
		}));
	}
};
customElements.define("pastis-select", kt);
//#endregion
//#region src/components/segmented-control/pastis-segmented-control.js
var At = class extends e {
	static properties = {
		label: { type: String },
		labelHidden: {
			type: Boolean,
			attribute: "label-hidden",
			reflect: !0
		},
		value: { type: String },
		options: {
			type: Array,
			attribute: !1
		},
		disabled: {
			type: Boolean,
			reflect: !0
		},
		size: {
			type: String,
			reflect: !0
		},
		fullWidth: {
			type: Boolean,
			attribute: "full-width",
			reflect: !0
		},
		variant: {
			type: String,
			reflect: !0
		}
	};
	static styles = t`
    :host { display: block; }
    :host([hidden]) { display: none; }

    .label {
      display: block;
      margin-bottom: var(--space-xs, 6px);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: var(--font-size-caption, 11px);
      font-weight: var(--pastis-label-weight, 700);
      text-transform: var(--pastis-label-case, uppercase);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      color: var(--text-primary, #f9f4da);
    }

    :host([label-hidden]) .label {
      position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
      overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
    }

    .group {
      display: inline-flex;
      flex-wrap: wrap;
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      border-radius: var(--radius-md, 6px);
      overflow: hidden;
      background: var(--bg-card, #1e1e1e);
    }

    button {
      min-height: 44px;
      min-width: 44px;
      padding: 0 var(--space-md, 16px);
      margin: 0;
      border: 0;
      border-inline-start: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      background: transparent;
      color: var(--text-secondary, #fff);
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      font-size: var(--font-size-body-sm, 14px);
      font-weight: var(--pastis-label-weight, 700);
      cursor: pointer;
      transition: background 120ms ease, color 120ms ease;
    }

    button:first-child { border-inline-start: 0; }
    button:hover { background: var(--bg-elevated, #383c44); }

    button[aria-checked="true"],
    button[aria-checked="true"]:hover {
      background: var(--action-primary, #fcba28);
      color: var(--action-primary-text, #0d0d0d);
    }

    button:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: -4px;
    }
    button[aria-checked="true"]:focus-visible { outline-color: var(--action-primary-text, #0d0d0d); }

    :host([disabled]) button { opacity: 0.3; cursor: not-allowed; }

    :host([full-width]) .group { display: flex; }
    :host([full-width]) button { flex: 1 1 0; min-width: 0; }

    :host([size="sm"]) button {
      min-height: 32px;
      min-width: 32px;
      padding: 0 var(--space-sm, 8px);
      font-size: var(--font-size-caption, 12px);
    }

    :host([variant="subtle"]) .group { background: transparent; }
    :host([variant="subtle"]) button {
      color: var(--text-secondary, #fff);
      font-weight: var(--font-weight-regular, 400);
    }
    :host([variant="subtle"]) button[aria-checked="true"],
    :host([variant="subtle"]) button[aria-checked="true"]:hover {
      background: var(--bg-elevated, #383c44);
      color: var(--text-primary, #f9f4da);
      font-weight: var(--font-weight-semibold, 600);
    }
    :host([variant="subtle"]) button[aria-checked="true"]:focus-visible {
      outline-color: var(--border-focus, #fcba28);
    }
  `;
	constructor() {
		super(), this.label = "", this.labelHidden = !1, this.value = "", this.options = [], this.disabled = !1, this.size = "md", this.fullWidth = !1, this.variant = "default";
	}
	focus(e) {
		let t = this._buttons();
		(t.find((e) => e.getAttribute("aria-checked") === "true") ?? t[0])?.focus(e);
	}
	_buttons() {
		return [...this.shadowRoot?.querySelectorAll("button") ?? []];
	}
	render() {
		let e = this.options.findIndex((e) => e.value === this.value), t = e === -1 ? 0 : e;
		return n`
      ${this.label ? n`<span class="label" id="label">${this.label}</span>` : ""}
      <div
        class="group"
        role="radiogroup"
        aria-labelledby=${this.label ? "label" : r}
        aria-disabled=${this.disabled ? "true" : r}
        @keydown=${this._onKeydown}
      >
        ${this.options.map((e, r) => n`
          <button
            type="button"
            role="radio"
            part="segment"
            aria-checked=${e.value === this.value ? "true" : "false"}
            tabindex=${r === t ? "0" : "-1"}
            ?disabled=${this.disabled}
            @click=${() => this._choose(r)}
          >${e.label}</button>
        `)}
      </div>
    `;
	}
	_choose(e, { focus: t = !1 } = {}) {
		let n = this.options[e];
		!n || this.disabled || (t && this._buttons()[e]?.focus(), n.value !== this.value && this.dispatchEvent(new CustomEvent("pastis-change", {
			detail: { value: n.value },
			bubbles: !0,
			composed: !0,
			cancelable: !0
		})) && (this.value = n.value));
	}
	_onKeydown(e) {
		let t = this._buttons(), n = t.indexOf(e.composedPath()[0]);
		if (n === -1) return;
		let r = t.length - 1, i = getComputedStyle(this).direction === "rtl", a = {
			ArrowRight: i ? n - 1 : n + 1,
			ArrowLeft: i ? n + 1 : n - 1,
			ArrowDown: n + 1,
			ArrowUp: n - 1,
			Home: 0,
			End: r
		}[e.key];
		a !== void 0 && (e.preventDefault(), this._choose((a + t.length) % t.length, { focus: !0 }));
	}
};
customElements.define("pastis-segmented-control", At);
//#endregion
//#region src/components/list-row/pastis-list-row.js
var jt = class extends e {
	static styles = t`
    :host {
      display: block;
      background: var(--bg-card, #1e1e1e);
      border: var(--border-width, 1px) solid var(--border-subtle, #383c44);
      border-radius: var(--radius-md, 6px);
      overflow: hidden;
    }
    :host([hidden]) { display: none; }
  `;
	render() {
		return n`<slot></slot>`;
	}
}, Mt = class extends e {
	static properties = {
		label: { type: String },
		href: { type: String },
		icon: { type: String },
		marker: { type: String },
		count: { type: Number },
		meta: { type: String },
		linkLabel: {
			type: String,
			attribute: "link-label"
		}
	};
	static styles = t`
    :host { display: block; }
    :host([hidden]) { display: none; }
    :host(:not(:last-child)) .row { border-bottom: var(--border-width, 1px) solid var(--border-subtle, #383c44); }

    .row {
      display: flex;
      align-items: center;
      gap: var(--space-sm, 8px);
      min-height: 44px;
      padding: var(--space-xs, 4px) var(--space-md, 16px);
      box-sizing: border-box;
      color: var(--text-primary, #f9f4da);
      text-decoration: none;
      font-family: var(--font-family-sans, system-ui, sans-serif);
      font-size: var(--font-size-body, 16px);
    }

    a.row:hover { background: var(--bg-elevated, #383c44); }
    a.row:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: -2px;
    }

    .lead { flex: none; display: inline-flex; width: 20px; justify-content: center; }
    pastis-icon { color: var(--text-accent, #fcba28); }
    .marker { font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace)); color: var(--text-secondary, #fff); }

    .text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    .label { overflow-wrap: anywhere; }
    .meta {
      font-size: var(--font-size-caption, 12px);
      color: var(--text-tertiary, #909498);
      overflow-wrap: anywhere;
    }

    .count {
      flex: none;
      font-family: var(--pastis-control-font, var(--font-family-mono, 'Fira Code', monospace));
      color: var(--text-tertiary, #909498);
    }

    .wrap { display: flex; align-items: center; }
    .wrap > .row { flex: 1; min-width: 0; }
    ::slotted([slot="trailing"]) { flex: none; margin-inline-end: var(--space-sm, 8px); }
  `;
	connectedCallback() {
		super.connectedCallback(), this.hasAttribute("role") || this.setAttribute("role", "listitem");
	}
	render() {
		let e = n`
      ${this.icon ? n`<span class="lead" aria-hidden="true"><pastis-icon name=${this.icon}></pastis-icon></span>` : this.marker ? n`<span class="lead marker" aria-hidden="true">${this.marker}</span>` : ""}
      <span class="text">
        <span class="label">${this.label}</span>
        ${this.meta ? n`<span class="meta">${this.meta}</span>` : ""}
      </span>
      ${this.count == null ? "" : n`<span class="count" aria-hidden=${this.linkLabel ? "true" : r}>${this.count}</span>`}
    `;
		return n`<div class="wrap">${this.href ? n`<a class="row" part="row" href=${this.href} aria-label=${this.linkLabel || r} @click=${this._onClick}>${e}</a>` : n`<div class="row" part="row">${e}</div>`}<slot name="trailing"></slot></div>`;
	}
	_onClick(e) {
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		let t = new CustomEvent("pastis-navigate", {
			detail: { href: this.href },
			bubbles: !0,
			composed: !0,
			cancelable: !0
		});
		this.dispatchEvent(t) || e.preventDefault();
	}
};
customElements.define("pastis-list-group", jt), customElements.define("pastis-list-row", Mt);
//#endregion
//#region src/components/app-layout/pastis-app-layout.js
var Nt = 380, Pt = .6, Ft = 16, It = 64, Lt = class extends e {
	static properties = {
		sidebarCollapsed: {
			type: Boolean,
			reflect: !0,
			attribute: "sidebar-collapsed"
		},
		detailOpen: {
			type: Boolean,
			reflect: !0,
			attribute: "detail-open"
		},
		detailWidth: {
			type: Number,
			attribute: "detail-width"
		},
		breakpoint: { type: Number },
		sidebarLabel: {
			type: String,
			attribute: "sidebar-label"
		},
		detailLabel: {
			type: String,
			attribute: "detail-label"
		},
		splitterLabel: {
			type: String,
			attribute: "splitter-label"
		},
		mode: {
			type: String,
			reflect: !0
		},
		_width: { state: !0 }
	};
	static styles = t`
    :host {
      display: block;
      box-sizing: border-box;
      height: var(--pastis-app-layout-height, 100dvh);
      color: var(--text-primary, #f4eee3);
    }
    :host([hidden]) { display: none; }
    :host([mode="narrow"]) { height: auto; }

    .layout {
      display: grid;
      grid-template-rows: minmax(0, 1fr);
      height: 100%;
      min-height: 0;
    }
    :host([mode="narrow"]) .layout { display: block; height: auto; }

    nav, main, aside {
      box-sizing: border-box;
      min-width: 0;
      min-height: 0;
      padding-block: env(safe-area-inset-top, 0px) env(safe-area-inset-bottom, 0px);
    }

    nav {
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding-inline-start: env(safe-area-inset-left, 0px);
      border-inline-end: var(--border-width, 1px) solid var(--border-subtle, #221c17);
      background: var(--bg-secondary, #16110d);
    }
    ::slotted([slot="sidebar"]) { flex: 1; min-height: 0; }

    main {
      overflow-y: auto;
      overscroll-behavior: contain;
    }
    main.first { padding-inline-start: env(safe-area-inset-left, 0px); }
    main.last { padding-inline-end: env(safe-area-inset-right, 0px); }
    :host([mode="narrow"]) main {
      overflow: visible;
      padding-block: 0;
      padding-inline: env(safe-area-inset-left, 0px) env(safe-area-inset-right, 0px);
    }

    aside {
      position: relative;
      display: flex;
      flex-direction: column;
      padding-inline-end: env(safe-area-inset-right, 0px);
      border-inline-start: var(--border-width, 1px) solid var(--border-subtle, #221c17);
    }
    .detail {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
    }

    /* The splitter: an 8 px strip on the detail pane's leading edge; a line shows on hover and focus */
    .splitter {
      position: absolute;
      inset-block: 0;
      inset-inline-start: calc(var(--border-width, 1px) * -1);
      z-index: 1;
      width: var(--space-sm, 8px);
      cursor: col-resize;
      touch-action: none;
    }
    .splitter::before {
      content: '';
      position: absolute;
      inset-block: 0;
      inset-inline-start: 0;
      width: calc(var(--border-width, 1px) * 2);
      background: transparent;
      transition: background var(--transition-fast, 120ms ease);
    }
    .splitter:hover::before,
    :host([data-dragging]) .splitter::before { background: var(--border-default, #3a322b); }
    .splitter:focus-visible { outline: none; }
    .splitter:focus-visible::before {
      width: calc(var(--border-width, 1px) * 3);
      background: var(--border-focus, #fcba28);
    }
    :host([data-dragging]) { cursor: col-resize; user-select: none; }

    @media (prefers-reduced-motion: reduce) {
      .splitter::before { transition: none; }
    }

    @media (forced-colors: active) {
      .splitter:focus-visible::before { background: Highlight; }
    }
  `;
	constructor() {
		super(), this.sidebarCollapsed = !1, this.detailOpen = !1, this.detailWidth = 420, this.breakpoint = 1024, this._width = 0, this._onMediaChange = this._onMediaChange.bind(this);
	}
	connectedCallback() {
		super.connectedCallback(), this._watchMedia(), this._resizeObserver = new ResizeObserver((e) => {
			this._width = e[0].contentRect.width;
		}), this._resizeObserver.observe(this);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._unwatchMedia(), this._resizeObserver?.disconnect(), this._resizeObserver = void 0;
	}
	willUpdate(e) {
		e.has("breakpoint") && this.hasUpdated && this._watchMedia();
	}
	get detailMaxWidth() {
		let e = this._width || window.innerWidth;
		return Math.max(380, Math.floor(e * Pt));
	}
	get detailEffectiveWidth() {
		return this._clamp(Number(this.detailWidth) || 380);
	}
	_clamp(e) {
		return Math.round(Math.min(Math.max(e, 380), this.detailMaxWidth));
	}
	_watchMedia() {
		this._unwatchMedia();
		let e = Number.isFinite(Number(this.breakpoint)) ? Number(this.breakpoint) : 1024;
		this._media = window.matchMedia(`(min-width: ${e}px)`), this._media.addEventListener("change", this._onMediaChange), this._setMode(this._media.matches ? "wide" : "narrow");
	}
	_unwatchMedia() {
		this._media?.removeEventListener("change", this._onMediaChange), this._media = void 0;
	}
	_onMediaChange(e) {
		this._setMode(e.matches ? "wide" : "narrow");
	}
	_setMode(e) {
		let t = this.mode;
		t !== e && (this.mode = e, t !== void 0 && this.dispatchEvent(new CustomEvent("pastis-layout-change", {
			detail: { mode: e },
			bubbles: !0,
			composed: !0
		})));
	}
	render() {
		if (this.mode !== "wide") return n`<div class="layout" part="layout"><main part="main"><slot></slot></main></div>`;
		let e = !this.sidebarCollapsed, t = this.detailOpen;
		return n`
      <div class="layout" part="layout" style="grid-template-columns: ${[
			e ? "var(--pastis-app-layout-sidebar-width, 260px)" : "",
			"minmax(0, 1fr)",
			t ? `${this.detailEffectiveWidth}px` : ""
		].filter(Boolean).join(" ")}">
        ${e ? n`
          <nav part="sidebar" aria-label=${this.sidebarLabel || "Sidebar"}><slot name="sidebar"></slot></nav>
        ` : r}
        <main part="main" class="${e ? "" : "first"} ${t ? "" : "last"}"><slot></slot></main>
        ${t ? n`
          <aside id="detail" part="detail" aria-label=${this.detailLabel || "Details"}>
            <div
              class="splitter"
              part="splitter"
              role="separator"
              tabindex="0"
              aria-orientation="vertical"
              aria-label=${this.splitterLabel || "Resize details"}
              aria-controls="detail"
              aria-valuenow=${this.detailEffectiveWidth}
              aria-valuemin=${380}
              aria-valuemax=${this.detailMaxWidth}
              @keydown=${this._onSplitterKeydown}
              @dblclick=${this._onSplitterDoubleClick}
              @pointerdown=${this._onPointerDown}
              @pointermove=${this._onPointerMove}
              @pointerup=${this._onPointerUp}
              @pointercancel=${this._onPointerUp}
              @lostpointercapture=${this._onPointerUp}
            ></div>
            <div class="detail"><slot name="detail"></slot></div>
          </aside>
        ` : r}
      </div>
    `;
	}
	_resize(e) {
		let t = this._clamp(e), n = t !== this.detailEffectiveWidth;
		return this.detailWidth = t, n;
	}
	_emitResize() {
		this.dispatchEvent(new CustomEvent("pastis-resize", {
			detail: { width: this.detailEffectiveWidth },
			bubbles: !0,
			composed: !0
		}));
	}
	_onSplitterKeydown(e) {
		let t = e.shiftKey ? It : Ft, n = this.detailEffectiveWidth, r;
		if (e.key === "ArrowLeft") r = n + t;
		else if (e.key === "ArrowRight") r = n - t;
		else if (e.key === "Home") r = 380;
		else if (e.key === "End") r = this.detailMaxWidth;
		else return;
		e.preventDefault(), this._resize(r) && this._emitResize();
	}
	_onSplitterDoubleClick() {
		let e = this.detailMaxWidth;
		this._resize(this.detailEffectiveWidth >= e ? 380 : e) && this._emitResize();
	}
	_onPointerDown(e) {
		if (e.button === 0) {
			e.preventDefault();
			try {
				e.currentTarget.setPointerCapture(e.pointerId);
			} catch {}
			this._drag = {
				x: e.clientX,
				width: this.detailEffectiveWidth
			}, this.toggleAttribute("data-dragging", !0);
		}
	}
	_onPointerMove(e) {
		this._drag && this._resize(this._drag.width + (this._drag.x - e.clientX));
	}
	_onPointerUp() {
		if (!this._drag) return;
		let e = this._drag.width;
		this._drag = void 0, this.removeAttribute("data-dragging"), this.detailEffectiveWidth !== e && this._emitResize();
	}
};
customElements.define("pastis-app-layout", Lt);
//#endregion
//#region src/components/sidebar/pastis-sidebar.js
var Rt = class extends e {
	static properties = {
		label: { type: String },
		_filled: { state: !0 }
	};
	static styles = t`
    :host {
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      height: 100%;
      min-height: 0;
      background: var(--bg-secondary, #16110d);
      color: var(--text-primary, #f4eee3);
      font-family: var(--font-family-body, sans-serif);
    }
    :host([hidden]) { display: none; }

    .header, .footer {
      flex: none;
      display: flex;
      flex-direction: column;
      gap: var(--space-sm, 8px);
      padding: var(--space-sm, 8px);
    }
    .header:not(.filled), .footer:not(.filled) { display: none; }
    .footer { border-top: var(--border-width, 1px) solid var(--border-subtle, #221c17); }

    .list {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
      display: flex;
      flex-direction: column;
      padding: var(--space-xs, 4px) var(--space-sm, 8px) var(--space-sm, 8px);
    }
  `;
	constructor() {
		super(), this._filled = {
			header: !1,
			footer: !1
		};
	}
	render() {
		return n`
      <div class="header ${this._filled.header ? "filled" : ""}" part="header">
        <slot name="header" @slotchange=${this._onSlotChange}></slot>
      </div>
      <div class="list" part="list" role="list" aria-label=${this.label || r}><slot></slot></div>
      <div class="footer ${this._filled.footer ? "filled" : ""}" part="footer">
        <slot name="footer" @slotchange=${this._onSlotChange}></slot>
      </div>
    `;
	}
	_onSlotChange(e) {
		let t = e.target;
		this._filled = {
			...this._filled,
			[t.name]: t.assignedNodes({ flatten: !0 }).length > 0
		};
	}
}, zt = class extends e {
	static properties = {
		label: { type: String },
		collapsed: {
			type: Boolean,
			reflect: !0
		}
	};
	static styles = t`
    :host { display: block; margin-block-start: var(--space-sm, 8px); }
    :host([hidden]) { display: none; }

    .head { display: flex; align-items: center; gap: var(--space-xs, 4px); }

    .heading {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: var(--space-xs, 4px);
      box-sizing: border-box;
      min-height: calc(var(--space-lg, 24px) + var(--space-xs, 4px));
      margin: 0;
      padding: 0 var(--space-sm, 8px);
      border: 0;
      border-radius: var(--radius-md, 6px);
      background: none;
      color: var(--text-tertiary, #a39b90);
      font-family: inherit;
      font-size: var(--font-size-caption, 12px);
      font-weight: var(--font-weight-semibold, 600);
      letter-spacing: var(--pastis-label-letter-spacing, var(--letter-spacing-wide, 0.05em));
      line-height: var(--line-height-caption, 1.4);
      text-align: start;
      text-transform: var(--pastis-label-case, uppercase);
      cursor: pointer;
    }
    .heading:hover { color: var(--text-primary, #f4eee3); }
    .heading:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: -2px;
    }

    .label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

    .chevron { flex: none; display: inline-flex; transition: transform var(--transition-fast, 120ms ease); }
    :host([collapsed]) .chevron { transform: rotate(-90deg); }

    .items { display: flex; flex-direction: column; }
    .items[hidden] { display: none; }

    ::slotted([slot="trailing"]) { flex: none; }

    @media (prefers-reduced-motion: reduce) {
      .chevron { transition: none; }
    }
  `;
	constructor() {
		super(), this.collapsed = !1;
	}
	connectedCallback() {
		super.connectedCallback(), this.hasAttribute("role") || this.setAttribute("role", "listitem");
	}
	render() {
		return n`
      <div class="head">
        <button
          class="heading"
          part="heading"
          type="button"
          aria-expanded=${this.collapsed ? "false" : "true"}
          aria-controls="items"
          @click=${this._onToggle}
        >
          <span class="chevron" aria-hidden="true"><pastis-icon name="chevron-down" size="sm"></pastis-icon></span>
          <span class="label">${this.label}</span>
        </button>
        <slot name="trailing"></slot>
      </div>
      <div id="items" class="items" part="items" role="list" aria-label=${this.label || r} ?hidden=${this.collapsed}>
        <slot></slot>
      </div>
    `;
	}
	_onToggle() {
		let e = !this.collapsed, t = new CustomEvent("pastis-toggle", {
			detail: { collapsed: e },
			bubbles: !0,
			composed: !0,
			cancelable: !0
		});
		this.dispatchEvent(t) && (this.collapsed = e);
	}
}, Bt = class extends e {
	static properties = {
		href: { type: String },
		icon: { type: String },
		marker: { type: String },
		label: { type: String },
		count: { type: Number },
		countLabel: {
			type: String,
			attribute: "count-label"
		},
		current: {
			type: Boolean,
			reflect: !0
		}
	};
	static styles = t`
    :host { display: block; }
    :host([hidden]) { display: none; }

    .wrap {
      display: flex;
      align-items: center;
      border-radius: var(--radius-md, 6px);
    }
    .wrap:hover { background: var(--bg-elevated, #2a231d); }
    :host([current]) .wrap { background: var(--bg-elevated, #2a231d); }

    a {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: var(--space-sm, 8px);
      box-sizing: border-box;
      min-height: var(--space-xl, 32px);
      padding: 0 var(--space-sm, 8px);
      border-radius: var(--radius-md, 6px);
      color: var(--text-secondary, #d8d0c4);
      font-family: inherit;
      font-size: var(--font-size-body-sm, 14px);
      line-height: var(--line-height-body-sm, 1.5);
      text-decoration: none;
      -webkit-tap-highlight-color: transparent;
    }
    a:not([href]) { cursor: pointer; }
    a:hover { color: var(--text-primary, #f4eee3); }
    :host([current]) a {
      color: var(--text-primary, #f4eee3);
      font-weight: var(--font-weight-semibold, 600);
    }
    a:focus-visible {
      outline: 2px solid var(--border-focus, #fcba28);
      outline-offset: -2px;
    }

    .lead { flex: none; display: inline-flex; width: var(--space-md, 16px); justify-content: center; }
    :host([current]) .lead { color: var(--text-accent, #fcba28); }
    .marker { font-family: var(--pastis-control-font, var(--font-family-mono, monospace)); }

    .label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

    .count {
      flex: none;
      font-family: var(--pastis-control-font, var(--font-family-mono, monospace));
      font-size: var(--font-size-caption, 12px);
      color: var(--text-tertiary, #a39b90);
    }

    ::slotted([slot="trailing"]) { flex: none; margin-inline-end: var(--space-xs, 4px); }
  `;
	constructor() {
		super(), this.current = !1;
	}
	connectedCallback() {
		super.connectedCallback(), this.hasAttribute("role") || this.setAttribute("role", "listitem");
	}
	willUpdate(e) {
		!this.href && (!this.hasUpdated || e.has("href")) && console.warn(`pastis-sidebar-item: "${this.label ?? ""}" has no href; it is rendered as role="link" with tabindex="0"`);
	}
	get _hasCount() {
		return this.count !== void 0 && this.count !== null && String(this.count) !== "" && Number(this.count) !== 0;
	}
	render() {
		let e = this._hasCount, t = this.icon ? n`<span class="lead" aria-hidden="true"><pastis-icon part="icon" name=${this.icon} size="sm"></pastis-icon></span>` : this.marker ? n`<span class="lead marker" aria-hidden="true">${this.marker}</span>` : r;
		return n`
      <div class="wrap">
        <a
          part="link"
          href=${this.href || r}
          role=${this.href ? r : "link"}
          tabindex=${this.href ? r : "0"}
          aria-current=${this.current ? "page" : r}
          aria-label=${e ? `${this.label ?? ""}, ${this.countLabel || this.count}` : r}
          @click=${this._onClick}
          @keydown=${this._onKeydown}
        >
          ${t}
          <span class="label" part="label">${this.label}</span>
          ${e ? n`<span class="count" part="count" aria-hidden="true">${this.count}</span>` : r}
        </a>
        <slot name="trailing"></slot>
      </div>
    `;
	}
	_onKeydown(e) {
		e.key !== "Enter" || this.href || (e.preventDefault(), e.currentTarget.click());
	}
	_onClick(e) {
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		let t = new CustomEvent("pastis-navigate", {
			detail: { href: this.href },
			bubbles: !0,
			composed: !0,
			cancelable: !0
		});
		this.dispatchEvent(t) || e.preventDefault();
	}
};
customElements.define("pastis-sidebar", Rt), customElements.define("pastis-sidebar-section", zt), customElements.define("pastis-sidebar-item", Bt);
//#endregion
//#region src/components/kbd/pastis-kbd.js
var Vt = class extends e {
	static properties = { label: { type: String } };
	static styles = t`
    :host { display: inline-flex; vertical-align: baseline; }
    :host([hidden]) { display: none; }

    kbd {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      min-width: calc(var(--space-md, 16px) + var(--space-xs, 4px));
      padding: 0 var(--space-xs, 4px);
      border: var(--border-width, 1px) solid var(--border-default, #3a322b);
      border-bottom-width: calc(var(--border-width, 1px) * 2);
      border-radius: var(--radius-sm, 4px);
      background: var(--bg-elevated, #2a231d);
      color: var(--text-primary, #f4eee3);
      font-family: var(--font-family-mono, monospace);
      font-size: var(--font-size-caption, 12px);
      font-weight: var(--font-weight-medium, 500);
      line-height: var(--line-height-caption, 1.4);
      white-space: nowrap;
    }

    .sr {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  `;
	render() {
		return this.label ? n`<kbd part="kbd"><span aria-hidden="true"><slot></slot></span><span class="sr">${this.label}</span></kbd>` : n`<kbd part="kbd"><slot></slot></kbd>`;
	}
};
customElements.define("pastis-kbd", Vt);
//#endregion
//#region src/components/menu/pastis-menu.js
var Ht = 4, Q = 8, Ut = 500, $ = typeof HTMLElement < "u" && typeof HTMLElement.prototype.showPopover == "function", Wt = class extends e {
	static properties = {
		value: {
			type: String,
			reflect: !0
		},
		icon: { type: String },
		disabled: {
			type: Boolean,
			reflect: !0
		},
		destructive: {
			type: Boolean,
			reflect: !0
		}
	};
	static styles = t`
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
		super(), this.value = "", this.disabled = !1, this.destructive = !1;
	}
	connectedCallback() {
		super.connectedCallback(), this.setAttribute("role", "menuitem"), this.setAttribute("tabindex", "-1");
	}
	willUpdate(e) {
		e.has("disabled") && (this.disabled ? this.setAttribute("aria-disabled", "true") : this.removeAttribute("aria-disabled"));
	}
	render() {
		return n`
      <div class="item" part="item">
        ${this.icon ? n`<span class="lead"><pastis-icon name=${this.icon} size="sm"></pastis-icon></span>` : ""}
        <slot></slot>
      </div>
    `;
	}
}, Gt = class extends e {
	static properties = {
		label: { type: String },
		labelHidden: {
			type: Boolean,
			attribute: "label-hidden",
			reflect: !0
		},
		icon: { type: String },
		open: {
			type: Boolean,
			reflect: !0
		},
		disabled: {
			type: Boolean,
			reflect: !0
		},
		align: {
			type: String,
			reflect: !0
		},
		size: {
			type: String,
			reflect: !0
		}
	};
	static styles = t`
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
		super(), this.label = "", this.labelHidden = !1, this.open = !1, this.disabled = !1, this.align = "start", this.size = "md", this._focusOnOpen = "first", this._typed = "", this._typedAt = 0, this._onDocumentPointerDown = this._onDocumentPointerDown.bind(this), this._reposition = this._reposition.bind(this);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._listen(!1);
	}
	get _trigger() {
		return this.shadowRoot?.querySelector(".trigger");
	}
	get _popup() {
		return this.shadowRoot?.querySelector(".menu");
	}
	focus(e) {
		this._trigger?.focus(e);
	}
	show(e = "first") {
		this.disabled || (this._focusOnOpen = e, this.open ? this._focusItem(e === "last" ? this._items().length - 1 : 0) : this.open = !0);
	}
	close({ focusTrigger: e = !1 } = {}) {
		this.open = !1, e && this._trigger?.focus();
	}
	render() {
		let e = this.labelHidden && this.label;
		return n`
      <button
        class="trigger"
        id="trigger"
        part="trigger"
        type="button"
        aria-haspopup="menu"
        aria-expanded=${this.open ? "true" : "false"}
        aria-controls="menu"
        aria-label=${e ? this.label : r}
        ?disabled=${this.disabled}
        @click=${this._onTriggerClick}
        @keydown=${this._onTriggerKeydown}
      >
        <slot name="trigger">
          ${this.icon ? n`<pastis-icon name=${this.icon} size=${this.size === "sm" ? "sm" : "md"}></pastis-icon>` : ""}
          ${this.label && !this.labelHidden ? n`<span>${this.label}</span>` : ""}
        </slot>
      </button>
      <div
        class="menu"
        id="menu"
        part="menu"
        role="menu"
        aria-labelledby="trigger"
        popover=${$ ? "manual" : r}
        ?hidden=${!this.open}
        @keydown=${this._onMenuKeydown}
        @click=${this._onMenuClick}
      ><slot></slot></div>
    `;
	}
	updated(e) {
		if (!e.has("open")) return;
		let t = this._popup;
		if (t) {
			if (this.open) {
				$ && !t.matches(":popover-open") && t.showPopover(), this._reposition(), this._listen(!0);
				let e = this._items();
				this._focusItem(this._focusOnOpen === "last" ? e.length - 1 : 0);
			} else e.get("open") !== void 0 && ($ && t.matches(":popover-open") && t.hidePopover(), this._listen(!1));
			(this.open || e.get("open") !== void 0) && this.dispatchEvent(new CustomEvent("pastis-menu-toggle", {
				detail: { open: this.open },
				bubbles: !0,
				composed: !0
			}));
		}
	}
	_listen(e) {
		let t = e ? "addEventListener" : "removeEventListener";
		document[t]("pointerdown", this._onDocumentPointerDown, !0), window[t]("resize", this._reposition), window[t]("scroll", this._reposition, !0);
	}
	_items() {
		return ((this.shadowRoot?.querySelector(".menu slot"))?.assignedElements({ flatten: !0 }) ?? []).filter((e) => e.getAttribute("role") === "menuitem" && !e.hidden);
	}
	_focusItem(e) {
		let t = this._items();
		t.length && t[(e + t.length) % t.length].focus();
	}
	_reposition() {
		let e = this._popup, t = this._trigger;
		if (!this.open || !e || !t) return;
		let n = t.getBoundingClientRect(), { width: r, height: i } = e.getBoundingClientRect(), a = document.documentElement.clientWidth, o = document.documentElement.clientHeight, s = getComputedStyle(this).direction === "rtl", c = this.align === "end" === s ? n.left : n.right - r;
		c = Math.max(Q, Math.min(c, a - r - Q));
		let l = n.bottom + Ht, u = n.top - Ht - i, d;
		d = l + i <= o - Q ? l : u >= Q ? u : Math.max(Q, Math.min(l, o - i - Q)), e.style.left = `${Math.round(c)}px`, e.style.top = `${Math.round(d)}px`, e.dataset.placement = d === u ? "above" : "below";
	}
	_onTriggerClick() {
		this.open ? this.close() : this.show("first");
	}
	_onTriggerKeydown(e) {
		(e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), this.show(e.key === "ArrowUp" ? "last" : "first"));
	}
	_onDocumentPointerDown(e) {
		e.composedPath().includes(this) || this.close();
	}
	_onMenuClick(e) {
		let t = e.composedPath().find((e) => e instanceof Element && e.getAttribute?.("role") === "menuitem");
		t && this._choose(t);
	}
	_onMenuKeydown(e) {
		let t = this._items(), n = t.indexOf(e.composedPath().find((e) => t.includes(e))), r = () => {
			e.preventDefault(), e.stopPropagation();
		};
		switch (e.key) {
			case "ArrowDown":
				r(), this._focusItem(n + 1);
				return;
			case "ArrowUp":
				r(), this._focusItem(n - 1);
				return;
			case "Home":
				r(), this._focusItem(0);
				return;
			case "End":
				r(), this._focusItem(t.length - 1);
				return;
			case "Escape":
				r(), this.close({ focusTrigger: !0 });
				return;
			case "Tab":
				this.close({ focusTrigger: !0 });
				return;
			case "Enter":
			case " ":
				r(), t[n] && this._choose(t[n]);
				return;
		}
		e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && (r(), this._typeahead(e.key, t, n));
	}
	_typeahead(e, t, n) {
		let r = Date.now();
		this._typed = r - this._typedAt > Ut ? e : this._typed + e, this._typedAt = r;
		let i = this._typed.toLowerCase(), a = i.length > 1 && [...i].every((e) => e === i[0]) ? i[0] : i, o = a.length === 1 ? n + 1 : n;
		for (let e = 0; e < t.length; e++) {
			let n = (o + e + t.length) % t.length;
			if (t[n].textContent.trim().toLowerCase().startsWith(a)) {
				t[n].focus();
				return;
			}
		}
	}
	_choose(e) {
		e.disabled || e.getAttribute("aria-disabled") === "true" || (this.close({ focusTrigger: !0 }), this.dispatchEvent(new CustomEvent("pastis-select", {
			detail: { value: e.value ?? e.getAttribute("value") ?? "" },
			bubbles: !0,
			composed: !0
		})));
	}
};
customElements.define("pastis-menu-item", Wt), customElements.define("pastis-menu", Gt);
//#endregion
export { Pt as DETAIL_MAX_RATIO, Nt as DETAIL_MIN_WIDTH, ke as PastisAccordion, I as PastisAlert, Lt as PastisAppLayout, P as PastisAvatar, N as PastisBadge, Ae as PastisBreadcrumb, o as PastisButton, s as PastisButtonSplit, F as PastisCard, Je as PastisCarousel, f as PastisCheckbox, Ue as PastisCodeBlock, ze as PastisCookieBanner, pt as PastisDateField, Pe as PastisDivider, Le as PastisDrawer, De as PastisDropdown, Tt as PastisEditor, We as PastisEmptyState, Re as PastisFileUpload, Ke as PastisFilterBar, Ge as PastisFilterChip, Qe as PastisFooter, Fe as PastisHero, at as PastisIcon, te as PastisInput, Z as PastisKanbanBoard, Et as PastisKanbanColumn, Vt as PastisKbd, jt as PastisListGroup, Mt as PastisListRow, Gt as PastisMenu, Wt as PastisMenuItem, z as PastisModal, $e as PastisNav, je as PastisPagination, Me as PastisProgress, et as PastisProjectCard, gt as PastisQuickAdd, Be as PastisRadio, xt as PastisRecurrencePicker, Ie as PastisSearch, Ze as PastisSection, At as PastisSegmentedControl, kt as PastisSelect, ot as PastisShelf, Rt as PastisSidebar, Bt as PastisSidebarItem, zt as PastisSidebarSection, Te as PastisSkeleton, wt as PastisSortable, rt as PastisSpecTable, we as PastisSpinner, Ve as PastisStatCard, tt as PastisStatement, lt as PastisTabBar, ut as PastisTabBarItem, He as PastisTable, Oe as PastisTabs, Ne as PastisTag, ct as PastisTaskRow, Xe as PastisTestimonial, qe as PastisThemeToggle, mt as PastisTimeField, Ye as PastisTimeline, B as PastisToast, M as PastisToggle, nt as PastisTokenSwatch, Ee as PastisTooltip, it as iconNames, V as icons };
