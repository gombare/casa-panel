/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const at = globalThis, wt = at.ShadowRoot && (at.ShadyCSS === void 0 || at.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, xt = Symbol(), Ot = /* @__PURE__ */ new WeakMap();
let qt = class {
  constructor(e, i, s) {
    if (this._$cssResult$ = !0, s !== xt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = i;
  }
  get styleSheet() {
    let e = this.o;
    const i = this.t;
    if (wt && e === void 0) {
      const s = i !== void 0 && i.length === 1;
      s && (e = Ot.get(i)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && Ot.set(i, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const de = (t) => new qt(typeof t == "string" ? t : t + "", void 0, xt), ue = (t, ...e) => {
  const i = t.length === 1 ? t[0] : e.reduce((s, a, o) => s + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + t[o + 1], t[0]);
  return new qt(i, t, xt);
}, pe = (t, e) => {
  if (wt) t.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const s = document.createElement("style"), a = at.litNonce;
    a !== void 0 && s.setAttribute("nonce", a), s.textContent = i.cssText, t.appendChild(s);
  }
}, Nt = wt ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const s of e.cssRules) i += s.cssText;
  return de(i);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: he, defineProperty: me, getOwnPropertyDescriptor: ge, getOwnPropertyNames: fe, getOwnPropertySymbols: ve, getPrototypeOf: $e } = Object, dt = globalThis, Lt = dt.trustedTypes, be = Lt ? Lt.emptyScript : "", ye = dt.reactiveElementPolyfillSupport, X = (t, e) => t, nt = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? be : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let i = t;
  switch (e) {
    case Boolean:
      i = t !== null;
      break;
    case Number:
      i = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(t);
      } catch {
        i = null;
      }
  }
  return i;
} }, _t = (t, e) => !he(t, e), Ht = { attribute: !0, type: String, converter: nt, reflect: !1, useDefault: !1, hasChanged: _t };
Symbol.metadata ??= Symbol("metadata"), dt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let W = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, i = Ht) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(e, i), !i.noAccessor) {
      const s = Symbol(), a = this.getPropertyDescriptor(e, s, i);
      a !== void 0 && me(this.prototype, e, a);
    }
  }
  static getPropertyDescriptor(e, i, s) {
    const { get: a, set: o } = ge(this.prototype, e) ?? { get() {
      return this[i];
    }, set(r) {
      this[i] = r;
    } };
    return { get: a, set(r) {
      const c = a?.call(this);
      o?.call(this, r), this.requestUpdate(e, c, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Ht;
  }
  static _$Ei() {
    if (this.hasOwnProperty(X("elementProperties"))) return;
    const e = $e(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(X("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(X("properties"))) {
      const i = this.properties, s = [...fe(i), ...ve(i)];
      for (const a of s) this.createProperty(a, i[a]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const i = litPropertyMetadata.get(e);
      if (i !== void 0) for (const [s, a] of i) this.elementProperties.set(s, a);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, s] of this.elementProperties) {
      const a = this._$Eu(i, s);
      a !== void 0 && this._$Eh.set(a, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const i = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const a of s) i.unshift(Nt(a));
    } else e !== void 0 && i.push(Nt(e));
    return i;
  }
  static _$Eu(e, i) {
    const s = i.attribute;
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
    const e = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const s of i.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return pe(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, i, s) {
    this._$AK(e, s);
  }
  _$ET(e, i) {
    const s = this.constructor.elementProperties.get(e), a = this.constructor._$Eu(e, s);
    if (a !== void 0 && s.reflect === !0) {
      const o = (s.converter?.toAttribute !== void 0 ? s.converter : nt).toAttribute(i, s.type);
      this._$Em = e, o == null ? this.removeAttribute(a) : this.setAttribute(a, o), this._$Em = null;
    }
  }
  _$AK(e, i) {
    const s = this.constructor, a = s._$Eh.get(e);
    if (a !== void 0 && this._$Em !== a) {
      const o = s.getPropertyOptions(a), r = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : nt;
      this._$Em = a;
      const c = r.fromAttribute(i, o.type);
      this[a] = c ?? this._$Ej?.get(a) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, i, s, a = !1, o) {
    if (e !== void 0) {
      const r = this.constructor;
      if (a === !1 && (o = this[e]), s ??= r.getPropertyOptions(e), !((s.hasChanged ?? _t)(o, i) || s.useDefault && s.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, s)))) return;
      this.C(e, i, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, i, { useDefault: s, reflect: a, wrapped: o }, r) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? i ?? this[e]), o !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (i = void 0), this._$AL.set(e, i)), a === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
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
        for (const [a, o] of this._$Ep) this[a] = o;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [a, o] of s) {
        const { wrapped: r } = o, c = this[a];
        r !== !0 || this._$AL.has(a) || c === void 0 || this.C(a, void 0, o, c);
      }
    }
    let e = !1;
    const i = this._$AL;
    try {
      e = this.shouldUpdate(i), e ? (this.willUpdate(i), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
    }
    e && this._$AE(i);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((i) => i.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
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
    this._$Eq &&= this._$Eq.forEach((i) => this._$ET(i, this[i])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
W.elementStyles = [], W.shadowRootOptions = { mode: "open" }, W[X("elementProperties")] = /* @__PURE__ */ new Map(), W[X("finalized")] = /* @__PURE__ */ new Map(), ye?.({ ReactiveElement: W }), (dt.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const kt = globalThis, Rt = (t) => t, ot = kt.trustedTypes, Dt = ot ? ot.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Kt = "$lit$", R = `lit$${Math.random().toFixed(9).slice(2)}$`, Xt = "?" + R, we = `<${Xt}>`, j = document, Q = () => j.createComment(""), Y = (t) => t === null || typeof t != "object" && typeof t != "function", At = Array.isArray, xe = (t) => At(t) || typeof t?.[Symbol.iterator] == "function", gt = `[ 	
\f\r]`, K = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Pt = /-->/g, Ut = />/g, U = RegExp(`>|${gt}(?:([^\\s"'>=/]+)(${gt}*=${gt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), It = /'/g, jt = /"/g, Zt = /^(?:script|style|textarea|title)$/i, Jt = (t) => (e, ...i) => ({ _$litType$: t, strings: e, values: i }), d = Jt(1), _e = Jt(2), V = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), Ft = /* @__PURE__ */ new WeakMap(), I = j.createTreeWalker(j, 129);
function Qt(t, e) {
  if (!At(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Dt !== void 0 ? Dt.createHTML(e) : e;
}
const ke = (t, e) => {
  const i = t.length - 1, s = [];
  let a, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = K;
  for (let c = 0; c < i; c++) {
    const l = t[c];
    let u, h, m = -1, g = 0;
    for (; g < l.length && (r.lastIndex = g, h = r.exec(l), h !== null); ) g = r.lastIndex, r === K ? h[1] === "!--" ? r = Pt : h[1] !== void 0 ? r = Ut : h[2] !== void 0 ? (Zt.test(h[2]) && (a = RegExp("</" + h[2], "g")), r = U) : h[3] !== void 0 && (r = U) : r === U ? h[0] === ">" ? (r = a ?? K, m = -1) : h[1] === void 0 ? m = -2 : (m = r.lastIndex - h[2].length, u = h[1], r = h[3] === void 0 ? U : h[3] === '"' ? jt : It) : r === jt || r === It ? r = U : r === Pt || r === Ut ? r = K : (r = U, a = void 0);
    const v = r === U && t[c + 1].startsWith("/>") ? " " : "";
    o += r === K ? l + we : m >= 0 ? (s.push(u), l.slice(0, m) + Kt + l.slice(m) + R + v) : l + R + (m === -2 ? c : v);
  }
  return [Qt(t, o + (t[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class tt {
  constructor({ strings: e, _$litType$: i }, s) {
    let a;
    this.parts = [];
    let o = 0, r = 0;
    const c = e.length - 1, l = this.parts, [u, h] = ke(e, i);
    if (this.el = tt.createElement(u, s), I.currentNode = this.el.content, i === 2 || i === 3) {
      const m = this.el.content.firstChild;
      m.replaceWith(...m.childNodes);
    }
    for (; (a = I.nextNode()) !== null && l.length < c; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const m of a.getAttributeNames()) if (m.endsWith(Kt)) {
          const g = h[r++], v = a.getAttribute(m).split(R), _ = /([.?@])?(.*)/.exec(g);
          l.push({ type: 1, index: o, name: _[2], strings: v, ctor: _[1] === "." ? Se : _[1] === "?" ? Me : _[1] === "@" ? Ce : ut }), a.removeAttribute(m);
        } else m.startsWith(R) && (l.push({ type: 6, index: o }), a.removeAttribute(m));
        if (Zt.test(a.tagName)) {
          const m = a.textContent.split(R), g = m.length - 1;
          if (g > 0) {
            a.textContent = ot ? ot.emptyScript : "";
            for (let v = 0; v < g; v++) a.append(m[v], Q()), I.nextNode(), l.push({ type: 2, index: ++o });
            a.append(m[g], Q());
          }
        }
      } else if (a.nodeType === 8) if (a.data === Xt) l.push({ type: 2, index: o });
      else {
        let m = -1;
        for (; (m = a.data.indexOf(R, m + 1)) !== -1; ) l.push({ type: 7, index: o }), m += R.length - 1;
      }
      o++;
    }
  }
  static createElement(e, i) {
    const s = j.createElement("template");
    return s.innerHTML = e, s;
  }
}
function G(t, e, i = t, s) {
  if (e === V) return e;
  let a = s !== void 0 ? i._$Co?.[s] : i._$Cl;
  const o = Y(e) ? void 0 : e._$litDirective$;
  return a?.constructor !== o && (a?._$AO?.(!1), o === void 0 ? a = void 0 : (a = new o(t), a._$AT(t, i, s)), s !== void 0 ? (i._$Co ??= [])[s] = a : i._$Cl = a), a !== void 0 && (e = G(t, a._$AS(t, e.values), a, s)), e;
}
class Ae {
  constructor(e, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: i }, parts: s } = this._$AD, a = (e?.creationScope ?? j).importNode(i, !0);
    I.currentNode = a;
    let o = I.nextNode(), r = 0, c = 0, l = s[0];
    for (; l !== void 0; ) {
      if (r === l.index) {
        let u;
        l.type === 2 ? u = new it(o, o.nextSibling, this, e) : l.type === 1 ? u = new l.ctor(o, l.name, l.strings, this, e) : l.type === 6 && (u = new Ee(o, this, e)), this._$AV.push(u), l = s[++c];
      }
      r !== l?.index && (o = I.nextNode(), r++);
    }
    return I.currentNode = j, a;
  }
  p(e) {
    let i = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, i), i += s.strings.length - 2) : s._$AI(e[i])), i++;
  }
}
class it {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, i, s, a) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = e, this._$AB = i, this._$AM = s, this.options = a, this._$Cv = a?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && e?.nodeType === 11 && (e = i.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, i = this) {
    e = G(this, e, i), Y(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== V && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : xe(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && Y(this._$AH) ? this._$AA.nextSibling.data = e : this.T(j.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: i, _$litType$: s } = e, a = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = tt.createElement(Qt(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === a) this._$AH.p(i);
    else {
      const o = new Ae(a, this), r = o.u(this.options);
      o.p(i), this.T(r), this._$AH = o;
    }
  }
  _$AC(e) {
    let i = Ft.get(e.strings);
    return i === void 0 && Ft.set(e.strings, i = new tt(e)), i;
  }
  k(e) {
    At(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let s, a = 0;
    for (const o of e) a === i.length ? i.push(s = new it(this.O(Q()), this.O(Q()), this, this.options)) : s = i[a], s._$AI(o), a++;
    a < i.length && (this._$AR(s && s._$AB.nextSibling, a), i.length = a);
  }
  _$AR(e = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); e !== this._$AB; ) {
      const s = Rt(e).nextSibling;
      Rt(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class ut {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, i, s, a, o) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = i, this._$AM = a, this.options = o, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = p;
  }
  _$AI(e, i = this, s, a) {
    const o = this.strings;
    let r = !1;
    if (o === void 0) e = G(this, e, i, 0), r = !Y(e) || e !== this._$AH && e !== V, r && (this._$AH = e);
    else {
      const c = e;
      let l, u;
      for (e = o[0], l = 0; l < o.length - 1; l++) u = G(this, c[s + l], i, l), u === V && (u = this._$AH[l]), r ||= !Y(u) || u !== this._$AH[l], u === p ? e = p : e !== p && (e += (u ?? "") + o[l + 1]), this._$AH[l] = u;
    }
    r && !a && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Se extends ut {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class Me extends ut {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class Ce extends ut {
  constructor(e, i, s, a, o) {
    super(e, i, s, a, o), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = G(this, e, i, 0) ?? p) === V) return;
    const s = this._$AH, a = e === p && s !== p || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, o = e !== p && (s === p || a);
    a && this.element.removeEventListener(this.name, this, s), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ee {
  constructor(e, i, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    G(this, e);
  }
}
const Te = kt.litHtmlPolyfillSupport;
Te?.(tt, it), (kt.litHtmlVersions ??= []).push("3.3.3");
const ze = (t, e, i) => {
  const s = i?.renderBefore ?? e;
  let a = s._$litPart$;
  if (a === void 0) {
    const o = i?.renderBefore ?? null;
    s._$litPart$ = a = new it(e.insertBefore(Q(), o), o, void 0, i ?? {});
  }
  return a._$AI(t), a;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const St = globalThis;
class Z extends W {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ze(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return V;
  }
}
Z._$litElement$ = !0, Z.finalized = !0, St.litElementHydrateSupport?.({ LitElement: Z });
const Oe = St.litElementPolyfillSupport;
Oe?.({ LitElement: Z });
(St.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ne = { attribute: !0, type: String, converter: nt, reflect: !1, hasChanged: _t }, Le = (t = Ne, e, i) => {
  const { kind: s, metadata: a } = i;
  let o = globalThis.litPropertyMetadata.get(a);
  if (o === void 0 && globalThis.litPropertyMetadata.set(a, o = /* @__PURE__ */ new Map()), s === "setter" && ((t = Object.create(t)).wrapped = !0), o.set(i.name, t), s === "accessor") {
    const { name: r } = i;
    return { set(c) {
      const l = e.get.call(this);
      e.set.call(this, c), this.requestUpdate(r, l, t, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(r, void 0, t, c), c;
    } };
  }
  if (s === "setter") {
    const { name: r } = i;
    return function(c) {
      const l = this[r];
      e.call(this, c), this.requestUpdate(r, l, t, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function pt(t) {
  return (e, i) => typeof i == "object" ? Le(t, e, i) : ((s, a, o) => {
    const r = a.hasOwnProperty(o);
    return a.constructor.createProperty(o, s), r ? Object.getOwnPropertyDescriptor(a, o) : void 0;
  })(t, e, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function C(t) {
  return pt({ ...t, state: !0, attribute: !1 });
}
const He = ue`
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
  .timer {
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 6px 0 14px;
    border-radius: 999px;
    border: 1px solid var(--glass-line);
    font-size: 14px;
  }
  .timer.active {
    border-color: var(--accent);
  }
  .timer select {
    color-scheme: dark;
    min-height: 40px;
    padding: 0 8px;
    border: 0;
    border-radius: 999px;
    background: var(--glass-strong);
    color: inherit;
    font: inherit;
    font-weight: 600;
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
`, Re = {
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
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  drop: "M12 3c3.5 4.2 6 7.6 6 10.5a6 6 0 0 1-12 0C6 10.6 8.5 7.2 12 3z",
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
function y(t, e = 22) {
  return _e`<svg aria-hidden="true" width=${e} height=${e} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d=${Re[t]}></path></svg>`;
}
const De = {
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
function Bt(t) {
  return t && De[t] || "cloud";
}
const k = (t, e, i) => t === 1 ? e : i, Pe = {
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
    other: "Device",
    humidifier: "Humidifier",
    dehumidifier: "Dehumidifier"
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
  // humidifiers and dehumidifiers
  humRunning: "Running",
  humOff: "Off",
  humidity: (t) => `humidity ${t}`,
  humTarget: "target",
  lowerHumidity: "Lower the target humidity",
  raiseHumidity: "Raise the target humidity",
  humMsg: (t, e) => `${t}: target ${e}`,
  timer: "Timer",
  timerNone: "none",
  hours: (t) => k(t, "1 hour", `${t} hours`),
  minutes: (t) => `${t} min`,
  timerMsg: (t, e) => `${t}: timer ${e}`,
  humModes: {
    continuous: "Continuous",
    auto: "Auto",
    sleep: "Sleep",
    normal: "Normal",
    eco: "Eco",
    boost: "Boost",
    comfort: "Comfort",
    laundry: "Laundry",
    dry: "Laundry",
    away: "Away"
  },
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
  devicesSummary: (t, e, i, s) => `${t} in ${e} ${k(e, "room", "rooms")} · ${i} active` + (s ? ` · ${s} unreachable` : ""),
  filterByRoom: "Filter by room",
  noDevicesHere: "No devices in this room.",
  // energy
  weekHint: "For the chart, add house_total and solar_total (cumulative kWh meters) to the energy section of the configuration.",
  loadingStats: "Loading statistics…",
  statsUnavailable: "Statistics unavailable.",
  weekAria: (t, e, i) => `${t}: used ${e}, solar ${i}`,
  noEnergy: "No energy sensors configured.",
  noEnergyHint: "Add the energy section to the panel configuration.",
  plant: (t) => `System ${t}`,
  consumption: "Consumption",
  nMeasured: (t) => `${t} ${k(t, "device", "devices")} measured`,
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
  estimatedPct: (t) => `${t}% estimated`,
  nEstimated: (t) => `${t} estimated`,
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
  nCameras: (t) => `${t} ${k(t, "camera", "cameras")}`,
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
}, Ue = {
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
    other: "Dispositivo",
    humidifier: "Umidificatore",
    dehumidifier: "Deumidificatore"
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
  humRunning: "In funzione",
  humOff: "Spento",
  humidity: (t) => `umidità ${t}`,
  humTarget: "obiettivo",
  lowerHumidity: "Abbassa l’umidità obiettivo",
  raiseHumidity: "Alza l’umidità obiettivo",
  humMsg: (t, e) => `${t}: obiettivo ${e}`,
  timer: "Timer",
  timerNone: "nessuno",
  hours: (t) => k(t, "1 ora", `${t} ore`),
  minutes: (t) => `${t} min`,
  timerMsg: (t, e) => `${t}: timer ${e}`,
  humModes: {
    continuous: "Continuo",
    auto: "Auto",
    sleep: "Notte",
    normal: "Normale",
    eco: "Eco",
    boost: "Boost",
    comfort: "Comfort",
    laundry: "Bucato",
    dry: "Bucato",
    away: "Fuori casa"
  },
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
  nOpen: (t) => `${t} ${k(t, "aperta", "aperte")}`,
  allClosed: "tutto chiuso",
  notFoundShort: "non trovato",
  unreachableShort: "non raggiungibile",
  scenes: "Scene",
  scenesAndControls: "Scene e controlli rapidi",
  tapAgain: "Tocca di nuovo",
  lightsOffMsg: "Luci spente",
  lightsOff: "Spegni le luci",
  nLightsOn: (t) => `${t} ${k(t, "accesa", "accese")}`,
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
  removeCompleted: (t) => `Togli ${k(t, "il completato", `i ${t} completati`)}`,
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
  devicesSummary: (t, e, i, s) => `${t} in ${e} ${k(e, "stanza", "stanze")} · ${i} ${k(i, "attivo", "attivi")}` + (s ? ` · ${s} ${k(s, "non raggiungibile", "non raggiungibili")}` : ""),
  filterByRoom: "Filtra per stanza",
  noDevicesHere: "Nessun dispositivo in questa stanza.",
  weekHint: "Per il grafico aggiungi house_total e solar_total (contatori cumulativi in kWh) nella sezione energy della configurazione.",
  loadingStats: "Carico le statistiche…",
  statsUnavailable: "Statistiche non disponibili.",
  weekAria: (t, e, i) => `${t}: consumo ${e}, sole ${i}`,
  noEnergy: "Nessun sensore di energia configurato.",
  noEnergyHint: "Aggiungi la sezione energy nella configurazione del pannello.",
  plant: (t) => `Impianto ${t}`,
  consumption: "Consumo",
  nMeasured: (t) => `${t} ${k(t, "dispositivo misurato", "dispositivi misurati")}`,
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
  estimatedPct: (t) => `${t}% stimato`,
  nEstimated: (t) => `${t} ${k(t, "stimato", "stimati")}`,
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
  nCameras: (t) => `${t} ${k(t, "telecamera", "telecamere")}`,
  noCameras: "Nessuna telecamera configurata.",
  todayActivity: "Attività di oggi",
  loadingEvents: "Carico gli eventi…",
  logUnavailable: "Registro eventi non disponibile.",
  noEvents: "Nessun evento oggi.",
  automations: "Automazioni",
  activeOf: (t, e) => `${t} ${k(t, "attiva", "attive")} su ${e}`,
  entityMissing: (t) => `Entità ${t} non trovata`,
  lastRun: (t) => `Ultima esecuzione: ${t}`,
  runNow: (t) => `Esegui adesso: ${t}`,
  toggleAutomation: (t) => `Attiva o disattiva: ${t}`,
  automationOn: "attivata",
  automationOff: "disattivata",
  noAutomations: "Nessuna automazione in Home Assistant."
}, vt = {
  en: { strings: Pe, locale: "en-GB" },
  it: { strings: Ue, locale: "it-IT" }
};
let Mt = vt.en;
function Ie(t) {
  const e = String(t || "en").toLowerCase().split(/[-_]/)[0];
  Mt = vt[e] || vt.en;
}
const D = () => Mt.locale, n = new Proxy({}, { get: (t, e) => Mt.strings[e] }), H = (t) => t.split(".")[0], L = (t, e, i) => i || t.states[e]?.attributes.friendly_name || e, $ = (t) => !t || t.state === "unavailable" || t.state === "unknown", rt = (t, e, i) => i ?? (!!e && t.entities?.[e]?.platform === "powercalc"), je = (t) => new Intl.NumberFormat(D(), { minimumFractionDigits: t, maximumFractionDigits: t });
function P(t, e = 1) {
  return je(e).format(t);
}
function E(t, e) {
  const i = e ? t.states[e] : void 0;
  if ($(i)) return;
  const s = Number(i.state);
  if (Number.isNaN(s)) return;
  const a = String(i.attributes.unit_of_measurement || "W").toLowerCase();
  return a === "kw" ? s * 1e3 : a === "mw" ? s * 1e6 : s;
}
function $t(t, e) {
  const i = e ? t.states[e] : void 0;
  if ($(i)) return;
  const s = Number(i.state);
  if (Number.isNaN(s)) return;
  const a = String(i.attributes.unit_of_measurement || "kWh").toLowerCase();
  return a === "wh" ? s / 1e3 : a === "mwh" ? s * 1e3 : s;
}
function M(t, e = !1) {
  if (t === void 0) return "—";
  const i = Math.abs(t);
  return (e ? "~" : "") + (i >= 1e3 ? `${P(i / 1e3, 1)} kW` : `${P(i, 0)} W`);
}
const et = (t) => t === void 0 ? "—" : `${P(t, 1)} kWh`;
function T(t, e) {
  const i = Number(t);
  if (t == null || Number.isNaN(i)) return "—";
  const s = e ?? (Number.isInteger(i) ? 0 : 1);
  return `${P(i, s)}°`;
}
function J(t) {
  return (typeof t == "number" ? new Date(t) : new Date(t)).toLocaleTimeString(D(), { hour: "2-digit", minute: "2-digit" });
}
function lt(t) {
  if (!t) return n.never;
  const e = new Date(t), i = (Date.now() - e.getTime()) / 1e3;
  if (i < 60) return n.justNow;
  if (i < 3600) return n.minAgo(Math.round(i / 60));
  const s = /* @__PURE__ */ new Date();
  if (e.toDateString() === s.toDateString()) return n.todayAt(J(t));
  const a = new Date(s.getTime() - 864e5);
  return e.toDateString() === a.toDateString() ? n.yesterdayAt(J(t)) : n.dateAt(e.toLocaleDateString(D(), { day: "numeric", month: "short" }), J(t));
}
const Fe = ["door", "window", "garage_door", "opening"];
function S(t, e) {
  const i = H(e), s = t.states[e];
  switch (i) {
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
      const a = s?.attributes.device_class;
      return Fe.includes(a) ? "opening" : a === "motion" || a === "occupancy" || a === "presence" ? "motion" : "sensor";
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
function Ct(t, e) {
  const i = S(t, e), s = t.states[e], a = s?.attributes.device_class;
  switch (i) {
    case "light":
      return "light";
    case "media":
      return "tv";
    case "cover":
      return a === "garage" || a === "gate" ? "garage" : "window";
    case "climate":
      return "thermo";
    case "camera":
      return "cam";
    case "opening":
      return a === "window" ? "window" : a === "garage_door" ? "garage" : "door";
    case "motion":
      return "sensor";
    case "lock":
      return "lock";
    case "action":
      return "play";
    case "switch":
      return H(e) === "fan" ? "fan" : H(e) === "humidifier" ? "drop" : /lav|wash|dish|asciug|dryer/i.test(e + (s?.attributes.friendly_name || "")) ? "wash" : "plug";
    default:
      return "sensor";
  }
}
const Be = (t) => n.kind[t];
function We(t, e) {
  return H(e) === "humidifier" ? n.kind[t.states[e]?.attributes.device_class === "dehumidifier" ? "dehumidifier" : "humidifier"] : Be(S(t, e));
}
function F(t, e) {
  const i = t.states[e];
  if ($(i)) return !1;
  switch (S(t, e)) {
    case "cover":
      return i.state === "open" || i.state === "opening";
    case "lock":
      return i.state === "unlocked";
    case "media":
      return i.state !== "off" && i.state !== "standby";
    case "climate":
      return i.state !== "off";
    case "camera":
      return i.state !== "off";
    case "sensor":
    case "action":
    case "other":
      return !1;
    default:
      return i.state === "on";
  }
}
function Yt(t, e) {
  return ["light", "switch", "media", "climate", "lock"].includes(S(t, e));
}
function te(t) {
  if (!t) return !1;
  const e = t.attributes.supported_color_modes || [];
  return e.length ? e.some((i) => i !== "onoff") : t.attributes.brightness !== void 0;
}
function ee(t) {
  const e = t?.attributes.brightness;
  return e ? Math.max(1, Math.round(e / 255 * 100)) : 0;
}
const bt = (t) => n.hvac[t] || t;
function ie(t, e, i) {
  const s = t.entities?.[e]?.device_id;
  if (!(!s || !t.entities))
    return Object.keys(t.entities).find(
      (a) => a !== e && t.entities[a].device_id === s && !!t.states[a] && i(a, t.states[a])
    );
}
const Ve = (t, e) => ie(t, e, (i, s) => i.startsWith("sensor.") && s.attributes.device_class === "temperature" && !$(s)), Ge = (t, e) => ie(t, e, (i, s) => i.startsWith("select.") && /timer/i.test(`${i} ${s.attributes.friendly_name || ""}`) && Array.isArray(s.attributes.options));
function ft(t) {
  if (/^(cancel|off|none|0h?)$/i.test(t)) return n.timerNone;
  const e = t.match(/^(\d+)\s*h$/i);
  if (e) return n.hours(Number(e[1]));
  const i = t.match(/^(\d+)\s*(m|min)$/i);
  return i ? n.minutes(Number(i[1])) : t;
}
function se(t, e) {
  const i = t.states[e], s = [], a = i?.attributes.current_humidity;
  a !== void 0 && s.push(n.humidity(`${P(Number(a), 0)}%`));
  const o = Ve(t, e);
  return o && s.push(T(t.states[o].state)), s.join(" · ");
}
function Et(t, e) {
  const i = t.states[e];
  if (!i) return n.entityNotFound;
  if (i.state === "unavailable") return n.unreachable;
  if (i.state === "unknown") return n.unknownState;
  switch (S(t, e)) {
    case "light":
      return i.state !== "on" ? n.off : te(i) ? `${n.on} · ${ee(i)}%` : n.on;
    case "switch":
      if (H(e) === "humidifier") {
        const a = se(t, e), o = i.state === "on" ? n.humRunning : n.humOff;
        return a ? `${o} · ${a}` : o;
      }
      return i.state === "on" ? n.on : n.off;
    case "media": {
      if (i.state === "off" || i.state === "standby") return n.off;
      const a = i.attributes.media_title || i.attributes.source;
      return a ? `${n.on} · ${a}` : n.on;
    }
    case "cover": {
      const a = { open: n.open, closed: n.closed, opening: n.coverOpening, closing: n.coverClosing }, o = i.attributes.current_position;
      return i.state === "open" && o !== void 0 && o < 100 ? n.openAt(o) : a[i.state] || i.state;
    }
    case "climate":
      return i.state === "off" ? n.climateOff : `${bt(i.state)} · ${T(i.attributes.temperature)}${i.attributes.current_temperature !== void 0 ? ` · ${n.roomTemp(T(i.attributes.current_temperature))}` : ""}`;
    case "camera":
      return i.state === "recording" ? n.camRecording : i.state === "streaming" ? n.camStreaming : n.camIdle;
    case "opening":
      return i.state === "on" ? n.open : n.closed;
    case "motion":
      return i.state === "on" ? n.motion : n.noMotion;
    case "lock":
      return i.state === "locked" ? n.locked : i.state === "unlocked" ? n.unlocked : i.state;
    case "action":
      return i.attributes.last_triggered ? n.lastTime(lt(i.attributes.last_triggered)) : n.tapToRun;
    case "sensor": {
      if (H(e) === "binary_sensor") return i.state === "on" ? n.sensorActive : n.sensorIdle;
      const a = i.attributes.unit_of_measurement, o = Number(i.state), r = Number.isNaN(o) ? i.state : P(o, Number.isInteger(o) ? 0 : 1);
      return a ? `${r} ${a}` : String(r);
    }
    default:
      return i.state;
  }
}
function qe(t, e) {
  const i = [];
  return (e.rooms || []).forEach((s, a) => {
    const o = q(s, a);
    for (const r of s.devices || []) {
      const c = typeof r == "string" ? { entity: r } : r;
      i.push({ entity: c.entity, name: L(t, c.entity, c.name), room: s.name, roomId: o, power: c.power, estimated: rt(t, c.power, c.estimated) });
    }
  }), i;
}
const q = (t, e) => t.id || `stanza-${e}`, yt = (t) => typeof t.todo == "string" ? t.todo : t.todo?.entity, ct = (t) => (t || []).map((e) => typeof e == "string" ? e : e.entity);
function ht(t, e, i) {
  const s = [
    ...e.todo ? [e.todo] : [],
    ...e.openings || [],
    ...e.cameras || [],
    ...e.scenes || [],
    ...(e.rooms || []).flatMap((a) => a.devices || [])
  ];
  for (const a of s) if (typeof a != "string" && a.entity === i && a.name) return a.name;
  return L(t, i);
}
async function Ke(t, e, i) {
  const s = S(t, e), a = F(t, e), o = H(e), r = { entity_id: e };
  if (s === "lock")
    return await t.callService("lock", a ? "lock" : "unlock", {}, r), `${i}: ${a ? n.msgLocked : n.msgUnlocked}`;
  if (s === "climate")
    return await t.callService(o, a ? "turn_off" : "turn_on", {}, r), `${i}: ${a ? n.msgOffClimate : n.msgOnClimate}`;
  const c = o === "input_boolean" || o === "light" || o === "switch" || o === "fan" || o === "media_player" || o === "humidifier" ? o : "homeassistant";
  return await t.callService(c, a ? "turn_off" : "turn_on", {}, r), `${i}: ${a ? n.msgOff : n.msgOn}`;
}
async function mt(t, e, i) {
  const s = H(e), a = { entity_id: e };
  return s === "scene" ? await t.callService("scene", "turn_on", {}, a) : s === "script" ? await t.callService("script", "turn_on", {}, a) : s === "button" || s === "input_button" ? await t.callService(s, "press", {}, a) : s === "automation" && await t.callService("automation", "trigger", {}, a), `${i}: ${n.msgStarted}`;
}
const Wt = {
  light: "var(--accent)",
  media: "var(--tint-media)",
  switch: "var(--tint-switch)",
  cover: "var(--tint-cover)",
  climate: "var(--tint-wash)",
  lock: "var(--tint-media)",
  opening: "var(--tint-media)",
  motion: "var(--tint-media)"
};
function Xe(t, e) {
  const i = t.hass, s = S(i, e);
  if (s === "opening" || s === "motion") return i.states[e]?.state === "on" ? Wt[s] : void 0;
  if (F(i, e))
    return s === "switch" && Ct(i, e) === "wash" ? "var(--tint-wash)" : Wt[s];
}
function Tt(t, e, i) {
  const s = F(t.hass, e);
  return d`<button
    class="switch"
    aria-pressed=${s ? "true" : "false"}
    aria-label=${n.toggleLabel(i)}
    ?disabled=${$(t.hass.states[e])}
    @click=${() => t.act(() => Ke(t.hass, e, i))}
  >
    <span></span>
  </button>`;
}
function Ze(t, e, i) {
  const s = t.hass.states[e], a = t.dragging[e] ?? ee(s);
  return d`<input
    type="range"
    min="1"
    max="100"
    .value=${String(a)}
    aria-label=${n.brightnessLabel(i)}
    @input=${(o) => t.dragging = { ...t.dragging, [e]: Number(o.target.value) }}
    @change=${(o) => {
    const r = Number(o.target.value);
    t.act(async () => {
      await t.hass.callService("light", "turn_on", { brightness_pct: r }, { entity_id: e });
      const { [e]: c, ...l } = t.dragging;
      return t.dragging = l, n.brightnessMsg(i, r);
    });
  }}
  />`;
}
function Je(t, e, i) {
  const s = (a, o) => () => t.act(async () => (await t.hass.callService("cover", a, {}, { entity_id: e }), `${i}: ${o}`));
  return d`<div class="mini-btns">
    <button aria-label=${n.coverOpen(i)} @click=${s("open_cover", n.msgCoverOpening)}>${y("up", 18)}</button>
    <button aria-label=${n.coverStop(i)} @click=${s("stop_cover", n.msgCoverStopped)}>${y("stop", 16)}</button>
    <button aria-label=${n.coverClose(i)} @click=${s("close_cover", n.msgCoverClosing)}>${y("down", 18)}</button>
  </div>`;
}
function ae(t, e, i, s) {
  const a = t.hass.states[e], o = a?.attributes.entity_picture, r = o ? `${o}${o.includes("?") ? "&" : "?"}t=${t.tick}` : "";
  return d`<div class="cam-img">
    ${r ? d`<img src=${r} alt=${n.lastImage(i)} loading="lazy" />` : p}
    <span class="tag"><span class="dot" style="background: ${$(a) ? "var(--ink-2)" : "#ff5a4f"}"></span>${i}</span>
    <span class="when">${$(a) ? n.unreachable : s || ""}</span>
  </div>`;
}
function Qe(t, e, i = {}) {
  const s = t.hass, a = s.states[e.entity], o = S(s, e.entity);
  if (o === "camera")
    return d`<div class="card glass wide" style="gap: 12px; min-height: 0">${ae(t, e.entity, e.name, i.showRoom ? e.room : "")}</div>`;
  const r = Xe(t, e.entity), c = E(s, e.power), l = o === "light" && F(s, e.entity) && te(a);
  return d`<div
    class="card glass ${r ? "tinted" : ""} ${$(a) ? "off-line" : ""}"
    style=${r ? `--tint: ${r}` : ""}
  >
    <div class="top">
      <span class="ico">${y(Ct(s, e.entity), 22)}</span>
      ${Yt(s, e.entity) ? Tt(t, e.entity, e.name) : p}
      ${o === "cover" ? Je(t, e.entity, e.name) : p}
      ${o === "action" ? d`<button class="run" @click=${() => t.act(() => mt(s, e.entity, e.name))}>${n.run}</button>` : p}
    </div>
    <div>
      <div class="name">${e.name}</div>
      <div class="status">${i.showRoom ? `${e.room} · ` : ""}${Et(s, e.entity)}</div>
      ${l ? Ze(t, e.entity, e.name) : p}
      ${c !== void 0 && c > 0.5 ? d`<div class="status">${n.using(M(c, e.estimated))}</div>` : p}
    </div>
  </div>`;
}
function Ye(t, e) {
  const i = t.hass, s = i.states[e], a = L(i, e);
  if (!s) return d`<div class="glass climate"><p class="muted">${n.climateMissing(e)}</p></div>`;
  const o = Number(s.attributes.target_humidity_step) || 5, r = Number(s.attributes.min_humidity ?? 30), c = Number(s.attributes.max_humidity ?? 80), l = Number(s.attributes.humidity), u = se(i, e), h = s.state !== "on", m = $(s) || Number.isNaN(l), g = (b) => `${P(b, 0)}%`, v = (b) => t.act(async () => {
    const N = Math.min(c, Math.max(r, Math.round(b / o) * o));
    return await i.callService("humidifier", "set_humidity", { humidity: N }, { entity_id: e }), n.humMsg(a, g(N));
  }), _ = s.attributes.available_modes || [], z = (b) => n.humModes[b] || b, O = (b, N, f) => d`<button aria-pressed=${b ? "true" : "false"} ?disabled=${$(s)} @click=${() => t.act(f)}>
      ${N}
    </button>`;
  return d`<div class="glass climate">
    <div class="row">
      <div>
        <div class="muted">${a}</div>
        <div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px; flex-wrap: wrap">
          <span class="big">${Number.isNaN(l) ? "—" : g(l)}</span>
          <span class="muted"
            >${$(s) ? n.unreachable : h ? n.climateIsOff : n.humTarget}${u ? ` · ${u}` : ""}</span
          >
        </div>
      </div>
      <div class="stepper">
        <button aria-label=${n.lowerHumidity} ?disabled=${m || l <= r} @click=${() => v(l - o)}>
          ${y("minus", 22)}
        </button>
        <button aria-label=${n.raiseHumidity} ?disabled=${m || l >= c} @click=${() => v(l + o)}>
          ${y("plus", 22)}
        </button>
      </div>
    </div>
    <div class="modes" role="group" aria-label=${n.modes}>
      ${O(h, n.humOff, async () => (await i.callService("humidifier", "turn_off", {}, { entity_id: e }), `${a}: ${n.humOff.toLowerCase()}`))}
      ${_.length ? _.map(
    (b) => O(!h && s.attributes.mode === b, z(b), async () => (h && await i.callService("humidifier", "turn_on", {}, { entity_id: e }), await i.callService("humidifier", "set_mode", { mode: b }, { entity_id: e }), `${a}: ${z(b).toLowerCase()}`))
  ) : O(!h, n.humRunning, async () => (await i.callService("humidifier", "turn_on", {}, { entity_id: e }), `${a}: ${n.humRunning.toLowerCase()}`))}
    </div>
    ${ti(t, e, a)}
  </div>`;
}
function ti(t, e, i) {
  const s = t.hass, a = Ge(s, e);
  if (!a) return p;
  const o = s.states[a], r = o.attributes.options, c = ft(o.state) !== n.timerNone;
  return d`<label class="timer ${c ? "active" : ""}">
    ${y("clock", 18)} ${n.timer}
    <select
      .value=${o.state}
      ?disabled=${$(o)}
      @change=${(l) => {
    const u = l.target.value;
    t.act(async () => (await s.callService("select", "select_option", { option: u }, { entity_id: a }), n.timerMsg(i, ft(u))));
  }}
    >
      ${r.map((l) => d`<option value=${l} ?selected=${l === o.state}>${ft(l)}</option>`)}
    </select>
  </label>`;
}
function ei(t, e) {
  if (e.startsWith("humidifier.")) return Ye(t, e);
  const i = t.hass, s = i.states[e], a = L(i, e);
  if (!s) return d`<div class="glass climate"><p class="muted">${n.climateMissing(e)}</p></div>`;
  const o = Number(s.attributes.target_temp_step) || 0.5, r = Number(s.attributes.min_temp ?? 16), c = Number(s.attributes.max_temp ?? 30), l = Number(s.attributes.temperature), u = (g) => t.act(async () => {
    const v = Math.min(c, Math.max(r, Math.round(g / o) * o));
    return await i.callService("climate", "set_temperature", { temperature: v }, { entity_id: e }), `${a}: ${T(v)}`;
  }), h = (s.attributes.hvac_modes || []).filter((g) => g !== "heat_cool" || !(s.attributes.hvac_modes || []).includes("auto")), m = s.state === "off";
  return d`<div class="glass climate">
    <div class="row">
      <div>
        <div class="muted">${a}</div>
        <div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px; flex-wrap: wrap">
          <span class="big">${Number.isNaN(l) ? "—" : T(l)}</span>
          <span class="muted">${m ? n.climateIsOff : n.climateSet}${s.attributes.current_temperature !== void 0 ? d` · ${n.roomTemp(T(s.attributes.current_temperature))}` : p}</span>
        </div>
      </div>
      <div class="stepper">
        <button aria-label=${n.lowerTemp} ?disabled=${Number.isNaN(l)} @click=${() => u(l - o)}>
          ${y("minus", 22)}
        </button>
        <button aria-label=${n.raiseTemp} ?disabled=${Number.isNaN(l)} @click=${() => u(l + o)}>
          ${y("plus", 22)}
        </button>
      </div>
    </div>
    ${h.length ? d`<div class="modes" role="group" aria-label=${n.modes}>
          ${h.map(
    (g) => d`<button
              aria-pressed=${s.state === g ? "true" : "false"}
              @click=${() => t.act(async () => (await i.callService("climate", "set_hvac_mode", { hvac_mode: g }, { entity_id: e }), `${a}: ${bt(g).toLowerCase()}`))}
            >
              ${bt(g)}
            </button>`
  )}
        </div>` : p}
  </div>`;
}
function ii(t) {
  const e = t.hass, i = t.config.energy;
  if (!i?.solar_power && !i?.house_power) return p;
  const s = E(e, i.solar_power), a = E(e, i.house_power), o = rt(e, i.house_power, i.house_estimated);
  let r = E(e, i.grid_power);
  const c = r === void 0 && o;
  r === void 0 && s !== void 0 && a !== void 0 && (r = a - s);
  const l = $t(e, i.solar_today);
  return d`<div class="solar">
    <div class="panel-head">
      <h3>${n.solar}</h3>
      <span style="font-size: 13px">${i.peak || ""}</span>
    </div>
    <div style="display: flex; align-items: baseline; gap: 8px">
      <span style="font-size: 46px; font-weight: 650; line-height: 1">${s === void 0 ? "—" : M(s).split(" ")[0]}</span>
      <span style="font-size: 16px">${s === void 0 ? "" : M(s).split(" ")[1]} ${n.now}</span>
    </div>
    <div class="stats">
      <div><b>${M(a, o)}</b>${n.houseUse}</div>
      <div><b>${M(r, c)}</b>${r === void 0 ? n.grid : r > 0 ? n.fromGrid : n.toGrid}</div>
      ${l !== void 0 ? d`<div><b>${et(l)}</b>${n.producedToday}</div>` : p}
    </div>
  </div>`;
}
function si(t) {
  const e = t.hass, i = t.config.weather;
  if (!i) return p;
  const s = e.states[i];
  if (!s) return p;
  const a = t.forecast.slice(0, 4), o = a[0];
  return d`<div class="glass panel">
    <div class="panel-head">
      <h3>${n.weather}</h3>
      <span class="muted">${s.attributes.friendly_name || ""}</span>
    </div>
    <div class="wx-now">
      <span style="color: var(--accent); display: flex">${y(Bt(s.state), 44)}</span>
      <b>${T(s.attributes.temperature, 0)}</b>
      <span class="muted"
        >${n.conditions[s.state] || s.state}${o ? d`<br />max ${T(o.temperature, 0)} · min ${T(o.templow, 0)}` : p}</span
      >
    </div>
    ${a.length > 1 ? d`<div class="wx-days">
          ${a.slice(1).concat(t.forecast.slice(4, 5)).slice(0, 4).map((r) => {
    const c = new Date(r.datetime).toLocaleDateString(D(), { weekday: "short" });
    return d`<div>
              <span class="muted" style="text-transform: capitalize">${c.replace(".", "")}</span>
              <span style="color: var(--accent); display: flex">${y(Bt(r.condition), 20)}</span>
              <b>${T(r.temperature, 0)}</b>
              <span class="muted">${T(r.templow, 0)}</span>
            </div>`;
  })}
        </div>` : p}
  </div>`;
}
function ne(t) {
  const e = t.hass, i = t.config.alarm;
  if (!i) return p;
  const s = e.states[i];
  if (!s) return d`<div class="glass panel"><p class="muted">${n.alarmMissing(i)}</p></div>`;
  const a = Number(s.attributes.supported_features || 0), o = [["disarmed", n.alarmOff, "alarm_disarm"]];
  (a & 1 || !a) && o.push(["armed_home", n.alarmHome, "alarm_arm_home"]), a & 4 && o.push(["armed_night", n.alarmNight, "alarm_arm_night"]), (a & 2 || !a) && o.push(["armed_away", n.alarmAway, "alarm_arm_away"]);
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
        />` : p}
    <div class="seg" role="group" aria-label=${n.alarmModes}>
      ${o.map(
    ([c, l, u]) => d`<button
          aria-pressed=${s.state === c ? "true" : "false"}
          @click=${() => t.act(async () => {
      const h = {};
      return r && t.alarmCode && (h.code = t.alarmCode), await e.callService("alarm_control_panel", u, h, { entity_id: i }), t.alarmCode = "", n.alarmMsg(l.toLowerCase());
    })}
        >
          ${l}
        </button>`
  )}
    </div>
    <span class="muted">${n.alarmHint[s.state] || s.state}</span>
  </div>`;
}
function oe(t) {
  const e = t.hass, i = ct(t.config.openings);
  if (!i.length) return p;
  const s = i.filter((a) => e.states[a]?.state === "on").length;
  return d`<div class="glass panel">
    <div class="panel-head">
      <h3>${n.openings}</h3>
      <span class="muted">${s ? n.nOpen(s) : n.allClosed}</span>
    </div>
    <div class="list">
      ${i.map((a) => {
    const o = e.states[a], r = o ? $(o) ? n.unreachableShort : o.state === "on" ? n.open : n.closed : n.notFoundShort, c = o?.state === "on" ? "var(--warn)" : $(o) ? "var(--ink-2)" : "var(--ok)";
    return d`<div class="item">
          <span>${ht(e, t.config, a)}</span>
          <span class="r"><span class="dot" style="background: ${c}"></span>${r}</span>
        </div>`;
  })}
    </div>
  </div>`;
}
function re(t, e = n.scenes) {
  const i = t.hass, s = t.config.scenes || [], a = t.devices.filter((r) => H(r.entity) === "light"), o = a.filter((r) => F(i, r.entity));
  return !s.length && !a.length ? p : d`<div class="glass panel">
    <div class="panel-head"><h3>${e}</h3></div>
    <div class="scenes">
      ${s.map((r) => {
    const c = L(i, r.entity, r.name), l = () => t.act(() => mt(i, r.entity, c)), u = t.confirming === r.entity;
    return d`<button
          class=${u ? "confirming" : ""}
          @click=${() => r.confirm ? t.confirmOr(r.entity, l) : l()}
        >
          ${u ? `${r.confirm} ${n.tapAgain}` : c}
        </button>`;
  })}
      ${a.length ? d`<button
            ?disabled=${!o.length}
            @click=${() => t.act(async () => (await i.callService("light", "turn_off", {}, { entity_id: o.map((r) => r.entity) }), n.lightsOffMsg))}
          >
            ${n.lightsOff} · ${o.length ? n.nLightsOn(o.length) : n.allLightsOff}
          </button>` : p}
    </div>
  </div>`;
}
const Vt = (t) => t === void 0 ? void 0 : Array.isArray(t) ? t : [t];
function ai(t) {
  const e = t.hass, i = (t.config.alerts || []).filter((s) => {
    const a = e.states[s.entity];
    if (!a) return !1;
    const o = Vt(s.state), r = Vt(s.state_not);
    return o ? o.includes(a.state) : r ? !r.includes(a.state) : a.state === "on";
  });
  return i.length ? d`<div class="glass panel">
    <div class="panel-head"><h3>${n.alerts}</h3></div>
    <div class="alerts">
      ${i.map(
    (s) => d`<div class="alert ${s.level === "warn" ? "warn" : ""}">
          <span>${s.text}</span>
          ${s.detail && e.states[s.detail] ? d`<b>${Et(e, s.detail)}</b>` : p}
        </div>`
  )}
    </div>
  </div>` : p;
}
function ni(t) {
  const e = t.hass, i = yt(t.config);
  if (!i) return p;
  if (!e.states[i]) return d`<div class="glass panel"><p class="muted">${n.listMissing(i)}</p></div>`;
  const a = t.todoItems || [], o = a.filter((h) => h.status === "needs_action"), r = a.filter((h) => h.status === "completed"), c = ht(e, t.config, i), l = (h) => {
    const m = h.querySelector("input"), g = m.value.trim();
    g && t.act(async () => (await e.callService("todo", "add_item", { item: g }, { entity_id: i }), m.value = "", n.added(g)));
  }, u = (h, m) => t.act(async () => {
    await e.callService("todo", "update_item", { item: h, status: m }, { entity_id: i });
  });
  return d`<div class="glass panel">
    <div class="panel-head">
      <h3>${c}</h3>
      <span class="muted">${o.length ? n.nToDo(o.length) : n.allDone}</span>
    </div>
    <form
      class="todo-add"
      @submit=${(h) => {
    h.preventDefault(), l(h.target);
  }}
    >
      <input type="text" placeholder=${n.addPlaceholder} aria-label=${n.addToList} enterkeyhint="done" />
      <button type="submit" aria-label=${n.add}>${y("plus", 20)}</button>
    </form>
    ${t.todoItems === void 0 ? d`<p class="muted">${n.loadingList}</p>` : d`<div class="list">
          ${o.map(
    (h) => d`<button class="todo-item" @click=${() => u(h.uid, "completed")}>
              <span class="box"></span>${h.summary}
            </button>`
  )}
          ${r.slice(0, 5).map(
    (h) => d`<button class="todo-item done" @click=${() => u(h.uid, "needs_action")}>
              <span class="box">${y("check", 16)}</span>${h.summary}
            </button>`
  )}
        </div>`}
    ${r.length ? d`<button
          class="link-btn"
          @click=${() => t.act(async () => (await e.callService("todo", "remove_completed_items", {}, { entity_id: i }), n.completedRemoved))}
        >
          ${n.removeCompleted(r.length)}
        </button>` : p}
  </div>`;
}
const oi = (t) => {
  if (!t) return "";
  try {
    const e = new URL(t);
    return decodeURIComponent(e.pathname.replace(/^\/+|\/+$/g, "")) || e.host;
  } catch {
    return t;
  }
};
function ri(t) {
  const e = t.hass, i = t.config.screens || [];
  return i.length ? d`<div class="glass panel">
    <div class="panel-head"><h3>${n.screens}</h3></div>
    <div class="screens">
      ${i.map((s) => {
    const a = (b) => b ? e.states[b] : void 0, o = a(s.battery), r = o && !$(o) ? Number(o.state) : NaN, c = s.charging ? a(s.charging)?.state === "on" : !!o?.attributes.charging, l = [s.battery, s.screen, s.page, s.last_seen].filter(Boolean), u = l.length > 0 && l.every((b) => $(e.states[b]));
    let h = "", m = !1;
    const g = a(s.last_seen);
    if (g && !$(g)) {
      const b = new Date(g.state), N = (Date.now() - b.getTime()) / 6e4, f = (/* @__PURE__ */ new Date()).getHours(), [x, B] = s.quiet_hours || [0, 0];
      m = !(x !== B && (x > B ? f >= x || f < B : f >= x && f < B)) && N > (s.stale_after || 60);
      const ce = b.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
      h = m ? ce ? n.staleSince(J(g.state)) : n.staleFrom(lt(g.state)) : n.updated(lt(g.state));
    }
    const v = a(s.screen), _ = [
      u ? n.unreachable : "",
      !u && v && !$(v) ? v.state === "on" ? n.screenOn : n.screenOff : "",
      !u && s.page ? oi(a(s.page)?.state) : "",
      h
    ].filter(Boolean), z = Number.isFinite(r) && r < 20 && !c, O = !!s.reload && !!a(s.reload) && a(s.reload).state !== "unavailable";
    return d`<div class="screen ${m || u ? "warn" : ""}">
          <div class="top" style="display: flex; align-items: center; gap: 12px">
            <span class="ico">${y(s.kind === "kindle" ? "ereader" : "tablet", 22)}</span>
            <div style="min-width: 0; flex: 1">
              <div class="name">${s.name}</div>
              <div class="muted">${_.join(" · ") || "—"}</div>
            </div>
          </div>
          ${Number.isFinite(r) ? d`<div class="battery">
                <div class="meter" role="img" aria-label=${n.batteryAt(Math.round(r))}>
                  <span style="width: ${Math.max(2, Math.min(100, r))}%; background: ${z ? "var(--warn)" : "var(--ok)"}"></span>
                </div>
                <span><b>${Math.round(r)}%</b>${c ? d` · ${y("bolt", 14)} ${n.charging}` : p}</span>
              </div>` : p}
          ${v && !$(v) || O ? d`<div class="screen-acts">
                ${O ? d`<button
                      class="run"
                      @click=${() => t.act(async () => (await e.callService("button", "press", {}, { entity_id: s.reload }), n.panelReloaded(s.name)))}
                    >
                      ${y("refresh", 16)} ${n.reload}
                    </button>` : p}
                ${v && !$(v) ? d`<span style="display: flex; align-items: center; gap: 4px; margin-left: auto" class="muted"
                      >${n.screen} ${Tt(t, s.screen, n.screenOf(s.name))}</span
                    >` : p}
              </div>` : p}
        </div>`;
  })}
    </div>
  </div>` : p;
}
function li(t) {
  const e = t.config.rooms || [];
  if (!e.length)
    return d`<div class="glass empty">
      ${n.noRooms}<br />${n.noRoomsHint}
    </div>`;
  const i = t.roomId, s = e.find((c, l) => q(c, l) === i), a = t.devices.filter((c) => c.roomId === i), o = (c) => c === "camera" ? 3 : c === "sensor" || c === "opening" || c === "motion" ? 2 : 1, r = [...a].sort((c, l) => o(S(t.hass, c.entity)) - o(S(t.hass, l.entity)));
  return d`
    <div class="chips" role="group" aria-label=${n.rooms}>
      ${e.map((c, l) => {
    const u = q(c, l);
    return d`<button class="chip" aria-pressed=${u === i ? "true" : "false"} @click=${() => t.setRoom(u)}>
          ${c.name}
        </button>`;
  })}
    </div>
    <div class="layout">
      <div class="main">
        ${ai(t)} ${s.climate ? ei(t, s.climate) : p}
        ${r.length ? d`<div class="grid">${r.map((c) => Qe(t, c))}</div>` : d`<div class="glass empty">${n.noDevicesIn(s.name)}</div>`}
        ${re(t, n.scenesAndControls)}
      </div>
      <div class="side">${ii(t)} ${si(t)} ${ni(t)} ${ne(t)} ${oe(t)}</div>
    </div>
  `;
}
function ci(t) {
  const e = t.hass, i = t.config.rooms || [], s = t.devices, a = t.deviceFilter === "tutte" ? s : s.filter((l) => l.roomId === t.deviceFilter), o = s.filter((l) => F(e, l.entity)).length, r = s.filter((l) => $(e.states[l.entity])).length, c = [["tutte", n.allRooms], ...i.map((l, u) => [q(l, u), l.name])];
  return d`
    <div class="section-head">
      <h2>${n.navDevices}</h2>
      <span class="muted">${n.devicesSummary(s.length, i.length, o, r)}</span>
    </div>
    ${ri(t)}
    <div class="chips" role="group" aria-label=${n.filterByRoom}>
      ${c.map(
    ([l, u]) => d`<button
          class="chip"
          aria-pressed=${t.deviceFilter === l ? "true" : "false"}
          @click=${() => t.deviceFilter = l}
        >
          ${u}
        </button>`
  )}
    </div>
    ${a.length ? d`<div class="grid">
          ${a.map((l) => {
    const u = e.states[l.entity], h = S(e, l.entity), m = F(e, l.entity) || (h === "opening" || h === "motion") && u?.state === "on", g = E(e, l.power);
    return d`<div class="card glass ${$(u) ? "off-line" : ""}" style="gap: 14px">
              <div class="top">
                <span class="ico" style=${m ? "background: var(--accent); color: var(--on-tint)" : ""}>
                  ${y(Ct(e, l.entity), 22)}
                </span>
                ${Yt(e, l.entity) ? Tt(t, l.entity, l.name) : p}
                ${h === "action" ? d`<button class="run" @click=${() => t.act(() => mt(e, l.entity, l.name))}>${n.run}</button>` : p}
              </div>
              <div>
                <div class="name">${l.name}</div>
                <div class="status">${l.room} · ${We(e, l.entity)}</div>
              </div>
              <div class="meta">
                <span class="muted">${Et(e, l.entity)}</span>
                ${l.power ? d`<b>${M(g, l.estimated)}</b>` : p}
              </div>
            </div>`;
  })}
        </div>` : d`<div class="glass empty">${n.noDevicesHere}</div>`}
  `;
}
async function di(t) {
  const e = t.config.energy || {}, i = [e.house_total, e.solar_total].filter(Boolean);
  if (!i.length) return [];
  const s = /* @__PURE__ */ new Date();
  s.setHours(0, 0, 0, 0), s.setDate(s.getDate() - 6);
  try {
    const a = await t.hass.callWS({
      type: "recorder/statistics_during_period",
      start_time: s.toISOString(),
      end_time: (/* @__PURE__ */ new Date()).toISOString(),
      statistic_ids: i,
      period: "day",
      types: ["change"],
      units: { energy: "kWh" }
    }), o = [];
    for (let c = 0; c < 7; c++) {
      const l = new Date(s.getTime());
      l.setDate(s.getDate() + c), o.push({ label: l.toLocaleDateString(D(), { weekday: "short" }).replace(".", "") });
    }
    const r = (c, l) => {
      if (c)
        for (const u of a[c] || []) {
          const h = typeof u.start == "number" ? u.start : Date.parse(u.start), m = Math.round((h - s.getTime()) / 864e5);
          m >= 0 && m < 7 && u.change != null && (o[m][l] = u.change);
        }
    };
    return r(e.house_total, "used"), r(e.solar_total, "solar"), o;
  } catch {
    return "error";
  }
}
function ui(t) {
  const e = t.config.energy || {};
  if (!e.house_total && !e.solar_total)
    return d`<p class="muted">${n.weekHint}</p>`;
  if (t.week === void 0) return d`<p class="muted">${n.loadingStats}</p>`;
  if (t.week === "error") return d`<p class="muted">${n.statsUnavailable}</p>`;
  const i = Math.max(1, ...t.week.flatMap((a) => [a.used || 0, a.solar || 0])), s = t.week.map((a) => n.weekAria(a.label, et(a.used), et(a.solar))).join("; ");
  return d`<div class="bars" role="img" aria-label=${s}>
    ${t.week.map(
    (a) => d`<div class="day">
        <div class="pair">
          ${e.house_total ? d`<span style="height: ${(a.used || 0) / i * 100}%; background: #8f98a8"></span>` : p}
          ${e.solar_total ? d`<span style="height: ${(a.solar || 0) / i * 100}%; background: var(--accent)"></span>` : p}
        </div>
        <div class="lbl" style="text-transform: capitalize">${a.label}</div>
      </div>`
  )}
  </div>`;
}
function pi(t) {
  const e = t.hass, i = t.config.energy || {}, s = E(e, i.solar_power), a = E(e, i.house_power), o = rt(e, i.house_power, i.house_estimated);
  let r = E(e, i.grid_power);
  const c = r === void 0 && o;
  r === void 0 && s !== void 0 && a !== void 0 && (r = a - s);
  const l = $t(e, i.house_today), u = $t(e, i.solar_today), h = s !== void 0 && a ? Math.min(100, Math.round(Math.min(s, a) / a * 100)) : void 0, m = (i.consumers || []).map((f) => {
    const x = typeof f == "string" ? { entity: f } : f;
    return {
      name: L(e, x.entity, x.name),
      room: x.label || "",
      w: E(e, x.entity),
      est: rt(e, x.entity, x.estimated)
    };
  }), g = t.devices.filter((f) => f.power).map((f) => ({ name: f.name, room: f.room, w: E(e, f.power), est: !!f.estimated })).concat(m).filter((f) => (f.w || 0) > 0.5).sort((f, x) => (x.w || 0) - (f.w || 0)), v = (f) => g.filter((x) => x.est === f).reduce((x, B) => x + (B.w || 0), 0), _ = v(!1), z = v(!0), O = g.filter((f) => f.est).length, b = g.length - O, N = (f) => P(Math.min(100, f / (a || 1) * 100), 0);
  return !i.solar_power && !i.house_power && !g.length ? d`<div class="section-head"><h2>${n.navEnergy}</h2></div>
      <div class="glass empty">${n.noEnergy}<br />${n.noEnergyHint}</div>` : d`
    <div class="section-head">
      <h2>${n.navEnergy}</h2>
      <span class="muted">${i.peak ? n.plant(i.peak) : ""}</span>
    </div>
    <div class="kpis">
      <div class="kpi" style="background: var(--tint-switch)">
        ${n.consumption}<b>${M(a, o)}</b>${[b ? n.nMeasured(b) : "", O ? n.nEstimated(O) : ""].filter(Boolean).join(" · ")}
      </div>
      <div class="kpi" style="background: var(--accent)">
        ${n.sun}<b>${M(s)}</b>${u !== void 0 ? n.today(et(u)) : ""}
      </div>
      <div class="kpi" style="background: var(--tint-wash)">
        ${r === void 0 ? n.gridTitle : r > 0 ? n.fromGridTitle : n.toGridTitle}<b>${M(r, c)}</b>${l !== void 0 ? n.usedToday(et(l)) : ""}
      </div>
    </div>
    <div class="layout">
      <div class="main">
        <div class="glass panel">
          <div class="panel-head" style="flex-wrap: wrap">
            <h3>${n.last7}</h3>
            <div class="legend">
              ${i.house_total ? d`<span><i style="background: #8f98a8"></i>${n.consumption}</span>` : p}
              ${i.solar_total ? d`<span><i style="background: var(--accent)"></i>${n.sun}</span>` : p}
            </div>
          </div>
          ${ui(t)}
        </div>
      </div>
      <div class="side">
        ${h !== void 0 ? d`<div class="glass panel">
              <div class="panel-head">
                <h3>${n.solarShare}</h3>
                <span class="muted">${n.now}</span>
              </div>
              <div style="font-size: 36px; font-weight: 650">${o ? "~" : ""}${h}%</div>
              <div class="meter"><span style="width: ${h}%"></span></div>
              <span class="muted">${n.solarShareText}</span>
            </div>` : p}
        <div class="glass panel">
          <div class="panel-head">
            <h3>${n.usingNow}</h3>
            ${a && (_ || z) ? d`<span class="muted">
                  ${[_ ? n.measuredPct(N(_)) : "", z ? n.estimatedPct(N(z)) : ""].filter(Boolean).join(" · ")}
                </span>` : p}
          </div>
          ${g.length ? d`<div class="list">
                ${g.map(
    (f) => d`<div class="item">
                    <span>${f.name} ${f.room ? d`<span class="muted">· ${f.room}</span>` : p}</span>
                    <span class="r" style="color: var(--ink); font-weight: 600">${M(f.w, f.est)}</span>
                  </div>`
  )}
                ${a !== void 0 && a - _ - z > 5 ? d`<div class="item">
                      <span>${n.other} <span class="muted">· ${n.notMeasured}</span></span>
                      <span class="r">${M(a - _ - z, o)}</span>
                    </div>` : p}
              </div>` : d`<p class="muted">${n.powerHint}</p>`}
        </div>
      </div>
    </div>
  `;
}
async function hi(t) {
  const e = t.hass, i = t.devices.filter((o) => S(e, o.entity) === "motion").map((o) => o.entity), s = [...new Set([t.config.alarm, ...ct(t.config.openings), ...i].filter(Boolean))];
  if (!s.length) return [];
  const a = /* @__PURE__ */ new Date();
  a.setHours(0, 0, 0, 0);
  try {
    return (await e.callWS({
      type: "logbook/get_events",
      start_time: a.toISOString(),
      entity_ids: s
    })).filter((r) => r.entity_id && r.state).map((r) => {
      const c = r.entity_id, l = ht(e, t.config, c);
      let u;
      return c === t.config.alarm ? u = n.alarmIs(n.alarmLog[r.state] || r.state) : S(e, c) === "motion" ? u = r.state === "on" ? n.motionAt(l) : "" : u = r.state === "on" ? n.openedLog(l) : n.closedLog(l), { when: r.when * 1e3, text: u };
    }).filter((r) => r.text).sort((r, c) => c.when - r.when).slice(0, 30);
  } catch {
    return "error";
  }
}
function mi(t) {
  const e = t.hass, i = t.config.cameras ? ct(t.config.cameras) : t.devices.filter((r) => S(e, r.entity) === "camera").map((r) => r.entity), s = (r) => t.devices.find((c) => c.entity === r)?.room, a = ct(t.config.openings).filter((r) => e.states[r]?.state === "on").length, o = t.config.alarm ? e.states[t.config.alarm] : void 0;
  return d`
    <div class="section-head">
      <h2>${n.security}</h2>
      <span class="muted"
        >${o ? `${n.alarmIs(n.alarmLog[o.state] || o.state)} · ` : ""}${n.nCameras(i.length)}${t.config.openings ? ` · ${a ? n.nOpen(a) : n.allClosed}` : ""}</span
      >
    </div>
    <div class="layout">
      <div class="main">
        ${i.length ? d`<div class="grid" style="grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr))">
              ${i.map((r) => ae(t, r, ht(e, t.config, r), s(r)))}
            </div>` : d`<div class="glass empty">${n.noCameras}</div>`}
        <div class="glass panel">
          <div class="panel-head"><h3>${n.todayActivity}</h3></div>
          ${t.activity === void 0 ? d`<p class="muted">${n.loadingEvents}</p>` : t.activity === "error" ? d`<p class="muted">${n.logUnavailable}</p>` : t.activity.length ? d`<div class="list">
                    ${t.activity.map(
    (r) => d`<div class="item"><span>${r.text}</span><span class="r">${J(r.when)}</span></div>`
  )}
                  </div>` : d`<p class="muted">${n.noEvents}</p>`}
        </div>
      </div>
      <div class="side">${ne(t)} ${oe(t)}</div>
    </div>
  `;
}
function gi(t) {
  const e = t.hass, i = t.config.automations, s = i === "all" || i === void 0 ? Object.keys(e.states).filter((o) => o.startsWith("automation.")).sort((o, r) => L(e, o).localeCompare(L(e, r), D())) : i, a = s.filter((o) => e.states[o]?.state === "on").length;
  return d`
    <div class="section-head">
      <h2>${n.automations}</h2>
      <span class="muted">${s.length ? n.activeOf(a, s.length) : ""}</span>
    </div>
    ${re(t)}
    ${s.length ? d`<div class="list" style="gap: 10px">
          ${s.map((o) => {
    const r = e.states[o], c = L(e, o), l = r?.state === "on";
    return d`<div class="glass auto ${$(r) ? "off-line" : ""}">
              <div class="txt">
                <b>${c}</b>
                <span class="muted">${r ? n.lastRun(lt(r.attributes.last_triggered)) : n.entityMissing(o)}</span>
              </div>
              <div class="acts">
                <button
                  class="icon-btn"
                  aria-label=${n.runNow(c)}
                  ?disabled=${!r}
                  @click=${() => t.act(() => mt(e, o, c))}
                >
                  ${y("play", 18)}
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
var fi = Object.defineProperty, A = (t, e, i, s) => {
  for (var a = void 0, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (a = r(e, i, a) || a);
  return a && fi(e, i, a), a;
};
const le = [
  { id: "casa", name: () => n.navHome, icon: "home" },
  { id: "dispositivi", name: () => n.navDevices, icon: "plug" },
  { id: "energia", name: () => n.navEnergy, icon: "bolt" },
  { id: "sicurezza", name: () => n.navSecurity, icon: "shield" },
  { id: "automazioni", name: () => n.navAutomations, icon: "sliders" }
], vi = {
  home: "casa",
  devices: "dispositivi",
  energy: "energia",
  security: "sicurezza",
  automations: "automazioni"
}, Gt = (t) => vi[t || ""] || (le.some((e) => e.id === t) ? t : "casa"), st = (t, e) => {
  try {
    return e !== void 0 && localStorage.setItem(`casa-panel:${t}`, e), localStorage.getItem(`casa-panel:${t}`);
  } catch {
    return null;
  }
}, zt = class zt extends Z {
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
    return this.hass ? qe(this.hass, this.config) : [];
  }
  get roomId() {
    const e = this.config.rooms || [];
    return e.some((i, s) => q(i, s) === this.room) ? this.room : e.length ? q(e[0], 0) : "";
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
      const i = this.config;
      if (this.view = Gt(st(this.key("view")) || i.start_view), this.room = st(this.key("room")) || i.start_room || "", new URLSearchParams(location.search).has("kiosk") && this.dispatchEvent(new CustomEvent("hass-dock-sidebar", { detail: { dock: "always_hidden" }, bubbles: !0, composed: !0 })), i.return_after) {
        const s = () => this.armIdle();
        for (const a of ["pointerdown", "keydown", "wheel"]) this.addEventListener(a, s, { passive: !0 });
        this.armIdle();
      }
    }
    if (this.hass && this.config.todo) {
      const i = this.hass.states[yt(this.config)], s = i ? `${i.state}|${i.last_updated}` : "";
      s !== this.todoStamp && (this.todoStamp = s, this.loadTodo());
    }
    if (e.has("panel")) {
      const i = this.config;
      i.accent && this.style.setProperty("--accent", i.accent), this.toggleAttribute("no-blur", i.blur === !1);
    }
    this.hass && !this.unsubForecast && this.config.weather && this.isConnected && this.subscribeForecast(), this.hass && this.view === "energia" && Date.now() - this.weekLoadedAt > 30 * 6e4 && (this.weekLoadedAt = Date.now(), di(this).then((i) => this.week = i)), this.hass && this.view === "sicurezza" && Date.now() - this.activityLoadedAt > 6e4 && (this.activityLoadedAt = Date.now(), hi(this).then((i) => this.activity = i));
  }
  subscribeForecast() {
    const e = this.config.weather;
    this.unsubForecast = async () => {
    }, this.hass.connection.subscribeMessage(
      (i) => this.forecast = i.forecast || [],
      { type: "weather/subscribe_forecast", forecast_type: "daily", entity_id: e }
    ).then((i) => this.unsubForecast = i).catch(() => this.forecast = []);
  }
  // ---------- azioni condivise dalle viste ----------
  notify(e, i = !1) {
    this.toast = { text: e, error: i }, window.clearTimeout(this.toastTimer), this.toastTimer = window.setTimeout(() => this.toast = void 0, 3200);
  }
  /** Esegue un'azione su Home Assistant e mostra l'esito nel toast. */
  async act(e) {
    try {
      const i = await e();
      i && this.notify(i);
    } catch (i) {
      this.notify(n.failed(i?.message || i), !0);
    }
  }
  /** Ritorno automatico alla vista iniziale dopo un periodo senza tocchi. */
  armIdle() {
    const e = this.config.return_after;
    e && (window.clearTimeout(this.idleTimer), this.idleTimer = window.setTimeout(() => {
      const i = this.config;
      this.view = Gt(i.start_view), i.start_room && (this.room = i.start_room), this.deviceFilter = "tutte", window.scrollTo?.({ top: 0 });
    }, e * 1e3));
  }
  async loadTodo() {
    const e = yt(this.config);
    if (!(!e || !this.hass))
      try {
        const i = await this.hass.callWS({ type: "todo/item/list", entity_id: e });
        this.todoItems = i.items;
      } catch {
        this.todoItems = [];
      }
  }
  /** Prima pressione: chiede conferma; seconda entro 4 secondi: esegue. */
  confirmOr(e, i) {
    if (this.confirming === e) {
      this.confirming = void 0, window.clearTimeout(this.confirmTimer), i();
      return;
    }
    this.confirming = e, window.clearTimeout(this.confirmTimer), this.confirmTimer = window.setTimeout(() => this.confirming = void 0, 4e3);
  }
  setView(e) {
    this.view = e, st(this.key("view"), e), this.renderRoot.querySelector(".page")?.scrollIntoView?.({ block: "start" }), window.scrollTo?.({ top: 0 });
  }
  setRoom(e) {
    this.room = e, st(this.key("room"), e);
  }
  toggleMenu() {
    this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }));
  }
  // ---------- render ----------
  renderHeader() {
    const e = this.config, i = this.hass, s = E(i, e.energy?.solar_power), a = e.alarm ? i.states[e.alarm] : void 0, o = {
      armed_home: "var(--ok)",
      armed_night: "var(--ok)",
      armed_away: "var(--warn)",
      armed_vacation: "var(--warn)",
      arming: "var(--accent)",
      pending: "var(--accent)",
      triggered: "#ff5a4f"
    }, r = a ? n.alarmShort[a.state] || a.state : "", c = a ? o[a.state] || "var(--ink-2)" : "";
    return d`<header>
      <div class="brand">
        ${this.narrow ? d`<button class="icon-btn" aria-label=${n.openMenu} @click=${this.toggleMenu}>
              ${y("menu", 20)}
            </button>` : p}
        ${e.clock ? this.renderClock() : d`<div>
              <h1>${e.title || n.defaultTitle}</h1>
              ${e.subtitle ? d`<p>${e.subtitle}</p>` : p}
              ${this.renderMenu()}
            </div>`}
      </div>
      <div class="pills">
        ${(e.people || []).map((l) => {
      const u = i.states[l];
      if (!u) return p;
      const h = u.state === "home", m = h ? n.personHome : u.state === "not_home" ? n.personAway : u.state;
      return d`<div class="pill">
            <span class="dot" style="background: ${h ? "var(--ok)" : "var(--ink-2)"}"></span>${u.attributes.friendly_name || l} ${m}
          </div>`;
    })}
        ${s !== void 0 ? d`<div class="pill" style="color: var(--ink)">
              <span style="color: var(--accent); display: flex">${y("sun", 18)}</span>${s >= 10 ? n.fromSun(M(s)) : n.noSun}
            </div>` : p}
        ${a && !$(a) ? d`<button class="pill" @click=${() => this.setView("sicurezza")}>
              <span class="dot" style="background: ${c}"></span>${n.alarmPill(r)}
            </button>` : p}
      </div>
    </header>`;
  }
  renderMenu() {
    const e = this.config.menu, i = e ? this.hass.states[e] : void 0;
    return !i || $(i) || !i.state.trim() ? p : d`<p class="menu">${i.state}</p>`;
  }
  renderClock() {
    this.tick;
    const e = /* @__PURE__ */ new Date(), i = e.toLocaleTimeString(D(), { hour: "2-digit", minute: "2-digit" }), s = e.toLocaleDateString(D(), { weekday: "long", day: "numeric", month: "long" }), a = s.charAt(0).toUpperCase() + s.slice(1);
    return d`<div class="clock">
      <h1>${i}</h1>
      <p>${a}</p>
      ${this.renderMenu()}
    </div>`;
  }
  renderView() {
    switch (this.view) {
      case "dispositivi":
        return ci(this);
      case "energia":
        return pi(this);
      case "sicurezza":
        return mi(this);
      case "automazioni":
        return gi(this);
      default:
        return li(this);
    }
  }
  render() {
    if (Ie(this.config?.language || this.hass?.locale?.language || this.hass?.language || navigator.language), !this.hass) return d`<div class="page"><p class="empty">${n.connecting}</p></div>`;
    const e = this.config.background;
    return d`
      <div class="bg ${e ? "photo" : ""}" style=${e ? `background-image: url("${e}")` : ""}></div>
      <div class="page">${this.renderHeader()} ${this.renderView()}</div>
      <nav aria-label=${n.sections}>
        ${le.map(
      (i) => d`<button aria-current=${this.view === i.id ? "page" : "false"} @click=${() => this.setView(i.id)}>
            ${y(i.icon, 20)}<span>${i.name()}</span>
          </button>`
    )}
      </nav>
      ${this.toast ? d`<div class="toast ${this.toast.error ? "err" : ""}" role="status">
            ${this.toast.error ? p : y("check", 18)}${this.toast.text}
          </div>` : p}
    `;
  }
};
zt.styles = He;
let w = zt;
A([
  pt({ attribute: !1 })
], w.prototype, "hass");
A([
  pt({ type: Boolean })
], w.prototype, "narrow");
A([
  pt({ attribute: !1 })
], w.prototype, "panel");
A([
  C()
], w.prototype, "view");
A([
  C()
], w.prototype, "room");
A([
  C()
], w.prototype, "todoItems");
A([
  C()
], w.prototype, "confirming");
A([
  C()
], w.prototype, "deviceFilter");
A([
  C()
], w.prototype, "toast");
A([
  C()
], w.prototype, "forecast");
A([
  C()
], w.prototype, "week");
A([
  C()
], w.prototype, "activity");
A([
  C()
], w.prototype, "tick");
A([
  C()
], w.prototype, "alarmCode");
A([
  C()
], w.prototype, "dragging");
customElements.get("casa-panel") || customElements.define("casa-panel", w);
export {
  w as CasaPanel
};
