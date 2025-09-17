import { LitElement, html, css } from 'https://cdn.jsdelivr.net/gh/lit/dist@2/core/lit-core.min.js';

const generalStyles = new CSSStyleSheet();
fetch(new URL('./my-card.css', import.meta.url))
  .then(response => response.text())
  .then(cssText => generalStyles.replaceSync(cssText));

class MyCard extends LitElement {

  static get styles() {
    return [generalStyles];
  }

  render() {
    return html`
      <div class="header-container">
        <slot name="header"></slot>
      </div>
      <div class="content-container">
        <slot></slot>
      </div>
    `;
  }
}

customElements.define('my-card', MyCard);