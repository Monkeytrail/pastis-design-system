// Whether focus came from the keyboard (spec 030 of todo-pastis): text fields count as
// `:focus-visible` on a click too, so their outer focus ring would show on every click. Fields
// call `trackFocusModality(this)`: while they hold focus that came from the keyboard (Tab, a
// shortcut), the host has the `focus-keyboard` attribute, and only then draws the ring. A click
// or tap shows just the focused border.

let fromKeyboard = false;

if (typeof document !== 'undefined') {
  document.addEventListener('keydown', (event) => {
    // A modifier on its own, or a shortcut with Ctrl/Cmd, does not move focus by itself.
    if (!event.metaKey && !event.ctrlKey && !event.altKey) fromKeyboard = true;
  }, true);
  for (const type of ['pointerdown', 'mousedown', 'touchstart']) {
    document.addEventListener(type, () => { fromKeyboard = false; }, true);
  }
}

/** True when the last input before now was a key (not a pointer). */
export function focusFromKeyboard() {
  return fromKeyboard;
}

/** Keeps `focus-keyboard` on `host` while it holds focus that came from the keyboard. */
export function trackFocusModality(host) {
  host.addEventListener('focusin', () => host.toggleAttribute('focus-keyboard', fromKeyboard));
  host.addEventListener('focusout', (event) => {
    if (!host.contains(event.relatedTarget) && !host.shadowRoot?.contains(event.relatedTarget)) {
      host.removeAttribute('focus-keyboard');
    }
  });
}
