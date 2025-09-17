import { LitElement, html } from 'https://cdn.jsdelivr.net/gh/lit/dist@2/core/lit-core.min.js';

const textStyles = new CSSStyleSheet();
fetch(new URL('./my-text.css', import.meta.url))
    .then(response => response.text())
    .then(cssText => textStyles.replaceSync(cssText));

export class MyText extends LitElement {
    static properties = {
        _label: { type: String },
        _color: { type: String },
        _size: { type: String },
    }

    static get styles() {
        return [textStyles];
    }

    processed_classes = '';

    constructor() {
        super();
        this._label = '';
    }

    connectedCallback() {
        super.connectedCallback();
        this.processed_classes = `--color-${this._color}`;
        this.processed_classes += ` text-size-${this._size}`;
    }

    render() {
        return html`
       <span class=${this.processed_classes}>${this._label}</span>
        `;
    }
}

customElements.define('my-text', MyText);