import { LitElement, html } from 'https://cdn.jsdelivr.net/gh/lit/dist@2/core/lit-core.min.js';

const buttonStyles = new CSSStyleSheet();
fetch(new URL('./my-button.css', import.meta.url))
    .then(response => response.text())
    .then(cssText => buttonStyles.replaceSync(cssText));
export class MyButton extends LitElement {
    static properties = {
        btn_label: { type: String },
        btn_color: { type: String },
        btn_disabled: { type: Boolean } = false,
    }

    static get styles() {
        return [buttonStyles];
    }

    processed_classes = '';

    constructor() {
        super();
        this.btn_label = '';
    }

    connectedCallback() {
        super.connectedCallback();
        this.processed_classes = `btn-${this.btn_color} animation-1`;
    }

    _handleClick() {
        this.dispatchEvent(new CustomEvent('button-click', {
            detail: { color: this.btn_color, label: this.btn_label },
            bubbles: true,
            composed: true
        }));
    }

    render() {
        return html`
            <button ?disabled=${this.btn_disabled} class=${this.processed_classes} @click=${this._handleClick}>${this.btn_color}</button>
        `;
    }
}

customElements.define('my-button', MyButton);