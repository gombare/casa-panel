/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const st = globalThis, bt = st.ShadowRoot && (st.ShadyCSS === void 0 || st.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, yt = Symbol(), zt = /* @__PURE__ */ new WeakMap();
let Wt = class {
  constructor(e, a, i) {
    if (this._$cssResult$ = !0, i !== yt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = a;
  }
  get styleSheet() {
    let e = this.o;
    const a = this.t;
    if (bt && e === void 0) {
      const i = a !== void 0 && a.length === 1;
      i && (e = zt.get(a)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && zt.set(a, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const oe = (t) => new Wt(typeof t == "string" ? t : t + "", void 0, yt), re = (t, ...e) => {
  const a = t.length === 1 ? t[0] : e.reduce((i, s, o) => i + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + t[o + 1], t[0]);
  return new Wt(a, t, yt);
}, le = (t, e) => {
  if (bt) t.adoptedStyleSheets = e.map((a) => a instanceof CSSStyleSheet ? a : a.styleSheet);
  else for (const a of e) {
    const i = document.createElement("style"), s = st.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = a.cssText, t.appendChild(i);
  }
}, Ot = bt ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let a = "";
  for (const i of e.cssRules) a += i.cssText;
  return oe(a);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ce, defineProperty: de, getOwnPropertyDescriptor: ue, getOwnPropertyNames: pe, getOwnPropertySymbols: he, getPrototypeOf: me } = Object, ct = globalThis, Et = ct.trustedTypes, ge = Et ? Et.emptyScript : "", fe = ct.reactiveElementPolyfillSupport, G = (t, e) => t, nt = { toAttribute(t, e) {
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
} }, wt = (t, e) => !ce(t, e), Nt = { attribute: !0, type: String, converter: nt, reflect: !1, useDefault: !1, hasChanged: wt };
Symbol.metadata ??= Symbol("metadata"), ct.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let j = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, a = Nt) {
    if (a.state && (a.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((a = Object.create(a)).wrapped = !0), this.elementProperties.set(e, a), !a.noAccessor) {
      const i = Symbol(), s = this.getPropertyDescriptor(e, i, a);
      s !== void 0 && de(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, a, i) {
    const { get: s, set: o } = ue(this.prototype, e) ?? { get() {
      return this[a];
    }, set(r) {
      this[a] = r;
    } };
    return { get: s, set(r) {
      const c = s?.call(this);
      o?.call(this, r), this.requestUpdate(e, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Nt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(G("elementProperties"))) return;
    const e = me(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(G("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(G("properties"))) {
      const a = this.properties, i = [...pe(a), ...he(a)];
      for (const s of i) this.createProperty(s, a[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const a = litPropertyMetadata.get(e);
      if (a !== void 0) for (const [i, s] of a) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [a, i] of this.elementProperties) {
      const s = this._$Eu(a, i);
      s !== void 0 && this._$Eh.set(s, a);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const a = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const s of i) a.unshift(Ot(s));
    } else e !== void 0 && a.push(Ot(e));
    return a;
  }
  static _$Eu(e, a) {
    const i = a.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof e == "string" ? e.toLowerCase() : void 0;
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
    for (const i of a.keys()) this.hasOwnProperty(i) && (e.set(i, this[i]), delete this[i]);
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
  attributeChangedCallback(e, a, i) {
    this._$AK(e, i);
  }
  _$ET(e, a) {
    const i = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, i);
    if (s !== void 0 && i.reflect === !0) {
      const o = (i.converter?.toAttribute !== void 0 ? i.converter : nt).toAttribute(a, i.type);
      this._$Em = e, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(e, a) {
    const i = this.constructor, s = i._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const o = i.getPropertyOptions(s), r = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : nt;
      this._$Em = s;
      const c = r.fromAttribute(a, o.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, a, i, s = !1, o) {
    if (e !== void 0) {
      const r = this.constructor;
      if (s === !1 && (o = this[e]), i ??= r.getPropertyOptions(e), !((i.hasChanged ?? wt)(o, a) || i.useDefault && i.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, i)))) return;
      this.C(e, a, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, a, { useDefault: i, reflect: s, wrapped: o }, r) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? a ?? this[e]), o !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (a = void 0), this._$AL.set(e, a)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [s, o] of this._$Ep) this[s] = o;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, o] of i) {
        const { wrapped: r } = o, c = this[s];
        r !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, o, c);
      }
    }
    let e = !1;
    const a = this._$AL;
    try {
      e = this.shouldUpdate(a), e ? (this.willUpdate(a), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(a)) : this._$EM();
    } catch (i) {
      throw e = !1, this._$EM(), i;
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
j.elementStyles = [], j.shadowRootOptions = { mode: "open" }, j[G("elementProperties")] = /* @__PURE__ */ new Map(), j[G("finalized")] = /* @__PURE__ */ new Map(), fe?.({ ReactiveElement: j }), (ct.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const xt = globalThis, Lt = (t) => t, ot = xt.trustedTypes, Ht = ot ? ot.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Gt = "$lit$", T = `lit$${Math.random().toFixed(9).slice(2)}$`, qt = "?" + T, ve = `<${qt}>`, R = document, X = () => R.createComment(""), Z = (t) => t === null || typeof t != "object" && typeof t != "function", _t = Array.isArray, $e = (t) => _t(t) || typeof t?.[Symbol.iterator] == "function", mt = `[ 	
\f\r]`, W = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Rt = /-->/g, Dt = />/g, L = RegExp(`>|${mt}(?:([^\\s"'>=/]+)(${mt}*=${mt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Pt = /'/g, Ut = /"/g, Kt = /^(?:script|style|textarea|title)$/i, Xt = (t) => (e, ...a) => ({ _$litType$: t, strings: e, values: a }), d = Xt(1), be = Xt(2), F = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), It = /* @__PURE__ */ new WeakMap(), H = R.createTreeWalker(R, 129);
function Zt(t, e) {
  if (!_t(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ht !== void 0 ? Ht.createHTML(e) : e;
}
const ye = (t, e) => {
  const a = t.length - 1, i = [];
  let s, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = W;
  for (let c = 0; c < a; c++) {
    const l = t[c];
    let u, h, m = -1, g = 0;
    for (; g < l.length && (r.lastIndex = g, h = r.exec(l), h !== null); ) g = r.lastIndex, r === W ? h[1] === "!--" ? r = Rt : h[1] !== void 0 ? r = Dt : h[2] !== void 0 ? (Kt.test(h[2]) && (s = RegExp("</" + h[2], "g")), r = L) : h[3] !== void 0 && (r = L) : r === L ? h[0] === ">" ? (r = s ?? W, m = -1) : h[1] === void 0 ? m = -2 : (m = r.lastIndex - h[2].length, u = h[1], r = h[3] === void 0 ? L : h[3] === '"' ? Ut : Pt) : r === Ut || r === Pt ? r = L : r === Rt || r === Dt ? r = W : (r = L, s = void 0);
    const v = r === L && t[c + 1].startsWith("/>") ? " " : "";
    o += r === W ? l + ve : m >= 0 ? (i.push(u), l.slice(0, m) + Gt + l.slice(m) + T + v) : l + T + (m === -2 ? c : v);
  }
  return [Zt(t, o + (t[a] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class J {
  constructor({ strings: e, _$litType$: a }, i) {
    let s;
    this.parts = [];
    let o = 0, r = 0;
    const c = e.length - 1, l = this.parts, [u, h] = ye(e, a);
    if (this.el = J.createElement(u, i), H.currentNode = this.el.content, a === 2 || a === 3) {
      const m = this.el.content.firstChild;
      m.replaceWith(...m.childNodes);
    }
    for (; (s = H.nextNode()) !== null && l.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const m of s.getAttributeNames()) if (m.endsWith(Gt)) {
          const g = h[r++], v = s.getAttribute(m).split(T), C = /([.?@])?(.*)/.exec(g);
          l.push({ type: 1, index: o, name: C[2], strings: v, ctor: C[1] === "." ? xe : C[1] === "?" ? _e : C[1] === "@" ? ke : dt }), s.removeAttribute(m);
        } else m.startsWith(T) && (l.push({ type: 6, index: o }), s.removeAttribute(m));
        if (Kt.test(s.tagName)) {
          const m = s.textContent.split(T), g = m.length - 1;
          if (g > 0) {
            s.textContent = ot ? ot.emptyScript : "";
            for (let v = 0; v < g; v++) s.append(m[v], X()), H.nextNode(), l.push({ type: 2, index: ++o });
            s.append(m[g], X());
          }
        }
      } else if (s.nodeType === 8) if (s.data === qt) l.push({ type: 2, index: o });
      else {
        let m = -1;
        for (; (m = s.data.indexOf(T, m + 1)) !== -1; ) l.push({ type: 7, index: o }), m += T.length - 1;
      }
      o++;
    }
  }
  static createElement(e, a) {
    const i = R.createElement("template");
    return i.innerHTML = e, i;
  }
}
function B(t, e, a = t, i) {
  if (e === F) return e;
  let s = i !== void 0 ? a._$Co?.[i] : a._$Cl;
  const o = Z(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(t), s._$AT(t, a, i)), i !== void 0 ? (a._$Co ??= [])[i] = s : a._$Cl = s), s !== void 0 && (e = B(t, s._$AS(t, e.values), s, i)), e;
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
    const { el: { content: a }, parts: i } = this._$AD, s = (e?.creationScope ?? R).importNode(a, !0);
    H.currentNode = s;
    let o = H.nextNode(), r = 0, c = 0, l = i[0];
    for (; l !== void 0; ) {
      if (r === l.index) {
        let u;
        l.type === 2 ? u = new Y(o, o.nextSibling, this, e) : l.type === 1 ? u = new l.ctor(o, l.name, l.strings, this, e) : l.type === 6 && (u = new Ae(o, this, e)), this._$AV.push(u), l = i[++c];
      }
      r !== l?.index && (o = H.nextNode(), r++);
    }
    return H.currentNode = R, s;
  }
  p(e) {
    let a = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, a), a += i.strings.length - 2) : i._$AI(e[a])), a++;
  }
}
class Y {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, a, i, s) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = e, this._$AB = a, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    e = B(this, e, a), Z(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== F && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : $e(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && Z(this._$AH) ? this._$AA.nextSibling.data = e : this.T(R.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: a, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = J.createElement(Zt(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(a);
    else {
      const o = new we(s, this), r = o.u(this.options);
      o.p(a), this.T(r), this._$AH = o;
    }
  }
  _$AC(e) {
    let a = It.get(e.strings);
    return a === void 0 && It.set(e.strings, a = new J(e)), a;
  }
  k(e) {
    _t(this._$AH) || (this._$AH = [], this._$AR());
    const a = this._$AH;
    let i, s = 0;
    for (const o of e) s === a.length ? a.push(i = new Y(this.O(X()), this.O(X()), this, this.options)) : i = a[s], i._$AI(o), s++;
    s < a.length && (this._$AR(i && i._$AB.nextSibling, s), a.length = s);
  }
  _$AR(e = this._$AA.nextSibling, a) {
    for (this._$AP?.(!1, !0, a); e !== this._$AB; ) {
      const i = Lt(e).nextSibling;
      Lt(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class dt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, a, i, s, o) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = a, this._$AM = s, this.options = o, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = p;
  }
  _$AI(e, a = this, i, s) {
    const o = this.strings;
    let r = !1;
    if (o === void 0) e = B(this, e, a, 0), r = !Z(e) || e !== this._$AH && e !== F, r && (this._$AH = e);
    else {
      const c = e;
      let l, u;
      for (e = o[0], l = 0; l < o.length - 1; l++) u = B(this, c[i + l], a, l), u === F && (u = this._$AH[l]), r ||= !Z(u) || u !== this._$AH[l], u === p ? e = p : e !== p && (e += (u ?? "") + o[l + 1]), this._$AH[l] = u;
    }
    r && !s && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class xe extends dt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class _e extends dt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class ke extends dt {
  constructor(e, a, i, s, o) {
    super(e, a, i, s, o), this.type = 5;
  }
  _$AI(e, a = this) {
    if ((e = B(this, e, a, 0) ?? p) === F) return;
    const i = this._$AH, s = e === p && i !== p || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, o = e !== p && (i === p || s);
    s && this.element.removeEventListener(this.name, this, i), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ae {
  constructor(e, a, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = a, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    B(this, e);
  }
}
const Se = xt.litHtmlPolyfillSupport;
Se?.(J, Y), (xt.litHtmlVersions ??= []).push("3.3.3");
const Me = (t, e, a) => {
  const i = a?.renderBefore ?? e;
  let s = i._$litPart$;
  if (s === void 0) {
    const o = a?.renderBefore ?? null;
    i._$litPart$ = s = new Y(e.insertBefore(X(), o), o, void 0, a ?? {});
  }
  return s._$AI(t), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const kt = globalThis;
class q extends j {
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
    return F;
  }
}
q._$litElement$ = !0, q.finalized = !0, kt.litElementHydrateSupport?.({ LitElement: q });
const Ce = kt.litElementPolyfillSupport;
Ce?.({ LitElement: q });
(kt.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Te = { attribute: !0, type: String, converter: nt, reflect: !1, hasChanged: wt }, ze = (t = Te, e, a) => {
  const { kind: i, metadata: s } = a;
  let o = globalThis.litPropertyMetadata.get(s);
  if (o === void 0 && globalThis.litPropertyMetadata.set(s, o = /* @__PURE__ */ new Map()), i === "setter" && ((t = Object.create(t)).wrapped = !0), o.set(a.name, t), i === "accessor") {
    const { name: r } = a;
    return { set(c) {
      const l = e.get.call(this);
      e.set.call(this, c), this.requestUpdate(r, l, t, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(r, void 0, t, c), c;
    } };
  }
  if (i === "setter") {
    const { name: r } = a;
    return function(c) {
      const l = this[r];
      e.call(this, c), this.requestUpdate(r, l, t, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function ut(t) {
  return (e, a) => typeof a == "object" ? ze(t, e, a) : ((i, s, o) => {
    const r = s.hasOwnProperty(o);
    return s.constructor.createProperty(o, i), r ? Object.getOwnPropertyDescriptor(s, o) : void 0;
  })(t, e, a);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function A(t) {
  return ut({ ...t, state: !0, attribute: !1 });
}
const Oe = re`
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
`, Ee = {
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
function b(t, e = 22) {
  return be`<svg aria-hidden="true" width=${e} height=${e} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d=${Ee[t]}></path></svg>`;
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
function jt(t) {
  return t && Ne[t] || "cloud";
}
const _ = (t, e, a) => t === 1 ? e : a, Le = {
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
  // humidifiers and dehumidifiers
  humRunning: "Running",
  humOff: "Off",
  humidity: (t) => `humidity ${t}`,
  humTarget: "target",
  lowerHumidity: "Lower the target humidity",
  raiseHumidity: "Raise the target humidity",
  humMsg: (t, e) => `${t}: target ${e}`,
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
  devicesSummary: (t, e, a, i) => `${t} in ${e} ${_(e, "room", "rooms")} · ${a} active` + (i ? ` · ${i} unreachable` : ""),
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
  nMeasured: (t) => `${t} ${_(t, "device", "devices")} measured`,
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
  nCameras: (t) => `${t} ${_(t, "camera", "cameras")}`,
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
  humRunning: "In funzione",
  humOff: "Spento",
  humidity: (t) => `umidità ${t}`,
  humTarget: "obiettivo",
  lowerHumidity: "Abbassa l’umidità obiettivo",
  raiseHumidity: "Alza l’umidità obiettivo",
  humMsg: (t, e) => `${t}: obiettivo ${e}`,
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
  nOpen: (t) => `${t} ${_(t, "aperta", "aperte")}`,
  allClosed: "tutto chiuso",
  notFoundShort: "non trovato",
  unreachableShort: "non raggiungibile",
  scenes: "Scene",
  scenesAndControls: "Scene e controlli rapidi",
  tapAgain: "Tocca di nuovo",
  lightsOffMsg: "Luci spente",
  lightsOff: "Spegni le luci",
  nLightsOn: (t) => `${t} ${_(t, "accesa", "accese")}`,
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
  removeCompleted: (t) => `Togli ${_(t, "il completato", `i ${t} completati`)}`,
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
  devicesSummary: (t, e, a, i) => `${t} in ${e} ${_(e, "stanza", "stanze")} · ${a} ${_(a, "attivo", "attivi")}` + (i ? ` · ${i} ${_(i, "non raggiungibile", "non raggiungibili")}` : ""),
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
  nMeasured: (t) => `${t} ${_(t, "dispositivo misurato", "dispositivi misurati")}`,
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
  nCameras: (t) => `${t} ${_(t, "telecamera", "telecamere")}`,
  noCameras: "Nessuna telecamera configurata.",
  todayActivity: "Attività di oggi",
  loadingEvents: "Carico gli eventi…",
  logUnavailable: "Registro eventi non disponibile.",
  noEvents: "Nessun evento oggi.",
  automations: "Automazioni",
  activeOf: (t, e) => `${t} ${_(t, "attiva", "attive")} su ${e}`,
  entityMissing: (t) => `Entità ${t} non trovata`,
  lastRun: (t) => `Ultima esecuzione: ${t}`,
  runNow: (t) => `Esegui adesso: ${t}`,
  toggleAutomation: (t) => `Attiva o disattiva: ${t}`,
  automationOn: "attivata",
  automationOff: "disattivata",
  noAutomations: "Nessuna automazione in Home Assistant."
}, gt = {
  en: { strings: Le, locale: "en-GB" },
  it: { strings: He, locale: "it-IT" }
};
let At = gt.en;
function Re(t) {
  const e = String(t || "en").toLowerCase().split(/[-_]/)[0];
  At = gt[e] || gt.en;
}
const O = () => At.locale, n = new Proxy({}, { get: (t, e) => At.strings[e] }), E = (t) => t.split(".")[0], z = (t, e, a) => a || t.states[e]?.attributes.friendly_name || e, f = (t) => !t || t.state === "unavailable" || t.state === "unknown", De = (t) => new Intl.NumberFormat(O(), { minimumFractionDigits: t, maximumFractionDigits: t });
function N(t, e = 1) {
  return De(e).format(t);
}
function M(t, e) {
  const a = e ? t.states[e] : void 0;
  if (f(a)) return;
  const i = Number(a.state);
  if (Number.isNaN(i)) return;
  const s = String(a.attributes.unit_of_measurement || "W").toLowerCase();
  return s === "kw" ? i * 1e3 : s === "mw" ? i * 1e6 : i;
}
function ft(t, e) {
  const a = e ? t.states[e] : void 0;
  if (f(a)) return;
  const i = Number(a.state);
  if (Number.isNaN(i)) return;
  const s = String(a.attributes.unit_of_measurement || "kWh").toLowerCase();
  return s === "wh" ? i / 1e3 : s === "mwh" ? i * 1e3 : i;
}
function k(t) {
  if (t === void 0) return "—";
  const e = Math.abs(t);
  return e >= 1e3 ? `${N(e / 1e3, 1)} kW` : `${N(e, 0)} W`;
}
const Q = (t) => t === void 0 ? "—" : `${N(t, 1)} kWh`;
function S(t, e) {
  const a = Number(t);
  if (t == null || Number.isNaN(a)) return "—";
  const i = e ?? (Number.isInteger(a) ? 0 : 1);
  return `${N(a, i)}°`;
}
function K(t) {
  return (typeof t == "number" ? new Date(t) : new Date(t)).toLocaleTimeString(O(), { hour: "2-digit", minute: "2-digit" });
}
function rt(t) {
  if (!t) return n.never;
  const e = new Date(t), a = (Date.now() - e.getTime()) / 1e3;
  if (a < 60) return n.justNow;
  if (a < 3600) return n.minAgo(Math.round(a / 60));
  const i = /* @__PURE__ */ new Date();
  if (e.toDateString() === i.toDateString()) return n.todayAt(K(t));
  const s = new Date(i.getTime() - 864e5);
  return e.toDateString() === s.toDateString() ? n.yesterdayAt(K(t)) : n.dateAt(e.toLocaleDateString(O(), { day: "numeric", month: "short" }), K(t));
}
const Pe = ["door", "window", "garage_door", "opening"];
function x(t, e) {
  const a = E(e), i = t.states[e];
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
      const s = i?.attributes.device_class;
      return Pe.includes(s) ? "opening" : s === "motion" || s === "occupancy" || s === "presence" ? "motion" : "sensor";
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
function St(t, e) {
  const a = x(t, e), i = t.states[e], s = i?.attributes.device_class;
  switch (a) {
    case "light":
      return "light";
    case "media":
      return "tv";
    case "cover":
      return s === "garage" || s === "gate" ? "garage" : "window";
    case "climate":
      return "thermo";
    case "camera":
      return "cam";
    case "opening":
      return s === "window" ? "window" : s === "garage_door" ? "garage" : "door";
    case "motion":
      return "sensor";
    case "lock":
      return "lock";
    case "action":
      return "play";
    case "switch":
      return E(e) === "fan" ? "fan" : E(e) === "humidifier" ? "drop" : /lav|wash|dish|asciug|dryer/i.test(e + (i?.attributes.friendly_name || "")) ? "wash" : "plug";
    default:
      return "sensor";
  }
}
const Ue = (t) => n.kind[t];
function D(t, e) {
  const a = t.states[e];
  if (f(a)) return !1;
  switch (x(t, e)) {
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
function Jt(t, e) {
  return ["light", "switch", "media", "climate", "lock"].includes(x(t, e));
}
function Qt(t) {
  if (!t) return !1;
  const e = t.attributes.supported_color_modes || [];
  return e.length ? e.some((a) => a !== "onoff") : t.attributes.brightness !== void 0;
}
function Yt(t) {
  const e = t?.attributes.brightness;
  return e ? Math.max(1, Math.round(e / 255 * 100)) : 0;
}
const vt = (t) => n.hvac[t] || t;
function Mt(t, e) {
  const a = t.states[e];
  if (!a) return n.entityNotFound;
  if (a.state === "unavailable") return n.unreachable;
  if (a.state === "unknown") return n.unknownState;
  switch (x(t, e)) {
    case "light":
      return a.state !== "on" ? n.off : Qt(a) ? `${n.on} · ${Yt(a)}%` : n.on;
    case "switch":
      if (E(e) === "humidifier") {
        const s = a.attributes.current_humidity, o = a.state === "on" ? n.humRunning : n.humOff;
        return s !== void 0 ? `${o} · ${n.humidity(`${N(Number(s), 0)}%`)}` : o;
      }
      return a.state === "on" ? n.on : n.off;
    case "media": {
      if (a.state === "off" || a.state === "standby") return n.off;
      const s = a.attributes.media_title || a.attributes.source;
      return s ? `${n.on} · ${s}` : n.on;
    }
    case "cover": {
      const s = { open: n.open, closed: n.closed, opening: n.coverOpening, closing: n.coverClosing }, o = a.attributes.current_position;
      return a.state === "open" && o !== void 0 && o < 100 ? n.openAt(o) : s[a.state] || a.state;
    }
    case "climate":
      return a.state === "off" ? n.climateOff : `${vt(a.state)} · ${S(a.attributes.temperature)}${a.attributes.current_temperature !== void 0 ? ` · ${n.roomTemp(S(a.attributes.current_temperature))}` : ""}`;
    case "camera":
      return a.state === "recording" ? n.camRecording : a.state === "streaming" ? n.camStreaming : n.camIdle;
    case "opening":
      return a.state === "on" ? n.open : n.closed;
    case "motion":
      return a.state === "on" ? n.motion : n.noMotion;
    case "lock":
      return a.state === "locked" ? n.locked : a.state === "unlocked" ? n.unlocked : a.state;
    case "action":
      return a.attributes.last_triggered ? n.lastTime(rt(a.attributes.last_triggered)) : n.tapToRun;
    case "sensor": {
      if (E(e) === "binary_sensor") return a.state === "on" ? n.sensorActive : n.sensorIdle;
      const s = a.attributes.unit_of_measurement, o = Number(a.state), r = Number.isNaN(o) ? a.state : N(o, Number.isInteger(o) ? 0 : 1);
      return s ? `${r} ${s}` : String(r);
    }
    default:
      return a.state;
  }
}
function Ie(t, e) {
  const a = [];
  return (e.rooms || []).forEach((i, s) => {
    const o = V(i, s);
    for (const r of i.devices || []) {
      const c = typeof r == "string" ? { entity: r } : r;
      a.push({ entity: c.entity, name: z(t, c.entity, c.name), room: i.name, roomId: o, power: c.power });
    }
  }), a;
}
const V = (t, e) => t.id || `stanza-${e}`, $t = (t) => typeof t.todo == "string" ? t.todo : t.todo?.entity, lt = (t) => (t || []).map((e) => typeof e == "string" ? e : e.entity);
function pt(t, e, a) {
  const i = [
    ...e.todo ? [e.todo] : [],
    ...e.openings || [],
    ...e.cameras || [],
    ...e.scenes || [],
    ...(e.rooms || []).flatMap((s) => s.devices || [])
  ];
  for (const s of i) if (typeof s != "string" && s.entity === a && s.name) return s.name;
  return z(t, a);
}
async function je(t, e, a) {
  const i = x(t, e), s = D(t, e), o = E(e), r = { entity_id: e };
  if (i === "lock")
    return await t.callService("lock", s ? "lock" : "unlock", {}, r), `${a}: ${s ? n.msgLocked : n.msgUnlocked}`;
  if (i === "climate")
    return await t.callService(o, s ? "turn_off" : "turn_on", {}, r), `${a}: ${s ? n.msgOffClimate : n.msgOnClimate}`;
  const c = o === "input_boolean" || o === "light" || o === "switch" || o === "fan" || o === "media_player" || o === "humidifier" ? o : "homeassistant";
  return await t.callService(c, s ? "turn_off" : "turn_on", {}, r), `${a}: ${s ? n.msgOff : n.msgOn}`;
}
async function ht(t, e, a) {
  const i = E(e), s = { entity_id: e };
  return i === "scene" ? await t.callService("scene", "turn_on", {}, s) : i === "script" ? await t.callService("script", "turn_on", {}, s) : i === "button" || i === "input_button" ? await t.callService(i, "press", {}, s) : i === "automation" && await t.callService("automation", "trigger", {}, s), `${a}: ${n.msgStarted}`;
}
const Ft = {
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
  const a = t.hass, i = x(a, e);
  if (i === "opening" || i === "motion") return a.states[e]?.state === "on" ? Ft[i] : void 0;
  if (D(a, e))
    return i === "switch" && St(a, e) === "wash" ? "var(--tint-wash)" : Ft[i];
}
function Ct(t, e, a) {
  const i = D(t.hass, e);
  return d`<button
    class="switch"
    aria-pressed=${i ? "true" : "false"}
    aria-label=${n.toggleLabel(a)}
    ?disabled=${f(t.hass.states[e])}
    @click=${() => t.act(() => je(t.hass, e, a))}
  >
    <span></span>
  </button>`;
}
function Be(t, e, a) {
  const i = t.hass.states[e], s = t.dragging[e] ?? Yt(i);
  return d`<input
    type="range"
    min="1"
    max="100"
    .value=${String(s)}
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
  const i = (s, o) => () => t.act(async () => (await t.hass.callService("cover", s, {}, { entity_id: e }), `${a}: ${o}`));
  return d`<div class="mini-btns">
    <button aria-label=${n.coverOpen(a)} @click=${i("open_cover", n.msgCoverOpening)}>${b("up", 18)}</button>
    <button aria-label=${n.coverStop(a)} @click=${i("stop_cover", n.msgCoverStopped)}>${b("stop", 16)}</button>
    <button aria-label=${n.coverClose(a)} @click=${i("close_cover", n.msgCoverClosing)}>${b("down", 18)}</button>
  </div>`;
}
function te(t, e, a, i) {
  const s = t.hass.states[e], o = s?.attributes.entity_picture, r = o ? `${o}${o.includes("?") ? "&" : "?"}t=${t.tick}` : "";
  return d`<div class="cam-img">
    ${r ? d`<img src=${r} alt=${n.lastImage(a)} loading="lazy" />` : p}
    <span class="tag"><span class="dot" style="background: ${f(s) ? "var(--ink-2)" : "#ff5a4f"}"></span>${a}</span>
    <span class="when">${f(s) ? n.unreachable : i || ""}</span>
  </div>`;
}
function We(t, e, a = {}) {
  const i = t.hass, s = i.states[e.entity], o = x(i, e.entity);
  if (o === "camera")
    return d`<div class="card glass wide" style="gap: 12px; min-height: 0">${te(t, e.entity, e.name, a.showRoom ? e.room : "")}</div>`;
  const r = Fe(t, e.entity), c = M(i, e.power), l = o === "light" && D(i, e.entity) && Qt(s);
  return d`<div
    class="card glass ${r ? "tinted" : ""} ${f(s) ? "off-line" : ""}"
    style=${r ? `--tint: ${r}` : ""}
  >
    <div class="top">
      <span class="ico">${b(St(i, e.entity), 22)}</span>
      ${Jt(i, e.entity) ? Ct(t, e.entity, e.name) : p}
      ${o === "cover" ? Ve(t, e.entity, e.name) : p}
      ${o === "action" ? d`<button class="run" @click=${() => t.act(() => ht(i, e.entity, e.name))}>${n.run}</button>` : p}
    </div>
    <div>
      <div class="name">${e.name}</div>
      <div class="status">${a.showRoom ? `${e.room} · ` : ""}${Mt(i, e.entity)}</div>
      ${l ? Be(t, e.entity, e.name) : p}
      ${c !== void 0 && c > 0.5 ? d`<div class="status">${n.using(k(c))}</div>` : p}
    </div>
  </div>`;
}
function Ge(t, e) {
  const a = t.hass, i = a.states[e], s = z(a, e);
  if (!i) return d`<div class="glass climate"><p class="muted">${n.climateMissing(e)}</p></div>`;
  const o = Number(i.attributes.target_humidity_step) || 5, r = Number(i.attributes.min_humidity ?? 30), c = Number(i.attributes.max_humidity ?? 80), l = Number(i.attributes.humidity), u = i.attributes.current_humidity, h = i.state !== "on", m = f(i) || Number.isNaN(l), g = ($) => `${N($, 0)}%`, v = ($) => t.act(async () => {
    const U = Math.min(c, Math.max(r, Math.round($ / o) * o));
    return await a.callService("humidifier", "set_humidity", { humidity: U }, { entity_id: e }), n.humMsg(s, g(U));
  }), C = i.attributes.available_modes || [], tt = ($) => n.humModes[$] || $, P = ($, U, I) => d`<button aria-pressed=${$ ? "true" : "false"} ?disabled=${f(i)} @click=${() => t.act(I)}>
      ${U}
    </button>`;
  return d`<div class="glass climate">
    <div class="row">
      <div>
        <div class="muted">${s}</div>
        <div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px; flex-wrap: wrap">
          <span class="big">${Number.isNaN(l) ? "—" : g(l)}</span>
          <span class="muted"
            >${f(i) ? n.unreachable : h ? n.climateIsOff : n.humTarget}${u !== void 0 ? ` · ${n.humidity(g(Number(u)))}` : ""}</span
          >
        </div>
      </div>
      <div class="stepper">
        <button aria-label=${n.lowerHumidity} ?disabled=${m || l <= r} @click=${() => v(l - o)}>
          ${b("minus", 22)}
        </button>
        <button aria-label=${n.raiseHumidity} ?disabled=${m || l >= c} @click=${() => v(l + o)}>
          ${b("plus", 22)}
        </button>
      </div>
    </div>
    <div class="modes" role="group" aria-label=${n.modes}>
      ${P(h, n.humOff, async () => (await a.callService("humidifier", "turn_off", {}, { entity_id: e }), `${s}: ${n.humOff.toLowerCase()}`))}
      ${C.length ? C.map(
    ($) => P(!h && i.attributes.mode === $, tt($), async () => (h && await a.callService("humidifier", "turn_on", {}, { entity_id: e }), await a.callService("humidifier", "set_mode", { mode: $ }, { entity_id: e }), `${s}: ${tt($).toLowerCase()}`))
  ) : P(!h, n.humRunning, async () => (await a.callService("humidifier", "turn_on", {}, { entity_id: e }), `${s}: ${n.humRunning.toLowerCase()}`))}
    </div>
  </div>`;
}
function qe(t, e) {
  if (e.startsWith("humidifier.")) return Ge(t, e);
  const a = t.hass, i = a.states[e], s = z(a, e);
  if (!i) return d`<div class="glass climate"><p class="muted">${n.climateMissing(e)}</p></div>`;
  const o = Number(i.attributes.target_temp_step) || 0.5, r = Number(i.attributes.min_temp ?? 16), c = Number(i.attributes.max_temp ?? 30), l = Number(i.attributes.temperature), u = (g) => t.act(async () => {
    const v = Math.min(c, Math.max(r, Math.round(g / o) * o));
    return await a.callService("climate", "set_temperature", { temperature: v }, { entity_id: e }), `${s}: ${S(v)}`;
  }), h = (i.attributes.hvac_modes || []).filter((g) => g !== "heat_cool" || !(i.attributes.hvac_modes || []).includes("auto")), m = i.state === "off";
  return d`<div class="glass climate">
    <div class="row">
      <div>
        <div class="muted">${s}</div>
        <div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px; flex-wrap: wrap">
          <span class="big">${Number.isNaN(l) ? "—" : S(l)}</span>
          <span class="muted">${m ? n.climateIsOff : n.climateSet}${i.attributes.current_temperature !== void 0 ? d` · ${n.roomTemp(S(i.attributes.current_temperature))}` : p}</span>
        </div>
      </div>
      <div class="stepper">
        <button aria-label=${n.lowerTemp} ?disabled=${Number.isNaN(l)} @click=${() => u(l - o)}>
          ${b("minus", 22)}
        </button>
        <button aria-label=${n.raiseTemp} ?disabled=${Number.isNaN(l)} @click=${() => u(l + o)}>
          ${b("plus", 22)}
        </button>
      </div>
    </div>
    ${h.length ? d`<div class="modes" role="group" aria-label=${n.modes}>
          ${h.map(
    (g) => d`<button
              aria-pressed=${i.state === g ? "true" : "false"}
              @click=${() => t.act(async () => (await a.callService("climate", "set_hvac_mode", { hvac_mode: g }, { entity_id: e }), `${s}: ${vt(g).toLowerCase()}`))}
            >
              ${vt(g)}
            </button>`
  )}
        </div>` : p}
  </div>`;
}
function Ke(t) {
  const e = t.hass, a = t.config.energy;
  if (!a?.solar_power && !a?.house_power) return p;
  const i = M(e, a.solar_power), s = M(e, a.house_power);
  let o = M(e, a.grid_power);
  o === void 0 && i !== void 0 && s !== void 0 && (o = s - i);
  const r = ft(e, a.solar_today);
  return d`<div class="solar">
    <div class="panel-head">
      <h3>${n.solar}</h3>
      <span style="font-size: 13px">${a.peak || ""}</span>
    </div>
    <div style="display: flex; align-items: baseline; gap: 8px">
      <span style="font-size: 46px; font-weight: 650; line-height: 1">${i === void 0 ? "—" : k(i).split(" ")[0]}</span>
      <span style="font-size: 16px">${i === void 0 ? "" : k(i).split(" ")[1]} ${n.now}</span>
    </div>
    <div class="stats">
      <div><b>${k(s)}</b>${n.houseUse}</div>
      <div><b>${k(o)}</b>${o === void 0 ? n.grid : o > 0 ? n.fromGrid : n.toGrid}</div>
      ${r !== void 0 ? d`<div><b>${Q(r)}</b>${n.producedToday}</div>` : p}
    </div>
  </div>`;
}
function Xe(t) {
  const e = t.hass, a = t.config.weather;
  if (!a) return p;
  const i = e.states[a];
  if (!i) return p;
  const s = t.forecast.slice(0, 4), o = s[0];
  return d`<div class="glass panel">
    <div class="panel-head">
      <h3>${n.weather}</h3>
      <span class="muted">${i.attributes.friendly_name || ""}</span>
    </div>
    <div class="wx-now">
      <span style="color: var(--accent); display: flex">${b(jt(i.state), 44)}</span>
      <b>${S(i.attributes.temperature, 0)}</b>
      <span class="muted"
        >${n.conditions[i.state] || i.state}${o ? d`<br />max ${S(o.temperature, 0)} · min ${S(o.templow, 0)}` : p}</span
      >
    </div>
    ${s.length > 1 ? d`<div class="wx-days">
          ${s.slice(1).concat(t.forecast.slice(4, 5)).slice(0, 4).map((r) => {
    const c = new Date(r.datetime).toLocaleDateString(O(), { weekday: "short" });
    return d`<div>
              <span class="muted" style="text-transform: capitalize">${c.replace(".", "")}</span>
              <span style="color: var(--accent); display: flex">${b(jt(r.condition), 20)}</span>
              <b>${S(r.temperature, 0)}</b>
              <span class="muted">${S(r.templow, 0)}</span>
            </div>`;
  })}
        </div>` : p}
  </div>`;
}
function ee(t) {
  const e = t.hass, a = t.config.alarm;
  if (!a) return p;
  const i = e.states[a];
  if (!i) return d`<div class="glass panel"><p class="muted">${n.alarmMissing(a)}</p></div>`;
  const s = Number(i.attributes.supported_features || 0), o = [["disarmed", n.alarmOff, "alarm_disarm"]];
  (s & 1 || !s) && o.push(["armed_home", n.alarmHome, "alarm_arm_home"]), s & 4 && o.push(["armed_night", n.alarmNight, "alarm_arm_night"]), (s & 2 || !s) && o.push(["armed_away", n.alarmAway, "alarm_arm_away"]);
  const r = !!i.attributes.code_format;
  return d`<div class="glass panel">
    <div class="panel-head">
      <h3>${n.alarm}</h3>
      <span class="muted">${i.attributes.friendly_name || ""}</span>
    </div>
    ${r ? d`<input
          class="pin"
          type="password"
          inputmode=${i.attributes.code_format === "number" ? "numeric" : "text"}
          autocomplete="off"
          placeholder=${n.code}
          aria-label=${n.alarmCode}
          .value=${t.alarmCode}
          @input=${(c) => t.alarmCode = c.target.value}
        />` : p}
    <div class="seg" role="group" aria-label=${n.alarmModes}>
      ${o.map(
    ([c, l, u]) => d`<button
          aria-pressed=${i.state === c ? "true" : "false"}
          @click=${() => t.act(async () => {
      const h = {};
      return r && t.alarmCode && (h.code = t.alarmCode), await e.callService("alarm_control_panel", u, h, { entity_id: a }), t.alarmCode = "", n.alarmMsg(l.toLowerCase());
    })}
        >
          ${l}
        </button>`
  )}
    </div>
    <span class="muted">${n.alarmHint[i.state] || i.state}</span>
  </div>`;
}
function ae(t) {
  const e = t.hass, a = lt(t.config.openings);
  if (!a.length) return p;
  const i = a.filter((s) => e.states[s]?.state === "on").length;
  return d`<div class="glass panel">
    <div class="panel-head">
      <h3>${n.openings}</h3>
      <span class="muted">${i ? n.nOpen(i) : n.allClosed}</span>
    </div>
    <div class="list">
      ${a.map((s) => {
    const o = e.states[s], r = o ? f(o) ? n.unreachableShort : o.state === "on" ? n.open : n.closed : n.notFoundShort, c = o?.state === "on" ? "var(--warn)" : f(o) ? "var(--ink-2)" : "var(--ok)";
    return d`<div class="item">
          <span>${pt(e, t.config, s)}</span>
          <span class="r"><span class="dot" style="background: ${c}"></span>${r}</span>
        </div>`;
  })}
    </div>
  </div>`;
}
function ie(t, e = n.scenes) {
  const a = t.hass, i = t.config.scenes || [], s = t.devices.filter((r) => E(r.entity) === "light"), o = s.filter((r) => D(a, r.entity));
  return !i.length && !s.length ? p : d`<div class="glass panel">
    <div class="panel-head"><h3>${e}</h3></div>
    <div class="scenes">
      ${i.map((r) => {
    const c = z(a, r.entity, r.name), l = () => t.act(() => ht(a, r.entity, c)), u = t.confirming === r.entity;
    return d`<button
          class=${u ? "confirming" : ""}
          @click=${() => r.confirm ? t.confirmOr(r.entity, l) : l()}
        >
          ${u ? `${r.confirm} ${n.tapAgain}` : c}
        </button>`;
  })}
      ${s.length ? d`<button
            ?disabled=${!o.length}
            @click=${() => t.act(async () => (await a.callService("light", "turn_off", {}, { entity_id: o.map((r) => r.entity) }), n.lightsOffMsg))}
          >
            ${n.lightsOff} · ${o.length ? n.nLightsOn(o.length) : n.allLightsOff}
          </button>` : p}
    </div>
  </div>`;
}
const Bt = (t) => t === void 0 ? void 0 : Array.isArray(t) ? t : [t];
function Ze(t) {
  const e = t.hass, a = (t.config.alerts || []).filter((i) => {
    const s = e.states[i.entity];
    if (!s) return !1;
    const o = Bt(i.state), r = Bt(i.state_not);
    return o ? o.includes(s.state) : r ? !r.includes(s.state) : s.state === "on";
  });
  return a.length ? d`<div class="glass panel">
    <div class="panel-head"><h3>${n.alerts}</h3></div>
    <div class="alerts">
      ${a.map(
    (i) => d`<div class="alert ${i.level === "warn" ? "warn" : ""}">
          <span>${i.text}</span>
          ${i.detail && e.states[i.detail] ? d`<b>${Mt(e, i.detail)}</b>` : p}
        </div>`
  )}
    </div>
  </div>` : p;
}
function Je(t) {
  const e = t.hass, a = $t(t.config);
  if (!a) return p;
  if (!e.states[a]) return d`<div class="glass panel"><p class="muted">${n.listMissing(a)}</p></div>`;
  const s = t.todoItems || [], o = s.filter((h) => h.status === "needs_action"), r = s.filter((h) => h.status === "completed"), c = pt(e, t.config, a), l = (h) => {
    const m = h.querySelector("input"), g = m.value.trim();
    g && t.act(async () => (await e.callService("todo", "add_item", { item: g }, { entity_id: a }), m.value = "", n.added(g)));
  }, u = (h, m) => t.act(async () => {
    await e.callService("todo", "update_item", { item: h, status: m }, { entity_id: a });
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
      <button type="submit" aria-label=${n.add}>${b("plus", 20)}</button>
    </form>
    ${t.todoItems === void 0 ? d`<p class="muted">${n.loadingList}</p>` : d`<div class="list">
          ${o.map(
    (h) => d`<button class="todo-item" @click=${() => u(h.uid, "completed")}>
              <span class="box"></span>${h.summary}
            </button>`
  )}
          ${r.slice(0, 5).map(
    (h) => d`<button class="todo-item done" @click=${() => u(h.uid, "needs_action")}>
              <span class="box">${b("check", 16)}</span>${h.summary}
            </button>`
  )}
        </div>`}
    ${r.length ? d`<button
          class="link-btn"
          @click=${() => t.act(async () => (await e.callService("todo", "remove_completed_items", {}, { entity_id: a }), n.completedRemoved))}
        >
          ${n.removeCompleted(r.length)}
        </button>` : p}
  </div>`;
}
const Qe = (t) => {
  if (!t) return "";
  try {
    const e = new URL(t);
    return decodeURIComponent(e.pathname.replace(/^\/+|\/+$/g, "")) || e.host;
  } catch {
    return t;
  }
};
function Ye(t) {
  const e = t.hass, a = t.config.screens || [];
  return a.length ? d`<div class="glass panel">
    <div class="panel-head"><h3>${n.screens}</h3></div>
    <div class="screens">
      ${a.map((i) => {
    const s = ($) => $ ? e.states[$] : void 0, o = s(i.battery), r = o && !f(o) ? Number(o.state) : NaN, c = i.charging ? s(i.charging)?.state === "on" : !!o?.attributes.charging, l = [i.battery, i.screen, i.page, i.last_seen].filter(Boolean), u = l.length > 0 && l.every(($) => f(e.states[$]));
    let h = "", m = !1;
    const g = s(i.last_seen);
    if (g && !f(g)) {
      const $ = new Date(g.state), U = (Date.now() - $.getTime()) / 6e4, I = (/* @__PURE__ */ new Date()).getHours(), [et, at] = i.quiet_hours || [0, 0];
      m = !(et !== at && (et > at ? I >= et || I < at : I >= et && I < at)) && U > (i.stale_after || 60);
      const ne = $.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
      h = m ? ne ? n.staleSince(K(g.state)) : n.staleFrom(rt(g.state)) : n.updated(rt(g.state));
    }
    const v = s(i.screen), C = [
      u ? n.unreachable : "",
      !u && v && !f(v) ? v.state === "on" ? n.screenOn : n.screenOff : "",
      !u && i.page ? Qe(s(i.page)?.state) : "",
      h
    ].filter(Boolean), tt = Number.isFinite(r) && r < 20 && !c, P = !!i.reload && !!s(i.reload) && s(i.reload).state !== "unavailable";
    return d`<div class="screen ${m || u ? "warn" : ""}">
          <div class="top" style="display: flex; align-items: center; gap: 12px">
            <span class="ico">${b(i.kind === "kindle" ? "ereader" : "tablet", 22)}</span>
            <div style="min-width: 0; flex: 1">
              <div class="name">${i.name}</div>
              <div class="muted">${C.join(" · ") || "—"}</div>
            </div>
          </div>
          ${Number.isFinite(r) ? d`<div class="battery">
                <div class="meter" role="img" aria-label=${n.batteryAt(Math.round(r))}>
                  <span style="width: ${Math.max(2, Math.min(100, r))}%; background: ${tt ? "var(--warn)" : "var(--ok)"}"></span>
                </div>
                <span><b>${Math.round(r)}%</b>${c ? d` · ${b("bolt", 14)} ${n.charging}` : p}</span>
              </div>` : p}
          ${v && !f(v) || P ? d`<div class="screen-acts">
                ${P ? d`<button
                      class="run"
                      @click=${() => t.act(async () => (await e.callService("button", "press", {}, { entity_id: i.reload }), n.panelReloaded(i.name)))}
                    >
                      ${b("refresh", 16)} ${n.reload}
                    </button>` : p}
                ${v && !f(v) ? d`<span style="display: flex; align-items: center; gap: 4px; margin-left: auto" class="muted"
                      >${n.screen} ${Ct(t, i.screen, n.screenOf(i.name))}</span
                    >` : p}
              </div>` : p}
        </div>`;
  })}
    </div>
  </div>` : p;
}
function ta(t) {
  const e = t.config.rooms || [];
  if (!e.length)
    return d`<div class="glass empty">
      ${n.noRooms}<br />${n.noRoomsHint}
    </div>`;
  const a = t.roomId, i = e.find((c, l) => V(c, l) === a), s = t.devices.filter((c) => c.roomId === a), o = (c) => c === "camera" ? 3 : c === "sensor" || c === "opening" || c === "motion" ? 2 : 1, r = [...s].sort((c, l) => o(x(t.hass, c.entity)) - o(x(t.hass, l.entity)));
  return d`
    <div class="chips" role="group" aria-label=${n.rooms}>
      ${e.map((c, l) => {
    const u = V(c, l);
    return d`<button class="chip" aria-pressed=${u === a ? "true" : "false"} @click=${() => t.setRoom(u)}>
          ${c.name}
        </button>`;
  })}
    </div>
    <div class="layout">
      <div class="main">
        ${Ze(t)} ${i.climate ? qe(t, i.climate) : p}
        ${r.length ? d`<div class="grid">${r.map((c) => We(t, c))}</div>` : d`<div class="glass empty">${n.noDevicesIn(i.name)}</div>`}
        ${ie(t, n.scenesAndControls)}
      </div>
      <div class="side">${Ke(t)} ${Xe(t)} ${Je(t)} ${ee(t)} ${ae(t)}</div>
    </div>
  `;
}
function ea(t) {
  const e = t.hass, a = t.config.rooms || [], i = t.devices, s = t.deviceFilter === "tutte" ? i : i.filter((l) => l.roomId === t.deviceFilter), o = i.filter((l) => D(e, l.entity)).length, r = i.filter((l) => f(e.states[l.entity])).length, c = [["tutte", n.allRooms], ...a.map((l, u) => [V(l, u), l.name])];
  return d`
    <div class="section-head">
      <h2>${n.navDevices}</h2>
      <span class="muted">${n.devicesSummary(i.length, a.length, o, r)}</span>
    </div>
    ${Ye(t)}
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
    ${s.length ? d`<div class="grid">
          ${s.map((l) => {
    const u = e.states[l.entity], h = x(e, l.entity), m = D(e, l.entity) || (h === "opening" || h === "motion") && u?.state === "on", g = M(e, l.power);
    return d`<div class="card glass ${f(u) ? "off-line" : ""}" style="gap: 14px">
              <div class="top">
                <span class="ico" style=${m ? "background: var(--accent); color: var(--on-tint)" : ""}>
                  ${b(St(e, l.entity), 22)}
                </span>
                ${Jt(e, l.entity) ? Ct(t, l.entity, l.name) : p}
                ${h === "action" ? d`<button class="run" @click=${() => t.act(() => ht(e, l.entity, l.name))}>${n.run}</button>` : p}
              </div>
              <div>
                <div class="name">${l.name}</div>
                <div class="status">${l.room} · ${Ue(h)}</div>
              </div>
              <div class="meta">
                <span class="muted">${Mt(e, l.entity)}</span>
                ${l.power ? d`<b>${k(g)}</b>` : p}
              </div>
            </div>`;
  })}
        </div>` : d`<div class="glass empty">${n.noDevicesHere}</div>`}
  `;
}
async function aa(t) {
  const e = t.config.energy || {}, a = [e.house_total, e.solar_total].filter(Boolean);
  if (!a.length) return [];
  const i = /* @__PURE__ */ new Date();
  i.setHours(0, 0, 0, 0), i.setDate(i.getDate() - 6);
  try {
    const s = await t.hass.callWS({
      type: "recorder/statistics_during_period",
      start_time: i.toISOString(),
      end_time: (/* @__PURE__ */ new Date()).toISOString(),
      statistic_ids: a,
      period: "day",
      types: ["change"],
      units: { energy: "kWh" }
    }), o = [];
    for (let c = 0; c < 7; c++) {
      const l = new Date(i.getTime());
      l.setDate(i.getDate() + c), o.push({ label: l.toLocaleDateString(O(), { weekday: "short" }).replace(".", "") });
    }
    const r = (c, l) => {
      if (c)
        for (const u of s[c] || []) {
          const h = typeof u.start == "number" ? u.start : Date.parse(u.start), m = Math.round((h - i.getTime()) / 864e5);
          m >= 0 && m < 7 && u.change != null && (o[m][l] = u.change);
        }
    };
    return r(e.house_total, "used"), r(e.solar_total, "solar"), o;
  } catch {
    return "error";
  }
}
function ia(t) {
  const e = t.config.energy || {};
  if (!e.house_total && !e.solar_total)
    return d`<p class="muted">${n.weekHint}</p>`;
  if (t.week === void 0) return d`<p class="muted">${n.loadingStats}</p>`;
  if (t.week === "error") return d`<p class="muted">${n.statsUnavailable}</p>`;
  const a = Math.max(1, ...t.week.flatMap((s) => [s.used || 0, s.solar || 0])), i = t.week.map((s) => n.weekAria(s.label, Q(s.used), Q(s.solar))).join("; ");
  return d`<div class="bars" role="img" aria-label=${i}>
    ${t.week.map(
    (s) => d`<div class="day">
        <div class="pair">
          ${e.house_total ? d`<span style="height: ${(s.used || 0) / a * 100}%; background: #8f98a8"></span>` : p}
          ${e.solar_total ? d`<span style="height: ${(s.solar || 0) / a * 100}%; background: var(--accent)"></span>` : p}
        </div>
        <div class="lbl" style="text-transform: capitalize">${s.label}</div>
      </div>`
  )}
  </div>`;
}
function sa(t) {
  const e = t.hass, a = t.config.energy || {}, i = M(e, a.solar_power), s = M(e, a.house_power);
  let o = M(e, a.grid_power);
  o === void 0 && i !== void 0 && s !== void 0 && (o = s - i);
  const r = ft(e, a.house_today), c = ft(e, a.solar_today), l = i !== void 0 && s ? Math.min(100, Math.round(Math.min(i, s) / s * 100)) : void 0, u = t.devices.filter((m) => m.power).map((m) => ({ ...m, w: M(e, m.power) })).filter((m) => (m.w || 0) > 0.5).sort((m, g) => (g.w || 0) - (m.w || 0)), h = u.reduce((m, g) => m + (g.w || 0), 0);
  return !a.solar_power && !a.house_power && !u.length ? d`<div class="section-head"><h2>${n.navEnergy}</h2></div>
      <div class="glass empty">${n.noEnergy}<br />${n.noEnergyHint}</div>` : d`
    <div class="section-head">
      <h2>${n.navEnergy}</h2>
      <span class="muted">${a.peak ? n.plant(a.peak) : ""}</span>
    </div>
    <div class="kpis">
      <div class="kpi" style="background: var(--tint-switch)">
        ${n.consumption}<b>${k(s)}</b>${u.length ? n.nMeasured(u.length) : ""}
      </div>
      <div class="kpi" style="background: var(--accent)">
        ${n.sun}<b>${k(i)}</b>${c !== void 0 ? n.today(Q(c)) : ""}
      </div>
      <div class="kpi" style="background: var(--tint-wash)">
        ${o === void 0 ? n.gridTitle : o > 0 ? n.fromGridTitle : n.toGridTitle}<b>${k(o)}</b>${r !== void 0 ? n.usedToday(Q(r)) : ""}
      </div>
    </div>
    <div class="layout">
      <div class="main">
        <div class="glass panel">
          <div class="panel-head" style="flex-wrap: wrap">
            <h3>${n.last7}</h3>
            <div class="legend">
              ${a.house_total ? d`<span><i style="background: #8f98a8"></i>${n.consumption}</span>` : p}
              ${a.solar_total ? d`<span><i style="background: var(--accent)"></i>${n.sun}</span>` : p}
            </div>
          </div>
          ${ia(t)}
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
            </div>` : p}
        <div class="glass panel">
          <div class="panel-head">
            <h3>${n.usingNow}</h3>
            ${s !== void 0 && h ? d`<span class="muted">${n.measuredPct(N(Math.min(100, h / s * 100), 0))}</span>` : p}
          </div>
          ${u.length ? d`<div class="list">
                ${u.map(
    (m) => d`<div class="item">
                    <span>${m.name} <span class="muted">· ${m.room}</span></span>
                    <span class="r" style="color: var(--ink); font-weight: 600">${k(m.w)}</span>
                  </div>`
  )}
                ${s !== void 0 && s - h > 5 ? d`<div class="item">
                      <span>${n.other} <span class="muted">· ${n.notMeasured}</span></span>
                      <span class="r">${k(s - h)}</span>
                    </div>` : p}
              </div>` : d`<p class="muted">${n.powerHint}</p>`}
        </div>
      </div>
    </div>
  `;
}
async function na(t) {
  const e = t.hass, a = t.devices.filter((o) => x(e, o.entity) === "motion").map((o) => o.entity), i = [...new Set([t.config.alarm, ...lt(t.config.openings), ...a].filter(Boolean))];
  if (!i.length) return [];
  const s = /* @__PURE__ */ new Date();
  s.setHours(0, 0, 0, 0);
  try {
    return (await e.callWS({
      type: "logbook/get_events",
      start_time: s.toISOString(),
      entity_ids: i
    })).filter((r) => r.entity_id && r.state).map((r) => {
      const c = r.entity_id, l = pt(e, t.config, c);
      let u;
      return c === t.config.alarm ? u = n.alarmIs(n.alarmLog[r.state] || r.state) : x(e, c) === "motion" ? u = r.state === "on" ? n.motionAt(l) : "" : u = r.state === "on" ? n.openedLog(l) : n.closedLog(l), { when: r.when * 1e3, text: u };
    }).filter((r) => r.text).sort((r, c) => c.when - r.when).slice(0, 30);
  } catch {
    return "error";
  }
}
function oa(t) {
  const e = t.hass, a = t.config.cameras ? lt(t.config.cameras) : t.devices.filter((r) => x(e, r.entity) === "camera").map((r) => r.entity), i = (r) => t.devices.find((c) => c.entity === r)?.room, s = lt(t.config.openings).filter((r) => e.states[r]?.state === "on").length, o = t.config.alarm ? e.states[t.config.alarm] : void 0;
  return d`
    <div class="section-head">
      <h2>${n.security}</h2>
      <span class="muted"
        >${o ? `${n.alarmIs(n.alarmLog[o.state] || o.state)} · ` : ""}${n.nCameras(a.length)}${t.config.openings ? ` · ${s ? n.nOpen(s) : n.allClosed}` : ""}</span
      >
    </div>
    <div class="layout">
      <div class="main">
        ${a.length ? d`<div class="grid" style="grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr))">
              ${a.map((r) => te(t, r, pt(e, t.config, r), i(r)))}
            </div>` : d`<div class="glass empty">${n.noCameras}</div>`}
        <div class="glass panel">
          <div class="panel-head"><h3>${n.todayActivity}</h3></div>
          ${t.activity === void 0 ? d`<p class="muted">${n.loadingEvents}</p>` : t.activity === "error" ? d`<p class="muted">${n.logUnavailable}</p>` : t.activity.length ? d`<div class="list">
                    ${t.activity.map(
    (r) => d`<div class="item"><span>${r.text}</span><span class="r">${K(r.when)}</span></div>`
  )}
                  </div>` : d`<p class="muted">${n.noEvents}</p>`}
        </div>
      </div>
      <div class="side">${ee(t)} ${ae(t)}</div>
    </div>
  `;
}
function ra(t) {
  const e = t.hass, a = t.config.automations, i = a === "all" || a === void 0 ? Object.keys(e.states).filter((o) => o.startsWith("automation.")).sort((o, r) => z(e, o).localeCompare(z(e, r), O())) : a, s = i.filter((o) => e.states[o]?.state === "on").length;
  return d`
    <div class="section-head">
      <h2>${n.automations}</h2>
      <span class="muted">${i.length ? n.activeOf(s, i.length) : ""}</span>
    </div>
    ${ie(t)}
    ${i.length ? d`<div class="list" style="gap: 10px">
          ${i.map((o) => {
    const r = e.states[o], c = z(e, o), l = r?.state === "on";
    return d`<div class="glass auto ${f(r) ? "off-line" : ""}">
              <div class="txt">
                <b>${c}</b>
                <span class="muted">${r ? n.lastRun(rt(r.attributes.last_triggered)) : n.entityMissing(o)}</span>
              </div>
              <div class="acts">
                <button
                  class="icon-btn"
                  aria-label=${n.runNow(c)}
                  ?disabled=${!r}
                  @click=${() => t.act(() => ht(e, o, c))}
                >
                  ${b("play", 18)}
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
var la = Object.defineProperty, w = (t, e, a, i) => {
  for (var s = void 0, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (s = r(e, a, s) || s);
  return s && la(e, a, s), s;
};
const se = [
  { id: "casa", name: () => n.navHome, icon: "home" },
  { id: "dispositivi", name: () => n.navDevices, icon: "plug" },
  { id: "energia", name: () => n.navEnergy, icon: "bolt" },
  { id: "sicurezza", name: () => n.navSecurity, icon: "shield" },
  { id: "automazioni", name: () => n.navAutomations, icon: "sliders" }
], ca = {
  home: "casa",
  devices: "dispositivi",
  energy: "energia",
  security: "sicurezza",
  automations: "automazioni"
}, Vt = (t) => ca[t || ""] || (se.some((e) => e.id === t) ? t : "casa"), it = (t, e) => {
  try {
    return e !== void 0 && localStorage.setItem(`casa-panel:${t}`, e), localStorage.getItem(`casa-panel:${t}`);
  } catch {
    return null;
  }
}, Tt = class Tt extends q {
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
    return e.some((a, i) => V(a, i) === this.room) ? this.room : e.length ? V(e[0], 0) : "";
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
      if (this.view = Vt(it(this.key("view")) || a.start_view), this.room = it(this.key("room")) || a.start_room || "", new URLSearchParams(location.search).has("kiosk") && this.dispatchEvent(new CustomEvent("hass-dock-sidebar", { detail: { dock: "always_hidden" }, bubbles: !0, composed: !0 })), a.return_after) {
        const i = () => this.armIdle();
        for (const s of ["pointerdown", "keydown", "wheel"]) this.addEventListener(s, i, { passive: !0 });
        this.armIdle();
      }
    }
    if (this.hass && this.config.todo) {
      const a = this.hass.states[$t(this.config)], i = a ? `${a.state}|${a.last_updated}` : "";
      i !== this.todoStamp && (this.todoStamp = i, this.loadTodo());
    }
    if (e.has("panel")) {
      const a = this.config;
      a.accent && this.style.setProperty("--accent", a.accent), this.toggleAttribute("no-blur", a.blur === !1);
    }
    this.hass && !this.unsubForecast && this.config.weather && this.isConnected && this.subscribeForecast(), this.hass && this.view === "energia" && Date.now() - this.weekLoadedAt > 30 * 6e4 && (this.weekLoadedAt = Date.now(), aa(this).then((a) => this.week = a)), this.hass && this.view === "sicurezza" && Date.now() - this.activityLoadedAt > 6e4 && (this.activityLoadedAt = Date.now(), na(this).then((a) => this.activity = a));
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
      this.view = Vt(a.start_view), a.start_room && (this.room = a.start_room), this.deviceFilter = "tutte", window.scrollTo?.({ top: 0 });
    }, e * 1e3));
  }
  async loadTodo() {
    const e = $t(this.config);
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
    this.view = e, it(this.key("view"), e), this.renderRoot.querySelector(".page")?.scrollIntoView?.({ block: "start" }), window.scrollTo?.({ top: 0 });
  }
  setRoom(e) {
    this.room = e, it(this.key("room"), e);
  }
  toggleMenu() {
    this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }));
  }
  // ---------- render ----------
  renderHeader() {
    const e = this.config, a = this.hass, i = M(a, e.energy?.solar_power), s = e.alarm ? a.states[e.alarm] : void 0, o = {
      armed_home: "var(--ok)",
      armed_night: "var(--ok)",
      armed_away: "var(--warn)",
      armed_vacation: "var(--warn)",
      arming: "var(--accent)",
      pending: "var(--accent)",
      triggered: "#ff5a4f"
    }, r = s ? n.alarmShort[s.state] || s.state : "", c = s ? o[s.state] || "var(--ink-2)" : "";
    return d`<header>
      <div class="brand">
        ${this.narrow ? d`<button class="icon-btn" aria-label=${n.openMenu} @click=${this.toggleMenu}>
              ${b("menu", 20)}
            </button>` : p}
        ${e.clock ? this.renderClock() : d`<div>
              <h1>${e.title || n.defaultTitle}</h1>
              ${e.subtitle ? d`<p>${e.subtitle}</p>` : p}
              ${this.renderMenu()}
            </div>`}
      </div>
      <div class="pills">
        ${(e.people || []).map((l) => {
      const u = a.states[l];
      if (!u) return p;
      const h = u.state === "home", m = h ? n.personHome : u.state === "not_home" ? n.personAway : u.state;
      return d`<div class="pill">
            <span class="dot" style="background: ${h ? "var(--ok)" : "var(--ink-2)"}"></span>${u.attributes.friendly_name || l} ${m}
          </div>`;
    })}
        ${i !== void 0 ? d`<div class="pill" style="color: var(--ink)">
              <span style="color: var(--accent); display: flex">${b("sun", 18)}</span>${i >= 10 ? n.fromSun(k(i)) : n.noSun}
            </div>` : p}
        ${s && !f(s) ? d`<button class="pill" @click=${() => this.setView("sicurezza")}>
              <span class="dot" style="background: ${c}"></span>${n.alarmPill(r)}
            </button>` : p}
      </div>
    </header>`;
  }
  renderMenu() {
    const e = this.config.menu, a = e ? this.hass.states[e] : void 0;
    return !a || f(a) || !a.state.trim() ? p : d`<p class="menu">${a.state}</p>`;
  }
  renderClock() {
    this.tick;
    const e = /* @__PURE__ */ new Date(), a = e.toLocaleTimeString(O(), { hour: "2-digit", minute: "2-digit" }), i = e.toLocaleDateString(O(), { weekday: "long", day: "numeric", month: "long" }), s = i.charAt(0).toUpperCase() + i.slice(1);
    return d`<div class="clock">
      <h1>${a}</h1>
      <p>${s}</p>
      ${this.renderMenu()}
    </div>`;
  }
  renderView() {
    switch (this.view) {
      case "dispositivi":
        return ea(this);
      case "energia":
        return sa(this);
      case "sicurezza":
        return oa(this);
      case "automazioni":
        return ra(this);
      default:
        return ta(this);
    }
  }
  render() {
    if (Re(this.config?.language || this.hass?.locale?.language || this.hass?.language || navigator.language), !this.hass) return d`<div class="page"><p class="empty">${n.connecting}</p></div>`;
    const e = this.config.background;
    return d`
      <div class="bg ${e ? "photo" : ""}" style=${e ? `background-image: url("${e}")` : ""}></div>
      <div class="page">${this.renderHeader()} ${this.renderView()}</div>
      <nav aria-label=${n.sections}>
        ${se.map(
      (a) => d`<button aria-current=${this.view === a.id ? "page" : "false"} @click=${() => this.setView(a.id)}>
            ${b(a.icon, 20)}<span>${a.name()}</span>
          </button>`
    )}
      </nav>
      ${this.toast ? d`<div class="toast ${this.toast.error ? "err" : ""}" role="status">
            ${this.toast.error ? p : b("check", 18)}${this.toast.text}
          </div>` : p}
    `;
  }
};
Tt.styles = Oe;
let y = Tt;
w([
  ut({ attribute: !1 })
], y.prototype, "hass");
w([
  ut({ type: Boolean })
], y.prototype, "narrow");
w([
  ut({ attribute: !1 })
], y.prototype, "panel");
w([
  A()
], y.prototype, "view");
w([
  A()
], y.prototype, "room");
w([
  A()
], y.prototype, "todoItems");
w([
  A()
], y.prototype, "confirming");
w([
  A()
], y.prototype, "deviceFilter");
w([
  A()
], y.prototype, "toast");
w([
  A()
], y.prototype, "forecast");
w([
  A()
], y.prototype, "week");
w([
  A()
], y.prototype, "activity");
w([
  A()
], y.prototype, "tick");
w([
  A()
], y.prototype, "alarmCode");
w([
  A()
], y.prototype, "dragging");
customElements.get("casa-panel") || customElements.define("casa-panel", y);
export {
  y as CasaPanel
};
