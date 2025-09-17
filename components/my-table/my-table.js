import { LitElement, html } from 'https://cdn.jsdelivr.net/gh/lit/dist@2/core/lit-core.min.js';

const generalStyles = new CSSStyleSheet();
fetch(new URL('./my-table.css', import.meta.url))
    .then(response => response.text())
    .then(cssText => generalStyles.replaceSync(cssText));
class MyTable extends LitElement {
    static get styles() {
        return [generalStyles];
    }

    static get properties() {
        return {
            data: { type: Array }
        };
    }

    constructor() {
        super();
        this.data = [];
    }

    render() {
        if (!this.data || this.data.length === 0) {
            return html`<p>No hay datos disponibles para mostrar.</p>`;
        }

        const headers = Object.keys(this.data[0]);

        return html`
      <table>
        <thead>
          <tr>
            ${headers.map(header => html`<th>${header}</th>`)}
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${this.data.map(row => html`
            <tr>
              ${headers.map(header => html`<td>${row[header]}</td>`)}
              <td class="actions-cell">
                <button class="edit-btn" @click=${() => this._handleEdit(row)}>Editar</button>
                <button class="delete-btn" @click=${() => this._handleDelete(row)}>Eliminar</button>
              </td>
            </tr>
          `)}
        </tbody>
      </table>
    `;
    }
}

customElements.define('my-table', MyTable);