/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const st = globalThis, yt = st.ShadowRoot && (st.ShadyCSS === void 0 || st.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, wt = Symbol(), Ot = /* @__PURE__ */ new WeakMap();
let Gt = class {
  constructor(e, i, a) {
    if (this._$cssResult$ = !0, a !== wt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = i;
  }
  get styleSheet() {
    let e = this.o;
    const i = this.t;
    if (yt && e === void 0) {
      const a = i !== void 0 && i.length === 1;
      a && (e = Ot.get(i)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), a && Ot.set(i, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ce = (t) => new Gt(typeof t == "string" ? t : t + "", void 0, wt), de = (t, ...e) => {
  const i = t.length === 1 ? t[0] : e.reduce((a, s, o) => a + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + t[o + 1], t[0]);
  return new Gt(i, t, wt);
}, ue = (t, e) => {
  if (yt) t.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const a = document.createElement("style"), s = st.litNonce;
    s !== void 0 && a.setAttribute("nonce", s), a.textContent = i.cssText, t.appendChild(a);
  }
}, Et = yt ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const a of e.cssRules) i += a.cssText;
  return ce(i);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: pe, defineProperty: he, getOwnPropertyDescriptor: me, getOwnPropertyNames: ge, getOwnPropertySymbols: fe, getPrototypeOf: ve } = Object, ct = globalThis, Nt = ct.trustedTypes, $e = Nt ? Nt.emptyScript : "", be = ct.reactiveElementPolyfillSupport, G = (t, e) => t, nt = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? $e : null;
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
} }, xt = (t, e) => !pe(t, e), Lt = { attribute: !0, type: String, converter: nt, reflect: !1, useDefault: !1, hasChanged: xt };
Symbol.metadata ??= Symbol("metadata"), ct.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let j = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, i = Lt) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(e, i), !i.noAccessor) {
      const a = Symbol(), s = this.getPropertyDescriptor(e, a, i);
      s !== void 0 && he(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, i, a) {
    const { get: s, set: o } = me(this.prototype, e) ?? { get() {
      return this[i];
    }, set(r) {
      this[i] = r;
    } };
    return { get: s, set(r) {
      const c = s?.call(this);
      o?.call(this, r), this.requestUpdate(e, c, a);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Lt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(G("elementProperties"))) return;
    const e = ve(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(G("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(G("properties"))) {
      const i = this.properties, a = [...ge(i), ...fe(i)];
      for (const s of a) this.createProperty(s, i[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const i = litPropertyMetadata.get(e);
      if (i !== void 0) for (const [a, s] of i) this.elementProperties.set(a, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, a] of this.elementProperties) {
      const s = this._$Eu(i, a);
      s !== void 0 && this._$Eh.set(s, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const i = [];
    if (Array.isArray(e)) {
      const a = new Set(e.flat(1 / 0).reverse());
      for (const s of a) i.unshift(Et(s));
    } else e !== void 0 && i.push(Et(e));
    return i;
  }
  static _$Eu(e, i) {
    const a = i.attribute;
    return a === !1 ? void 0 : typeof a == "string" ? a : typeof e == "string" ? e.toLowerCase() : void 0;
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
    for (const a of i.keys()) this.hasOwnProperty(a) && (e.set(a, this[a]), delete this[a]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ue(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, i, a) {
    this._$AK(e, a);
  }
  _$ET(e, i) {
    const a = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, a);
    if (s !== void 0 && a.reflect === !0) {
      const o = (a.converter?.toAttribute !== void 0 ? a.converter : nt).toAttribute(i, a.type);
      this._$Em = e, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(e, i) {
    const a = this.constructor, s = a._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const o = a.getPropertyOptions(s), r = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : nt;
      this._$Em = s;
      const c = r.fromAttribute(i, o.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, i, a, s = !1, o) {
    if (e !== void 0) {
      const r = this.constructor;
      if (s === !1 && (o = this[e]), a ??= r.getPropertyOptions(e), !((a.hasChanged ?? xt)(o, i) || a.useDefault && a.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, a)))) return;
      this.C(e, i, a);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, i, { useDefault: a, reflect: s, wrapped: o }, r) {
    a && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? i ?? this[e]), o !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || a || (i = void 0), this._$AL.set(e, i)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [s, o] of this._$Ep) this[s] = o;
        this._$Ep = void 0;
      }
      const a = this.constructor.elementProperties;
      if (a.size > 0) for (const [s, o] of a) {
        const { wrapped: r } = o, c = this[s];
        r !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, o, c);
      }
    }
    let e = !1;
    const i = this._$AL;
    try {
      e = this.shouldUpdate(i), e ? (this.willUpdate(i), this._$EO?.forEach((a) => a.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (a) {
      throw e = !1, this._$EM(), a;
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
j.elementStyles = [], j.shadowRootOptions = { mode: "open" }, j[G("elementProperties")] = /* @__PURE__ */ new Map(), j[G("finalized")] = /* @__PURE__ */ new Map(), be?.({ ReactiveElement: j }), (ct.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _t = globalThis, Ht = (t) => t, ot = _t.trustedTypes, Rt = ot ? ot.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, qt = "$lit$", z = `lit$${Math.random().toFixed(9).slice(2)}$`, Kt = "?" + z, ye = `<${Kt}>`, R = document, X = () => R.createComment(""), Z = (t) => t === null || typeof t != "object" && typeof t != "function", kt = Array.isArray, we = (t) => kt(t) || typeof t?.[Symbol.iterator] == "function", mt = `[ 	
\f\r]`, V = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Dt = /-->/g, Pt = />/g, L = RegExp(`>|${mt}(?:([^\\s"'>=/]+)(${mt}*=${mt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ut = /'/g, It = /"/g, Xt = /^(?:script|style|textarea|title)$/i, Zt = (t) => (e, ...i) => ({ _$litType$: t, strings: e, values: i }), d = Zt(1), xe = Zt(2), F = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), jt = /* @__PURE__ */ new WeakMap(), H = R.createTreeWalker(R, 129);
function Jt(t, e) {
  if (!kt(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Rt !== void 0 ? Rt.createHTML(e) : e;
}
const _e = (t, e) => {
  const i = t.length - 1, a = [];
  let s, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = V;
  for (let c = 0; c < i; c++) {
    const l = t[c];
    let u, h, m = -1, g = 0;
    for (; g < l.length && (r.lastIndex = g, h = r.exec(l), h !== null); ) g = r.lastIndex, r === V ? h[1] === "!--" ? r = Dt : h[1] !== void 0 ? r = Pt : h[2] !== void 0 ? (Xt.test(h[2]) && (s = RegExp("</" + h[2], "g")), r = L) : h[3] !== void 0 && (r = L) : r === L ? h[0] === ">" ? (r = s ?? V, m = -1) : h[1] === void 0 ? m = -2 : (m = r.lastIndex - h[2].length, u = h[1], r = h[3] === void 0 ? L : h[3] === '"' ? It : Ut) : r === It || r === Ut ? r = L : r === Dt || r === Pt ? r = V : (r = L, s = void 0);
    const v = r === L && t[c + 1].startsWith("/>") ? " " : "";
    o += r === V ? l + ye : m >= 0 ? (a.push(u), l.slice(0, m) + qt + l.slice(m) + z + v) : l + z + (m === -2 ? c : v);
  }
  return [Jt(t, o + (t[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), a];
};
class J {
  constructor({ strings: e, _$litType$: i }, a) {
    let s;
    this.parts = [];
    let o = 0, r = 0;
    const c = e.length - 1, l = this.parts, [u, h] = _e(e, i);
    if (this.el = J.createElement(u, a), H.currentNode = this.el.content, i === 2 || i === 3) {
      const m = this.el.content.firstChild;
      m.replaceWith(...m.childNodes);
    }
    for (; (s = H.nextNode()) !== null && l.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const m of s.getAttributeNames()) if (m.endsWith(qt)) {
          const g = h[r++], v = s.getAttribute(m).split(z), C = /([.?@])?(.*)/.exec(g);
          l.push({ type: 1, index: o, name: C[2], strings: v, ctor: C[1] === "." ? Ae : C[1] === "?" ? Se : C[1] === "@" ? Me : dt }), s.removeAttribute(m);
        } else m.startsWith(z) && (l.push({ type: 6, index: o }), s.removeAttribute(m));
        if (Xt.test(s.tagName)) {
          const m = s.textContent.split(z), g = m.length - 1;
          if (g > 0) {
            s.textContent = ot ? ot.emptyScript : "";
            for (let v = 0; v < g; v++) s.append(m[v], X()), H.nextNode(), l.push({ type: 2, index: ++o });
            s.append(m[g], X());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Kt) l.push({ type: 2, index: o });
      else {
        let m = -1;
        for (; (m = s.data.indexOf(z, m + 1)) !== -1; ) l.push({ type: 7, index: o }), m += z.length - 1;
      }
      o++;
    }
  }
  static createElement(e, i) {
    const a = R.createElement("template");
    return a.innerHTML = e, a;
  }
}
function B(t, e, i = t, a) {
  if (e === F) return e;
  let s = a !== void 0 ? i._$Co?.[a] : i._$Cl;
  const o = Z(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(t), s._$AT(t, i, a)), a !== void 0 ? (i._$Co ??= [])[a] = s : i._$Cl = s), s !== void 0 && (e = B(t, s._$AS(t, e.values), s, a)), e;
}
class ke {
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
    const { el: { content: i }, parts: a } = this._$AD, s = (e?.creationScope ?? R).importNode(i, !0);
    H.currentNode = s;
    let o = H.nextNode(), r = 0, c = 0, l = a[0];
    for (; l !== void 0; ) {
      if (r === l.index) {
        let u;
        l.type === 2 ? u = new Y(o, o.nextSibling, this, e) : l.type === 1 ? u = new l.ctor(o, l.name, l.strings, this, e) : l.type === 6 && (u = new Ce(o, this, e)), this._$AV.push(u), l = a[++c];
      }
      r !== l?.index && (o = H.nextNode(), r++);
    }
    return H.currentNode = R, s;
  }
  p(e) {
    let i = 0;
    for (const a of this._$AV) a !== void 0 && (a.strings !== void 0 ? (a._$AI(e, a, i), i += a.strings.length - 2) : a._$AI(e[i])), i++;
  }
}
class Y {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, i, a, s) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = e, this._$AB = i, this._$AM = a, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    e = B(this, e, i), Z(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== F && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : we(e) ? this.k(e) : this._(e);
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
    const { values: i, _$litType$: a } = e, s = typeof a == "number" ? this._$AC(e) : (a.el === void 0 && (a.el = J.createElement(Jt(a.h, a.h[0]), this.options)), a);
    if (this._$AH?._$AD === s) this._$AH.p(i);
    else {
      const o = new ke(s, this), r = o.u(this.options);
      o.p(i), this.T(r), this._$AH = o;
    }
  }
  _$AC(e) {
    let i = jt.get(e.strings);
    return i === void 0 && jt.set(e.strings, i = new J(e)), i;
  }
  k(e) {
    kt(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let a, s = 0;
    for (const o of e) s === i.length ? i.push(a = new Y(this.O(X()), this.O(X()), this, this.options)) : a = i[s], a._$AI(o), s++;
    s < i.length && (this._$AR(a && a._$AB.nextSibling, s), i.length = s);
  }
  _$AR(e = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); e !== this._$AB; ) {
      const a = Ht(e).nextSibling;
      Ht(e).remove(), e = a;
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
  constructor(e, i, a, s, o) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = i, this._$AM = s, this.options = o, a.length > 2 || a[0] !== "" || a[1] !== "" ? (this._$AH = Array(a.length - 1).fill(new String()), this.strings = a) : this._$AH = p;
  }
  _$AI(e, i = this, a, s) {
    const o = this.strings;
    let r = !1;
    if (o === void 0) e = B(this, e, i, 0), r = !Z(e) || e !== this._$AH && e !== F, r && (this._$AH = e);
    else {
      const c = e;
      let l, u;
      for (e = o[0], l = 0; l < o.length - 1; l++) u = B(this, c[a + l], i, l), u === F && (u = this._$AH[l]), r ||= !Z(u) || u !== this._$AH[l], u === p ? e = p : e !== p && (e += (u ?? "") + o[l + 1]), this._$AH[l] = u;
    }
    r && !s && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ae extends dt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class Se extends dt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class Me extends dt {
  constructor(e, i, a, s, o) {
    super(e, i, a, s, o), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = B(this, e, i, 0) ?? p) === F) return;
    const a = this._$AH, s = e === p && a !== p || e.capture !== a.capture || e.once !== a.once || e.passive !== a.passive, o = e !== p && (a === p || s);
    s && this.element.removeEventListener(this.name, this, a), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ce {
  constructor(e, i, a) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = a;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    B(this, e);
  }
}
const Te = _t.litHtmlPolyfillSupport;
Te?.(J, Y), (_t.litHtmlVersions ??= []).push("3.3.3");
const ze = (t, e, i) => {
  const a = i?.renderBefore ?? e;
  let s = a._$litPart$;
  if (s === void 0) {
    const o = i?.renderBefore ?? null;
    a._$litPart$ = s = new Y(e.insertBefore(X(), o), o, void 0, i ?? {});
  }
  return s._$AI(t), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const At = globalThis;
class q extends j {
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
    return F;
  }
}
q._$litElement$ = !0, q.finalized = !0, At.litElementHydrateSupport?.({ LitElement: q });
const Oe = At.litElementPolyfillSupport;
Oe?.({ LitElement: q });
(At.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ee = { attribute: !0, type: String, converter: nt, reflect: !1, hasChanged: xt }, Ne = (t = Ee, e, i) => {
  const { kind: a, metadata: s } = i;
  let o = globalThis.litPropertyMetadata.get(s);
  if (o === void 0 && globalThis.litPropertyMetadata.set(s, o = /* @__PURE__ */ new Map()), a === "setter" && ((t = Object.create(t)).wrapped = !0), o.set(i.name, t), a === "accessor") {
    const { name: r } = i;
    return { set(c) {
      const l = e.get.call(this);
      e.set.call(this, c), this.requestUpdate(r, l, t, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(r, void 0, t, c), c;
    } };
  }
  if (a === "setter") {
    const { name: r } = i;
    return function(c) {
      const l = this[r];
      e.call(this, c), this.requestUpdate(r, l, t, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + a);
};
function ut(t) {
  return (e, i) => typeof i == "object" ? Ne(t, e, i) : ((a, s, o) => {
    const r = s.hasOwnProperty(o);
    return s.constructor.createProperty(o, a), r ? Object.getOwnPropertyDescriptor(s, o) : void 0;
  })(t, e, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function A(t) {
  return ut({ ...t, state: !0, attribute: !1 });
}
const Le = de`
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
`, He = {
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
function $(t, e = 22) {
  return xe`<svg aria-hidden="true" width=${e} height=${e} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d=${He[t]}></path></svg>`;
}
const Re = {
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
function Ft(t) {
  return t && Re[t] || "cloud";
}
const x = (t, e, i) => t === 1 ? e : i, De = {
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
  hours: (t) => x(t, "1 hour", `${t} hours`),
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
  devicesSummary: (t, e, i, a) => `${t} in ${e} ${x(e, "room", "rooms")} · ${i} active` + (a ? ` · ${a} unreachable` : ""),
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
}, Pe = {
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
  hours: (t) => x(t, "1 ora", `${t} ore`),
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
  devicesSummary: (t, e, i, a) => `${t} in ${e} ${x(e, "stanza", "stanze")} · ${i} ${x(i, "attivo", "attivi")}` + (a ? ` · ${a} ${x(a, "non raggiungibile", "non raggiungibili")}` : ""),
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
}, ft = {
  en: { strings: De, locale: "en-GB" },
  it: { strings: Pe, locale: "it-IT" }
};
let St = ft.en;
function Ue(t) {
  const e = String(t || "en").toLowerCase().split(/[-_]/)[0];
  St = ft[e] || ft.en;
}
const E = () => St.locale, n = new Proxy({}, { get: (t, e) => St.strings[e] }), T = (t) => t.split(".")[0], O = (t, e, i) => i || t.states[e]?.attributes.friendly_name || e, f = (t) => !t || t.state === "unavailable" || t.state === "unknown", Ie = (t) => new Intl.NumberFormat(E(), { minimumFractionDigits: t, maximumFractionDigits: t });
function N(t, e = 1) {
  return Ie(e).format(t);
}
function M(t, e) {
  const i = e ? t.states[e] : void 0;
  if (f(i)) return;
  const a = Number(i.state);
  if (Number.isNaN(a)) return;
  const s = String(i.attributes.unit_of_measurement || "W").toLowerCase();
  return s === "kw" ? a * 1e3 : s === "mw" ? a * 1e6 : a;
}
function vt(t, e) {
  const i = e ? t.states[e] : void 0;
  if (f(i)) return;
  const a = Number(i.state);
  if (Number.isNaN(a)) return;
  const s = String(i.attributes.unit_of_measurement || "kWh").toLowerCase();
  return s === "wh" ? a / 1e3 : s === "mwh" ? a * 1e3 : a;
}
function k(t) {
  if (t === void 0) return "—";
  const e = Math.abs(t);
  return e >= 1e3 ? `${N(e / 1e3, 1)} kW` : `${N(e, 0)} W`;
}
const Q = (t) => t === void 0 ? "—" : `${N(t, 1)} kWh`;
function S(t, e) {
  const i = Number(t);
  if (t == null || Number.isNaN(i)) return "—";
  const a = e ?? (Number.isInteger(i) ? 0 : 1);
  return `${N(i, a)}°`;
}
function K(t) {
  return (typeof t == "number" ? new Date(t) : new Date(t)).toLocaleTimeString(E(), { hour: "2-digit", minute: "2-digit" });
}
function rt(t) {
  if (!t) return n.never;
  const e = new Date(t), i = (Date.now() - e.getTime()) / 1e3;
  if (i < 60) return n.justNow;
  if (i < 3600) return n.minAgo(Math.round(i / 60));
  const a = /* @__PURE__ */ new Date();
  if (e.toDateString() === a.toDateString()) return n.todayAt(K(t));
  const s = new Date(a.getTime() - 864e5);
  return e.toDateString() === s.toDateString() ? n.yesterdayAt(K(t)) : n.dateAt(e.toLocaleDateString(E(), { day: "numeric", month: "short" }), K(t));
}
const je = ["door", "window", "garage_door", "opening"];
function _(t, e) {
  const i = T(e), a = t.states[e];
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
      const s = a?.attributes.device_class;
      return je.includes(s) ? "opening" : s === "motion" || s === "occupancy" || s === "presence" ? "motion" : "sensor";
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
function Mt(t, e) {
  const i = _(t, e), a = t.states[e], s = a?.attributes.device_class;
  switch (i) {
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
      return T(e) === "fan" ? "fan" : T(e) === "humidifier" ? "drop" : /lav|wash|dish|asciug|dryer/i.test(e + (a?.attributes.friendly_name || "")) ? "wash" : "plug";
    default:
      return "sensor";
  }
}
const Fe = (t) => n.kind[t];
function Be(t, e) {
  return T(e) === "humidifier" ? n.kind[t.states[e]?.attributes.device_class === "dehumidifier" ? "dehumidifier" : "humidifier"] : Fe(_(t, e));
}
function D(t, e) {
  const i = t.states[e];
  if (f(i)) return !1;
  switch (_(t, e)) {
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
function Qt(t, e) {
  return ["light", "switch", "media", "climate", "lock"].includes(_(t, e));
}
function Yt(t) {
  if (!t) return !1;
  const e = t.attributes.supported_color_modes || [];
  return e.length ? e.some((i) => i !== "onoff") : t.attributes.brightness !== void 0;
}
function te(t) {
  const e = t?.attributes.brightness;
  return e ? Math.max(1, Math.round(e / 255 * 100)) : 0;
}
const $t = (t) => n.hvac[t] || t;
function ee(t, e, i) {
  const a = t.entities?.[e]?.device_id;
  if (!(!a || !t.entities))
    return Object.keys(t.entities).find(
      (s) => s !== e && t.entities[s].device_id === a && !!t.states[s] && i(s, t.states[s])
    );
}
const We = (t, e) => ee(t, e, (i, a) => i.startsWith("sensor.") && a.attributes.device_class === "temperature" && !f(a)), Ve = (t, e) => ee(t, e, (i, a) => i.startsWith("select.") && /timer/i.test(`${i} ${a.attributes.friendly_name || ""}`) && Array.isArray(a.attributes.options));
function gt(t) {
  if (/^(cancel|off|none|0h?)$/i.test(t)) return n.timerNone;
  const e = t.match(/^(\d+)\s*h$/i);
  if (e) return n.hours(Number(e[1]));
  const i = t.match(/^(\d+)\s*(m|min)$/i);
  return i ? n.minutes(Number(i[1])) : t;
}
function ie(t, e) {
  const i = t.states[e], a = [], s = i?.attributes.current_humidity;
  s !== void 0 && a.push(n.humidity(`${N(Number(s), 0)}%`));
  const o = We(t, e);
  return o && a.push(S(t.states[o].state)), a.join(" · ");
}
function Ct(t, e) {
  const i = t.states[e];
  if (!i) return n.entityNotFound;
  if (i.state === "unavailable") return n.unreachable;
  if (i.state === "unknown") return n.unknownState;
  switch (_(t, e)) {
    case "light":
      return i.state !== "on" ? n.off : Yt(i) ? `${n.on} · ${te(i)}%` : n.on;
    case "switch":
      if (T(e) === "humidifier") {
        const s = ie(t, e), o = i.state === "on" ? n.humRunning : n.humOff;
        return s ? `${o} · ${s}` : o;
      }
      return i.state === "on" ? n.on : n.off;
    case "media": {
      if (i.state === "off" || i.state === "standby") return n.off;
      const s = i.attributes.media_title || i.attributes.source;
      return s ? `${n.on} · ${s}` : n.on;
    }
    case "cover": {
      const s = { open: n.open, closed: n.closed, opening: n.coverOpening, closing: n.coverClosing }, o = i.attributes.current_position;
      return i.state === "open" && o !== void 0 && o < 100 ? n.openAt(o) : s[i.state] || i.state;
    }
    case "climate":
      return i.state === "off" ? n.climateOff : `${$t(i.state)} · ${S(i.attributes.temperature)}${i.attributes.current_temperature !== void 0 ? ` · ${n.roomTemp(S(i.attributes.current_temperature))}` : ""}`;
    case "camera":
      return i.state === "recording" ? n.camRecording : i.state === "streaming" ? n.camStreaming : n.camIdle;
    case "opening":
      return i.state === "on" ? n.open : n.closed;
    case "motion":
      return i.state === "on" ? n.motion : n.noMotion;
    case "lock":
      return i.state === "locked" ? n.locked : i.state === "unlocked" ? n.unlocked : i.state;
    case "action":
      return i.attributes.last_triggered ? n.lastTime(rt(i.attributes.last_triggered)) : n.tapToRun;
    case "sensor": {
      if (T(e) === "binary_sensor") return i.state === "on" ? n.sensorActive : n.sensorIdle;
      const s = i.attributes.unit_of_measurement, o = Number(i.state), r = Number.isNaN(o) ? i.state : N(o, Number.isInteger(o) ? 0 : 1);
      return s ? `${r} ${s}` : String(r);
    }
    default:
      return i.state;
  }
}
function Ge(t, e) {
  const i = [];
  return (e.rooms || []).forEach((a, s) => {
    const o = W(a, s);
    for (const r of a.devices || []) {
      const c = typeof r == "string" ? { entity: r } : r;
      i.push({ entity: c.entity, name: O(t, c.entity, c.name), room: a.name, roomId: o, power: c.power });
    }
  }), i;
}
const W = (t, e) => t.id || `stanza-${e}`, bt = (t) => typeof t.todo == "string" ? t.todo : t.todo?.entity, lt = (t) => (t || []).map((e) => typeof e == "string" ? e : e.entity);
function pt(t, e, i) {
  const a = [
    ...e.todo ? [e.todo] : [],
    ...e.openings || [],
    ...e.cameras || [],
    ...e.scenes || [],
    ...(e.rooms || []).flatMap((s) => s.devices || [])
  ];
  for (const s of a) if (typeof s != "string" && s.entity === i && s.name) return s.name;
  return O(t, i);
}
async function qe(t, e, i) {
  const a = _(t, e), s = D(t, e), o = T(e), r = { entity_id: e };
  if (a === "lock")
    return await t.callService("lock", s ? "lock" : "unlock", {}, r), `${i}: ${s ? n.msgLocked : n.msgUnlocked}`;
  if (a === "climate")
    return await t.callService(o, s ? "turn_off" : "turn_on", {}, r), `${i}: ${s ? n.msgOffClimate : n.msgOnClimate}`;
  const c = o === "input_boolean" || o === "light" || o === "switch" || o === "fan" || o === "media_player" || o === "humidifier" ? o : "homeassistant";
  return await t.callService(c, s ? "turn_off" : "turn_on", {}, r), `${i}: ${s ? n.msgOff : n.msgOn}`;
}
async function ht(t, e, i) {
  const a = T(e), s = { entity_id: e };
  return a === "scene" ? await t.callService("scene", "turn_on", {}, s) : a === "script" ? await t.callService("script", "turn_on", {}, s) : a === "button" || a === "input_button" ? await t.callService(a, "press", {}, s) : a === "automation" && await t.callService("automation", "trigger", {}, s), `${i}: ${n.msgStarted}`;
}
const Bt = {
  light: "var(--accent)",
  media: "var(--tint-media)",
  switch: "var(--tint-switch)",
  cover: "var(--tint-cover)",
  climate: "var(--tint-wash)",
  lock: "var(--tint-media)",
  opening: "var(--tint-media)",
  motion: "var(--tint-media)"
};
function Ke(t, e) {
  const i = t.hass, a = _(i, e);
  if (a === "opening" || a === "motion") return i.states[e]?.state === "on" ? Bt[a] : void 0;
  if (D(i, e))
    return a === "switch" && Mt(i, e) === "wash" ? "var(--tint-wash)" : Bt[a];
}
function Tt(t, e, i) {
  const a = D(t.hass, e);
  return d`<button
    class="switch"
    aria-pressed=${a ? "true" : "false"}
    aria-label=${n.toggleLabel(i)}
    ?disabled=${f(t.hass.states[e])}
    @click=${() => t.act(() => qe(t.hass, e, i))}
  >
    <span></span>
  </button>`;
}
function Xe(t, e, i) {
  const a = t.hass.states[e], s = t.dragging[e] ?? te(a);
  return d`<input
    type="range"
    min="1"
    max="100"
    .value=${String(s)}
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
function Ze(t, e, i) {
  const a = (s, o) => () => t.act(async () => (await t.hass.callService("cover", s, {}, { entity_id: e }), `${i}: ${o}`));
  return d`<div class="mini-btns">
    <button aria-label=${n.coverOpen(i)} @click=${a("open_cover", n.msgCoverOpening)}>${$("up", 18)}</button>
    <button aria-label=${n.coverStop(i)} @click=${a("stop_cover", n.msgCoverStopped)}>${$("stop", 16)}</button>
    <button aria-label=${n.coverClose(i)} @click=${a("close_cover", n.msgCoverClosing)}>${$("down", 18)}</button>
  </div>`;
}
function ae(t, e, i, a) {
  const s = t.hass.states[e], o = s?.attributes.entity_picture, r = o ? `${o}${o.includes("?") ? "&" : "?"}t=${t.tick}` : "";
  return d`<div class="cam-img">
    ${r ? d`<img src=${r} alt=${n.lastImage(i)} loading="lazy" />` : p}
    <span class="tag"><span class="dot" style="background: ${f(s) ? "var(--ink-2)" : "#ff5a4f"}"></span>${i}</span>
    <span class="when">${f(s) ? n.unreachable : a || ""}</span>
  </div>`;
}
function Je(t, e, i = {}) {
  const a = t.hass, s = a.states[e.entity], o = _(a, e.entity);
  if (o === "camera")
    return d`<div class="card glass wide" style="gap: 12px; min-height: 0">${ae(t, e.entity, e.name, i.showRoom ? e.room : "")}</div>`;
  const r = Ke(t, e.entity), c = M(a, e.power), l = o === "light" && D(a, e.entity) && Yt(s);
  return d`<div
    class="card glass ${r ? "tinted" : ""} ${f(s) ? "off-line" : ""}"
    style=${r ? `--tint: ${r}` : ""}
  >
    <div class="top">
      <span class="ico">${$(Mt(a, e.entity), 22)}</span>
      ${Qt(a, e.entity) ? Tt(t, e.entity, e.name) : p}
      ${o === "cover" ? Ze(t, e.entity, e.name) : p}
      ${o === "action" ? d`<button class="run" @click=${() => t.act(() => ht(a, e.entity, e.name))}>${n.run}</button>` : p}
    </div>
    <div>
      <div class="name">${e.name}</div>
      <div class="status">${i.showRoom ? `${e.room} · ` : ""}${Ct(a, e.entity)}</div>
      ${l ? Xe(t, e.entity, e.name) : p}
      ${c !== void 0 && c > 0.5 ? d`<div class="status">${n.using(k(c))}</div>` : p}
    </div>
  </div>`;
}
function Qe(t, e) {
  const i = t.hass, a = i.states[e], s = O(i, e);
  if (!a) return d`<div class="glass climate"><p class="muted">${n.climateMissing(e)}</p></div>`;
  const o = Number(a.attributes.target_humidity_step) || 5, r = Number(a.attributes.min_humidity ?? 30), c = Number(a.attributes.max_humidity ?? 80), l = Number(a.attributes.humidity), u = ie(i, e), h = a.state !== "on", m = f(a) || Number.isNaN(l), g = (b) => `${N(b, 0)}%`, v = (b) => t.act(async () => {
    const U = Math.min(c, Math.max(r, Math.round(b / o) * o));
    return await i.callService("humidifier", "set_humidity", { humidity: U }, { entity_id: e }), n.humMsg(s, g(U));
  }), C = a.attributes.available_modes || [], tt = (b) => n.humModes[b] || b, P = (b, U, I) => d`<button aria-pressed=${b ? "true" : "false"} ?disabled=${f(a)} @click=${() => t.act(I)}>
      ${U}
    </button>`;
  return d`<div class="glass climate">
    <div class="row">
      <div>
        <div class="muted">${s}</div>
        <div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px; flex-wrap: wrap">
          <span class="big">${Number.isNaN(l) ? "—" : g(l)}</span>
          <span class="muted"
            >${f(a) ? n.unreachable : h ? n.climateIsOff : n.humTarget}${u ? ` · ${u}` : ""}</span
          >
        </div>
      </div>
      <div class="stepper">
        <button aria-label=${n.lowerHumidity} ?disabled=${m || l <= r} @click=${() => v(l - o)}>
          ${$("minus", 22)}
        </button>
        <button aria-label=${n.raiseHumidity} ?disabled=${m || l >= c} @click=${() => v(l + o)}>
          ${$("plus", 22)}
        </button>
      </div>
    </div>
    <div class="modes" role="group" aria-label=${n.modes}>
      ${P(h, n.humOff, async () => (await i.callService("humidifier", "turn_off", {}, { entity_id: e }), `${s}: ${n.humOff.toLowerCase()}`))}
      ${C.length ? C.map(
    (b) => P(!h && a.attributes.mode === b, tt(b), async () => (h && await i.callService("humidifier", "turn_on", {}, { entity_id: e }), await i.callService("humidifier", "set_mode", { mode: b }, { entity_id: e }), `${s}: ${tt(b).toLowerCase()}`))
  ) : P(!h, n.humRunning, async () => (await i.callService("humidifier", "turn_on", {}, { entity_id: e }), `${s}: ${n.humRunning.toLowerCase()}`))}
    </div>
    ${Ye(t, e, s)}
  </div>`;
}
function Ye(t, e, i) {
  const a = t.hass, s = Ve(a, e);
  if (!s) return p;
  const o = a.states[s], r = o.attributes.options, c = gt(o.state) !== n.timerNone;
  return d`<label class="timer ${c ? "active" : ""}">
    ${$("clock", 18)} ${n.timer}
    <select
      .value=${o.state}
      ?disabled=${f(o)}
      @change=${(l) => {
    const u = l.target.value;
    t.act(async () => (await a.callService("select", "select_option", { option: u }, { entity_id: s }), n.timerMsg(i, gt(u))));
  }}
    >
      ${r.map((l) => d`<option value=${l} ?selected=${l === o.state}>${gt(l)}</option>`)}
    </select>
  </label>`;
}
function ti(t, e) {
  if (e.startsWith("humidifier.")) return Qe(t, e);
  const i = t.hass, a = i.states[e], s = O(i, e);
  if (!a) return d`<div class="glass climate"><p class="muted">${n.climateMissing(e)}</p></div>`;
  const o = Number(a.attributes.target_temp_step) || 0.5, r = Number(a.attributes.min_temp ?? 16), c = Number(a.attributes.max_temp ?? 30), l = Number(a.attributes.temperature), u = (g) => t.act(async () => {
    const v = Math.min(c, Math.max(r, Math.round(g / o) * o));
    return await i.callService("climate", "set_temperature", { temperature: v }, { entity_id: e }), `${s}: ${S(v)}`;
  }), h = (a.attributes.hvac_modes || []).filter((g) => g !== "heat_cool" || !(a.attributes.hvac_modes || []).includes("auto")), m = a.state === "off";
  return d`<div class="glass climate">
    <div class="row">
      <div>
        <div class="muted">${s}</div>
        <div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px; flex-wrap: wrap">
          <span class="big">${Number.isNaN(l) ? "—" : S(l)}</span>
          <span class="muted">${m ? n.climateIsOff : n.climateSet}${a.attributes.current_temperature !== void 0 ? d` · ${n.roomTemp(S(a.attributes.current_temperature))}` : p}</span>
        </div>
      </div>
      <div class="stepper">
        <button aria-label=${n.lowerTemp} ?disabled=${Number.isNaN(l)} @click=${() => u(l - o)}>
          ${$("minus", 22)}
        </button>
        <button aria-label=${n.raiseTemp} ?disabled=${Number.isNaN(l)} @click=${() => u(l + o)}>
          ${$("plus", 22)}
        </button>
      </div>
    </div>
    ${h.length ? d`<div class="modes" role="group" aria-label=${n.modes}>
          ${h.map(
    (g) => d`<button
              aria-pressed=${a.state === g ? "true" : "false"}
              @click=${() => t.act(async () => (await i.callService("climate", "set_hvac_mode", { hvac_mode: g }, { entity_id: e }), `${s}: ${$t(g).toLowerCase()}`))}
            >
              ${$t(g)}
            </button>`
  )}
        </div>` : p}
  </div>`;
}
function ei(t) {
  const e = t.hass, i = t.config.energy;
  if (!i?.solar_power && !i?.house_power) return p;
  const a = M(e, i.solar_power), s = M(e, i.house_power);
  let o = M(e, i.grid_power);
  o === void 0 && a !== void 0 && s !== void 0 && (o = s - a);
  const r = vt(e, i.solar_today);
  return d`<div class="solar">
    <div class="panel-head">
      <h3>${n.solar}</h3>
      <span style="font-size: 13px">${i.peak || ""}</span>
    </div>
    <div style="display: flex; align-items: baseline; gap: 8px">
      <span style="font-size: 46px; font-weight: 650; line-height: 1">${a === void 0 ? "—" : k(a).split(" ")[0]}</span>
      <span style="font-size: 16px">${a === void 0 ? "" : k(a).split(" ")[1]} ${n.now}</span>
    </div>
    <div class="stats">
      <div><b>${k(s)}</b>${n.houseUse}</div>
      <div><b>${k(o)}</b>${o === void 0 ? n.grid : o > 0 ? n.fromGrid : n.toGrid}</div>
      ${r !== void 0 ? d`<div><b>${Q(r)}</b>${n.producedToday}</div>` : p}
    </div>
  </div>`;
}
function ii(t) {
  const e = t.hass, i = t.config.weather;
  if (!i) return p;
  const a = e.states[i];
  if (!a) return p;
  const s = t.forecast.slice(0, 4), o = s[0];
  return d`<div class="glass panel">
    <div class="panel-head">
      <h3>${n.weather}</h3>
      <span class="muted">${a.attributes.friendly_name || ""}</span>
    </div>
    <div class="wx-now">
      <span style="color: var(--accent); display: flex">${$(Ft(a.state), 44)}</span>
      <b>${S(a.attributes.temperature, 0)}</b>
      <span class="muted"
        >${n.conditions[a.state] || a.state}${o ? d`<br />max ${S(o.temperature, 0)} · min ${S(o.templow, 0)}` : p}</span
      >
    </div>
    ${s.length > 1 ? d`<div class="wx-days">
          ${s.slice(1).concat(t.forecast.slice(4, 5)).slice(0, 4).map((r) => {
    const c = new Date(r.datetime).toLocaleDateString(E(), { weekday: "short" });
    return d`<div>
              <span class="muted" style="text-transform: capitalize">${c.replace(".", "")}</span>
              <span style="color: var(--accent); display: flex">${$(Ft(r.condition), 20)}</span>
              <b>${S(r.temperature, 0)}</b>
              <span class="muted">${S(r.templow, 0)}</span>
            </div>`;
  })}
        </div>` : p}
  </div>`;
}
function se(t) {
  const e = t.hass, i = t.config.alarm;
  if (!i) return p;
  const a = e.states[i];
  if (!a) return d`<div class="glass panel"><p class="muted">${n.alarmMissing(i)}</p></div>`;
  const s = Number(a.attributes.supported_features || 0), o = [["disarmed", n.alarmOff, "alarm_disarm"]];
  (s & 1 || !s) && o.push(["armed_home", n.alarmHome, "alarm_arm_home"]), s & 4 && o.push(["armed_night", n.alarmNight, "alarm_arm_night"]), (s & 2 || !s) && o.push(["armed_away", n.alarmAway, "alarm_arm_away"]);
  const r = !!a.attributes.code_format;
  return d`<div class="glass panel">
    <div class="panel-head">
      <h3>${n.alarm}</h3>
      <span class="muted">${a.attributes.friendly_name || ""}</span>
    </div>
    ${r ? d`<input
          class="pin"
          type="password"
          inputmode=${a.attributes.code_format === "number" ? "numeric" : "text"}
          autocomplete="off"
          placeholder=${n.code}
          aria-label=${n.alarmCode}
          .value=${t.alarmCode}
          @input=${(c) => t.alarmCode = c.target.value}
        />` : p}
    <div class="seg" role="group" aria-label=${n.alarmModes}>
      ${o.map(
    ([c, l, u]) => d`<button
          aria-pressed=${a.state === c ? "true" : "false"}
          @click=${() => t.act(async () => {
      const h = {};
      return r && t.alarmCode && (h.code = t.alarmCode), await e.callService("alarm_control_panel", u, h, { entity_id: i }), t.alarmCode = "", n.alarmMsg(l.toLowerCase());
    })}
        >
          ${l}
        </button>`
  )}
    </div>
    <span class="muted">${n.alarmHint[a.state] || a.state}</span>
  </div>`;
}
function ne(t) {
  const e = t.hass, i = lt(t.config.openings);
  if (!i.length) return p;
  const a = i.filter((s) => e.states[s]?.state === "on").length;
  return d`<div class="glass panel">
    <div class="panel-head">
      <h3>${n.openings}</h3>
      <span class="muted">${a ? n.nOpen(a) : n.allClosed}</span>
    </div>
    <div class="list">
      ${i.map((s) => {
    const o = e.states[s], r = o ? f(o) ? n.unreachableShort : o.state === "on" ? n.open : n.closed : n.notFoundShort, c = o?.state === "on" ? "var(--warn)" : f(o) ? "var(--ink-2)" : "var(--ok)";
    return d`<div class="item">
          <span>${pt(e, t.config, s)}</span>
          <span class="r"><span class="dot" style="background: ${c}"></span>${r}</span>
        </div>`;
  })}
    </div>
  </div>`;
}
function oe(t, e = n.scenes) {
  const i = t.hass, a = t.config.scenes || [], s = t.devices.filter((r) => T(r.entity) === "light"), o = s.filter((r) => D(i, r.entity));
  return !a.length && !s.length ? p : d`<div class="glass panel">
    <div class="panel-head"><h3>${e}</h3></div>
    <div class="scenes">
      ${a.map((r) => {
    const c = O(i, r.entity, r.name), l = () => t.act(() => ht(i, r.entity, c)), u = t.confirming === r.entity;
    return d`<button
          class=${u ? "confirming" : ""}
          @click=${() => r.confirm ? t.confirmOr(r.entity, l) : l()}
        >
          ${u ? `${r.confirm} ${n.tapAgain}` : c}
        </button>`;
  })}
      ${s.length ? d`<button
            ?disabled=${!o.length}
            @click=${() => t.act(async () => (await i.callService("light", "turn_off", {}, { entity_id: o.map((r) => r.entity) }), n.lightsOffMsg))}
          >
            ${n.lightsOff} · ${o.length ? n.nLightsOn(o.length) : n.allLightsOff}
          </button>` : p}
    </div>
  </div>`;
}
const Wt = (t) => t === void 0 ? void 0 : Array.isArray(t) ? t : [t];
function ai(t) {
  const e = t.hass, i = (t.config.alerts || []).filter((a) => {
    const s = e.states[a.entity];
    if (!s) return !1;
    const o = Wt(a.state), r = Wt(a.state_not);
    return o ? o.includes(s.state) : r ? !r.includes(s.state) : s.state === "on";
  });
  return i.length ? d`<div class="glass panel">
    <div class="panel-head"><h3>${n.alerts}</h3></div>
    <div class="alerts">
      ${i.map(
    (a) => d`<div class="alert ${a.level === "warn" ? "warn" : ""}">
          <span>${a.text}</span>
          ${a.detail && e.states[a.detail] ? d`<b>${Ct(e, a.detail)}</b>` : p}
        </div>`
  )}
    </div>
  </div>` : p;
}
function si(t) {
  const e = t.hass, i = bt(t.config);
  if (!i) return p;
  if (!e.states[i]) return d`<div class="glass panel"><p class="muted">${n.listMissing(i)}</p></div>`;
  const s = t.todoItems || [], o = s.filter((h) => h.status === "needs_action"), r = s.filter((h) => h.status === "completed"), c = pt(e, t.config, i), l = (h) => {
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
      <button type="submit" aria-label=${n.add}>${$("plus", 20)}</button>
    </form>
    ${t.todoItems === void 0 ? d`<p class="muted">${n.loadingList}</p>` : d`<div class="list">
          ${o.map(
    (h) => d`<button class="todo-item" @click=${() => u(h.uid, "completed")}>
              <span class="box"></span>${h.summary}
            </button>`
  )}
          ${r.slice(0, 5).map(
    (h) => d`<button class="todo-item done" @click=${() => u(h.uid, "needs_action")}>
              <span class="box">${$("check", 16)}</span>${h.summary}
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
const ni = (t) => {
  if (!t) return "";
  try {
    const e = new URL(t);
    return decodeURIComponent(e.pathname.replace(/^\/+|\/+$/g, "")) || e.host;
  } catch {
    return t;
  }
};
function oi(t) {
  const e = t.hass, i = t.config.screens || [];
  return i.length ? d`<div class="glass panel">
    <div class="panel-head"><h3>${n.screens}</h3></div>
    <div class="screens">
      ${i.map((a) => {
    const s = (b) => b ? e.states[b] : void 0, o = s(a.battery), r = o && !f(o) ? Number(o.state) : NaN, c = a.charging ? s(a.charging)?.state === "on" : !!o?.attributes.charging, l = [a.battery, a.screen, a.page, a.last_seen].filter(Boolean), u = l.length > 0 && l.every((b) => f(e.states[b]));
    let h = "", m = !1;
    const g = s(a.last_seen);
    if (g && !f(g)) {
      const b = new Date(g.state), U = (Date.now() - b.getTime()) / 6e4, I = (/* @__PURE__ */ new Date()).getHours(), [et, it] = a.quiet_hours || [0, 0];
      m = !(et !== it && (et > it ? I >= et || I < it : I >= et && I < it)) && U > (a.stale_after || 60);
      const le = b.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
      h = m ? le ? n.staleSince(K(g.state)) : n.staleFrom(rt(g.state)) : n.updated(rt(g.state));
    }
    const v = s(a.screen), C = [
      u ? n.unreachable : "",
      !u && v && !f(v) ? v.state === "on" ? n.screenOn : n.screenOff : "",
      !u && a.page ? ni(s(a.page)?.state) : "",
      h
    ].filter(Boolean), tt = Number.isFinite(r) && r < 20 && !c, P = !!a.reload && !!s(a.reload) && s(a.reload).state !== "unavailable";
    return d`<div class="screen ${m || u ? "warn" : ""}">
          <div class="top" style="display: flex; align-items: center; gap: 12px">
            <span class="ico">${$(a.kind === "kindle" ? "ereader" : "tablet", 22)}</span>
            <div style="min-width: 0; flex: 1">
              <div class="name">${a.name}</div>
              <div class="muted">${C.join(" · ") || "—"}</div>
            </div>
          </div>
          ${Number.isFinite(r) ? d`<div class="battery">
                <div class="meter" role="img" aria-label=${n.batteryAt(Math.round(r))}>
                  <span style="width: ${Math.max(2, Math.min(100, r))}%; background: ${tt ? "var(--warn)" : "var(--ok)"}"></span>
                </div>
                <span><b>${Math.round(r)}%</b>${c ? d` · ${$("bolt", 14)} ${n.charging}` : p}</span>
              </div>` : p}
          ${v && !f(v) || P ? d`<div class="screen-acts">
                ${P ? d`<button
                      class="run"
                      @click=${() => t.act(async () => (await e.callService("button", "press", {}, { entity_id: a.reload }), n.panelReloaded(a.name)))}
                    >
                      ${$("refresh", 16)} ${n.reload}
                    </button>` : p}
                ${v && !f(v) ? d`<span style="display: flex; align-items: center; gap: 4px; margin-left: auto" class="muted"
                      >${n.screen} ${Tt(t, a.screen, n.screenOf(a.name))}</span
                    >` : p}
              </div>` : p}
        </div>`;
  })}
    </div>
  </div>` : p;
}
function ri(t) {
  const e = t.config.rooms || [];
  if (!e.length)
    return d`<div class="glass empty">
      ${n.noRooms}<br />${n.noRoomsHint}
    </div>`;
  const i = t.roomId, a = e.find((c, l) => W(c, l) === i), s = t.devices.filter((c) => c.roomId === i), o = (c) => c === "camera" ? 3 : c === "sensor" || c === "opening" || c === "motion" ? 2 : 1, r = [...s].sort((c, l) => o(_(t.hass, c.entity)) - o(_(t.hass, l.entity)));
  return d`
    <div class="chips" role="group" aria-label=${n.rooms}>
      ${e.map((c, l) => {
    const u = W(c, l);
    return d`<button class="chip" aria-pressed=${u === i ? "true" : "false"} @click=${() => t.setRoom(u)}>
          ${c.name}
        </button>`;
  })}
    </div>
    <div class="layout">
      <div class="main">
        ${ai(t)} ${a.climate ? ti(t, a.climate) : p}
        ${r.length ? d`<div class="grid">${r.map((c) => Je(t, c))}</div>` : d`<div class="glass empty">${n.noDevicesIn(a.name)}</div>`}
        ${oe(t, n.scenesAndControls)}
      </div>
      <div class="side">${ei(t)} ${ii(t)} ${si(t)} ${se(t)} ${ne(t)}</div>
    </div>
  `;
}
function li(t) {
  const e = t.hass, i = t.config.rooms || [], a = t.devices, s = t.deviceFilter === "tutte" ? a : a.filter((l) => l.roomId === t.deviceFilter), o = a.filter((l) => D(e, l.entity)).length, r = a.filter((l) => f(e.states[l.entity])).length, c = [["tutte", n.allRooms], ...i.map((l, u) => [W(l, u), l.name])];
  return d`
    <div class="section-head">
      <h2>${n.navDevices}</h2>
      <span class="muted">${n.devicesSummary(a.length, i.length, o, r)}</span>
    </div>
    ${oi(t)}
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
    const u = e.states[l.entity], h = _(e, l.entity), m = D(e, l.entity) || (h === "opening" || h === "motion") && u?.state === "on", g = M(e, l.power);
    return d`<div class="card glass ${f(u) ? "off-line" : ""}" style="gap: 14px">
              <div class="top">
                <span class="ico" style=${m ? "background: var(--accent); color: var(--on-tint)" : ""}>
                  ${$(Mt(e, l.entity), 22)}
                </span>
                ${Qt(e, l.entity) ? Tt(t, l.entity, l.name) : p}
                ${h === "action" ? d`<button class="run" @click=${() => t.act(() => ht(e, l.entity, l.name))}>${n.run}</button>` : p}
              </div>
              <div>
                <div class="name">${l.name}</div>
                <div class="status">${l.room} · ${Be(e, l.entity)}</div>
              </div>
              <div class="meta">
                <span class="muted">${Ct(e, l.entity)}</span>
                ${l.power ? d`<b>${k(g)}</b>` : p}
              </div>
            </div>`;
  })}
        </div>` : d`<div class="glass empty">${n.noDevicesHere}</div>`}
  `;
}
async function ci(t) {
  const e = t.config.energy || {}, i = [e.house_total, e.solar_total].filter(Boolean);
  if (!i.length) return [];
  const a = /* @__PURE__ */ new Date();
  a.setHours(0, 0, 0, 0), a.setDate(a.getDate() - 6);
  try {
    const s = await t.hass.callWS({
      type: "recorder/statistics_during_period",
      start_time: a.toISOString(),
      end_time: (/* @__PURE__ */ new Date()).toISOString(),
      statistic_ids: i,
      period: "day",
      types: ["change"],
      units: { energy: "kWh" }
    }), o = [];
    for (let c = 0; c < 7; c++) {
      const l = new Date(a.getTime());
      l.setDate(a.getDate() + c), o.push({ label: l.toLocaleDateString(E(), { weekday: "short" }).replace(".", "") });
    }
    const r = (c, l) => {
      if (c)
        for (const u of s[c] || []) {
          const h = typeof u.start == "number" ? u.start : Date.parse(u.start), m = Math.round((h - a.getTime()) / 864e5);
          m >= 0 && m < 7 && u.change != null && (o[m][l] = u.change);
        }
    };
    return r(e.house_total, "used"), r(e.solar_total, "solar"), o;
  } catch {
    return "error";
  }
}
function di(t) {
  const e = t.config.energy || {};
  if (!e.house_total && !e.solar_total)
    return d`<p class="muted">${n.weekHint}</p>`;
  if (t.week === void 0) return d`<p class="muted">${n.loadingStats}</p>`;
  if (t.week === "error") return d`<p class="muted">${n.statsUnavailable}</p>`;
  const i = Math.max(1, ...t.week.flatMap((s) => [s.used || 0, s.solar || 0])), a = t.week.map((s) => n.weekAria(s.label, Q(s.used), Q(s.solar))).join("; ");
  return d`<div class="bars" role="img" aria-label=${a}>
    ${t.week.map(
    (s) => d`<div class="day">
        <div class="pair">
          ${e.house_total ? d`<span style="height: ${(s.used || 0) / i * 100}%; background: #8f98a8"></span>` : p}
          ${e.solar_total ? d`<span style="height: ${(s.solar || 0) / i * 100}%; background: var(--accent)"></span>` : p}
        </div>
        <div class="lbl" style="text-transform: capitalize">${s.label}</div>
      </div>`
  )}
  </div>`;
}
function ui(t) {
  const e = t.hass, i = t.config.energy || {}, a = M(e, i.solar_power), s = M(e, i.house_power);
  let o = M(e, i.grid_power);
  o === void 0 && a !== void 0 && s !== void 0 && (o = s - a);
  const r = vt(e, i.house_today), c = vt(e, i.solar_today), l = a !== void 0 && s ? Math.min(100, Math.round(Math.min(a, s) / s * 100)) : void 0, u = t.devices.filter((m) => m.power).map((m) => ({ ...m, w: M(e, m.power) })).filter((m) => (m.w || 0) > 0.5).sort((m, g) => (g.w || 0) - (m.w || 0)), h = u.reduce((m, g) => m + (g.w || 0), 0);
  return !i.solar_power && !i.house_power && !u.length ? d`<div class="section-head"><h2>${n.navEnergy}</h2></div>
      <div class="glass empty">${n.noEnergy}<br />${n.noEnergyHint}</div>` : d`
    <div class="section-head">
      <h2>${n.navEnergy}</h2>
      <span class="muted">${i.peak ? n.plant(i.peak) : ""}</span>
    </div>
    <div class="kpis">
      <div class="kpi" style="background: var(--tint-switch)">
        ${n.consumption}<b>${k(s)}</b>${u.length ? n.nMeasured(u.length) : ""}
      </div>
      <div class="kpi" style="background: var(--accent)">
        ${n.sun}<b>${k(a)}</b>${c !== void 0 ? n.today(Q(c)) : ""}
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
              ${i.house_total ? d`<span><i style="background: #8f98a8"></i>${n.consumption}</span>` : p}
              ${i.solar_total ? d`<span><i style="background: var(--accent)"></i>${n.sun}</span>` : p}
            </div>
          </div>
          ${di(t)}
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
async function pi(t) {
  const e = t.hass, i = t.devices.filter((o) => _(e, o.entity) === "motion").map((o) => o.entity), a = [...new Set([t.config.alarm, ...lt(t.config.openings), ...i].filter(Boolean))];
  if (!a.length) return [];
  const s = /* @__PURE__ */ new Date();
  s.setHours(0, 0, 0, 0);
  try {
    return (await e.callWS({
      type: "logbook/get_events",
      start_time: s.toISOString(),
      entity_ids: a
    })).filter((r) => r.entity_id && r.state).map((r) => {
      const c = r.entity_id, l = pt(e, t.config, c);
      let u;
      return c === t.config.alarm ? u = n.alarmIs(n.alarmLog[r.state] || r.state) : _(e, c) === "motion" ? u = r.state === "on" ? n.motionAt(l) : "" : u = r.state === "on" ? n.openedLog(l) : n.closedLog(l), { when: r.when * 1e3, text: u };
    }).filter((r) => r.text).sort((r, c) => c.when - r.when).slice(0, 30);
  } catch {
    return "error";
  }
}
function hi(t) {
  const e = t.hass, i = t.config.cameras ? lt(t.config.cameras) : t.devices.filter((r) => _(e, r.entity) === "camera").map((r) => r.entity), a = (r) => t.devices.find((c) => c.entity === r)?.room, s = lt(t.config.openings).filter((r) => e.states[r]?.state === "on").length, o = t.config.alarm ? e.states[t.config.alarm] : void 0;
  return d`
    <div class="section-head">
      <h2>${n.security}</h2>
      <span class="muted"
        >${o ? `${n.alarmIs(n.alarmLog[o.state] || o.state)} · ` : ""}${n.nCameras(i.length)}${t.config.openings ? ` · ${s ? n.nOpen(s) : n.allClosed}` : ""}</span
      >
    </div>
    <div class="layout">
      <div class="main">
        ${i.length ? d`<div class="grid" style="grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr))">
              ${i.map((r) => ae(t, r, pt(e, t.config, r), a(r)))}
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
      <div class="side">${se(t)} ${ne(t)}</div>
    </div>
  `;
}
function mi(t) {
  const e = t.hass, i = t.config.automations, a = i === "all" || i === void 0 ? Object.keys(e.states).filter((o) => o.startsWith("automation.")).sort((o, r) => O(e, o).localeCompare(O(e, r), E())) : i, s = a.filter((o) => e.states[o]?.state === "on").length;
  return d`
    <div class="section-head">
      <h2>${n.automations}</h2>
      <span class="muted">${a.length ? n.activeOf(s, a.length) : ""}</span>
    </div>
    ${oe(t)}
    ${a.length ? d`<div class="list" style="gap: 10px">
          ${a.map((o) => {
    const r = e.states[o], c = O(e, o), l = r?.state === "on";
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
var gi = Object.defineProperty, w = (t, e, i, a) => {
  for (var s = void 0, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (s = r(e, i, s) || s);
  return s && gi(e, i, s), s;
};
const re = [
  { id: "casa", name: () => n.navHome, icon: "home" },
  { id: "dispositivi", name: () => n.navDevices, icon: "plug" },
  { id: "energia", name: () => n.navEnergy, icon: "bolt" },
  { id: "sicurezza", name: () => n.navSecurity, icon: "shield" },
  { id: "automazioni", name: () => n.navAutomations, icon: "sliders" }
], fi = {
  home: "casa",
  devices: "dispositivi",
  energy: "energia",
  security: "sicurezza",
  automations: "automazioni"
}, Vt = (t) => fi[t || ""] || (re.some((e) => e.id === t) ? t : "casa"), at = (t, e) => {
  try {
    return e !== void 0 && localStorage.setItem(`casa-panel:${t}`, e), localStorage.getItem(`casa-panel:${t}`);
  } catch {
    return null;
  }
}, zt = class zt extends q {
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
    return this.hass ? Ge(this.hass, this.config) : [];
  }
  get roomId() {
    const e = this.config.rooms || [];
    return e.some((i, a) => W(i, a) === this.room) ? this.room : e.length ? W(e[0], 0) : "";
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
      if (this.view = Vt(at(this.key("view")) || i.start_view), this.room = at(this.key("room")) || i.start_room || "", new URLSearchParams(location.search).has("kiosk") && this.dispatchEvent(new CustomEvent("hass-dock-sidebar", { detail: { dock: "always_hidden" }, bubbles: !0, composed: !0 })), i.return_after) {
        const a = () => this.armIdle();
        for (const s of ["pointerdown", "keydown", "wheel"]) this.addEventListener(s, a, { passive: !0 });
        this.armIdle();
      }
    }
    if (this.hass && this.config.todo) {
      const i = this.hass.states[bt(this.config)], a = i ? `${i.state}|${i.last_updated}` : "";
      a !== this.todoStamp && (this.todoStamp = a, this.loadTodo());
    }
    if (e.has("panel")) {
      const i = this.config;
      i.accent && this.style.setProperty("--accent", i.accent), this.toggleAttribute("no-blur", i.blur === !1);
    }
    this.hass && !this.unsubForecast && this.config.weather && this.isConnected && this.subscribeForecast(), this.hass && this.view === "energia" && Date.now() - this.weekLoadedAt > 30 * 6e4 && (this.weekLoadedAt = Date.now(), ci(this).then((i) => this.week = i)), this.hass && this.view === "sicurezza" && Date.now() - this.activityLoadedAt > 6e4 && (this.activityLoadedAt = Date.now(), pi(this).then((i) => this.activity = i));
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
      this.view = Vt(i.start_view), i.start_room && (this.room = i.start_room), this.deviceFilter = "tutte", window.scrollTo?.({ top: 0 });
    }, e * 1e3));
  }
  async loadTodo() {
    const e = bt(this.config);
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
    this.view = e, at(this.key("view"), e), this.renderRoot.querySelector(".page")?.scrollIntoView?.({ block: "start" }), window.scrollTo?.({ top: 0 });
  }
  setRoom(e) {
    this.room = e, at(this.key("room"), e);
  }
  toggleMenu() {
    this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }));
  }
  // ---------- render ----------
  renderHeader() {
    const e = this.config, i = this.hass, a = M(i, e.energy?.solar_power), s = e.alarm ? i.states[e.alarm] : void 0, o = {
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
              ${$("menu", 20)}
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
        ${a !== void 0 ? d`<div class="pill" style="color: var(--ink)">
              <span style="color: var(--accent); display: flex">${$("sun", 18)}</span>${a >= 10 ? n.fromSun(k(a)) : n.noSun}
            </div>` : p}
        ${s && !f(s) ? d`<button class="pill" @click=${() => this.setView("sicurezza")}>
              <span class="dot" style="background: ${c}"></span>${n.alarmPill(r)}
            </button>` : p}
      </div>
    </header>`;
  }
  renderMenu() {
    const e = this.config.menu, i = e ? this.hass.states[e] : void 0;
    return !i || f(i) || !i.state.trim() ? p : d`<p class="menu">${i.state}</p>`;
  }
  renderClock() {
    this.tick;
    const e = /* @__PURE__ */ new Date(), i = e.toLocaleTimeString(E(), { hour: "2-digit", minute: "2-digit" }), a = e.toLocaleDateString(E(), { weekday: "long", day: "numeric", month: "long" }), s = a.charAt(0).toUpperCase() + a.slice(1);
    return d`<div class="clock">
      <h1>${i}</h1>
      <p>${s}</p>
      ${this.renderMenu()}
    </div>`;
  }
  renderView() {
    switch (this.view) {
      case "dispositivi":
        return li(this);
      case "energia":
        return ui(this);
      case "sicurezza":
        return hi(this);
      case "automazioni":
        return mi(this);
      default:
        return ri(this);
    }
  }
  render() {
    if (Ue(this.config?.language || this.hass?.locale?.language || this.hass?.language || navigator.language), !this.hass) return d`<div class="page"><p class="empty">${n.connecting}</p></div>`;
    const e = this.config.background;
    return d`
      <div class="bg ${e ? "photo" : ""}" style=${e ? `background-image: url("${e}")` : ""}></div>
      <div class="page">${this.renderHeader()} ${this.renderView()}</div>
      <nav aria-label=${n.sections}>
        ${re.map(
      (i) => d`<button aria-current=${this.view === i.id ? "page" : "false"} @click=${() => this.setView(i.id)}>
            ${$(i.icon, 20)}<span>${i.name()}</span>
          </button>`
    )}
      </nav>
      ${this.toast ? d`<div class="toast ${this.toast.error ? "err" : ""}" role="status">
            ${this.toast.error ? p : $("check", 18)}${this.toast.text}
          </div>` : p}
    `;
  }
};
zt.styles = Le;
let y = zt;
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
