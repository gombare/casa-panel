/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const et = globalThis, ft = et.ShadowRoot && (et.ShadyCSS === void 0 || et.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, vt = Symbol(), Ct = /* @__PURE__ */ new WeakMap();
let Bt = class {
  constructor(e, a, s) {
    if (this._$cssResult$ = !0, s !== vt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = a;
  }
  get styleSheet() {
    let e = this.o;
    const a = this.t;
    if (ft && e === void 0) {
      const s = a !== void 0 && a.length === 1;
      s && (e = Ct.get(a)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && Ct.set(a, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const oe = (t) => new Bt(typeof t == "string" ? t : t + "", void 0, vt), re = (t, ...e) => {
  const a = t.length === 1 ? t[0] : e.reduce((s, i, o) => s + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + t[o + 1], t[0]);
  return new Bt(a, t, vt);
}, le = (t, e) => {
  if (ft) t.adoptedStyleSheets = e.map((a) => a instanceof CSSStyleSheet ? a : a.styleSheet);
  else for (const a of e) {
    const s = document.createElement("style"), i = et.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = a.cssText, t.appendChild(s);
  }
}, Tt = ft ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let a = "";
  for (const s of e.cssRules) a += s.cssText;
  return oe(a);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ce, defineProperty: de, getOwnPropertyDescriptor: pe, getOwnPropertyNames: ue, getOwnPropertySymbols: he, getPrototypeOf: me } = Object, ot = globalThis, zt = ot.trustedTypes, ge = zt ? zt.emptyScript : "", fe = ot.reactiveElementPolyfillSupport, B = (t, e) => t, at = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? ge : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let a = t;
  switch (e) {
    case Boolean:
      a = t !== null;
      break;
    case Number:
      a = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        a = JSON.parse(t);
      } catch {
        a = null;
      }
  }
  return a;
} }, $t = (t, e) => !ce(t, e), Et = { attribute: !0, type: String, converter: at, reflect: !1, useDefault: !1, hasChanged: $t };
Symbol.metadata ??= Symbol("metadata"), ot.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let R = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, a = Et) {
    if (a.state && (a.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((a = Object.create(a)).wrapped = !0), this.elementProperties.set(e, a), !a.noAccessor) {
      const s = Symbol(), i = this.getPropertyDescriptor(e, s, a);
      i !== void 0 && de(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, a, s) {
    const { get: i, set: o } = pe(this.prototype, e) ?? { get() {
      return this[a];
    }, set(r) {
      this[a] = r;
    } };
    return { get: i, set(r) {
      const c = i?.call(this);
      o?.call(this, r), this.requestUpdate(e, c, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Et;
  }
  static _$Ei() {
    if (this.hasOwnProperty(B("elementProperties"))) return;
    const e = me(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(B("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(B("properties"))) {
      const a = this.properties, s = [...ue(a), ...he(a)];
      for (const i of s) this.createProperty(i, a[i]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const a = litPropertyMetadata.get(e);
      if (a !== void 0) for (const [s, i] of a) this.elementProperties.set(s, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [a, s] of this.elementProperties) {
      const i = this._$Eu(a, s);
      i !== void 0 && this._$Eh.set(i, a);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const a = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const i of s) a.unshift(Tt(i));
    } else e !== void 0 && a.push(Tt(e));
    return a;
  }
  static _$Eu(e, a) {
    const s = a.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), a = this.constructor.elementProperties;
    for (const s of a.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return le(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, a, s) {
    this._$AK(e, s);
  }
  _$ET(e, a) {
    const s = this.constructor.elementProperties.get(e), i = this.constructor._$Eu(e, s);
    if (i !== void 0 && s.reflect === !0) {
      const o = (s.converter?.toAttribute !== void 0 ? s.converter : at).toAttribute(a, s.type);
      this._$Em = e, o == null ? this.removeAttribute(i) : this.setAttribute(i, o), this._$Em = null;
    }
  }
  _$AK(e, a) {
    const s = this.constructor, i = s._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const o = s.getPropertyOptions(i), r = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : at;
      this._$Em = i;
      const c = r.fromAttribute(a, o.type);
      this[i] = c ?? this._$Ej?.get(i) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, a, s, i = !1, o) {
    if (e !== void 0) {
      const r = this.constructor;
      if (i === !1 && (o = this[e]), s ??= r.getPropertyOptions(e), !((s.hasChanged ?? $t)(o, a) || s.useDefault && s.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, s)))) return;
      this.C(e, a, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, a, { useDefault: s, reflect: i, wrapped: o }, r) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? a ?? this[e]), o !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (a = void 0), this._$AL.set(e, a)), i === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (a) {
      Promise.reject(a);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [i, o] of this._$Ep) this[i] = o;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [i, o] of s) {
        const { wrapped: r } = o, c = this[i];
        r !== !0 || this._$AL.has(i) || c === void 0 || this.C(i, void 0, o, c);
      }
    }
    let e = !1;
    const a = this._$AL;
    try {
      e = this.shouldUpdate(a), e ? (this.willUpdate(a), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(a)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
    }
    e && this._$AE(a);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((a) => a.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((a) => this._$ET(a, this[a])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
R.elementStyles = [], R.shadowRootOptions = { mode: "open" }, R[B("elementProperties")] = /* @__PURE__ */ new Map(), R[B("finalized")] = /* @__PURE__ */ new Map(), fe?.({ ReactiveElement: R }), (ot.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const bt = globalThis, Ot = (t) => t, st = bt.trustedTypes, Nt = st ? st.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Vt = "$lit$", M = `lit$${Math.random().toFixed(9).slice(2)}$`, Wt = "?" + M, ve = `<${Wt}>`, N = document, G = () => N.createComment(""), q = (t) => t === null || typeof t != "object" && typeof t != "function", yt = Array.isArray, $e = (t) => yt(t) || typeof t?.[Symbol.iterator] == "function", pt = `[ 	
\f\r]`, F = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Lt = /-->/g, Ht = />/g, z = RegExp(`>|${pt}(?:([^\\s"'>=/]+)(${pt}*=${pt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Rt = /'/g, Dt = /"/g, Gt = /^(?:script|style|textarea|title)$/i, qt = (t) => (e, ...a) => ({ _$litType$: t, strings: e, values: a }), d = qt(1), be = qt(2), D = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), Pt = /* @__PURE__ */ new WeakMap(), E = N.createTreeWalker(N, 129);
function Kt(t, e) {
  if (!yt(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Nt !== void 0 ? Nt.createHTML(e) : e;
}
const ye = (t, e) => {
  const a = t.length - 1, s = [];
  let i, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = F;
  for (let c = 0; c < a; c++) {
    const l = t[c];
    let p, m, h = -1, g = 0;
    for (; g < l.length && (r.lastIndex = g, m = r.exec(l), m !== null); ) g = r.lastIndex, r === F ? m[1] === "!--" ? r = Lt : m[1] !== void 0 ? r = Ht : m[2] !== void 0 ? (Gt.test(m[2]) && (i = RegExp("</" + m[2], "g")), r = z) : m[3] !== void 0 && (r = z) : r === z ? m[0] === ">" ? (r = i ?? F, h = -1) : m[1] === void 0 ? h = -2 : (h = r.lastIndex - m[2].length, p = m[1], r = m[3] === void 0 ? z : m[3] === '"' ? Dt : Rt) : r === Dt || r === Rt ? r = z : r === Lt || r === Ht ? r = F : (r = z, i = void 0);
    const v = r === z && t[c + 1].startsWith("/>") ? " " : "";
    o += r === F ? l + ve : h >= 0 ? (s.push(p), l.slice(0, h) + Vt + l.slice(h) + M + v) : l + M + (h === -2 ? c : v);
  }
  return [Kt(t, o + (t[a] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class K {
  constructor({ strings: e, _$litType$: a }, s) {
    let i;
    this.parts = [];
    let o = 0, r = 0;
    const c = e.length - 1, l = this.parts, [p, m] = ye(e, a);
    if (this.el = K.createElement(p, s), E.currentNode = this.el.content, a === 2 || a === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (i = E.nextNode()) !== null && l.length < c; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const h of i.getAttributeNames()) if (h.endsWith(Vt)) {
          const g = m[r++], v = i.getAttribute(h).split(M), H = /([.?@])?(.*)/.exec(g);
          l.push({ type: 1, index: o, name: H[2], strings: v, ctor: H[1] === "." ? xe : H[1] === "?" ? _e : H[1] === "@" ? ke : rt }), i.removeAttribute(h);
        } else h.startsWith(M) && (l.push({ type: 6, index: o }), i.removeAttribute(h));
        if (Gt.test(i.tagName)) {
          const h = i.textContent.split(M), g = h.length - 1;
          if (g > 0) {
            i.textContent = st ? st.emptyScript : "";
            for (let v = 0; v < g; v++) i.append(h[v], G()), E.nextNode(), l.push({ type: 2, index: ++o });
            i.append(h[g], G());
          }
        }
      } else if (i.nodeType === 8) if (i.data === Wt) l.push({ type: 2, index: o });
      else {
        let h = -1;
        for (; (h = i.data.indexOf(M, h + 1)) !== -1; ) l.push({ type: 7, index: o }), h += M.length - 1;
      }
      o++;
    }
  }
  static createElement(e, a) {
    const s = N.createElement("template");
    return s.innerHTML = e, s;
  }
}
function P(t, e, a = t, s) {
  if (e === D) return e;
  let i = s !== void 0 ? a._$Co?.[s] : a._$Cl;
  const o = q(e) ? void 0 : e._$litDirective$;
  return i?.constructor !== o && (i?._$AO?.(!1), o === void 0 ? i = void 0 : (i = new o(t), i._$AT(t, a, s)), s !== void 0 ? (a._$Co ??= [])[s] = i : a._$Cl = i), i !== void 0 && (e = P(t, i._$AS(t, e.values), i, s)), e;
}
class we {
  constructor(e, a) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = a;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: a }, parts: s } = this._$AD, i = (e?.creationScope ?? N).importNode(a, !0);
    E.currentNode = i;
    let o = E.nextNode(), r = 0, c = 0, l = s[0];
    for (; l !== void 0; ) {
      if (r === l.index) {
        let p;
        l.type === 2 ? p = new Z(o, o.nextSibling, this, e) : l.type === 1 ? p = new l.ctor(o, l.name, l.strings, this, e) : l.type === 6 && (p = new Ae(o, this, e)), this._$AV.push(p), l = s[++c];
      }
      r !== l?.index && (o = E.nextNode(), r++);
    }
    return E.currentNode = N, i;
  }
  p(e) {
    let a = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, a), a += s.strings.length - 2) : s._$AI(e[a])), a++;
  }
}
class Z {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, a, s, i) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = e, this._$AB = a, this._$AM = s, this.options = i, this._$Cv = i?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const a = this._$AM;
    return a !== void 0 && e?.nodeType === 11 && (e = a.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, a = this) {
    e = P(this, e, a), q(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== D && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : $e(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && q(this._$AH) ? this._$AA.nextSibling.data = e : this.T(N.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: a, _$litType$: s } = e, i = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = K.createElement(Kt(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === i) this._$AH.p(a);
    else {
      const o = new we(i, this), r = o.u(this.options);
      o.p(a), this.T(r), this._$AH = o;
    }
  }
  _$AC(e) {
    let a = Pt.get(e.strings);
    return a === void 0 && Pt.set(e.strings, a = new K(e)), a;
  }
  k(e) {
    yt(this._$AH) || (this._$AH = [], this._$AR());
    const a = this._$AH;
    let s, i = 0;
    for (const o of e) i === a.length ? a.push(s = new Z(this.O(G()), this.O(G()), this, this.options)) : s = a[i], s._$AI(o), i++;
    i < a.length && (this._$AR(s && s._$AB.nextSibling, i), a.length = i);
  }
  _$AR(e = this._$AA.nextSibling, a) {
    for (this._$AP?.(!1, !0, a); e !== this._$AB; ) {
      const s = Ot(e).nextSibling;
      Ot(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class rt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, a, s, i, o) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = e, this.name = a, this._$AM = i, this.options = o, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = u;
  }
  _$AI(e, a = this, s, i) {
    const o = this.strings;
    let r = !1;
    if (o === void 0) e = P(this, e, a, 0), r = !q(e) || e !== this._$AH && e !== D, r && (this._$AH = e);
    else {
      const c = e;
      let l, p;
      for (e = o[0], l = 0; l < o.length - 1; l++) p = P(this, c[s + l], a, l), p === D && (p = this._$AH[l]), r ||= !q(p) || p !== this._$AH[l], p === u ? e = u : e !== u && (e += (p ?? "") + o[l + 1]), this._$AH[l] = p;
    }
    r && !i && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class xe extends rt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class _e extends rt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class ke extends rt {
  constructor(e, a, s, i, o) {
    super(e, a, s, i, o), this.type = 5;
  }
  _$AI(e, a = this) {
    if ((e = P(this, e, a, 0) ?? u) === D) return;
    const s = this._$AH, i = e === u && s !== u || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, o = e !== u && (s === u || i);
    i && this.element.removeEventListener(this.name, this, s), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ae {
  constructor(e, a, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = a, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    P(this, e);
  }
}
const Se = bt.litHtmlPolyfillSupport;
Se?.(K, Z), (bt.litHtmlVersions ??= []).push("3.3.3");
const Me = (t, e, a) => {
  const s = a?.renderBefore ?? e;
  let i = s._$litPart$;
  if (i === void 0) {
    const o = a?.renderBefore ?? null;
    s._$litPart$ = i = new Z(e.insertBefore(G(), o), o, void 0, a ?? {});
  }
  return i._$AI(t), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const wt = globalThis;
class V extends R {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const a = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Me(a, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return D;
  }
}
V._$litElement$ = !0, V.finalized = !0, wt.litElementHydrateSupport?.({ LitElement: V });
const Ce = wt.litElementPolyfillSupport;
Ce?.({ LitElement: V });
(wt.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Te = { attribute: !0, type: String, converter: at, reflect: !1, hasChanged: $t }, ze = (t = Te, e, a) => {
  const { kind: s, metadata: i } = a;
  let o = globalThis.litPropertyMetadata.get(i);
  if (o === void 0 && globalThis.litPropertyMetadata.set(i, o = /* @__PURE__ */ new Map()), s === "setter" && ((t = Object.create(t)).wrapped = !0), o.set(a.name, t), s === "accessor") {
    const { name: r } = a;
    return { set(c) {
      const l = e.get.call(this);
      e.set.call(this, c), this.requestUpdate(r, l, t, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(r, void 0, t, c), c;
    } };
  }
  if (s === "setter") {
    const { name: r } = a;
    return function(c) {
      const l = this[r];
      e.call(this, c), this.requestUpdate(r, l, t, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function lt(t) {
  return (e, a) => typeof a == "object" ? ze(t, e, a) : ((s, i, o) => {
    const r = i.hasOwnProperty(o);
    return i.constructor.createProperty(o, s), r ? Object.getOwnPropertyDescriptor(i, o) : void 0;
  })(t, e, a);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function k(t) {
  return lt({ ...t, state: !0, attribute: !1 });
}
const Ee = re`
  :host {
    --accent: #f2c14e;
    --ink: #f2efe8;
    --ink-2: #c2bdb3;
    --on-tint: #1b1a17;
    --glass: rgba(255, 255, 255, 0.07);
    --glass-line: rgba(255, 255, 255, 0.11);
    --glass-strong: rgba(255, 255, 255, 0.1);
    --hair: rgba(255, 255, 255, 0.1);
    --well: rgba(0, 0, 0, 0.3);
    --track: rgba(255, 255, 255, 0.22);
    --blur: blur(22px);
    --tint-media: #e8896b;
    --tint-switch: #9db8f0;
    --tint-wash: #6fc3b2;
    --tint-cover: #c9b2e8;
    --ok: #6fc3b2;
    --warn: #e8896b;
    --r-lg: 28px;
    --r-md: 22px;
    display: block;
    min-height: 100vh;
    color: var(--ink);
    font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  :host([no-blur]) {
    --blur: none;
    --glass: rgba(40, 36, 33, 0.92);
  }
  * {
    box-sizing: border-box;
  }
  button {
    font: inherit;
    color: inherit;
    cursor: pointer;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 2px;
  }
  button:disabled {
    cursor: default;
    opacity: 0.5;
  }
  h1,
  h2,
  h3,
  p {
    margin: 0;
  }

  .bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    background: radial-gradient(60% 45% at 12% 8%, #6b4a2f 0%, transparent 70%),
      radial-gradient(50% 40% at 92% 28%, #2f4a52 0%, transparent 70%),
      radial-gradient(70% 50% at 50% 100%, #4d3a28 0%, transparent 70%), #191715;
    background-size: cover;
    background-position: center;
  }
  .bg.photo::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(18, 16, 14, 0.55);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
  }

  .page {
    position: relative;
    z-index: 1;
    max-width: 1280px;
    margin: 0 auto;
    padding: max(16px, env(safe-area-inset-top)) 16px calc(112px + env(safe-area-inset-bottom));
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  @media (min-width: 700px) {
    .page {
      padding-left: 28px;
      padding-right: 28px;
      gap: 20px;
    }
  }

  /* ---------- testata ---------- */
  header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .brand h1 {
    font-size: 28px;
    font-weight: 650;
    letter-spacing: -0.01em;
  }
  .brand p {
    font-size: 14px;
    color: var(--ink-2);
  }
  .clock h1 {
    font-size: 56px;
    font-weight: 650;
    line-height: 1;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }
  .clock p {
    margin-top: 6px;
    font-size: 16px;
    color: var(--ink-2);
  }
  .brand p.menu {
    margin-top: 6px;
    font-size: 14px;
    color: var(--ink);
  }
  .pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .pill {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;
    padding: 0 14px;
    border-radius: 999px;
    background: var(--glass-strong);
    border: 1px solid var(--glass-line);
    font-size: 14px;
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex: none;
  }
  .icon-btn {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid var(--glass-line);
    background: var(--glass-strong);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }

  /* ---------- struttura ---------- */
  .layout {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: flex-start;
  }
  .main {
    flex: 999 1 560px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .side {
    flex: 1 1 300px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .glass {
    background: var(--glass);
    border: 1px solid var(--glass-line);
    backdrop-filter: var(--blur);
    -webkit-backdrop-filter: var(--blur);
    border-radius: var(--r-lg);
  }
  .panel {
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  @media (min-width: 700px) {
    .panel {
      padding: 20px;
    }
  }
  .panel-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }
  .panel-head h3 {
    font-size: 14px;
    font-weight: 600;
  }
  .muted {
    color: var(--ink-2);
    font-size: 13px;
  }
  .section-head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
  }
  .section-head h2 {
    font-size: 24px;
    font-weight: 650;
    letter-spacing: -0.01em;
  }
  .empty {
    padding: 28px 20px;
    text-align: center;
    color: var(--ink-2);
    font-size: 14px;
    line-height: 1.5;
  }

  /* ---------- pillole e segmenti ---------- */
  .chips {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    scrollbar-width: none;
    margin: 0 -16px;
    padding: 0 16px;
  }
  .chips::-webkit-scrollbar {
    display: none;
  }
  @media (min-width: 700px) {
    .chips {
      flex-wrap: wrap;
      overflow: visible;
      margin: 0;
      padding: 0;
    }
  }
  .chip {
    flex: none;
    min-height: 44px;
    padding: 0 18px;
    border-radius: 999px;
    border: 1px solid var(--glass-line);
    background: var(--glass-strong);
    font-size: 15px;
    font-weight: 500;
    backdrop-filter: var(--blur);
    -webkit-backdrop-filter: var(--blur);
  }
  .chip[aria-pressed='true'] {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--on-tint);
  }
  .seg {
    display: flex;
    gap: 4px;
    padding: 4px;
    border-radius: 16px;
    background: var(--well);
  }
  .seg button {
    flex: 1;
    min-width: 0;
    min-height: 44px;
    padding: 0 6px;
    white-space: nowrap;
    border: 0;
    border-radius: 12px;
    background: transparent;
    font-size: 14px;
    font-weight: 500;
  }
  .seg button[aria-pressed='true'] {
    background: var(--ink);
    color: var(--on-tint);
  }

  /* ---------- interruttore ---------- */
  .switch {
    flex: none;
    width: 56px;
    height: 44px;
    padding: 0;
    border: 0;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
  .switch span {
    display: flex;
    align-items: center;
    width: 52px;
    height: 30px;
    padding: 3px;
    border-radius: 999px;
    background: var(--track);
    transition: background 0.2s;
  }
  .switch span::after {
    content: '';
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #fff;
    transition: transform 0.2s;
  }
  .switch[aria-pressed='true'] span {
    background: var(--accent);
  }
  .switch[aria-pressed='true'] span::after {
    transform: translateX(22px);
    background: var(--on-tint);
  }
  .tinted .switch[aria-pressed='true'] span {
    background: var(--on-tint);
  }
  .tinted .switch[aria-pressed='true'] span::after {
    background: #fff;
  }

  /* ---------- card dispositivo ---------- */
  .grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  @media (min-width: 700px) {
    .grid {
      grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
      gap: 16px;
    }
  }
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 18px;
    min-height: 150px;
    padding: 16px;
    border-radius: var(--r-lg);
    transition: background 0.25s, color 0.25s;
    min-width: 0;
  }
  .card.tinted {
    background: var(--tint);
    border-color: transparent;
    color: var(--on-tint);
  }
  .card.wide {
    grid-column: span 2;
  }
  .card .top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
  }
  .card .ico {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--glass-strong);
    flex: none;
  }
  .card.tinted .ico {
    background: rgba(255, 255, 255, 0.35);
  }
  .card .name {
    font-size: 16px;
    font-weight: 600;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
  .card .status {
    font-size: 13px;
    opacity: 0.85;
    margin-top: 3px;
    overflow-wrap: anywhere;
  }
  .card .meta {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    padding-top: 12px;
    border-top: 1px solid var(--hair);
    font-size: 13px;
  }
  .card.tinted .meta {
    border-color: rgba(0, 0, 0, 0.15);
  }
  .card .meta b {
    font-weight: 600;
  }
  .card.off-line {
    opacity: 0.55;
  }
  .mini-btns {
    display: flex;
    gap: 6px;
  }
  .mini-btns button {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid currentColor;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    opacity: 0.85;
  }
  .run {
    min-height: 44px;
    padding: 0 16px;
    border-radius: 999px;
    border: 1px solid var(--glass-line);
    background: var(--glass-strong);
    font-size: 14px;
    font-weight: 500;
  }

  input[type='range'] {
    width: 100%;
    height: 32px;
    margin: 4px 0 -6px;
    accent-color: var(--on-tint);
    background: transparent;
  }

  .cam-img {
    position: relative;
    aspect-ratio: 16 / 10;
    border-radius: var(--r-md);
    overflow: hidden;
    background: repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0 14px, rgba(255, 255, 255, 0.05) 14px 28px);
  }
  .cam-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .cam-img .tag {
    position: absolute;
    left: 10px;
    top: 10px;
    padding: 5px 10px;
    border-radius: 999px;
    background: rgba(20, 19, 18, 0.75);
    font-size: 13px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .cam-img .when {
    position: absolute;
    left: 12px;
    bottom: 10px;
    font-size: 13px;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
  }

  /* ---------- clima ---------- */
  .climate {
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .climate .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .big {
    font-size: 60px;
    font-weight: 650;
    line-height: 1;
    letter-spacing: -0.02em;
  }
  .stepper {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .stepper button {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 1px solid var(--glass-line);
    background: var(--glass-strong);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .modes {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .modes button {
    min-height: 44px;
    padding: 0 16px;
    border-radius: 999px;
    border: 1px solid var(--glass-line);
    background: transparent;
    font-size: 14px;
  }
  .modes button[aria-pressed='true'] {
    background: var(--ink);
    color: var(--on-tint);
    border-color: var(--ink);
  }

  /* ---------- liste ---------- */
  .list {
    display: flex;
    flex-direction: column;
  }
  .list .item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    min-height: 48px;
    padding: 8px 0;
    border-top: 1px solid var(--hair);
    font-size: 14px;
  }
  .list .item:first-child {
    border-top: 0;
  }
  .list .item .r {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--ink-2);
    text-align: right;
    flex: none;
  }

  /* ---------- energia ---------- */
  .solar {
    padding: 20px;
    border-radius: var(--r-lg);
    background: var(--accent);
    color: var(--on-tint);
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .stats {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    font-size: 13px;
  }
  .stats b {
    display: block;
    font-size: 18px;
    font-weight: 600;
  }
  .kpis {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }
  @media (max-width: 699px) {
    .kpi {
      padding: 14px 12px;
      font-size: 12px;
      border-radius: 20px;
    }
    .kpi b {
      font-size: 20px !important;
    }
  }
  .kpi {
    padding: 18px;
    border-radius: 24px;
    color: var(--on-tint);
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 13px;
  }
  .kpi b {
    font-size: 28px;
    font-weight: 650;
    letter-spacing: -0.01em;
  }
  .bars {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    height: 160px;
  }
  .bars .day {
    flex: 1;
    min-width: 0;
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .bars .pair {
    flex: 1;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 3px;
  }
  .bars .pair span {
    width: 40%;
    max-width: 16px;
    border-radius: 4px 4px 2px 2px;
    min-height: 2px;
  }
  .bars .lbl {
    text-align: center;
    font-size: 12px;
    color: var(--ink-2);
  }
  .legend {
    display: flex;
    gap: 14px;
    font-size: 13px;
    color: var(--ink-2);
  }
  .legend span {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .legend i {
    width: 10px;
    height: 10px;
    border-radius: 3px;
  }
  .meter {
    height: 8px;
    border-radius: 999px;
    background: var(--hair);
    overflow: hidden;
  }
  .meter span {
    display: block;
    height: 100%;
    border-radius: 999px;
    background: var(--accent);
  }

  /* ---------- meteo ---------- */
  .wx-now {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .wx-now b {
    font-size: 44px;
    font-weight: 650;
    line-height: 1;
  }
  .wx-days {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
  .wx-days div {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 10px 4px;
    border-radius: 14px;
    background: var(--well);
    font-size: 13px;
  }

  /* ---------- allarme ---------- */
  .pin {
    width: 100%;
    min-height: 44px;
    padding: 0 14px;
    border-radius: 14px;
    border: 1px solid var(--glass-line);
    background: var(--well);
    color: var(--ink);
    font: inherit;
    font-size: 16px;
    letter-spacing: 0.3em;
  }

  /* ---------- automazioni ---------- */
  .auto {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 16px 18px;
  }
  .auto .txt {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .auto .txt b {
    font-size: 16px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .auto .acts {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: none;
  }

  .scenes {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .scenes button {
    min-height: 48px;
    padding: 0 20px;
    border-radius: 16px;
    border: 1px solid var(--glass-line);
    background: var(--glass-strong);
    font-size: 15px;
    font-weight: 500;
  }

  /* ---------- schermi ---------- */
  .screens {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
    gap: 12px;
  }
  .screen {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 14px;
    border-radius: 20px;
    background: var(--well);
    border: 1px solid transparent;
  }
  .screen.warn {
    border-color: rgba(232, 137, 107, 0.6);
  }
  .screen .ico {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--glass-strong);
    flex: none;
  }
  .screen .name {
    font-size: 16px;
    font-weight: 600;
  }
  .screen .battery {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
  }
  .screen .battery .meter {
    flex: 1;
  }
  .screen .battery span {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  }
  .screen-acts {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .run {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  /* ---------- avvisi ---------- */
  .alerts {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .alert {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 16px;
    background: var(--well);
    font-size: 14px;
  }
  .alert.warn {
    background: rgba(232, 137, 107, 0.22);
    border: 1px solid rgba(232, 137, 107, 0.5);
  }
  .alert b {
    font-weight: 600;
    white-space: nowrap;
  }

  /* ---------- lista ---------- */
  .todo-add {
    display: flex;
    gap: 8px;
  }
  .todo-add input {
    flex: 1;
    min-width: 0;
    min-height: 44px;
    padding: 0 14px;
    border-radius: 14px;
    border: 1px solid var(--glass-line);
    background: var(--well);
    color: var(--ink);
    font: inherit;
    font-size: 15px;
  }
  .todo-add button {
    width: 44px;
    height: 44px;
    border-radius: 14px;
    border: 0;
    background: var(--accent);
    color: var(--on-tint);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }
  .todo-item {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 48px;
    padding: 6px 0;
    border: 0;
    border-top: 1px solid var(--hair);
    background: transparent;
    text-align: left;
    font-size: 15px;
  }
  .todo-item:first-child {
    border-top: 0;
  }
  .todo-item .box {
    flex: none;
    width: 24px;
    height: 24px;
    border-radius: 8px;
    border: 2px solid var(--ink-2);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .todo-item.done {
    color: var(--ink-2);
    text-decoration: line-through;
  }
  .todo-item.done .box {
    background: var(--ink-2);
    border-color: var(--ink-2);
    color: var(--on-tint);
  }
  .link-btn {
    align-self: flex-start;
    min-height: 44px;
    padding: 0 4px;
    border: 0;
    background: transparent;
    color: var(--ink-2);
    font-size: 13px;
    text-decoration: underline;
  }
  .scenes button.confirming {
    background: var(--warn);
    border-color: var(--warn);
    color: var(--on-tint);
  }

  /* ---------- barra in basso ---------- */
  nav {
    position: fixed;
    z-index: 5;
    left: var(--panel-center, 50%);
    bottom: max(12px, env(safe-area-inset-bottom));
    transform: translateX(-50%);
    width: min(560px, calc(var(--panel-width, 100vw) - 24px));
    display: flex;
    gap: 2px;
    padding: 6px;
    border-radius: 26px;
    background: rgba(28, 26, 24, 0.78);
    border: 1px solid rgba(255, 255, 255, 0.16);
    backdrop-filter: blur(26px);
    -webkit-backdrop-filter: blur(26px);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.55);
  }
  nav button {
    flex: 1;
    min-width: 0;
    min-height: 56px;
    padding: 0 4px;
    border: 0;
    border-radius: 20px;
    background: transparent;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 500;
  }
  nav button[aria-current='page'] {
    background: var(--accent);
    color: var(--on-tint);
  }
  @media (min-width: 420px) {
    nav button {
      font-size: 12px;
    }
  }

  /* ---------- toast ---------- */
  .toast {
    position: fixed;
    z-index: 6;
    left: var(--panel-center, 50%);
    bottom: calc(96px + env(safe-area-inset-bottom));
    transform: translateX(-50%);
    width: max-content;
    max-width: calc(var(--panel-width, 100vw) - 32px);
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 18px;
    border-radius: 18px;
    background: #f2efe8;
    color: var(--on-tint);
    font-size: 14px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
    animation: rise 0.2s ease-out;
  }
  .toast.err {
    background: #f3c5b6;
  }
  @keyframes rise {
    from {
      opacity: 0;
      transform: translate(-50%, 8px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    * {
      transition: none !important;
      animation: none !important;
    }
  }
`, Oe = {
  home: "M3 11l9-8 9 8v10h-6v-6H9v6H3z",
  plug: "M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4",
  bolt: "M13 2 4 14h7l-1 8 9-12h-7z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  sliders: "M4 6h10M18 6h2M4 12h2M10 12h10M4 18h8M16 18h4M16 4v4M8 10v4M14 16v4",
  light: "M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
  tv: "M3 5h18v12H3zM8 21h8M12 17v4",
  wash: "M4 3h16v18H4zM4 8h16M12 18a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
  door: "M6 21V3h12v18M3 21h18M14.5 12h.01",
  window: "M4 3h16v18H4zM12 3v18M4 12h16",
  cam: "M3 7h12v10H3zM15 10l6-3v10l-6-3",
  garage: "M3 21V9l9-6 9 6v12M7 21v-8h10v8M7 17h10",
  thermo: "M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z",
  fan: "M12 12a3 3 0 1 0 0-.01M12 9c0-4 1-6 3-6s3 3 0 6M15 12c4 0 6 1 6 3s-3 3-6 0M12 15c0 4-1 6-3 6s-3-3 0-6M9 12c-4 0-6-1-6-3s3-3 6 0",
  lock: "M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4",
  sensor: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 12l4-3",
  play: "M7 4l13 8-13 8z",
  sun: "M12 4V2M12 22v-2M4 12H2M22 12h-2M6 6 4.6 4.6M19.4 19.4 18 18M6 18l-1.4 1.4M19.4 4.6 18 6M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z",
  cloud: "M7 18h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 18z",
  partly: "M8 3v1.5M3.5 8H2M4.3 4.3l1 1M11.7 4.3l-1 1M5.2 10.4A3.5 3.5 0 1 1 11 7M9 20h9a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 9 20z",
  rain: "M7 15h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 15zM8 18l-1 3M12 18l-1 3M16 18l-1 3",
  storm: "M7 15h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 15zM12 16l-2 4h4l-2 3",
  snow: "M7 15h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 15zM9 19h.01M12 21h.01M15 19h.01",
  fog: "M4 10h16M6 14h12M8 18h8",
  moon: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",
  menu: "M4 7h16M4 12h16M4 17h16",
  minus: "M5 12h14",
  plus: "M12 5v14M5 12h14",
  check: "M5 12l5 5L20 7",
  up: "M6 15l6-6 6 6",
  down: "M6 9l6 6 6-6",
  stop: "M7 7h10v10H7z",
  tablet: "M4 4h16v16H4zM11 17h2",
  ereader: "M6 3h12v18H6zM9 7h6M9 10h6M9 13h4",
  refresh: "M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"
};
function $(t, e = 22) {
  return be`<svg aria-hidden="true" width=${e} height=${e} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d=${Oe[t]}></path></svg>`;
}
const Ne = {
  "clear-night": "moon",
  sunny: "sun",
  partlycloudy: "partly",
  cloudy: "cloud",
  fog: "fog",
  rainy: "rain",
  pouring: "rain",
  lightning: "storm",
  "lightning-rainy": "storm",
  snowy: "snow",
  "snowy-rainy": "snow",
  hail: "snow",
  windy: "fog",
  "windy-variant": "fog",
  exceptional: "cloud"
};
function Ut(t) {
  return t && Ne[t] || "cloud";
}
const x = (t, e, a) => t === 1 ? e : a, Le = {
  // navigation and shell
  navHome: "Home",
  navDevices: "Devices",
  navEnergy: "Energy",
  navSecurity: "Security",
  navAutomations: "Automations",
  sections: "Sections",
  connecting: "Connecting to Home Assistant…",
  failed: (t) => `Failed: ${t}`,
  openMenu: "Open the Home Assistant menu",
  defaultTitle: "Home",
  personHome: "home",
  personAway: "away",
  fromSun: (t) => `${t} from the sun`,
  noSun: "No sun",
  alarmPill: (t) => `Alarm ${t}`,
  alarmShort: {
    disarmed: "off",
    armed_home: "home",
    armed_night: "night",
    armed_away: "away",
    armed_vacation: "vacation",
    arming: "arming",
    pending: "pending",
    triggered: "TRIGGERED"
  },
  // time
  never: "never",
  justNow: "just now",
  minAgo: (t) => `${t} min ago`,
  todayAt: (t) => `today at ${t}`,
  yesterdayAt: (t) => `yesterday at ${t}`,
  dateAt: (t, e) => `${t} at ${e}`,
  // device states
  kind: {
    light: "Light",
    switch: "Plug",
    media: "TV",
    cover: "Cover",
    climate: "Climate",
    camera: "Camera",
    opening: "Opening",
    motion: "Motion",
    sensor: "Sensor",
    lock: "Lock",
    action: "Action",
    other: "Device"
  },
  hvac: {
    off: "Off",
    heat: "Heat",
    cool: "Cool",
    dry: "Dry",
    fan_only: "Fan",
    auto: "Auto",
    heat_cool: "Auto"
  },
  entityNotFound: "Entity not found",
  unreachable: "Unreachable",
  unknownState: "Unknown state",
  on: "On",
  off: "Off",
  climateOff: "Off",
  open: "Open",
  closed: "Closed",
  coverOpening: "Opening",
  coverClosing: "Closing",
  openAt: (t) => `${t}% open`,
  roomTemp: (t) => `room ${t}`,
  camRecording: "Recording",
  camStreaming: "Live",
  camIdle: "Active",
  motion: "Motion",
  noMotion: "No motion",
  locked: "Locked",
  unlocked: "Unlocked",
  lastTime: (t) => `Last run ${t}`,
  tapToRun: "Tap to run",
  sensorActive: "Active",
  sensorIdle: "Idle",
  // toasts after an action
  msgLocked: "locked",
  msgUnlocked: "unlocked",
  msgOnClimate: "on",
  msgOffClimate: "off",
  msgOn: "on",
  msgOff: "off",
  msgStarted: "started",
  // cards
  toggleLabel: (t) => `Turn on or off: ${t}`,
  brightnessLabel: (t) => `Brightness: ${t}`,
  brightnessMsg: (t, e) => `${t} at ${e}%`,
  coverOpen: (t) => `Open ${t}`,
  coverStop: (t) => `Stop ${t}`,
  coverClose: (t) => `Close ${t}`,
  msgCoverOpening: "opening",
  msgCoverStopped: "stopped",
  msgCoverClosing: "closing",
  lastImage: (t) => `Latest image from ${t}`,
  run: "Run",
  using: (t) => `Using ${t}`,
  climateMissing: (t) => `Climate: entity ${t} not found`,
  climateSet: "set",
  climateIsOff: "off",
  lowerTemp: "Lower the temperature",
  raiseTemp: "Raise the temperature",
  modes: "Modes",
  solar: "Solar",
  now: "now",
  houseUse: "house consumption",
  grid: "grid",
  fromGrid: "from the grid",
  toGrid: "to the grid",
  producedToday: "produced today",
  weather: "Weather",
  conditions: {
    "clear-night": "Clear",
    sunny: "Sunny",
    partlycloudy: "Partly cloudy",
    cloudy: "Cloudy",
    fog: "Fog",
    rainy: "Rain",
    pouring: "Heavy rain",
    lightning: "Thunderstorm",
    "lightning-rainy": "Thunderstorm",
    snowy: "Snow",
    "snowy-rainy": "Sleet",
    hail: "Hail",
    windy: "Windy",
    "windy-variant": "Windy",
    exceptional: "Exceptional"
  },
  alarm: "Alarm",
  alarmMissing: (t) => `Alarm: entity ${t} not found`,
  alarmOff: "Off",
  alarmHome: "Home",
  alarmNight: "Night",
  alarmAway: "Away",
  alarmHint: {
    disarmed: "Sensors only send notifications.",
    armed_home: "Doors and windows watched, motion sensors excluded.",
    armed_night: "Perimeter watched for the night.",
    armed_away: "Everything armed.",
    arming: "Arming: you have time to leave.",
    pending: "Entry detected: disarm before the delay runs out.",
    triggered: "The alarm went off."
  },
  code: "Code",
  alarmCode: "Alarm code",
  alarmModes: "Alarm modes",
  alarmMsg: (t) => `Alarm: ${t}`,
  openings: "Doors and windows",
  nOpen: (t) => `${t} open`,
  allClosed: "all closed",
  notFoundShort: "not found",
  unreachableShort: "unreachable",
  scenes: "Scenes",
  scenesAndControls: "Scenes and quick controls",
  tapAgain: "Tap again",
  lightsOffMsg: "Lights off",
  lightsOff: "Turn off the lights",
  nLightsOn: (t) => `${t} on`,
  allLightsOff: "all off",
  alerts: "Alerts",
  listMissing: (t) => `List: entity ${t} not found`,
  added: (t) => `Added: ${t}`,
  nToDo: (t) => `${t} to do`,
  allDone: "all done",
  addPlaceholder: "Add…",
  addToList: "Add to the list",
  add: "Add",
  loadingList: "Loading the list…",
  completedRemoved: "Completed items removed",
  removeCompleted: (t) => `Remove ${t} completed`,
  screens: "Screens",
  staleSince: (t) => `Silent since ${t}`,
  staleFrom: (t) => `Silent since ${t}`,
  updated: (t) => `Updated ${t}`,
  screenOn: "Screen on",
  screenOff: "Screen off",
  batteryAt: (t) => `Battery at ${t}%`,
  charging: "charging",
  panelReloaded: (t) => `${t}: panel reloaded`,
  reload: "Reload",
  screen: "Screen",
  screenOf: (t) => `screen of ${t}`,
  // home
  noRooms: "No rooms configured.",
  noRoomsHint: "Add rooms to the panel configuration (see the README).",
  rooms: "Rooms",
  noDevicesIn: (t) => `No devices in ${t}.`,
  // devices
  allRooms: "All rooms",
  devicesSummary: (t, e, a, s) => `${t} in ${e} ${x(e, "room", "rooms")} · ${a} active` + (s ? ` · ${s} unreachable` : ""),
  filterByRoom: "Filter by room",
  noDevicesHere: "No devices in this room.",
  // energy
  weekHint: "For the chart, add house_total and solar_total (cumulative kWh meters) to the energy section of the configuration.",
  loadingStats: "Loading statistics…",
  statsUnavailable: "Statistics unavailable.",
  weekAria: (t, e, a) => `${t}: used ${e}, solar ${a}`,
  noEnergy: "No energy sensors configured.",
  noEnergyHint: "Add the energy section to the panel configuration.",
  plant: (t) => `System ${t}`,
  consumption: "Consumption",
  nMeasured: (t) => `${t} ${x(t, "device", "devices")} measured`,
  sun: "Solar",
  today: (t) => `${t} today`,
  gridTitle: "Grid",
  fromGridTitle: "From the grid",
  toGridTitle: "To the grid",
  usedToday: (t) => `${t} used today`,
  last7: "Last 7 days",
  solarShare: "Solar coverage",
  solarShareText: "of the house consumption comes from the panels.",
  usingNow: "Using power now",
  measuredPct: (t) => `${t}% measured`,
  other: "Other",
  notMeasured: "not measured",
  powerHint: "Add power to the devices to see what is using power.",
  // security
  security: "Security",
  alarmLog: {
    disarmed: "off",
    armed_home: "armed (home)",
    armed_away: "armed (away)",
    armed_night: "armed (night)",
    armed_vacation: "armed (vacation)",
    arming: "arming",
    pending: "pending",
    triggered: "TRIGGERED"
  },
  alarmIs: (t) => `Alarm ${t}`,
  motionAt: (t) => `Motion: ${t}`,
  openedLog: (t) => `${t} opened`,
  closedLog: (t) => `${t} closed`,
  nCameras: (t) => `${t} ${x(t, "camera", "cameras")}`,
  noCameras: "No cameras configured.",
  todayActivity: "Today's activity",
  loadingEvents: "Loading events…",
  logUnavailable: "Event log unavailable.",
  noEvents: "No events today.",
  // automations
  automations: "Automations",
  activeOf: (t, e) => `${t} of ${e} on`,
  entityMissing: (t) => `Entity ${t} not found`,
  lastRun: (t) => `Last run: ${t}`,
  runNow: (t) => `Run now: ${t}`,
  toggleAutomation: (t) => `Turn on or off: ${t}`,
  automationOn: "on",
  automationOff: "off",
  noAutomations: "No automations in Home Assistant."
}, He = {
  navHome: "Casa",
  navDevices: "Dispositivi",
  navEnergy: "Energia",
  navSecurity: "Sicurezza",
  navAutomations: "Automazioni",
  sections: "Sezioni",
  connecting: "Connessione a Home Assistant…",
  failed: (t) => `Non riuscito: ${t}`,
  openMenu: "Apri il menu di Home Assistant",
  defaultTitle: "Casa",
  personHome: "a casa",
  personAway: "fuori",
  fromSun: (t) => `${t} dal sole`,
  noSun: "Sole: niente",
  alarmPill: (t) => `Allarme ${t}`,
  alarmShort: {
    disarmed: "spento",
    armed_home: "in casa",
    armed_night: "notte",
    armed_away: "fuori",
    armed_vacation: "vacanza",
    arming: "in attivazione",
    pending: "in attesa",
    triggered: "SCATTATO"
  },
  never: "mai",
  justNow: "adesso",
  minAgo: (t) => `${t} min fa`,
  todayAt: (t) => `oggi alle ${t}`,
  yesterdayAt: (t) => `ieri alle ${t}`,
  dateAt: (t, e) => `${t} alle ${e}`,
  kind: {
    light: "Luce",
    switch: "Presa",
    media: "TV",
    cover: "Tapparella",
    climate: "Clima",
    camera: "Telecamera",
    opening: "Apertura",
    motion: "Movimento",
    sensor: "Sensore",
    lock: "Serratura",
    action: "Azione",
    other: "Dispositivo"
  },
  hvac: {
    off: "Spento",
    heat: "Caldo",
    cool: "Freddo",
    dry: "Deumidifica",
    fan_only: "Ventola",
    auto: "Auto",
    heat_cool: "Auto"
  },
  entityNotFound: "Entità non trovata",
  unreachable: "Non raggiungibile",
  unknownState: "Stato sconosciuto",
  on: "Accesa",
  off: "Spenta",
  climateOff: "Spento",
  open: "Aperta",
  closed: "Chiusa",
  coverOpening: "In apertura",
  coverClosing: "In chiusura",
  openAt: (t) => `Aperta al ${t}%`,
  roomTemp: (t) => `in stanza ${t}`,
  camRecording: "Registra",
  camStreaming: "In diretta",
  camIdle: "Attiva",
  motion: "Movimento",
  noMotion: "Nessun movimento",
  locked: "Chiusa a chiave",
  unlocked: "Aperta",
  lastTime: (t) => `Ultima volta ${t}`,
  tapToRun: "Tocca per avviare",
  sensorActive: "Attivo",
  sensorIdle: "A riposo",
  msgLocked: "chiusa a chiave",
  msgUnlocked: "aperta",
  msgOnClimate: "acceso",
  msgOffClimate: "spento",
  msgOn: "accesa",
  msgOff: "spenta",
  msgStarted: "avviata",
  toggleLabel: (t) => `Accendi o spegni: ${t}`,
  brightnessLabel: (t) => `Luminosità: ${t}`,
  brightnessMsg: (t, e) => `${t} al ${e}%`,
  coverOpen: (t) => `Apri ${t}`,
  coverStop: (t) => `Ferma ${t}`,
  coverClose: (t) => `Chiudi ${t}`,
  msgCoverOpening: "in apertura",
  msgCoverStopped: "fermata",
  msgCoverClosing: "in chiusura",
  lastImage: (t) => `Ultima immagine di ${t}`,
  run: "Avvia",
  using: (t) => `Consuma ${t}`,
  climateMissing: (t) => `Clima: entità ${t} non trovata`,
  climateSet: "impostati",
  climateIsOff: "spento",
  lowerTemp: "Abbassa la temperatura",
  raiseTemp: "Alza la temperatura",
  modes: "Modalità",
  solar: "Fotovoltaico",
  now: "adesso",
  houseUse: "consumo di casa",
  grid: "rete",
  fromGrid: "presi dalla rete",
  toGrid: "ceduti in rete",
  producedToday: "prodotti oggi",
  weather: "Meteo",
  conditions: {
    "clear-night": "Sereno",
    sunny: "Soleggiato",
    partlycloudy: "Poco nuvoloso",
    cloudy: "Nuvoloso",
    fog: "Nebbia",
    rainy: "Pioggia",
    pouring: "Pioggia forte",
    lightning: "Temporale",
    "lightning-rainy": "Temporale",
    snowy: "Neve",
    "snowy-rainy": "Nevischio",
    hail: "Grandine",
    windy: "Ventoso",
    "windy-variant": "Ventoso",
    exceptional: "Eccezionale"
  },
  alarm: "Allarme",
  alarmMissing: (t) => `Allarme: entità ${t} non trovata`,
  alarmOff: "Spento",
  alarmHome: "In casa",
  alarmNight: "Notte",
  alarmAway: "Fuori",
  alarmHint: {
    disarmed: "Sensori attivi solo per le notifiche.",
    armed_home: "Porte e finestre sorvegliate, volumetrici esclusi.",
    armed_night: "Perimetro sorvegliato per la notte.",
    armed_away: "Tutto inserito.",
    arming: "Attivazione in corso: hai il tempo per uscire.",
    pending: "Ingresso rilevato: disattiva entro il tempo di ritardo.",
    triggered: "Allarme scattato."
  },
  code: "Codice",
  alarmCode: "Codice dell'allarme",
  alarmModes: "Modalità allarme",
  alarmMsg: (t) => `Allarme: ${t}`,
  openings: "Porte e finestre",
  nOpen: (t) => `${t} ${x(t, "aperta", "aperte")}`,
  allClosed: "tutto chiuso",
  notFoundShort: "non trovato",
  unreachableShort: "non raggiungibile",
  scenes: "Scene",
  scenesAndControls: "Scene e controlli rapidi",
  tapAgain: "Tocca di nuovo",
  lightsOffMsg: "Luci spente",
  lightsOff: "Spegni le luci",
  nLightsOn: (t) => `${t} ${x(t, "accesa", "accese")}`,
  allLightsOff: "tutte spente",
  alerts: "Avvisi",
  listMissing: (t) => `Lista: entità ${t} non trovata`,
  added: (t) => `Aggiunto: ${t}`,
  nToDo: (t) => `${t} da fare`,
  allDone: "tutto fatto",
  addPlaceholder: "Aggiungi…",
  addToList: "Aggiungi alla lista",
  add: "Aggiungi",
  loadingList: "Carico la lista…",
  completedRemoved: "Completati rimossi",
  removeCompleted: (t) => `Togli ${x(t, "il completato", `i ${t} completati`)}`,
  screens: "Schermi",
  staleSince: (t) => `Fermo dalle ${t}`,
  staleFrom: (t) => `Fermo da ${t}`,
  updated: (t) => `Aggiornato ${t}`,
  screenOn: "Schermo acceso",
  screenOff: "Schermo spento",
  batteryAt: (t) => `Batteria al ${t}%`,
  charging: "in carica",
  panelReloaded: (t) => `${t}: pannello ricaricato`,
  reload: "Ricarica",
  screen: "Schermo",
  screenOf: (t) => `schermo ${t}`,
  noRooms: "Nessuna stanza configurata.",
  noRoomsHint: "Aggiungi le stanze nella configurazione del pannello (vedi il README).",
  rooms: "Stanze",
  noDevicesIn: (t) => `Nessun dispositivo in ${t}.`,
  allRooms: "Tutte le stanze",
  devicesSummary: (t, e, a, s) => `${t} in ${e} ${x(e, "stanza", "stanze")} · ${a} ${x(a, "attivo", "attivi")}` + (s ? ` · ${s} ${x(s, "non raggiungibile", "non raggiungibili")}` : ""),
  filterByRoom: "Filtra per stanza",
  noDevicesHere: "Nessun dispositivo in questa stanza.",
  weekHint: "Per il grafico aggiungi house_total e solar_total (contatori cumulativi in kWh) nella sezione energy della configurazione.",
  loadingStats: "Carico le statistiche…",
  statsUnavailable: "Statistiche non disponibili.",
  weekAria: (t, e, a) => `${t}: consumo ${e}, sole ${a}`,
  noEnergy: "Nessun sensore di energia configurato.",
  noEnergyHint: "Aggiungi la sezione energy nella configurazione del pannello.",
  plant: (t) => `Impianto ${t}`,
  consumption: "Consumo",
  nMeasured: (t) => `${t} ${x(t, "dispositivo misurato", "dispositivi misurati")}`,
  sun: "Sole",
  today: (t) => `${t} oggi`,
  gridTitle: "Rete",
  fromGridTitle: "Presi dalla rete",
  toGridTitle: "Ceduti in rete",
  usedToday: (t) => `${t} consumati oggi`,
  last7: "Ultimi 7 giorni",
  solarShare: "Copertura dal sole",
  solarShareText: "del consumo di casa arriva dai pannelli.",
  usingNow: "Chi consuma adesso",
  measuredPct: (t) => `${t}% misurato`,
  other: "Altro",
  notMeasured: "non misurato",
  powerHint: "Aggiungi power ai dispositivi per vedere chi consuma.",
  security: "Sicurezza",
  alarmLog: {
    disarmed: "spento",
    armed_home: "inserito in casa",
    armed_away: "inserito fuori",
    armed_night: "inserito notte",
    armed_vacation: "inserito vacanza",
    arming: "in attivazione",
    pending: "in attesa",
    triggered: "SCATTATO"
  },
  alarmIs: (t) => `Allarme ${t}`,
  motionAt: (t) => `Movimento: ${t}`,
  openedLog: (t) => `${t} aperta`,
  closedLog: (t) => `${t} chiusa`,
  nCameras: (t) => `${t} ${x(t, "telecamera", "telecamere")}`,
  noCameras: "Nessuna telecamera configurata.",
  todayActivity: "Attività di oggi",
  loadingEvents: "Carico gli eventi…",
  logUnavailable: "Registro eventi non disponibile.",
  noEvents: "Nessun evento oggi.",
  automations: "Automazioni",
  activeOf: (t, e) => `${t} ${x(t, "attiva", "attive")} su ${e}`,
  entityMissing: (t) => `Entità ${t} non trovata`,
  lastRun: (t) => `Ultima esecuzione: ${t}`,
  runNow: (t) => `Esegui adesso: ${t}`,
  toggleAutomation: (t) => `Attiva o disattiva: ${t}`,
  automationOn: "attivata",
  automationOff: "disattivata",
  noAutomations: "Nessuna automazione in Home Assistant."
}, ut = {
  en: { strings: Le, locale: "en-GB" },
  it: { strings: He, locale: "it-IT" }
};
let xt = ut.en;
function Re(t) {
  const e = String(t || "en").toLowerCase().split(/[-_]/)[0];
  xt = ut[e] || ut.en;
}
const C = () => xt.locale, n = new Proxy({}, { get: (t, e) => xt.strings[e] }), j = (t) => t.split(".")[0], O = (t, e, a) => a || t.states[e]?.attributes.friendly_name || e, f = (t) => !t || t.state === "unavailable" || t.state === "unknown", De = (t) => new Intl.NumberFormat(C(), { minimumFractionDigits: t, maximumFractionDigits: t });
function U(t, e = 1) {
  return De(e).format(t);
}
function S(t, e) {
  const a = e ? t.states[e] : void 0;
  if (f(a)) return;
  const s = Number(a.state);
  if (Number.isNaN(s)) return;
  const i = String(a.attributes.unit_of_measurement || "W").toLowerCase();
  return i === "kw" ? s * 1e3 : i === "mw" ? s * 1e6 : s;
}
function ht(t, e) {
  const a = e ? t.states[e] : void 0;
  if (f(a)) return;
  const s = Number(a.state);
  if (Number.isNaN(s)) return;
  const i = String(a.attributes.unit_of_measurement || "kWh").toLowerCase();
  return i === "wh" ? s / 1e3 : i === "mwh" ? s * 1e3 : s;
}
function _(t) {
  if (t === void 0) return "—";
  const e = Math.abs(t);
  return e >= 1e3 ? `${U(e / 1e3, 1)} kW` : `${U(e, 0)} W`;
}
const X = (t) => t === void 0 ? "—" : `${U(t, 1)} kWh`;
function A(t, e) {
  const a = Number(t);
  if (t == null || Number.isNaN(a)) return "—";
  const s = e ?? (Number.isInteger(a) ? 0 : 1);
  return `${U(a, s)}°`;
}
function W(t) {
  return (typeof t == "number" ? new Date(t) : new Date(t)).toLocaleTimeString(C(), { hour: "2-digit", minute: "2-digit" });
}
function it(t) {
  if (!t) return n.never;
  const e = new Date(t), a = (Date.now() - e.getTime()) / 1e3;
  if (a < 60) return n.justNow;
  if (a < 3600) return n.minAgo(Math.round(a / 60));
  const s = /* @__PURE__ */ new Date();
  if (e.toDateString() === s.toDateString()) return n.todayAt(W(t));
  const i = new Date(s.getTime() - 864e5);
  return e.toDateString() === i.toDateString() ? n.yesterdayAt(W(t)) : n.dateAt(e.toLocaleDateString(C(), { day: "numeric", month: "short" }), W(t));
}
const Pe = ["door", "window", "garage_door", "opening"];
function w(t, e) {
  const a = j(e), s = t.states[e];
  switch (a) {
    case "light":
      return "light";
    case "switch":
    case "input_boolean":
    case "fan":
    case "humidifier":
      return "switch";
    case "media_player":
      return "media";
    case "cover":
      return "cover";
    case "climate":
    case "water_heater":
      return "climate";
    case "camera":
      return "camera";
    case "lock":
      return "lock";
    case "binary_sensor": {
      const i = s?.attributes.device_class;
      return Pe.includes(i) ? "opening" : i === "motion" || i === "occupancy" || i === "presence" ? "motion" : "sensor";
    }
    case "sensor":
      return "sensor";
    case "scene":
    case "script":
    case "button":
    case "input_button":
      return "action";
    default:
      return "other";
  }
}
function _t(t, e) {
  const a = w(t, e), s = t.states[e], i = s?.attributes.device_class;
  switch (a) {
    case "light":
      return "light";
    case "media":
      return "tv";
    case "cover":
      return i === "garage" || i === "gate" ? "garage" : "window";
    case "climate":
      return "thermo";
    case "camera":
      return "cam";
    case "opening":
      return i === "window" ? "window" : i === "garage_door" ? "garage" : "door";
    case "motion":
      return "sensor";
    case "lock":
      return "lock";
    case "action":
      return "play";
    case "switch":
      return j(e) === "fan" ? "fan" : /lav|wash|dish|asciug|dryer/i.test(e + (s?.attributes.friendly_name || "")) ? "wash" : "plug";
    default:
      return "sensor";
  }
}
const Ue = (t) => n.kind[t];
function L(t, e) {
  const a = t.states[e];
  if (f(a)) return !1;
  switch (w(t, e)) {
    case "cover":
      return a.state === "open" || a.state === "opening";
    case "lock":
      return a.state === "unlocked";
    case "media":
      return a.state !== "off" && a.state !== "standby";
    case "climate":
      return a.state !== "off";
    case "camera":
      return a.state !== "off";
    case "sensor":
    case "action":
    case "other":
      return !1;
    default:
      return a.state === "on";
  }
}
function Xt(t, e) {
  return ["light", "switch", "media", "climate", "lock"].includes(w(t, e));
}
function Zt(t) {
  if (!t) return !1;
  const e = t.attributes.supported_color_modes || [];
  return e.length ? e.some((a) => a !== "onoff") : t.attributes.brightness !== void 0;
}
function Jt(t) {
  const e = t?.attributes.brightness;
  return e ? Math.max(1, Math.round(e / 255 * 100)) : 0;
}
const mt = (t) => n.hvac[t] || t;
function kt(t, e) {
  const a = t.states[e];
  if (!a) return n.entityNotFound;
  if (a.state === "unavailable") return n.unreachable;
  if (a.state === "unknown") return n.unknownState;
  switch (w(t, e)) {
    case "light":
      return a.state !== "on" ? n.off : Zt(a) ? `${n.on} · ${Jt(a)}%` : n.on;
    case "switch":
      return a.state === "on" ? n.on : n.off;
    case "media": {
      if (a.state === "off" || a.state === "standby") return n.off;
      const i = a.attributes.media_title || a.attributes.source;
      return i ? `${n.on} · ${i}` : n.on;
    }
    case "cover": {
      const i = { open: n.open, closed: n.closed, opening: n.coverOpening, closing: n.coverClosing }, o = a.attributes.current_position;
      return a.state === "open" && o !== void 0 && o < 100 ? n.openAt(o) : i[a.state] || a.state;
    }
    case "climate":
      return a.state === "off" ? n.climateOff : `${mt(a.state)} · ${A(a.attributes.temperature)}${a.attributes.current_temperature !== void 0 ? ` · ${n.roomTemp(A(a.attributes.current_temperature))}` : ""}`;
    case "camera":
      return a.state === "recording" ? n.camRecording : a.state === "streaming" ? n.camStreaming : n.camIdle;
    case "opening":
      return a.state === "on" ? n.open : n.closed;
    case "motion":
      return a.state === "on" ? n.motion : n.noMotion;
    case "lock":
      return a.state === "locked" ? n.locked : a.state === "unlocked" ? n.unlocked : a.state;
    case "action":
      return a.attributes.last_triggered ? n.lastTime(it(a.attributes.last_triggered)) : n.tapToRun;
    case "sensor": {
      if (j(e) === "binary_sensor") return a.state === "on" ? n.sensorActive : n.sensorIdle;
      const i = a.attributes.unit_of_measurement, o = Number(a.state), r = Number.isNaN(o) ? a.state : U(o, Number.isInteger(o) ? 0 : 1);
      return i ? `${r} ${i}` : String(r);
    }
    default:
      return a.state;
  }
}
function Ie(t, e) {
  const a = [];
  return (e.rooms || []).forEach((s, i) => {
    const o = I(s, i);
    for (const r of s.devices || []) {
      const c = typeof r == "string" ? { entity: r } : r;
      a.push({ entity: c.entity, name: O(t, c.entity, c.name), room: s.name, roomId: o, power: c.power });
    }
  }), a;
}
const I = (t, e) => t.id || `stanza-${e}`, gt = (t) => typeof t.todo == "string" ? t.todo : t.todo?.entity, nt = (t) => (t || []).map((e) => typeof e == "string" ? e : e.entity);
function ct(t, e, a) {
  const s = [
    ...e.todo ? [e.todo] : [],
    ...e.openings || [],
    ...e.cameras || [],
    ...e.scenes || [],
    ...(e.rooms || []).flatMap((i) => i.devices || [])
  ];
  for (const i of s) if (typeof i != "string" && i.entity === a && i.name) return i.name;
  return O(t, a);
}
async function je(t, e, a) {
  const s = w(t, e), i = L(t, e), o = j(e), r = { entity_id: e };
  if (s === "lock")
    return await t.callService("lock", i ? "lock" : "unlock", {}, r), `${a}: ${i ? n.msgLocked : n.msgUnlocked}`;
  if (s === "climate")
    return await t.callService(o, i ? "turn_off" : "turn_on", {}, r), `${a}: ${i ? n.msgOffClimate : n.msgOnClimate}`;
  const c = o === "input_boolean" || o === "light" || o === "switch" || o === "fan" || o === "media_player" || o === "humidifier" ? o : "homeassistant";
  return await t.callService(c, i ? "turn_off" : "turn_on", {}, r), `${a}: ${i ? n.msgOff : n.msgOn}`;
}
async function dt(t, e, a) {
  const s = j(e), i = { entity_id: e };
  return s === "scene" ? await t.callService("scene", "turn_on", {}, i) : s === "script" ? await t.callService("script", "turn_on", {}, i) : s === "button" || s === "input_button" ? await t.callService(s, "press", {}, i) : s === "automation" && await t.callService("automation", "trigger", {}, i), `${a}: ${n.msgStarted}`;
}
const It = {
  light: "var(--accent)",
  media: "var(--tint-media)",
  switch: "var(--tint-switch)",
  cover: "var(--tint-cover)",
  climate: "var(--tint-wash)",
  lock: "var(--tint-media)",
  opening: "var(--tint-media)",
  motion: "var(--tint-media)"
};
function Fe(t, e) {
  const a = t.hass, s = w(a, e);
  if (s === "opening" || s === "motion") return a.states[e]?.state === "on" ? It[s] : void 0;
  if (L(a, e))
    return s === "switch" && _t(a, e) === "wash" ? "var(--tint-wash)" : It[s];
}
function At(t, e, a) {
  const s = L(t.hass, e);
  return d`<button
    class="switch"
    aria-pressed=${s ? "true" : "false"}
    aria-label=${n.toggleLabel(a)}
    ?disabled=${f(t.hass.states[e])}
    @click=${() => t.act(() => je(t.hass, e, a))}
  >
    <span></span>
  </button>`;
}
function Be(t, e, a) {
  const s = t.hass.states[e], i = t.dragging[e] ?? Jt(s);
  return d`<input
    type="range"
    min="1"
    max="100"
    .value=${String(i)}
    aria-label=${n.brightnessLabel(a)}
    @input=${(o) => t.dragging = { ...t.dragging, [e]: Number(o.target.value) }}
    @change=${(o) => {
    const r = Number(o.target.value);
    t.act(async () => {
      await t.hass.callService("light", "turn_on", { brightness_pct: r }, { entity_id: e });
      const { [e]: c, ...l } = t.dragging;
      return t.dragging = l, n.brightnessMsg(a, r);
    });
  }}
  />`;
}
function Ve(t, e, a) {
  const s = (i, o) => () => t.act(async () => (await t.hass.callService("cover", i, {}, { entity_id: e }), `${a}: ${o}`));
  return d`<div class="mini-btns">
    <button aria-label=${n.coverOpen(a)} @click=${s("open_cover", n.msgCoverOpening)}>${$("up", 18)}</button>
    <button aria-label=${n.coverStop(a)} @click=${s("stop_cover", n.msgCoverStopped)}>${$("stop", 16)}</button>
    <button aria-label=${n.coverClose(a)} @click=${s("close_cover", n.msgCoverClosing)}>${$("down", 18)}</button>
  </div>`;
}
function Qt(t, e, a, s) {
  const i = t.hass.states[e], o = i?.attributes.entity_picture, r = o ? `${o}${o.includes("?") ? "&" : "?"}t=${t.tick}` : "";
  return d`<div class="cam-img">
    ${r ? d`<img src=${r} alt=${n.lastImage(a)} loading="lazy" />` : u}
    <span class="tag"><span class="dot" style="background: ${f(i) ? "var(--ink-2)" : "#ff5a4f"}"></span>${a}</span>
    <span class="when">${f(i) ? n.unreachable : s || ""}</span>
  </div>`;
}
function We(t, e, a = {}) {
  const s = t.hass, i = s.states[e.entity], o = w(s, e.entity);
  if (o === "camera")
    return d`<div class="card glass wide" style="gap: 12px; min-height: 0">${Qt(t, e.entity, e.name, a.showRoom ? e.room : "")}</div>`;
  const r = Fe(t, e.entity), c = S(s, e.power), l = o === "light" && L(s, e.entity) && Zt(i);
  return d`<div
    class="card glass ${r ? "tinted" : ""} ${f(i) ? "off-line" : ""}"
    style=${r ? `--tint: ${r}` : ""}
  >
    <div class="top">
      <span class="ico">${$(_t(s, e.entity), 22)}</span>
      ${Xt(s, e.entity) ? At(t, e.entity, e.name) : u}
      ${o === "cover" ? Ve(t, e.entity, e.name) : u}
      ${o === "action" ? d`<button class="run" @click=${() => t.act(() => dt(s, e.entity, e.name))}>${n.run}</button>` : u}
    </div>
    <div>
      <div class="name">${e.name}</div>
      <div class="status">${a.showRoom ? `${e.room} · ` : ""}${kt(s, e.entity)}</div>
      ${l ? Be(t, e.entity, e.name) : u}
      ${c !== void 0 && c > 0.5 ? d`<div class="status">${n.using(_(c))}</div>` : u}
    </div>
  </div>`;
}
function Ge(t, e) {
  const a = t.hass, s = a.states[e], i = O(a, e);
  if (!s) return d`<div class="glass climate"><p class="muted">${n.climateMissing(e)}</p></div>`;
  const o = Number(s.attributes.target_temp_step) || 0.5, r = Number(s.attributes.min_temp ?? 16), c = Number(s.attributes.max_temp ?? 30), l = Number(s.attributes.temperature), p = (g) => t.act(async () => {
    const v = Math.min(c, Math.max(r, Math.round(g / o) * o));
    return await a.callService("climate", "set_temperature", { temperature: v }, { entity_id: e }), `${i}: ${A(v)}`;
  }), m = (s.attributes.hvac_modes || []).filter((g) => g !== "heat_cool" || !(s.attributes.hvac_modes || []).includes("auto")), h = s.state === "off";
  return d`<div class="glass climate">
    <div class="row">
      <div>
        <div class="muted">${i}</div>
        <div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px; flex-wrap: wrap">
          <span class="big">${Number.isNaN(l) ? "—" : A(l)}</span>
          <span class="muted">${h ? n.climateIsOff : n.climateSet}${s.attributes.current_temperature !== void 0 ? d` · ${n.roomTemp(A(s.attributes.current_temperature))}` : u}</span>
        </div>
      </div>
      <div class="stepper">
        <button aria-label=${n.lowerTemp} ?disabled=${Number.isNaN(l)} @click=${() => p(l - o)}>
          ${$("minus", 22)}
        </button>
        <button aria-label=${n.raiseTemp} ?disabled=${Number.isNaN(l)} @click=${() => p(l + o)}>
          ${$("plus", 22)}
        </button>
      </div>
    </div>
    ${m.length ? d`<div class="modes" role="group" aria-label=${n.modes}>
          ${m.map(
    (g) => d`<button
              aria-pressed=${s.state === g ? "true" : "false"}
              @click=${() => t.act(async () => (await a.callService("climate", "set_hvac_mode", { hvac_mode: g }, { entity_id: e }), `${i}: ${mt(g).toLowerCase()}`))}
            >
              ${mt(g)}
            </button>`
  )}
        </div>` : u}
  </div>`;
}
function qe(t) {
  const e = t.hass, a = t.config.energy;
  if (!a?.solar_power && !a?.house_power) return u;
  const s = S(e, a.solar_power), i = S(e, a.house_power);
  let o = S(e, a.grid_power);
  o === void 0 && s !== void 0 && i !== void 0 && (o = i - s);
  const r = ht(e, a.solar_today);
  return d`<div class="solar">
    <div class="panel-head">
      <h3>${n.solar}</h3>
      <span style="font-size: 13px">${a.peak || ""}</span>
    </div>
    <div style="display: flex; align-items: baseline; gap: 8px">
      <span style="font-size: 46px; font-weight: 650; line-height: 1">${s === void 0 ? "—" : _(s).split(" ")[0]}</span>
      <span style="font-size: 16px">${s === void 0 ? "" : _(s).split(" ")[1]} ${n.now}</span>
    </div>
    <div class="stats">
      <div><b>${_(i)}</b>${n.houseUse}</div>
      <div><b>${_(o)}</b>${o === void 0 ? n.grid : o > 0 ? n.fromGrid : n.toGrid}</div>
      ${r !== void 0 ? d`<div><b>${X(r)}</b>${n.producedToday}</div>` : u}
    </div>
  </div>`;
}
function Ke(t) {
  const e = t.hass, a = t.config.weather;
  if (!a) return u;
  const s = e.states[a];
  if (!s) return u;
  const i = t.forecast.slice(0, 4), o = i[0];
  return d`<div class="glass panel">
    <div class="panel-head">
      <h3>${n.weather}</h3>
      <span class="muted">${s.attributes.friendly_name || ""}</span>
    </div>
    <div class="wx-now">
      <span style="color: var(--accent); display: flex">${$(Ut(s.state), 44)}</span>
      <b>${A(s.attributes.temperature, 0)}</b>
      <span class="muted"
        >${n.conditions[s.state] || s.state}${o ? d`<br />max ${A(o.temperature, 0)} · min ${A(o.templow, 0)}` : u}</span
      >
    </div>
    ${i.length > 1 ? d`<div class="wx-days">
          ${i.slice(1).concat(t.forecast.slice(4, 5)).slice(0, 4).map((r) => {
    const c = new Date(r.datetime).toLocaleDateString(C(), { weekday: "short" });
    return d`<div>
              <span class="muted" style="text-transform: capitalize">${c.replace(".", "")}</span>
              <span style="color: var(--accent); display: flex">${$(Ut(r.condition), 20)}</span>
              <b>${A(r.temperature, 0)}</b>
              <span class="muted">${A(r.templow, 0)}</span>
            </div>`;
  })}
        </div>` : u}
  </div>`;
}
function Yt(t) {
  const e = t.hass, a = t.config.alarm;
  if (!a) return u;
  const s = e.states[a];
  if (!s) return d`<div class="glass panel"><p class="muted">${n.alarmMissing(a)}</p></div>`;
  const i = Number(s.attributes.supported_features || 0), o = [["disarmed", n.alarmOff, "alarm_disarm"]];
  (i & 1 || !i) && o.push(["armed_home", n.alarmHome, "alarm_arm_home"]), i & 4 && o.push(["armed_night", n.alarmNight, "alarm_arm_night"]), (i & 2 || !i) && o.push(["armed_away", n.alarmAway, "alarm_arm_away"]);
  const r = !!s.attributes.code_format;
  return d`<div class="glass panel">
    <div class="panel-head">
      <h3>${n.alarm}</h3>
      <span class="muted">${s.attributes.friendly_name || ""}</span>
    </div>
    ${r ? d`<input
          class="pin"
          type="password"
          inputmode=${s.attributes.code_format === "number" ? "numeric" : "text"}
          autocomplete="off"
          placeholder=${n.code}
          aria-label=${n.alarmCode}
          .value=${t.alarmCode}
          @input=${(c) => t.alarmCode = c.target.value}
        />` : u}
    <div class="seg" role="group" aria-label=${n.alarmModes}>
      ${o.map(
    ([c, l, p]) => d`<button
          aria-pressed=${s.state === c ? "true" : "false"}
          @click=${() => t.act(async () => {
      const m = {};
      return r && t.alarmCode && (m.code = t.alarmCode), await e.callService("alarm_control_panel", p, m, { entity_id: a }), t.alarmCode = "", n.alarmMsg(l.toLowerCase());
    })}
        >
          ${l}
        </button>`
  )}
    </div>
    <span class="muted">${n.alarmHint[s.state] || s.state}</span>
  </div>`;
}
function te(t) {
  const e = t.hass, a = nt(t.config.openings);
  if (!a.length) return u;
  const s = a.filter((i) => e.states[i]?.state === "on").length;
  return d`<div class="glass panel">
    <div class="panel-head">
      <h3>${n.openings}</h3>
      <span class="muted">${s ? n.nOpen(s) : n.allClosed}</span>
    </div>
    <div class="list">
      ${a.map((i) => {
    const o = e.states[i], r = o ? f(o) ? n.unreachableShort : o.state === "on" ? n.open : n.closed : n.notFoundShort, c = o?.state === "on" ? "var(--warn)" : f(o) ? "var(--ink-2)" : "var(--ok)";
    return d`<div class="item">
          <span>${ct(e, t.config, i)}</span>
          <span class="r"><span class="dot" style="background: ${c}"></span>${r}</span>
        </div>`;
  })}
    </div>
  </div>`;
}
function ee(t, e = n.scenes) {
  const a = t.hass, s = t.config.scenes || [], i = t.devices.filter((r) => j(r.entity) === "light"), o = i.filter((r) => L(a, r.entity));
  return !s.length && !i.length ? u : d`<div class="glass panel">
    <div class="panel-head"><h3>${e}</h3></div>
    <div class="scenes">
      ${s.map((r) => {
    const c = O(a, r.entity, r.name), l = () => t.act(() => dt(a, r.entity, c)), p = t.confirming === r.entity;
    return d`<button
          class=${p ? "confirming" : ""}
          @click=${() => r.confirm ? t.confirmOr(r.entity, l) : l()}
        >
          ${p ? `${r.confirm} ${n.tapAgain}` : c}
        </button>`;
  })}
      ${i.length ? d`<button
            ?disabled=${!o.length}
            @click=${() => t.act(async () => (await a.callService("light", "turn_off", {}, { entity_id: o.map((r) => r.entity) }), n.lightsOffMsg))}
          >
            ${n.lightsOff} · ${o.length ? n.nLightsOn(o.length) : n.allLightsOff}
          </button>` : u}
    </div>
  </div>`;
}
const jt = (t) => t === void 0 ? void 0 : Array.isArray(t) ? t : [t];
function Xe(t) {
  const e = t.hass, a = (t.config.alerts || []).filter((s) => {
    const i = e.states[s.entity];
    if (!i) return !1;
    const o = jt(s.state), r = jt(s.state_not);
    return o ? o.includes(i.state) : r ? !r.includes(i.state) : i.state === "on";
  });
  return a.length ? d`<div class="glass panel">
    <div class="panel-head"><h3>${n.alerts}</h3></div>
    <div class="alerts">
      ${a.map(
    (s) => d`<div class="alert ${s.level === "warn" ? "warn" : ""}">
          <span>${s.text}</span>
          ${s.detail && e.states[s.detail] ? d`<b>${kt(e, s.detail)}</b>` : u}
        </div>`
  )}
    </div>
  </div>` : u;
}
function Ze(t) {
  const e = t.hass, a = gt(t.config);
  if (!a) return u;
  if (!e.states[a]) return d`<div class="glass panel"><p class="muted">${n.listMissing(a)}</p></div>`;
  const i = t.todoItems || [], o = i.filter((m) => m.status === "needs_action"), r = i.filter((m) => m.status === "completed"), c = ct(e, t.config, a), l = (m) => {
    const h = m.querySelector("input"), g = h.value.trim();
    g && t.act(async () => (await e.callService("todo", "add_item", { item: g }, { entity_id: a }), h.value = "", n.added(g)));
  }, p = (m, h) => t.act(async () => {
    await e.callService("todo", "update_item", { item: m, status: h }, { entity_id: a });
  });
  return d`<div class="glass panel">
    <div class="panel-head">
      <h3>${c}</h3>
      <span class="muted">${o.length ? n.nToDo(o.length) : n.allDone}</span>
    </div>
    <form
      class="todo-add"
      @submit=${(m) => {
    m.preventDefault(), l(m.target);
  }}
    >
      <input type="text" placeholder=${n.addPlaceholder} aria-label=${n.addToList} enterkeyhint="done" />
      <button type="submit" aria-label=${n.add}>${$("plus", 20)}</button>
    </form>
    ${t.todoItems === void 0 ? d`<p class="muted">${n.loadingList}</p>` : d`<div class="list">
          ${o.map(
    (m) => d`<button class="todo-item" @click=${() => p(m.uid, "completed")}>
              <span class="box"></span>${m.summary}
            </button>`
  )}
          ${r.slice(0, 5).map(
    (m) => d`<button class="todo-item done" @click=${() => p(m.uid, "needs_action")}>
              <span class="box">${$("check", 16)}</span>${m.summary}
            </button>`
  )}
        </div>`}
    ${r.length ? d`<button
          class="link-btn"
          @click=${() => t.act(async () => (await e.callService("todo", "remove_completed_items", {}, { entity_id: a }), n.completedRemoved))}
        >
          ${n.removeCompleted(r.length)}
        </button>` : u}
  </div>`;
}
const Je = (t) => {
  if (!t) return "";
  try {
    const e = new URL(t);
    return decodeURIComponent(e.pathname.replace(/^\/+|\/+$/g, "")) || e.host;
  } catch {
    return t;
  }
};
function Qe(t) {
  const e = t.hass, a = t.config.screens || [];
  return a.length ? d`<div class="glass panel">
    <div class="panel-head"><h3>${n.screens}</h3></div>
    <div class="screens">
      ${a.map((s) => {
    const i = (T) => T ? e.states[T] : void 0, o = i(s.battery), r = o && !f(o) ? Number(o.state) : NaN, c = s.charging ? i(s.charging)?.state === "on" : !!o?.attributes.charging, l = [s.battery, s.screen, s.page, s.last_seen].filter(Boolean), p = l.length > 0 && l.every((T) => f(e.states[T]));
    let m = "", h = !1;
    const g = i(s.last_seen);
    if (g && !f(g)) {
      const T = new Date(g.state), ie = (Date.now() - T.getTime()) / 6e4, J = (/* @__PURE__ */ new Date()).getHours(), [Q, Y] = s.quiet_hours || [0, 0];
      h = !(Q !== Y && (Q > Y ? J >= Q || J < Y : J >= Q && J < Y)) && ie > (s.stale_after || 60);
      const ne = T.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
      m = h ? ne ? n.staleSince(W(g.state)) : n.staleFrom(it(g.state)) : n.updated(it(g.state));
    }
    const v = i(s.screen), H = [
      p ? n.unreachable : "",
      !p && v && !f(v) ? v.state === "on" ? n.screenOn : n.screenOff : "",
      !p && s.page ? Je(i(s.page)?.state) : "",
      m
    ].filter(Boolean), se = Number.isFinite(r) && r < 20 && !c, Mt = !!s.reload && !!i(s.reload) && i(s.reload).state !== "unavailable";
    return d`<div class="screen ${h || p ? "warn" : ""}">
          <div class="top" style="display: flex; align-items: center; gap: 12px">
            <span class="ico">${$(s.kind === "kindle" ? "ereader" : "tablet", 22)}</span>
            <div style="min-width: 0; flex: 1">
              <div class="name">${s.name}</div>
              <div class="muted">${H.join(" · ") || "—"}</div>
            </div>
          </div>
          ${Number.isFinite(r) ? d`<div class="battery">
                <div class="meter" role="img" aria-label=${n.batteryAt(Math.round(r))}>
                  <span style="width: ${Math.max(2, Math.min(100, r))}%; background: ${se ? "var(--warn)" : "var(--ok)"}"></span>
                </div>
                <span><b>${Math.round(r)}%</b>${c ? d` · ${$("bolt", 14)} ${n.charging}` : u}</span>
              </div>` : u}
          ${v && !f(v) || Mt ? d`<div class="screen-acts">
                ${Mt ? d`<button
                      class="run"
                      @click=${() => t.act(async () => (await e.callService("button", "press", {}, { entity_id: s.reload }), n.panelReloaded(s.name)))}
                    >
                      ${$("refresh", 16)} ${n.reload}
                    </button>` : u}
                ${v && !f(v) ? d`<span style="display: flex; align-items: center; gap: 4px; margin-left: auto" class="muted"
                      >${n.screen} ${At(t, s.screen, n.screenOf(s.name))}</span
                    >` : u}
              </div>` : u}
        </div>`;
  })}
    </div>
  </div>` : u;
}
function Ye(t) {
  const e = t.config.rooms || [];
  if (!e.length)
    return d`<div class="glass empty">
      ${n.noRooms}<br />${n.noRoomsHint}
    </div>`;
  const a = t.roomId, s = e.find((c, l) => I(c, l) === a), i = t.devices.filter((c) => c.roomId === a), o = (c) => c === "camera" ? 3 : c === "sensor" || c === "opening" || c === "motion" ? 2 : 1, r = [...i].sort((c, l) => o(w(t.hass, c.entity)) - o(w(t.hass, l.entity)));
  return d`
    <div class="chips" role="group" aria-label=${n.rooms}>
      ${e.map((c, l) => {
    const p = I(c, l);
    return d`<button class="chip" aria-pressed=${p === a ? "true" : "false"} @click=${() => t.setRoom(p)}>
          ${c.name}
        </button>`;
  })}
    </div>
    <div class="layout">
      <div class="main">
        ${Xe(t)} ${s.climate ? Ge(t, s.climate) : u}
        ${r.length ? d`<div class="grid">${r.map((c) => We(t, c))}</div>` : d`<div class="glass empty">${n.noDevicesIn(s.name)}</div>`}
        ${ee(t, n.scenesAndControls)}
      </div>
      <div class="side">${qe(t)} ${Ke(t)} ${Ze(t)} ${Yt(t)} ${te(t)}</div>
    </div>
  `;
}
function ta(t) {
  const e = t.hass, a = t.config.rooms || [], s = t.devices, i = t.deviceFilter === "tutte" ? s : s.filter((l) => l.roomId === t.deviceFilter), o = s.filter((l) => L(e, l.entity)).length, r = s.filter((l) => f(e.states[l.entity])).length, c = [["tutte", n.allRooms], ...a.map((l, p) => [I(l, p), l.name])];
  return d`
    <div class="section-head">
      <h2>${n.navDevices}</h2>
      <span class="muted">${n.devicesSummary(s.length, a.length, o, r)}</span>
    </div>
    ${Qe(t)}
    <div class="chips" role="group" aria-label=${n.filterByRoom}>
      ${c.map(
    ([l, p]) => d`<button
          class="chip"
          aria-pressed=${t.deviceFilter === l ? "true" : "false"}
          @click=${() => t.deviceFilter = l}
        >
          ${p}
        </button>`
  )}
    </div>
    ${i.length ? d`<div class="grid">
          ${i.map((l) => {
    const p = e.states[l.entity], m = w(e, l.entity), h = L(e, l.entity) || (m === "opening" || m === "motion") && p?.state === "on", g = S(e, l.power);
    return d`<div class="card glass ${f(p) ? "off-line" : ""}" style="gap: 14px">
              <div class="top">
                <span class="ico" style=${h ? "background: var(--accent); color: var(--on-tint)" : ""}>
                  ${$(_t(e, l.entity), 22)}
                </span>
                ${Xt(e, l.entity) ? At(t, l.entity, l.name) : u}
                ${m === "action" ? d`<button class="run" @click=${() => t.act(() => dt(e, l.entity, l.name))}>${n.run}</button>` : u}
              </div>
              <div>
                <div class="name">${l.name}</div>
                <div class="status">${l.room} · ${Ue(m)}</div>
              </div>
              <div class="meta">
                <span class="muted">${kt(e, l.entity)}</span>
                ${l.power ? d`<b>${_(g)}</b>` : u}
              </div>
            </div>`;
  })}
        </div>` : d`<div class="glass empty">${n.noDevicesHere}</div>`}
  `;
}
async function ea(t) {
  const e = t.config.energy || {}, a = [e.house_total, e.solar_total].filter(Boolean);
  if (!a.length) return [];
  const s = /* @__PURE__ */ new Date();
  s.setHours(0, 0, 0, 0), s.setDate(s.getDate() - 6);
  try {
    const i = await t.hass.callWS({
      type: "recorder/statistics_during_period",
      start_time: s.toISOString(),
      end_time: (/* @__PURE__ */ new Date()).toISOString(),
      statistic_ids: a,
      period: "day",
      types: ["change"],
      units: { energy: "kWh" }
    }), o = [];
    for (let c = 0; c < 7; c++) {
      const l = new Date(s.getTime());
      l.setDate(s.getDate() + c), o.push({ label: l.toLocaleDateString(C(), { weekday: "short" }).replace(".", "") });
    }
    const r = (c, l) => {
      if (c)
        for (const p of i[c] || []) {
          const m = typeof p.start == "number" ? p.start : Date.parse(p.start), h = Math.round((m - s.getTime()) / 864e5);
          h >= 0 && h < 7 && p.change != null && (o[h][l] = p.change);
        }
    };
    return r(e.house_total, "used"), r(e.solar_total, "solar"), o;
  } catch {
    return "error";
  }
}
function aa(t) {
  const e = t.config.energy || {};
  if (!e.house_total && !e.solar_total)
    return d`<p class="muted">${n.weekHint}</p>`;
  if (t.week === void 0) return d`<p class="muted">${n.loadingStats}</p>`;
  if (t.week === "error") return d`<p class="muted">${n.statsUnavailable}</p>`;
  const a = Math.max(1, ...t.week.flatMap((i) => [i.used || 0, i.solar || 0])), s = t.week.map((i) => n.weekAria(i.label, X(i.used), X(i.solar))).join("; ");
  return d`<div class="bars" role="img" aria-label=${s}>
    ${t.week.map(
    (i) => d`<div class="day">
        <div class="pair">
          ${e.house_total ? d`<span style="height: ${(i.used || 0) / a * 100}%; background: #8f98a8"></span>` : u}
          ${e.solar_total ? d`<span style="height: ${(i.solar || 0) / a * 100}%; background: var(--accent)"></span>` : u}
        </div>
        <div class="lbl" style="text-transform: capitalize">${i.label}</div>
      </div>`
  )}
  </div>`;
}
function sa(t) {
  const e = t.hass, a = t.config.energy || {}, s = S(e, a.solar_power), i = S(e, a.house_power);
  let o = S(e, a.grid_power);
  o === void 0 && s !== void 0 && i !== void 0 && (o = i - s);
  const r = ht(e, a.house_today), c = ht(e, a.solar_today), l = s !== void 0 && i ? Math.min(100, Math.round(Math.min(s, i) / i * 100)) : void 0, p = t.devices.filter((h) => h.power).map((h) => ({ ...h, w: S(e, h.power) })).filter((h) => (h.w || 0) > 0.5).sort((h, g) => (g.w || 0) - (h.w || 0)), m = p.reduce((h, g) => h + (g.w || 0), 0);
  return !a.solar_power && !a.house_power && !p.length ? d`<div class="section-head"><h2>${n.navEnergy}</h2></div>
      <div class="glass empty">${n.noEnergy}<br />${n.noEnergyHint}</div>` : d`
    <div class="section-head">
      <h2>${n.navEnergy}</h2>
      <span class="muted">${a.peak ? n.plant(a.peak) : ""}</span>
    </div>
    <div class="kpis">
      <div class="kpi" style="background: var(--tint-switch)">
        ${n.consumption}<b>${_(i)}</b>${p.length ? n.nMeasured(p.length) : ""}
      </div>
      <div class="kpi" style="background: var(--accent)">
        ${n.sun}<b>${_(s)}</b>${c !== void 0 ? n.today(X(c)) : ""}
      </div>
      <div class="kpi" style="background: var(--tint-wash)">
        ${o === void 0 ? n.gridTitle : o > 0 ? n.fromGridTitle : n.toGridTitle}<b>${_(o)}</b>${r !== void 0 ? n.usedToday(X(r)) : ""}
      </div>
    </div>
    <div class="layout">
      <div class="main">
        <div class="glass panel">
          <div class="panel-head" style="flex-wrap: wrap">
            <h3>${n.last7}</h3>
            <div class="legend">
              ${a.house_total ? d`<span><i style="background: #8f98a8"></i>${n.consumption}</span>` : u}
              ${a.solar_total ? d`<span><i style="background: var(--accent)"></i>${n.sun}</span>` : u}
            </div>
          </div>
          ${aa(t)}
        </div>
      </div>
      <div class="side">
        ${l !== void 0 ? d`<div class="glass panel">
              <div class="panel-head">
                <h3>${n.solarShare}</h3>
                <span class="muted">${n.now}</span>
              </div>
              <div style="font-size: 36px; font-weight: 650">${l}%</div>
              <div class="meter"><span style="width: ${l}%"></span></div>
              <span class="muted">${n.solarShareText}</span>
            </div>` : u}
        <div class="glass panel">
          <div class="panel-head">
            <h3>${n.usingNow}</h3>
            ${i !== void 0 && m ? d`<span class="muted">${n.measuredPct(U(Math.min(100, m / i * 100), 0))}</span>` : u}
          </div>
          ${p.length ? d`<div class="list">
                ${p.map(
    (h) => d`<div class="item">
                    <span>${h.name} <span class="muted">· ${h.room}</span></span>
                    <span class="r" style="color: var(--ink); font-weight: 600">${_(h.w)}</span>
                  </div>`
  )}
                ${i !== void 0 && i - m > 5 ? d`<div class="item">
                      <span>${n.other} <span class="muted">· ${n.notMeasured}</span></span>
                      <span class="r">${_(i - m)}</span>
                    </div>` : u}
              </div>` : d`<p class="muted">${n.powerHint}</p>`}
        </div>
      </div>
    </div>
  `;
}
async function ia(t) {
  const e = t.hass, a = t.devices.filter((o) => w(e, o.entity) === "motion").map((o) => o.entity), s = [...new Set([t.config.alarm, ...nt(t.config.openings), ...a].filter(Boolean))];
  if (!s.length) return [];
  const i = /* @__PURE__ */ new Date();
  i.setHours(0, 0, 0, 0);
  try {
    return (await e.callWS({
      type: "logbook/get_events",
      start_time: i.toISOString(),
      entity_ids: s
    })).filter((r) => r.entity_id && r.state).map((r) => {
      const c = r.entity_id, l = ct(e, t.config, c);
      let p;
      return c === t.config.alarm ? p = n.alarmIs(n.alarmLog[r.state] || r.state) : w(e, c) === "motion" ? p = r.state === "on" ? n.motionAt(l) : "" : p = r.state === "on" ? n.openedLog(l) : n.closedLog(l), { when: r.when * 1e3, text: p };
    }).filter((r) => r.text).sort((r, c) => c.when - r.when).slice(0, 30);
  } catch {
    return "error";
  }
}
function na(t) {
  const e = t.hass, a = t.config.cameras ? nt(t.config.cameras) : t.devices.filter((r) => w(e, r.entity) === "camera").map((r) => r.entity), s = (r) => t.devices.find((c) => c.entity === r)?.room, i = nt(t.config.openings).filter((r) => e.states[r]?.state === "on").length, o = t.config.alarm ? e.states[t.config.alarm] : void 0;
  return d`
    <div class="section-head">
      <h2>${n.security}</h2>
      <span class="muted"
        >${o ? `${n.alarmIs(n.alarmLog[o.state] || o.state)} · ` : ""}${n.nCameras(a.length)}${t.config.openings ? ` · ${i ? n.nOpen(i) : n.allClosed}` : ""}</span
      >
    </div>
    <div class="layout">
      <div class="main">
        ${a.length ? d`<div class="grid" style="grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr))">
              ${a.map((r) => Qt(t, r, ct(e, t.config, r), s(r)))}
            </div>` : d`<div class="glass empty">${n.noCameras}</div>`}
        <div class="glass panel">
          <div class="panel-head"><h3>${n.todayActivity}</h3></div>
          ${t.activity === void 0 ? d`<p class="muted">${n.loadingEvents}</p>` : t.activity === "error" ? d`<p class="muted">${n.logUnavailable}</p>` : t.activity.length ? d`<div class="list">
                    ${t.activity.map(
    (r) => d`<div class="item"><span>${r.text}</span><span class="r">${W(r.when)}</span></div>`
  )}
                  </div>` : d`<p class="muted">${n.noEvents}</p>`}
        </div>
      </div>
      <div class="side">${Yt(t)} ${te(t)}</div>
    </div>
  `;
}
function oa(t) {
  const e = t.hass, a = t.config.automations, s = a === "all" || a === void 0 ? Object.keys(e.states).filter((o) => o.startsWith("automation.")).sort((o, r) => O(e, o).localeCompare(O(e, r), C())) : a, i = s.filter((o) => e.states[o]?.state === "on").length;
  return d`
    <div class="section-head">
      <h2>${n.automations}</h2>
      <span class="muted">${s.length ? n.activeOf(i, s.length) : ""}</span>
    </div>
    ${ee(t)}
    ${s.length ? d`<div class="list" style="gap: 10px">
          ${s.map((o) => {
    const r = e.states[o], c = O(e, o), l = r?.state === "on";
    return d`<div class="glass auto ${f(r) ? "off-line" : ""}">
              <div class="txt">
                <b>${c}</b>
                <span class="muted">${r ? n.lastRun(it(r.attributes.last_triggered)) : n.entityMissing(o)}</span>
              </div>
              <div class="acts">
                <button
                  class="icon-btn"
                  aria-label=${n.runNow(c)}
                  ?disabled=${!r}
                  @click=${() => t.act(() => dt(e, o, c))}
                >
                  ${$("play", 18)}
                </button>
                <button
                  class="switch"
                  aria-pressed=${l ? "true" : "false"}
                  aria-label=${n.toggleAutomation(c)}
                  ?disabled=${!r}
                  @click=${() => t.act(async () => (await e.callService("automation", l ? "turn_off" : "turn_on", {}, { entity_id: o }), `${c}: ${l ? n.automationOff : n.automationOn}`))}
                >
                  <span></span>
                </button>
              </div>
            </div>`;
  })}
        </div>` : d`<div class="glass empty">${n.noAutomations}</div>`}
  `;
}
var ra = Object.defineProperty, y = (t, e, a, s) => {
  for (var i = void 0, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (i = r(e, a, i) || i);
  return i && ra(e, a, i), i;
};
const ae = [
  { id: "casa", name: () => n.navHome, icon: "home" },
  { id: "dispositivi", name: () => n.navDevices, icon: "plug" },
  { id: "energia", name: () => n.navEnergy, icon: "bolt" },
  { id: "sicurezza", name: () => n.navSecurity, icon: "shield" },
  { id: "automazioni", name: () => n.navAutomations, icon: "sliders" }
], la = {
  home: "casa",
  devices: "dispositivi",
  energy: "energia",
  security: "sicurezza",
  automations: "automazioni"
}, Ft = (t) => la[t || ""] || (ae.some((e) => e.id === t) ? t : "casa"), tt = (t, e) => {
  try {
    return e !== void 0 && localStorage.setItem(`casa-panel:${t}`, e), localStorage.getItem(`casa-panel:${t}`);
  } catch {
    return null;
  }
}, St = class St extends V {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "casa", this.room = "", this.started = !1, this.todoStamp = "", this.deviceFilter = "tutte", this.forecast = [], this.tick = 0, this.alarmCode = "", this.dragging = {}, this.place = () => {
      const e = this.getBoundingClientRect();
      this.style.setProperty("--panel-center", `${e.left + e.width / 2}px`), this.style.setProperty("--panel-width", `${e.width}px`);
    }, this.weekLoadedAt = 0, this.activityLoadedAt = 0;
  }
  /** Chiave per ricordare vista e stanza separatamente per ogni pannello (Casa, Pannello…). */
  key(e) {
    return `${this.panel?.url_path || "casa"}:${e}`;
  }
  get config() {
    return this.panel?.config || {};
  }
  get devices() {
    return this.hass ? Ie(this.hass, this.config) : [];
  }
  get roomId() {
    const e = this.config.rooms || [];
    return e.some((a, s) => I(a, s) === this.room) ? this.room : e.length ? I(e[0], 0) : "";
  }
  connectedCallback() {
    super.connectedCallback(), this.resizeObs = new ResizeObserver(this.place), this.resizeObs.observe(this), window.addEventListener("resize", this.place), this.place(), this.camTimer = window.setInterval(() => {
      document.visibilityState === "visible" && this.tick++;
    }, 1e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.clearInterval(this.camTimer), window.clearTimeout(this.idleTimer), this.resizeObs?.disconnect(), window.removeEventListener("resize", this.place), this.unsubForecast?.(), this.unsubForecast = void 0;
  }
  updated(e) {
    if (e.has("panel") && this.panel && !this.started) {
      this.started = !0;
      const a = this.config;
      if (this.view = Ft(tt(this.key("view")) || a.start_view), this.room = tt(this.key("room")) || a.start_room || "", new URLSearchParams(location.search).has("kiosk") && this.dispatchEvent(new CustomEvent("hass-dock-sidebar", { detail: { dock: "always_hidden" }, bubbles: !0, composed: !0 })), a.return_after) {
        const s = () => this.armIdle();
        for (const i of ["pointerdown", "keydown", "wheel"]) this.addEventListener(i, s, { passive: !0 });
        this.armIdle();
      }
    }
    if (this.hass && this.config.todo) {
      const a = this.hass.states[gt(this.config)], s = a ? `${a.state}|${a.last_updated}` : "";
      s !== this.todoStamp && (this.todoStamp = s, this.loadTodo());
    }
    if (e.has("panel")) {
      const a = this.config;
      a.accent && this.style.setProperty("--accent", a.accent), this.toggleAttribute("no-blur", a.blur === !1);
    }
    this.hass && !this.unsubForecast && this.config.weather && this.isConnected && this.subscribeForecast(), this.hass && this.view === "energia" && Date.now() - this.weekLoadedAt > 30 * 6e4 && (this.weekLoadedAt = Date.now(), ea(this).then((a) => this.week = a)), this.hass && this.view === "sicurezza" && Date.now() - this.activityLoadedAt > 6e4 && (this.activityLoadedAt = Date.now(), ia(this).then((a) => this.activity = a));
  }
  subscribeForecast() {
    const e = this.config.weather;
    this.unsubForecast = async () => {
    }, this.hass.connection.subscribeMessage(
      (a) => this.forecast = a.forecast || [],
      { type: "weather/subscribe_forecast", forecast_type: "daily", entity_id: e }
    ).then((a) => this.unsubForecast = a).catch(() => this.forecast = []);
  }
  // ---------- azioni condivise dalle viste ----------
  notify(e, a = !1) {
    this.toast = { text: e, error: a }, window.clearTimeout(this.toastTimer), this.toastTimer = window.setTimeout(() => this.toast = void 0, 3200);
  }
  /** Esegue un'azione su Home Assistant e mostra l'esito nel toast. */
  async act(e) {
    try {
      const a = await e();
      a && this.notify(a);
    } catch (a) {
      this.notify(n.failed(a?.message || a), !0);
    }
  }
  /** Ritorno automatico alla vista iniziale dopo un periodo senza tocchi. */
  armIdle() {
    const e = this.config.return_after;
    e && (window.clearTimeout(this.idleTimer), this.idleTimer = window.setTimeout(() => {
      const a = this.config;
      this.view = Ft(a.start_view), a.start_room && (this.room = a.start_room), this.deviceFilter = "tutte", window.scrollTo?.({ top: 0 });
    }, e * 1e3));
  }
  async loadTodo() {
    const e = gt(this.config);
    if (!(!e || !this.hass))
      try {
        const a = await this.hass.callWS({ type: "todo/item/list", entity_id: e });
        this.todoItems = a.items;
      } catch {
        this.todoItems = [];
      }
  }
  /** Prima pressione: chiede conferma; seconda entro 4 secondi: esegue. */
  confirmOr(e, a) {
    if (this.confirming === e) {
      this.confirming = void 0, window.clearTimeout(this.confirmTimer), a();
      return;
    }
    this.confirming = e, window.clearTimeout(this.confirmTimer), this.confirmTimer = window.setTimeout(() => this.confirming = void 0, 4e3);
  }
  setView(e) {
    this.view = e, tt(this.key("view"), e), this.renderRoot.querySelector(".page")?.scrollIntoView?.({ block: "start" }), window.scrollTo?.({ top: 0 });
  }
  setRoom(e) {
    this.room = e, tt(this.key("room"), e);
  }
  toggleMenu() {
    this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }));
  }
  // ---------- render ----------
  renderHeader() {
    const e = this.config, a = this.hass, s = S(a, e.energy?.solar_power), i = e.alarm ? a.states[e.alarm] : void 0, o = {
      armed_home: "var(--ok)",
      armed_night: "var(--ok)",
      armed_away: "var(--warn)",
      armed_vacation: "var(--warn)",
      arming: "var(--accent)",
      pending: "var(--accent)",
      triggered: "#ff5a4f"
    }, r = i ? n.alarmShort[i.state] || i.state : "", c = i ? o[i.state] || "var(--ink-2)" : "";
    return d`<header>
      <div class="brand">
        ${this.narrow ? d`<button class="icon-btn" aria-label=${n.openMenu} @click=${this.toggleMenu}>
              ${$("menu", 20)}
            </button>` : u}
        ${e.clock ? this.renderClock() : d`<div>
              <h1>${e.title || n.defaultTitle}</h1>
              ${e.subtitle ? d`<p>${e.subtitle}</p>` : u}
              ${this.renderMenu()}
            </div>`}
      </div>
      <div class="pills">
        ${(e.people || []).map((l) => {
      const p = a.states[l];
      if (!p) return u;
      const m = p.state === "home", h = m ? n.personHome : p.state === "not_home" ? n.personAway : p.state;
      return d`<div class="pill">
            <span class="dot" style="background: ${m ? "var(--ok)" : "var(--ink-2)"}"></span>${p.attributes.friendly_name || l} ${h}
          </div>`;
    })}
        ${s !== void 0 ? d`<div class="pill" style="color: var(--ink)">
              <span style="color: var(--accent); display: flex">${$("sun", 18)}</span>${s >= 10 ? n.fromSun(_(s)) : n.noSun}
            </div>` : u}
        ${i && !f(i) ? d`<button class="pill" @click=${() => this.setView("sicurezza")}>
              <span class="dot" style="background: ${c}"></span>${n.alarmPill(r)}
            </button>` : u}
      </div>
    </header>`;
  }
  renderMenu() {
    const e = this.config.menu, a = e ? this.hass.states[e] : void 0;
    return !a || f(a) || !a.state.trim() ? u : d`<p class="menu">${a.state}</p>`;
  }
  renderClock() {
    this.tick;
    const e = /* @__PURE__ */ new Date(), a = e.toLocaleTimeString(C(), { hour: "2-digit", minute: "2-digit" }), s = e.toLocaleDateString(C(), { weekday: "long", day: "numeric", month: "long" }), i = s.charAt(0).toUpperCase() + s.slice(1);
    return d`<div class="clock">
      <h1>${a}</h1>
      <p>${i}</p>
      ${this.renderMenu()}
    </div>`;
  }
  renderView() {
    switch (this.view) {
      case "dispositivi":
        return ta(this);
      case "energia":
        return sa(this);
      case "sicurezza":
        return na(this);
      case "automazioni":
        return oa(this);
      default:
        return Ye(this);
    }
  }
  render() {
    if (Re(this.config?.language || this.hass?.locale?.language || this.hass?.language || navigator.language), !this.hass) return d`<div class="page"><p class="empty">${n.connecting}</p></div>`;
    const e = this.config.background;
    return d`
      <div class="bg ${e ? "photo" : ""}" style=${e ? `background-image: url("${e}")` : ""}></div>
      <div class="page">${this.renderHeader()} ${this.renderView()}</div>
      <nav aria-label=${n.sections}>
        ${ae.map(
      (a) => d`<button aria-current=${this.view === a.id ? "page" : "false"} @click=${() => this.setView(a.id)}>
            ${$(a.icon, 20)}<span>${a.name()}</span>
          </button>`
    )}
      </nav>
      ${this.toast ? d`<div class="toast ${this.toast.error ? "err" : ""}" role="status">
            ${this.toast.error ? u : $("check", 18)}${this.toast.text}
          </div>` : u}
    `;
  }
};
St.styles = Ee;
let b = St;
y([
  lt({ attribute: !1 })
], b.prototype, "hass");
y([
  lt({ type: Boolean })
], b.prototype, "narrow");
y([
  lt({ attribute: !1 })
], b.prototype, "panel");
y([
  k()
], b.prototype, "view");
y([
  k()
], b.prototype, "room");
y([
  k()
], b.prototype, "todoItems");
y([
  k()
], b.prototype, "confirming");
y([
  k()
], b.prototype, "deviceFilter");
y([
  k()
], b.prototype, "toast");
y([
  k()
], b.prototype, "forecast");
y([
  k()
], b.prototype, "week");
y([
  k()
], b.prototype, "activity");
y([
  k()
], b.prototype, "tick");
y([
  k()
], b.prototype, "alarmCode");
y([
  k()
], b.prototype, "dragging");
customElements.get("casa-panel") || customElements.define("casa-panel", b);
export {
  b as CasaPanel
};
