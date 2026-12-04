// <grafika-editor src="mreza.xml" toolbar="false" readonly style="height: 400px"></grafika-editor>
// ili šema tekstom (format grafika) između tagova: <grafika-editor readonly>AND a @0,0 …</grafika-editor>
// Uvoz: <script type="module" src="https://…/grafika-element.js"></script> (grafika-web.js i _bg.wasm pored njega).
// Instanca je u element.editor (API klase Grafika: loadXml, toXml, toJson, setTool, onChange, …);
// element šalje događaj "change" posle svake izmene.
import init, { Grafika } from "./grafika-web.js";

const ready = init();

class GrafikaEditor extends HTMLElement {
  static observedAttributes = ["src", "readonly", "toolbar"];

  async connectedCallback() {
    if (this.editor) return;
    const root = this.shadowRoot ?? this.attachShadow({ mode: "open" });
    root.innerHTML = "<style>:host{display:block;min-height:200px}canvas{display:block;width:100%;height:100%}</style><canvas></canvas>";
    await ready;
    if (!this.isConnected || this.editor) return;
    this.editor = new Grafika(root.querySelector("canvas"), {
      toolbar: this.getAttribute("toolbar") !== "false",
      readonly: this.hasAttribute("readonly"),
    });
    this.editor.onChange(() => this.dispatchEvent(new Event("change")));
    const src = this.getAttribute("src");
    const text = this.textContent.trim();
    if (src) this.editor.loadUrl(src).catch(console.error);
    else if (text) try { this.editor.loadText(text); this.editor.fit(); } catch (e) { console.error(e); }
  }

  disconnectedCallback() {
    this.editor?.destroy();
    this.editor?.free();
    this.editor = undefined;
  }

  attributeChangedCallback(name, old, value) {
    if (!this.editor || old === value) return;
    if (name === "src" && value) this.editor.loadUrl(value).catch(console.error);
    if (name === "readonly") this.editor.setReadonly(value !== null);
    if (name === "toolbar") this.editor.setToolbar(value !== "false");
  }
}

customElements.define("grafika-editor", GrafikaEditor);
