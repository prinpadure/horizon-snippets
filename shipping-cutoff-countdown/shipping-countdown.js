import { Component } from '@theme/component';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/**
 * Live countdown to a shipping cutoff rendered by `blocks/shipping-countdown.liquid`.
 *
 * Liquid renders the initial state from the server clock. Pages can be cached, so this
 * component recalculates from the browser clock on connect and on every tick, switches to
 * the ended message after the cutoff, and hides itself outside the display window.
 *
 * Data attributes:
 * - `data-cutoff`: cutoff as a Unix timestamp in milliseconds
 * - `data-window-start`: optional timestamp before which the block stays hidden
 * - `data-show-seconds`: `"true"` to tick every second, otherwise every minute
 *
 * @typedef {object} ShippingCountdownRefs
 * @property {HTMLElement} running - The message that contains the timer
 * @property {HTMLElement} [ended] - Optional message shown after the cutoff
 * @property {HTMLElement} daysUnit - Wrapper hidden when less than one day remains
 * @property {HTMLElement} days
 * @property {HTMLElement} hours
 * @property {HTMLElement} minutes
 * @property {HTMLElement} [seconds]
 *
 * @extends {Component<ShippingCountdownRefs>}
 */
export class ShippingCountdown extends Component {
  requiredRefs = ['running', 'daysUnit', 'days', 'hours', 'minutes'];

  /** @type {number | undefined} */
  #timeout;

  connectedCallback() {
    super.connectedCallback();
    this.#start();
  }

  updatedCallback() {
    super.updatedCallback();
    this.#start();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.#stop();
  }

  #start() {
    this.#stop();
    this.#tick();
  }

  #stop() {
    clearTimeout(this.#timeout);
    this.#timeout = undefined;
  }

  #tick = () => {
    const keepTicking = this.#render(Date.now());
    if (!keepTicking) return;

    // Align ticks to the next second or minute so the display never skips a value
    const interval = this.dataset.showSeconds === 'true' ? SECOND : MINUTE;
    this.#timeout = setTimeout(this.#tick, interval - (Date.now() % interval));
  };

  /**
   * Updates the DOM for the given time.
   * @param {number} now - Current time in milliseconds
   * @returns {boolean} Whether the countdown should keep ticking
   */
  #render(now) {
    const cutoff = Number(this.dataset.cutoff);
    if (!cutoff) return false;

    const windowStart = Number(this.dataset.windowStart) || 0;
    const designMode = Boolean(window.Shopify?.designMode);
    const { running, ended } = this.refs;

    if (now >= cutoff) {
      running.hidden = true;
      if (ended) ended.hidden = false;
      // Keep the block selectable in the theme editor
      if (!ended && !designMode) this.hidden = true;
      return false;
    }

    if (windowStart && now < windowStart && !designMode) {
      this.hidden = true;
      return true;
    }

    this.hidden = false;
    running.hidden = false;
    if (ended) ended.hidden = true;

    this.#renderTime(cutoff - now);
    return true;
  }

  /**
   * @param {number} remaining - Milliseconds until the cutoff
   */
  #renderTime(remaining) {
    const { daysUnit, days, hours, minutes, seconds } = this.refs;
    const pad = (/** @type {number} */ value) => String(value).padStart(2, '0');

    const dayCount = Math.floor(remaining / DAY);
    daysUnit.hidden = dayCount === 0;
    setText(days, String(dayCount));
    setText(hours, pad(Math.floor((remaining % DAY) / HOUR)));
    setText(minutes, pad(Math.floor((remaining % HOUR) / MINUTE)));
    if (seconds) setText(seconds, pad(Math.floor((remaining % MINUTE) / SECOND)));
  }
}

/**
 * Writes text only when it changed, to avoid needless DOM mutations every second.
 * @param {HTMLElement} element
 * @param {string} text
 */
function setText(element, text) {
  if (element.textContent !== text) element.textContent = text;
}

if (!customElements.get('shipping-countdown')) {
  customElements.define('shipping-countdown', ShippingCountdown);
}
