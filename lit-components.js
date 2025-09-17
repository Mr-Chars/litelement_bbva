// Importa las funciones necesarias de la librería 'lit'.
import { LitElement, html, css } from 'https://cdn.jsdelivr.net/gh/lit/dist@2/core/lit-core.min.js';

// Define el componente.
export class MiComponente extends LitElement {

    // Define las propiedades reactivas del componente en un método estático.
    static properties = {
        nombre: { type: String }
    }

    // Define los estilos.
    static get styles() {
        return css`
      :host {
        display: block;
        border: 1px solid gray;
        padding: 16px;
        max-width: 400px;
        border-radius: 8px;
      }
      p {
        color: #333;
        font-family: sans-serif;
      }
    `;
    }

    changeName(event) {
        this.nombre = event.target.value;
    }

    constructor() {
        super();
        this.nombre = 'Mundo';
    }

    // El método 'render' devuelve la plantilla HTML del componente.
    render() {
        return html`
        <p>¡Hola, ${this.nombre}!</p>
        <input @input=${this.changeName} placeholder="Ingresa tu nombre" />
        `;
    }
}

// Registra el componente en el navegador.
customElements.define('mi-componente', MiComponente);