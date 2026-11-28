import { LitElement, html, css } from 'lit';

export class PastisCarousel extends LitElement {
  static properties = {
    slides:     { type: Array },
    active:     { type: Number, reflect: true },
    autoplay:   { type: Number }, // interval ms, 0 = off
    loop:       { type: Boolean, reflect: true },
    showDots:   { type: Boolean, reflect: true },
    showArrows: { type: Boolean, reflect: true },
    variant:    { type: String, reflect: true }, // 'default' | 'peek' | 'fade'
    _timer:     { state: true },
    _paused:    { state: true },
  };

  static styles = css`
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
    super();
    this.slides = [];
    this.active = 0;
    this.autoplay = 0;
    this.loop = true;
    this.showDots = true;
    this.showArrows = true;
    this.variant = 'default';
    this._paused = false;
  }

  connectedCallback() {
    super.connectedCallback();
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (this.autoplay > 0 && !prefersReducedMotion) this._startAutoplay();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._stopAutoplay();
  }

  _startAutoplay() {
    this._stopAutoplay();
    this._timer = setInterval(() => this._next(), this.autoplay);
  }

  _stopAutoplay() {
    if (this._timer) { clearInterval(this._timer); this._timer = null; }
  }

  _togglePause() {
    this._paused = !this._paused;
    if (this._paused) this._stopAutoplay();
    else if (this.autoplay > 0) this._startAutoplay();
  }

  _handlePointerEnter() {
    if (this.autoplay > 0 && !this._paused) this._stopAutoplay();
  }

  _handlePointerLeave() {
    if (this.autoplay > 0 && !this._paused) this._startAutoplay();
  }

  _goTo(index) {
    const total = this.slides.length;
    if (!total) return;
    this.active = ((index % total) + total) % total;
    this.dispatchEvent(new CustomEvent('pastis-slide-change', {
      detail: { index: this.active },
      bubbles: true, composed: true,
    }));
  }

  _prev() { this._goTo(this.active - 1); }
  _next() { this._goTo(this.active + 1); }

  render() {
    const total = this.slides.length;
    const canPrev = this.loop || this.active > 0;
    const canNext = this.loop || this.active < total - 1;

    return html`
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
          style=${this.variant !== 'fade' ? `transform: translateX(-${this.active * 100}%)` : ''}
        >
          ${this.slides.map((slide, i) => html`
            <div class="slide ${i === this.active ? 'active-slide' : ''}" part="slide">
              ${slide.image ? html`<img class="slide-image" src=${slide.image} alt=${slide.title || 'Slide ' + (i + 1)} />` : ''}
              ${(slide.title || slide.body) ? html`
                <div class="slide-caption">
                  ${slide.title ? html`<p class="slide-title">${slide.title}</p>` : ''}
                  ${slide.body ? html`<p class="slide-body">${slide.body}</p>` : ''}
                </div>
              ` : html`<div class="slide-content"><slot name="slide-${i}"></slot></div>`}
            </div>
          `)}
        </div>

        <span class="counter" aria-live="polite" aria-atomic="true">${this.active + 1} / ${total}</span>

        ${this.autoplay > 0 ? html`
          <button
            class="play-pause"
            @click=${this._togglePause}
            aria-label="${this._paused ? 'Play slideshow' : 'Pause slideshow'}"
            aria-pressed="${this._paused}"
          >${this._paused ? '▶' : '❚❚'}</button>
        ` : ''}

        ${this.showArrows ? html`
          <button class="arrow prev" ?disabled=${!canPrev} @click=${this._prev} aria-label="Previous">◀</button>
          <button class="arrow next" ?disabled=${!canNext} @click=${this._next} aria-label="Next">▶</button>
        ` : ''}

        ${this.showDots ? html`
          <div class="dots">
            ${this.slides.map((_, i) => html`
              <button
                class="dot ${i === this.active ? 'active-dot' : ''}"
                aria-label="Go to slide ${i + 1}"
                aria-pressed=${i === this.active}
                @click=${() => this._goTo(i)}
              ></button>
            `)}
          </div>
        ` : ''}
      </div>
    `;
  }
}

customElements.define('pastis-carousel', PastisCarousel);
