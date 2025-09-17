import { LitElement, html } from 'https://cdn.jsdelivr.net/gh/lit/dist@2/core/lit-core.min.js';
const textStyles = new CSSStyleSheet();
fetch(new URL('./my-input.css', import.meta.url))
  .then(response => response.text())
  .then(cssText => textStyles.replaceSync(cssText));

class MyInput extends LitElement {
  static get styles() {
    return [textStyles];
  }

  static get properties() {
    return {
      label: { type: String },
      value: { type: String, reflect: true }
    };
  }

  constructor() {
    super();
    this.label = '';
    this.value = '';
  }

  // Método que maneja el cambio en el input nativo
  _handleInput(e) {
    this.value = e.target.value;
    this.dispatchEvent(new CustomEvent('input-change', {
      detail: this.value,
      bubbles: true,
      composed: true
    }));
  }

  render() {
    return html`
      <div class="input-container">
        <label>${this.label}</label>
        <input
          type="text"
          .value=${this.value}
          @input=${this._handleInput}
        />
      </div>
    `;
  }
}

customElements.define('my-input', MyInput);