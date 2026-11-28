/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Q = globalThis, ut = Q.ShadowRoot && (Q.ShadyCSS === void 0 || Q.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ht = Symbol(), _t = /* @__PURE__ */ new WeakMap();
let Ut = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== ht) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (ut && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = _t.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && _t.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const te = (s) => new Ut(typeof s == "string" ? s : s + "", void 0, ht), ee = (s, ...t) => {
  const e = s.length === 1 ? s[0] : t.reduce((i, a, n) => i + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + s[n + 1], s[0]);
  return new Ut(e, s, ht);
}, se = (s, t) => {
  if (ut) s.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), a = Q.litNonce;
    a !== void 0 && i.setAttribute("nonce", a), i.textContent = e.cssText, s.appendChild(i);
  }
}, kt = ut ? (s) => s : (s) => s instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return te(e);
})(s) : s;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ie, defineProperty: ae, getOwnPropertyDescriptor: ne, getOwnPropertyNames: re, getOwnPropertySymbols: oe, getPrototypeOf: ce } = Object, it = globalThis, At = it.trustedTypes, le = At ? At.emptyScript : "", de = it.reactiveElementPolyfillSupport, R = (s, t) => s, Y = { toAttribute(s, t) {
  switch (t) {
    case Boolean:
      s = s ? le : null;
      break;
    case Object:
    case Array:
      s = s == null ? s : JSON.stringify(s);
  }
  return s;
}, fromAttribute(s, t) {
  let e = s;
  switch (t) {
    case Boolean:
      e = s !== null;
      break;
    case Number:
      e = s === null ? null : Number(s);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(s);
      } catch {
        e = null;
      }
  }
  return e;
} }, gt = (s, t) => !ie(s, t), St = { attribute: !0, type: String, converter: Y, reflect: !1, useDefault: !1, hasChanged: gt };
Symbol.metadata ??= Symbol("metadata"), it.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let P = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = St) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), a = this.getPropertyDescriptor(t, i, e);
      a !== void 0 && ae(this.prototype, t, a);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: a, set: n } = ne(this.prototype, t) ?? { get() {
      return this[e];
    }, set(r) {
      this[e] = r;
    } };
    return { get: a, set(r) {
      const c = a?.call(this);
      n?.call(this, r), this.requestUpdate(t, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? St;
  }
  static _$Ei() {
    if (this.hasOwnProperty(R("elementProperties"))) return;
    const t = ce(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(R("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(R("properties"))) {
      const e = this.properties, i = [...re(e), ...oe(e)];
      for (const a of i) this.createProperty(a, e[a]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, a] of e) this.elementProperties.set(i, a);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const a = this._$Eu(e, i);
      a !== void 0 && this._$Eh.set(a, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const a of i) e.unshift(kt(a));
    } else t !== void 0 && e.push(kt(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return se(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    const i = this.constructor.elementProperties.get(t), a = this.constructor._$Eu(t, i);
    if (a !== void 0 && i.reflect === !0) {
      const n = (i.converter?.toAttribute !== void 0 ? i.converter : Y).toAttribute(e, i.type);
      this._$Em = t, n == null ? this.removeAttribute(a) : this.setAttribute(a, n), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const i = this.constructor, a = i._$Eh.get(t);
    if (a !== void 0 && this._$Em !== a) {
      const n = i.getPropertyOptions(a), r = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : Y;
      this._$Em = a;
      const c = r.fromAttribute(e, n.type);
      this[a] = c ?? this._$Ej?.get(a) ?? c, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, a = !1, n) {
    if (t !== void 0) {
      const r = this.constructor;
      if (a === !1 && (n = this[t]), i ??= r.getPropertyOptions(t), !((i.hasChanged ?? gt)(n, e) || i.useDefault && i.reflect && n === this._$Ej?.get(t) && !this.hasAttribute(r._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: a, wrapped: n }, r) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, r ?? e ?? this[t]), n !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), a === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [a, n] of this._$Ep) this[a] = n;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [a, n] of i) {
        const { wrapped: r } = n, c = this[a];
        r !== !0 || this._$AL.has(a) || c === void 0 || this.C(a, void 0, n, c);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (i) {
      throw t = !1, this._$EM(), i;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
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
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
P.elementStyles = [], P.shadowRootOptions = { mode: "open" }, P[R("elementProperties")] = /* @__PURE__ */ new Map(), P[R("finalized")] = /* @__PURE__ */ new Map(), de?.({ ReactiveElement: P }), (it.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const mt = globalThis, Mt = (s) => s, tt = mt.trustedTypes, zt = tt ? tt.createPolicy("lit-html", { createHTML: (s) => s }) : void 0, Lt = "$lit$", A = `lit$${Math.random().toFixed(9).slice(2)}$`, It = "?" + A, pe = `<${It}>`, E = document, B = () => E.createComment(""), V = (s) => s === null || typeof s != "object" && typeof s != "function", ft = Array.isArray, ue = (s) => ft(s) || typeof s?.[Symbol.iterator] == "function", ct = `[ 	
\f\r]`, I = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ct = /-->/g, Et = />/g, M = RegExp(`>|${ct}(?:([^\\s"'>=/]+)(${ct}*=${ct}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Tt = /'/g, Nt = /"/g, Rt = /^(?:script|style|textarea|title)$/i, jt = (s) => (t, ...e) => ({ _$litType$: s, strings: t, values: e }), l = jt(1), he = jt(2), O = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), Pt = /* @__PURE__ */ new WeakMap(), z = E.createTreeWalker(E, 129);
function Ft(s, t) {
  if (!ft(s) || !s.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return zt !== void 0 ? zt.createHTML(t) : t;
}
const ge = (s, t) => {
  const e = s.length - 1, i = [];
  let a, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", r = I;
  for (let c = 0; c < e; c++) {
    const o = s[c];
    let d, h, u = -1, g = 0;
    for (; g < o.length && (r.lastIndex = g, h = r.exec(o), h !== null); ) g = r.lastIndex, r === I ? h[1] === "!--" ? r = Ct : h[1] !== void 0 ? r = Et : h[2] !== void 0 ? (Rt.test(h[2]) && (a = RegExp("</" + h[2], "g")), r = M) : h[3] !== void 0 && (r = M) : r === M ? h[0] === ">" ? (r = a ?? I, u = -1) : h[1] === void 0 ? u = -2 : (u = r.lastIndex - h[2].length, d = h[1], r = h[3] === void 0 ? M : h[3] === '"' ? Nt : Tt) : r === Nt || r === Tt ? r = M : r === Ct || r === Et ? r = I : (r = M, a = void 0);
    const f = r === M && s[c + 1].startsWith("/>") ? " " : "";
    n += r === I ? o + pe : u >= 0 ? (i.push(d), o.slice(0, u) + Lt + o.slice(u) + A + f) : o + A + (u === -2 ? c : f);
  }
  return [Ft(s, n + (s[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class W {
  constructor({ strings: t, _$litType$: e }, i) {
    let a;
    this.parts = [];
    let n = 0, r = 0;
    const c = t.length - 1, o = this.parts, [d, h] = ge(t, e);
    if (this.el = W.createElement(d, i), z.currentNode = this.el.content, e === 2 || e === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (a = z.nextNode()) !== null && o.length < c; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const u of a.getAttributeNames()) if (u.endsWith(Lt)) {
          const g = h[r++], f = a.getAttribute(u).split(A), N = /([.?@])?(.*)/.exec(g);
          o.push({ type: 1, index: n, name: N[2], strings: f, ctor: N[1] === "." ? fe : N[1] === "?" ? ve : N[1] === "@" ? be : at }), a.removeAttribute(u);
        } else u.startsWith(A) && (o.push({ type: 6, index: n }), a.removeAttribute(u));
        if (Rt.test(a.tagName)) {
          const u = a.textContent.split(A), g = u.length - 1;
          if (g > 0) {
            a.textContent = tt ? tt.emptyScript : "";
            for (let f = 0; f < g; f++) a.append(u[f], B()), z.nextNode(), o.push({ type: 2, index: ++n });
            a.append(u[g], B());
          }
        }
      } else if (a.nodeType === 8) if (a.data === It) o.push({ type: 2, index: n });
      else {
        let u = -1;
        for (; (u = a.data.indexOf(A, u + 1)) !== -1; ) o.push({ type: 7, index: n }), u += A.length - 1;
      }
      n++;
    }
  }
  static createElement(t, e) {
    const i = E.createElement("template");
    return i.innerHTML = t, i;
  }
}
function D(s, t, e = s, i) {
  if (t === O) return t;
  let a = i !== void 0 ? e._$Co?.[i] : e._$Cl;
  const n = V(t) ? void 0 : t._$litDirective$;
  return a?.constructor !== n && (a?._$AO?.(!1), n === void 0 ? a = void 0 : (a = new n(s), a._$AT(s, e, i)), i !== void 0 ? (e._$Co ??= [])[i] = a : e._$Cl = a), a !== void 0 && (t = D(s, a._$AS(s, t.values), a, i)), t;
}
class me {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: i } = this._$AD, a = (t?.creationScope ?? E).importNode(e, !0);
    z.currentNode = a;
    let n = z.nextNode(), r = 0, c = 0, o = i[0];
    for (; o !== void 0; ) {
      if (r === o.index) {
        let d;
        o.type === 2 ? d = new K(n, n.nextSibling, this, t) : o.type === 1 ? d = new o.ctor(n, o.name, o.strings, this, t) : o.type === 6 && (d = new $e(n, this, t)), this._$AV.push(d), o = i[++c];
      }
      r !== o?.index && (n = z.nextNode(), r++);
    }
    return z.currentNode = E, a;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class K {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, i, a) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = a, this._$Cv = a?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = D(this, t, e), V(t) ? t === p || t == null || t === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : t !== this._$AH && t !== O && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : ue(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== p && V(this._$AH) ? this._$AA.nextSibling.data = t : this.T(E.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: i } = t, a = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = W.createElement(Ft(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === a) this._$AH.p(e);
    else {
      const n = new me(a, this), r = n.u(this.options);
      n.p(e), this.T(r), this._$AH = n;
    }
  }
  _$AC(t) {
    let e = Pt.get(t.strings);
    return e === void 0 && Pt.set(t.strings, e = new W(t)), e;
  }
  k(t) {
    ft(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, a = 0;
    for (const n of t) a === e.length ? e.push(i = new K(this.O(B()), this.O(B()), this, this.options)) : i = e[a], i._$AI(n), a++;
    a < e.length && (this._$AR(i && i._$AB.nextSibling, a), e.length = a);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const i = Mt(t).nextSibling;
      Mt(t).remove(), t = i;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class at {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, a, n) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = t, this.name = e, this._$AM = a, this.options = n, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = p;
  }
  _$AI(t, e = this, i, a) {
    const n = this.strings;
    let r = !1;
    if (n === void 0) t = D(this, t, e, 0), r = !V(t) || t !== this._$AH && t !== O, r && (this._$AH = t);
    else {
      const c = t;
      let o, d;
      for (t = n[0], o = 0; o < n.length - 1; o++) d = D(this, c[i + o], e, o), d === O && (d = this._$AH[o]), r ||= !V(d) || d !== this._$AH[o], d === p ? t = p : t !== p && (t += (d ?? "") + n[o + 1]), this._$AH[o] = d;
    }
    r && !a && this.j(t);
  }
  j(t) {
    t === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class fe extends at {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === p ? void 0 : t;
  }
}
class ve extends at {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== p);
  }
}
class be extends at {
  constructor(t, e, i, a, n) {
    super(t, e, i, a, n), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = D(this, t, e, 0) ?? p) === O) return;
    const i = this._$AH, a = t === p && i !== p || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, n = t !== p && (i === p || a);
    a && this.element.removeEventListener(this.name, this, i), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class $e {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    D(this, t);
  }
}
const xe = mt.litHtmlPolyfillSupport;
xe?.(W, K), (mt.litHtmlVersions ??= []).push("3.3.3");
const ye = (s, t, e) => {
  const i = e?.renderBefore ?? t;
  let a = i._$litPart$;
  if (a === void 0) {
    const n = e?.renderBefore ?? null;
    i._$litPart$ = a = new K(t.insertBefore(B(), n), n, void 0, e ?? {});
  }
  return a._$AI(s), a;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const vt = globalThis;
class j extends P {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = ye(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return O;
  }
}
j._$litElement$ = !0, j.finalized = !0, vt.litElementHydrateSupport?.({ LitElement: j });
const we = vt.litElementPolyfillSupport;
we?.({ LitElement: j });
(vt.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _e = { attribute: !0, type: String, converter: Y, reflect: !1, hasChanged: gt }, ke = (s = _e, t, e) => {
  const { kind: i, metadata: a } = e;
  let n = globalThis.litPropertyMetadata.get(a);
  if (n === void 0 && globalThis.litPropertyMetadata.set(a, n = /* @__PURE__ */ new Map()), i === "setter" && ((s = Object.create(s)).wrapped = !0), n.set(e.name, s), i === "accessor") {
    const { name: r } = e;
    return { set(c) {
      const o = t.get.call(this);
      t.set.call(this, c), this.requestUpdate(r, o, s, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(r, void 0, s, c), c;
    } };
  }
  if (i === "setter") {
    const { name: r } = e;
    return function(c) {
      const o = this[r];
      t.call(this, c), this.requestUpdate(r, o, s, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function nt(s) {
  return (t, e) => typeof e == "object" ? ke(s, t, e) : ((i, a, n) => {
    const r = a.hasOwnProperty(n);
    return a.constructor.createProperty(n, i), r ? Object.getOwnPropertyDescriptor(a, n) : void 0;
  })(s, t, e);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function w(s) {
  return nt({ ...s, state: !0, attribute: !1 });
}
const Ae = ee`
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
`, Se = {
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
function v(s, t = 22) {
  return he`<svg aria-hidden="true" width=${t} height=${t} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d=${Se[s]}></path></svg>`;
}
const Me = {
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
function Ot(s) {
  return s && Me[s] || "cloud";
}
const L = (s) => s.split(".")[0], C = (s, t, e) => e || s.states[t]?.attributes.friendly_name || t, m = (s) => !s || s.state === "unavailable" || s.state === "unknown", ze = (s) => new Intl.NumberFormat("it-IT", { minimumFractionDigits: s, maximumFractionDigits: s });
function H(s, t = 1) {
  return ze(t).format(s);
}
function k(s, t) {
  const e = t ? s.states[t] : void 0;
  if (m(e)) return;
  const i = Number(e.state);
  if (Number.isNaN(i)) return;
  const a = String(e.attributes.unit_of_measurement || "W").toLowerCase();
  return a === "kw" ? i * 1e3 : a === "mw" ? i * 1e6 : i;
}
function lt(s, t) {
  const e = t ? s.states[t] : void 0;
  if (m(e)) return;
  const i = Number(e.state);
  if (Number.isNaN(i)) return;
  const a = String(e.attributes.unit_of_measurement || "kWh").toLowerCase();
  return a === "wh" ? i / 1e3 : a === "mwh" ? i * 1e3 : i;
}
function y(s) {
  if (s === void 0) return "—";
  const t = Math.abs(s);
  return t >= 1e3 ? `${H(t / 1e3, 1)} kW` : `${H(t, 0)} W`;
}
const q = (s) => s === void 0 ? "—" : `${H(s, 1)} kWh`;
function _(s, t) {
  const e = Number(s);
  if (s == null || Number.isNaN(e)) return "—";
  const i = t ?? (Number.isInteger(e) ? 0 : 1);
  return `${H(e, i)}°`;
}
function F(s) {
  return (typeof s == "number" ? new Date(s) : new Date(s)).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
}
function et(s) {
  if (!s) return "mai";
  const t = new Date(s), e = (Date.now() - t.getTime()) / 1e3;
  if (e < 60) return "adesso";
  if (e < 3600) return `${Math.round(e / 60)} min fa`;
  const i = /* @__PURE__ */ new Date();
  if (t.toDateString() === i.toDateString()) return `oggi alle ${F(s)}`;
  const a = new Date(i.getTime() - 864e5);
  return t.toDateString() === a.toDateString() ? `ieri alle ${F(s)}` : t.toLocaleDateString("it-IT", { day: "numeric", month: "short" }) + ` alle ${F(s)}`;
}
const Ce = ["door", "window", "garage_door", "opening"];
function x(s, t) {
  const e = L(t), i = s.states[t];
  switch (e) {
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
      const a = i?.attributes.device_class;
      return Ce.includes(a) ? "opening" : a === "motion" || a === "occupancy" || a === "presence" ? "motion" : "sensor";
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
function bt(s, t) {
  const e = x(s, t), i = s.states[t], a = i?.attributes.device_class;
  switch (e) {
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
      return L(t) === "fan" ? "fan" : /lav|wash|dish|asciug|dryer/i.test(t + (i?.attributes.friendly_name || "")) ? "wash" : "plug";
    default:
      return "sensor";
  }
}
const Ee = {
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
};
function T(s, t) {
  const e = s.states[t];
  if (m(e)) return !1;
  switch (x(s, t)) {
    case "cover":
      return e.state === "open" || e.state === "opening";
    case "lock":
      return e.state === "unlocked";
    case "media":
      return e.state !== "off" && e.state !== "standby";
    case "climate":
      return e.state !== "off";
    case "camera":
      return e.state !== "off";
    case "sensor":
    case "action":
    case "other":
      return !1;
    default:
      return e.state === "on";
  }
}
function Bt(s, t) {
  return ["light", "switch", "media", "climate", "lock"].includes(x(s, t));
}
function Vt(s) {
  if (!s) return !1;
  const t = s.attributes.supported_color_modes || [];
  return t.length ? t.some((e) => e !== "onoff") : s.attributes.brightness !== void 0;
}
function Wt(s) {
  const t = s?.attributes.brightness;
  return t ? Math.max(1, Math.round(t / 255 * 100)) : 0;
}
const Te = {
  off: "Spento",
  heat: "Caldo",
  cool: "Freddo",
  dry: "Deumidifica",
  fan_only: "Ventola",
  auto: "Auto",
  heat_cool: "Auto"
}, dt = (s) => Te[s] || s;
function $t(s, t) {
  const e = s.states[t];
  if (!e) return "Entità non trovata";
  if (e.state === "unavailable") return "Non raggiungibile";
  if (e.state === "unknown") return "Stato sconosciuto";
  switch (x(s, t)) {
    case "light":
      return e.state !== "on" ? "Spenta" : Vt(e) ? `Accesa · ${Wt(e)}%` : "Accesa";
    case "switch":
      return e.state === "on" ? "Accesa" : "Spenta";
    case "media": {
      if (e.state === "off" || e.state === "standby") return "Spenta";
      const a = e.attributes.media_title || e.attributes.source;
      return a ? `Accesa · ${a}` : "Accesa";
    }
    case "cover": {
      const a = { open: "Aperta", closed: "Chiusa", opening: "In apertura", closing: "In chiusura" }, n = e.attributes.current_position;
      return e.state === "open" && n !== void 0 && n < 100 ? `Aperta al ${n}%` : a[e.state] || e.state;
    }
    case "climate":
      return e.state === "off" ? "Spento" : `${dt(e.state)} · ${_(e.attributes.temperature)}${e.attributes.current_temperature !== void 0 ? ` · in stanza ${_(e.attributes.current_temperature)}` : ""}`;
    case "camera":
      return e.state === "recording" ? "Registra" : e.state === "streaming" ? "In diretta" : "Attiva";
    case "opening":
      return e.state === "on" ? "Aperta" : "Chiusa";
    case "motion":
      return e.state === "on" ? "Movimento" : "Nessun movimento";
    case "lock":
      return e.state === "locked" ? "Chiusa a chiave" : e.state === "unlocked" ? "Aperta" : e.state;
    case "action":
      return e.attributes.last_triggered ? `Ultima volta ${et(e.attributes.last_triggered)}` : "Tocca per avviare";
    case "sensor": {
      if (L(t) === "binary_sensor") return e.state === "on" ? "Attivo" : "A riposo";
      const a = e.attributes.unit_of_measurement, n = Number(e.state), r = Number.isNaN(n) ? e.state : H(n, Number.isInteger(n) ? 0 : 1);
      return a ? `${r} ${a}` : String(r);
    }
    default:
      return e.state;
  }
}
function Ne(s, t) {
  const e = [];
  return (t.rooms || []).forEach((i, a) => {
    const n = U(i, a);
    for (const r of i.devices || []) {
      const c = typeof r == "string" ? { entity: r } : r;
      e.push({ entity: c.entity, name: C(s, c.entity, c.name), room: i.name, roomId: n, power: c.power });
    }
  }), e;
}
const U = (s, t) => s.id || `stanza-${t}`, pt = (s) => typeof s.todo == "string" ? s.todo : s.todo?.entity, st = (s) => (s || []).map((t) => typeof t == "string" ? t : t.entity);
function rt(s, t, e) {
  const i = [
    ...t.todo ? [t.todo] : [],
    ...t.openings || [],
    ...t.cameras || [],
    ...t.scenes || [],
    ...(t.rooms || []).flatMap((a) => a.devices || [])
  ];
  for (const a of i) if (typeof a != "string" && a.entity === e && a.name) return a.name;
  return C(s, e);
}
async function Pe(s, t, e) {
  const i = x(s, t), a = T(s, t), n = L(t), r = { entity_id: t };
  if (i === "lock")
    return await s.callService("lock", a ? "lock" : "unlock", {}, r), `${e}: ${a ? "chiusa a chiave" : "aperta"}`;
  if (i === "climate")
    return await s.callService(n, a ? "turn_off" : "turn_on", {}, r), `${e}: ${a ? "spento" : "acceso"}`;
  const c = n === "input_boolean" || n === "light" || n === "switch" || n === "fan" || n === "media_player" || n === "humidifier" ? n : "homeassistant";
  return await s.callService(c, a ? "turn_off" : "turn_on", {}, r), `${e}: ${a ? "spenta" : "accesa"}`;
}
async function ot(s, t, e) {
  const i = L(t), a = { entity_id: t };
  return i === "scene" ? await s.callService("scene", "turn_on", {}, a) : i === "script" ? await s.callService("script", "turn_on", {}, a) : i === "button" || i === "input_button" ? await s.callService(i, "press", {}, a) : i === "automation" && await s.callService("automation", "trigger", {}, a), `${e}: avviata`;
}
const Dt = {
  light: "var(--accent)",
  media: "var(--tint-media)",
  switch: "var(--tint-switch)",
  cover: "var(--tint-cover)",
  climate: "var(--tint-wash)",
  lock: "var(--tint-media)",
  opening: "var(--tint-media)",
  motion: "var(--tint-media)"
};
function Oe(s, t) {
  const e = s.hass, i = x(e, t);
  if (i === "opening" || i === "motion") return e.states[t]?.state === "on" ? Dt[i] : void 0;
  if (T(e, t))
    return i === "switch" && bt(e, t) === "wash" ? "var(--tint-wash)" : Dt[i];
}
function xt(s, t, e) {
  const i = T(s.hass, t);
  return l`<button
    class="switch"
    aria-pressed=${i ? "true" : "false"}
    aria-label="Accendi o spegni: ${e}"
    ?disabled=${m(s.hass.states[t])}
    @click=${() => s.act(() => Pe(s.hass, t, e))}
  >
    <span></span>
  </button>`;
}
function De(s, t, e) {
  const i = s.hass.states[t], a = s.dragging[t] ?? Wt(i);
  return l`<input
    type="range"
    min="1"
    max="100"
    .value=${String(a)}
    aria-label="Luminosità: ${e}"
    @input=${(n) => s.dragging = { ...s.dragging, [t]: Number(n.target.value) }}
    @change=${(n) => {
    const r = Number(n.target.value);
    s.act(async () => {
      await s.hass.callService("light", "turn_on", { brightness_pct: r }, { entity_id: t });
      const { [t]: c, ...o } = s.dragging;
      return s.dragging = o, `${e} al ${r}%`;
    });
  }}
  />`;
}
function He(s, t, e) {
  const i = (a, n) => () => s.act(async () => (await s.hass.callService("cover", a, {}, { entity_id: t }), `${e}: ${n}`));
  return l`<div class="mini-btns">
    <button aria-label="Apri ${e}" @click=${i("open_cover", "in apertura")}>${v("up", 18)}</button>
    <button aria-label="Ferma ${e}" @click=${i("stop_cover", "fermata")}>${v("stop", 16)}</button>
    <button aria-label="Chiudi ${e}" @click=${i("close_cover", "in chiusura")}>${v("down", 18)}</button>
  </div>`;
}
function qt(s, t, e, i) {
  const a = s.hass.states[t], n = a?.attributes.entity_picture, r = n ? `${n}${n.includes("?") ? "&" : "?"}t=${s.tick}` : "";
  return l`<div class="cam-img">
    ${r ? l`<img src=${r} alt="Ultima immagine di ${e}" loading="lazy" />` : p}
    <span class="tag"><span class="dot" style="background: ${m(a) ? "var(--ink-2)" : "#ff5a4f"}"></span>${e}</span>
    <span class="when">${m(a) ? "Non raggiungibile" : i || ""}</span>
  </div>`;
}
function Ue(s, t, e = {}) {
  const i = s.hass, a = i.states[t.entity], n = x(i, t.entity);
  if (n === "camera")
    return l`<div class="card glass wide" style="gap: 12px; min-height: 0">${qt(s, t.entity, t.name, e.showRoom ? t.room : "")}</div>`;
  const r = Oe(s, t.entity), c = k(i, t.power), o = n === "light" && T(i, t.entity) && Vt(a);
  return l`<div
    class="card glass ${r ? "tinted" : ""} ${m(a) ? "off-line" : ""}"
    style=${r ? `--tint: ${r}` : ""}
  >
    <div class="top">
      <span class="ico">${v(bt(i, t.entity), 22)}</span>
      ${Bt(i, t.entity) ? xt(s, t.entity, t.name) : p}
      ${n === "cover" ? He(s, t.entity, t.name) : p}
      ${n === "action" ? l`<button class="run" @click=${() => s.act(() => ot(i, t.entity, t.name))}>Avvia</button>` : p}
    </div>
    <div>
      <div class="name">${t.name}</div>
      <div class="status">${e.showRoom ? `${t.room} · ` : ""}${$t(i, t.entity)}</div>
      ${o ? De(s, t.entity, t.name) : p}
      ${c !== void 0 && c > 0.5 ? l`<div class="status">Consuma ${y(c)}</div>` : p}
    </div>
  </div>`;
}
function Le(s, t) {
  const e = s.hass, i = e.states[t], a = C(e, t);
  if (!i) return l`<div class="glass climate"><p class="muted">Clima: entità ${t} non trovata</p></div>`;
  const n = Number(i.attributes.target_temp_step) || 0.5, r = Number(i.attributes.min_temp ?? 16), c = Number(i.attributes.max_temp ?? 30), o = Number(i.attributes.temperature), d = (g) => s.act(async () => {
    const f = Math.min(c, Math.max(r, Math.round(g / n) * n));
    return await e.callService("climate", "set_temperature", { temperature: f }, { entity_id: t }), `${a}: ${_(f)}`;
  }), h = (i.attributes.hvac_modes || []).filter((g) => g !== "heat_cool" || !(i.attributes.hvac_modes || []).includes("auto")), u = i.state === "off";
  return l`<div class="glass climate">
    <div class="row">
      <div>
        <div class="muted">${a}</div>
        <div style="display: flex; align-items: baseline; gap: 10px; margin-top: 6px; flex-wrap: wrap">
          <span class="big">${Number.isNaN(o) ? "—" : _(o)}</span>
          <span class="muted">${u ? "spento" : "impostati"}${i.attributes.current_temperature !== void 0 ? l` · in stanza ${_(i.attributes.current_temperature)}` : p}</span>
        </div>
      </div>
      <div class="stepper">
        <button aria-label="Abbassa la temperatura" ?disabled=${Number.isNaN(o)} @click=${() => d(o - n)}>
          ${v("minus", 22)}
        </button>
        <button aria-label="Alza la temperatura" ?disabled=${Number.isNaN(o)} @click=${() => d(o + n)}>
          ${v("plus", 22)}
        </button>
      </div>
    </div>
    ${h.length ? l`<div class="modes" role="group" aria-label="Modalità">
          ${h.map(
    (g) => l`<button
              aria-pressed=${i.state === g ? "true" : "false"}
              @click=${() => s.act(async () => (await e.callService("climate", "set_hvac_mode", { hvac_mode: g }, { entity_id: t }), `${a}: ${dt(g).toLowerCase()}`))}
            >
              ${dt(g)}
            </button>`
  )}
        </div>` : p}
  </div>`;
}
function Ie(s) {
  const t = s.hass, e = s.config.energy;
  if (!e?.solar_power && !e?.house_power) return p;
  const i = k(t, e.solar_power), a = k(t, e.house_power);
  let n = k(t, e.grid_power);
  n === void 0 && i !== void 0 && a !== void 0 && (n = a - i);
  const r = lt(t, e.solar_today);
  return l`<div class="solar">
    <div class="panel-head">
      <h3>Fotovoltaico</h3>
      <span style="font-size: 13px">${e.peak || ""}</span>
    </div>
    <div style="display: flex; align-items: baseline; gap: 8px">
      <span style="font-size: 46px; font-weight: 650; line-height: 1">${i === void 0 ? "—" : y(i).split(" ")[0]}</span>
      <span style="font-size: 16px">${i === void 0 ? "" : y(i).split(" ")[1]} adesso</span>
    </div>
    <div class="stats">
      <div><b>${y(a)}</b>consumo di casa</div>
      <div><b>${y(n)}</b>${n === void 0 ? "rete" : n > 0 ? "presi dalla rete" : "ceduti in rete"}</div>
      ${r !== void 0 ? l`<div><b>${q(r)}</b>prodotti oggi</div>` : p}
    </div>
  </div>`;
}
function Re(s) {
  const t = s.hass, e = s.config.weather;
  if (!e) return p;
  const i = t.states[e];
  if (!i) return p;
  const a = {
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
    "windy-variant": "Ventoso"
  }, n = s.forecast.slice(0, 4), r = n[0];
  return l`<div class="glass panel">
    <div class="panel-head">
      <h3>Meteo</h3>
      <span class="muted">${i.attributes.friendly_name || ""}</span>
    </div>
    <div class="wx-now">
      <span style="color: var(--accent); display: flex">${v(Ot(i.state), 44)}</span>
      <b>${_(i.attributes.temperature, 0)}</b>
      <span class="muted"
        >${a[i.state] || i.state}${r ? l`<br />max ${_(r.temperature, 0)} · min ${_(r.templow, 0)}` : p}</span
      >
    </div>
    ${n.length > 1 ? l`<div class="wx-days">
          ${n.slice(1).concat(s.forecast.slice(4, 5)).slice(0, 4).map((c) => {
    const o = new Date(c.datetime).toLocaleDateString("it-IT", { weekday: "short" });
    return l`<div>
              <span class="muted" style="text-transform: capitalize">${o.replace(".", "")}</span>
              <span style="color: var(--accent); display: flex">${v(Ot(c.condition), 20)}</span>
              <b>${_(c.temperature, 0)}</b>
              <span class="muted">${_(c.templow, 0)}</span>
            </div>`;
  })}
        </div>` : p}
  </div>`;
}
function Kt(s) {
  const t = s.hass, e = s.config.alarm;
  if (!e) return p;
  const i = t.states[e];
  if (!i) return l`<div class="glass panel"><p class="muted">Allarme: entità ${e} non trovata</p></div>`;
  const a = Number(i.attributes.supported_features || 0), n = [["disarmed", "Spento", "alarm_disarm"]];
  (a & 1 || !a) && n.push(["armed_home", "In casa", "alarm_arm_home"]), a & 4 && n.push(["armed_night", "Notte", "alarm_arm_night"]), (a & 2 || !a) && n.push(["armed_away", "Fuori", "alarm_arm_away"]);
  const r = !!i.attributes.code_format, c = {
    disarmed: "Sensori attivi solo per le notifiche.",
    armed_home: "Porte e finestre sorvegliate, volumetrici esclusi.",
    armed_night: "Perimetro sorvegliato per la notte.",
    armed_away: "Tutto inserito.",
    arming: "Attivazione in corso: hai il tempo per uscire.",
    pending: "Ingresso rilevato: disattiva entro il tempo di ritardo.",
    triggered: "Allarme scattato."
  };
  return l`<div class="glass panel">
    <div class="panel-head">
      <h3>Allarme</h3>
      <span class="muted">${i.attributes.friendly_name || ""}</span>
    </div>
    ${r ? l`<input
          class="pin"
          type="password"
          inputmode=${i.attributes.code_format === "number" ? "numeric" : "text"}
          autocomplete="off"
          placeholder="Codice"
          aria-label="Codice dell'allarme"
          .value=${s.alarmCode}
          @input=${(o) => s.alarmCode = o.target.value}
        />` : p}
    <div class="seg" role="group" aria-label="Modalità allarme">
      ${n.map(
    ([o, d, h]) => l`<button
          aria-pressed=${i.state === o ? "true" : "false"}
          @click=${() => s.act(async () => {
      const u = {};
      return r && s.alarmCode && (u.code = s.alarmCode), await t.callService("alarm_control_panel", h, u, { entity_id: e }), s.alarmCode = "", `Allarme: ${d.toLowerCase()}`;
    })}
        >
          ${d}
        </button>`
  )}
    </div>
    <span class="muted">${c[i.state] || i.state}</span>
  </div>`;
}
function Xt(s) {
  const t = s.hass, e = st(s.config.openings);
  if (!e.length) return p;
  const i = e.filter((a) => t.states[a]?.state === "on").length;
  return l`<div class="glass panel">
    <div class="panel-head">
      <h3>Porte e finestre</h3>
      <span class="muted">${i ? `${i} ${i === 1 ? "aperta" : "aperte"}` : "tutto chiuso"}</span>
    </div>
    <div class="list">
      ${e.map((a) => {
    const n = t.states[a], r = n ? m(n) ? "non raggiungibile" : n.state === "on" ? "Aperta" : "Chiusa" : "non trovato", c = n?.state === "on" ? "var(--warn)" : m(n) ? "var(--ink-2)" : "var(--ok)";
    return l`<div class="item">
          <span>${rt(t, s.config, a)}</span>
          <span class="r"><span class="dot" style="background: ${c}"></span>${r}</span>
        </div>`;
  })}
    </div>
  </div>`;
}
function Zt(s, t = "Scene") {
  const e = s.hass, i = s.config.scenes || [], a = s.devices.filter((r) => L(r.entity) === "light"), n = a.filter((r) => T(e, r.entity));
  return !i.length && !a.length ? p : l`<div class="glass panel">
    <div class="panel-head"><h3>${t}</h3></div>
    <div class="scenes">
      ${i.map((r) => {
    const c = C(e, r.entity, r.name), o = () => s.act(() => ot(e, r.entity, c)), d = s.confirming === r.entity;
    return l`<button
          class=${d ? "confirming" : ""}
          @click=${() => r.confirm ? s.confirmOr(r.entity, o) : o()}
        >
          ${d ? `${r.confirm} Tocca di nuovo` : c}
        </button>`;
  })}
      ${a.length ? l`<button
            ?disabled=${!n.length}
            @click=${() => s.act(async () => (await e.callService("light", "turn_off", {}, { entity_id: n.map((r) => r.entity) }), "Luci spente"))}
          >
            Spegni le luci · ${n.length ? `${n.length} ${n.length === 1 ? "accesa" : "accese"}` : "tutte spente"}
          </button>` : p}
    </div>
  </div>`;
}
const Ht = (s) => s === void 0 ? void 0 : Array.isArray(s) ? s : [s];
function je(s) {
  const t = s.hass, e = (s.config.alerts || []).filter((i) => {
    const a = t.states[i.entity];
    if (!a) return !1;
    const n = Ht(i.state), r = Ht(i.state_not);
    return n ? n.includes(a.state) : r ? !r.includes(a.state) : a.state === "on";
  });
  return e.length ? l`<div class="glass panel">
    <div class="panel-head"><h3>Avvisi</h3></div>
    <div class="alerts">
      ${e.map(
    (i) => l`<div class="alert ${i.level === "warn" ? "warn" : ""}">
          <span>${i.text}</span>
          ${i.detail && t.states[i.detail] ? l`<b>${$t(t, i.detail)}</b>` : p}
        </div>`
  )}
    </div>
  </div>` : p;
}
function Fe(s) {
  const t = s.hass, e = pt(s.config);
  if (!e) return p;
  if (!t.states[e]) return l`<div class="glass panel"><p class="muted">Lista: entità ${e} non trovata</p></div>`;
  const a = s.todoItems || [], n = a.filter((h) => h.status === "needs_action"), r = a.filter((h) => h.status === "completed"), c = rt(t, s.config, e), o = (h) => {
    const u = h.querySelector("input"), g = u.value.trim();
    g && s.act(async () => (await t.callService("todo", "add_item", { item: g }, { entity_id: e }), u.value = "", `Aggiunto: ${g}`));
  }, d = (h, u) => s.act(async () => {
    await t.callService("todo", "update_item", { item: h, status: u }, { entity_id: e });
  });
  return l`<div class="glass panel">
    <div class="panel-head">
      <h3>${c}</h3>
      <span class="muted">${n.length ? `${n.length} da fare` : "tutto fatto"}</span>
    </div>
    <form
      class="todo-add"
      @submit=${(h) => {
    h.preventDefault(), o(h.target);
  }}
    >
      <input type="text" placeholder="Aggiungi…" aria-label="Aggiungi alla lista" enterkeyhint="done" />
      <button type="submit" aria-label="Aggiungi">${v("plus", 20)}</button>
    </form>
    ${s.todoItems === void 0 ? l`<p class="muted">Carico la lista…</p>` : l`<div class="list">
          ${n.map(
    (h) => l`<button class="todo-item" @click=${() => d(h.uid, "completed")}>
              <span class="box"></span>${h.summary}
            </button>`
  )}
          ${r.slice(0, 5).map(
    (h) => l`<button class="todo-item done" @click=${() => d(h.uid, "needs_action")}>
              <span class="box">${v("check", 16)}</span>${h.summary}
            </button>`
  )}
        </div>`}
    ${r.length ? l`<button
          class="link-btn"
          @click=${() => s.act(async () => (await t.callService("todo", "remove_completed_items", {}, { entity_id: e }), "Completati rimossi"))}
        >
          Togli i ${r.length} completati
        </button>` : p}
  </div>`;
}
const Be = (s) => {
  if (!s) return "";
  try {
    const t = new URL(s);
    return decodeURIComponent(t.pathname.replace(/^\/+|\/+$/g, "")) || t.host;
  } catch {
    return s;
  }
};
function Ve(s) {
  const t = s.hass, e = s.config.screens || [];
  return e.length ? l`<div class="glass panel">
    <div class="panel-head"><h3>Schermi</h3></div>
    <div class="screens">
      ${e.map((i) => {
    const a = (S) => S ? t.states[S] : void 0, n = a(i.battery), r = n && !m(n) ? Number(n.state) : NaN, c = i.charging ? a(i.charging)?.state === "on" : !!n?.attributes.charging, o = [i.battery, i.screen, i.page, i.last_seen].filter(Boolean), d = o.length > 0 && o.every((S) => m(t.states[S]));
    let h = "", u = !1;
    const g = a(i.last_seen);
    if (g && !m(g)) {
      const S = new Date(g.state), Qt = (Date.now() - S.getTime()) / 6e4, X = (/* @__PURE__ */ new Date()).getHours(), [Z, G] = i.quiet_hours || [0, 0];
      u = !(Z !== G && (Z > G ? X >= Z || X < G : X >= Z && X < G)) && Qt > (i.stale_after || 60);
      const Yt = S.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
      h = u ? Yt ? `Fermo dalle ${F(g.state)}` : `Fermo da ${et(g.state)}` : `Aggiornato ${et(g.state)}`;
    }
    const f = a(i.screen), N = [
      d ? "Non raggiungibile" : "",
      !d && f && !m(f) ? f.state === "on" ? "Schermo acceso" : "Schermo spento" : "",
      !d && i.page ? Be(a(i.page)?.state) : "",
      h
    ].filter(Boolean), Jt = Number.isFinite(r) && r < 20 && !c, wt = !!i.reload && !!a(i.reload) && a(i.reload).state !== "unavailable";
    return l`<div class="screen ${u || d ? "warn" : ""}">
          <div class="top" style="display: flex; align-items: center; gap: 12px">
            <span class="ico">${v(i.kind === "kindle" ? "ereader" : "tablet", 22)}</span>
            <div style="min-width: 0; flex: 1">
              <div class="name">${i.name}</div>
              <div class="muted">${N.join(" · ") || "—"}</div>
            </div>
          </div>
          ${Number.isFinite(r) ? l`<div class="battery">
                <div class="meter" role="img" aria-label="Batteria al ${Math.round(r)}%">
                  <span style="width: ${Math.max(2, Math.min(100, r))}%; background: ${Jt ? "var(--warn)" : "var(--ok)"}"></span>
                </div>
                <span><b>${Math.round(r)}%</b>${c ? l` · ${v("bolt", 14)} in carica` : p}</span>
              </div>` : p}
          ${f && !m(f) || wt ? l`<div class="screen-acts">
                ${wt ? l`<button
                      class="run"
                      @click=${() => s.act(async () => (await t.callService("button", "press", {}, { entity_id: i.reload }), `${i.name}: pannello ricaricato`))}
                    >
                      ${v("refresh", 16)} Ricarica
                    </button>` : p}
                ${f && !m(f) ? l`<span style="display: flex; align-items: center; gap: 4px; margin-left: auto" class="muted"
                      >Schermo ${xt(s, i.screen, `schermo ${i.name}`)}</span
                    >` : p}
              </div>` : p}
        </div>`;
  })}
    </div>
  </div>` : p;
}
function We(s) {
  const t = s.config.rooms || [];
  if (!t.length)
    return l`<div class="glass empty">
      Nessuna stanza configurata.<br />Aggiungi <code>rooms</code> nella configurazione del pannello (vedi il README).
    </div>`;
  const e = s.roomId, i = t.find((c, o) => U(c, o) === e), a = s.devices.filter((c) => c.roomId === e), n = (c) => c === "camera" ? 3 : c === "sensor" || c === "opening" || c === "motion" ? 2 : 1, r = [...a].sort((c, o) => n(x(s.hass, c.entity)) - n(x(s.hass, o.entity)));
  return l`
    <div class="chips" role="group" aria-label="Stanze">
      ${t.map((c, o) => {
    const d = U(c, o);
    return l`<button class="chip" aria-pressed=${d === e ? "true" : "false"} @click=${() => s.setRoom(d)}>
          ${c.name}
        </button>`;
  })}
    </div>
    <div class="layout">
      <div class="main">
        ${je(s)} ${i.climate ? Le(s, i.climate) : p}
        ${r.length ? l`<div class="grid">${r.map((c) => Ue(s, c))}</div>` : l`<div class="glass empty">Nessun dispositivo in ${i.name}.</div>`}
        ${Zt(s, "Scene e controlli rapidi")}
      </div>
      <div class="side">${Ie(s)} ${Re(s)} ${Fe(s)} ${Kt(s)} ${Xt(s)}</div>
    </div>
  `;
}
function qe(s) {
  const t = s.hass, e = s.config.rooms || [], i = s.devices, a = s.deviceFilter === "tutte" ? i : i.filter((o) => o.roomId === s.deviceFilter), n = i.filter((o) => T(t, o.entity)).length, r = i.filter((o) => m(t.states[o.entity])).length, c = [["tutte", "Tutte le stanze"], ...e.map((o, d) => [U(o, d), o.name])];
  return l`
    <div class="section-head">
      <h2>Dispositivi</h2>
      <span class="muted"
        >${i.length} in ${e.length} ${e.length === 1 ? "stanza" : "stanze"} · ${n} attivi${r ? ` · ${r} non raggiungibili` : ""}</span
      >
    </div>
    ${Ve(s)}
    <div class="chips" role="group" aria-label="Filtra per stanza">
      ${c.map(
    ([o, d]) => l`<button
          class="chip"
          aria-pressed=${s.deviceFilter === o ? "true" : "false"}
          @click=${() => s.deviceFilter = o}
        >
          ${d}
        </button>`
  )}
    </div>
    ${a.length ? l`<div class="grid">
          ${a.map((o) => {
    const d = t.states[o.entity], h = x(t, o.entity), u = T(t, o.entity) || (h === "opening" || h === "motion") && d?.state === "on", g = k(t, o.power);
    return l`<div class="card glass ${m(d) ? "off-line" : ""}" style="gap: 14px">
              <div class="top">
                <span class="ico" style=${u ? "background: var(--accent); color: var(--on-tint)" : ""}>
                  ${v(bt(t, o.entity), 22)}
                </span>
                ${Bt(t, o.entity) ? xt(s, o.entity, o.name) : p}
                ${h === "action" ? l`<button class="run" @click=${() => s.act(() => ot(t, o.entity, o.name))}>Avvia</button>` : p}
              </div>
              <div>
                <div class="name">${o.name}</div>
                <div class="status">${o.room} · ${Ee[h]}</div>
              </div>
              <div class="meta">
                <span class="muted">${$t(t, o.entity)}</span>
                ${o.power ? l`<b>${y(g)}</b>` : p}
              </div>
            </div>`;
  })}
        </div>` : l`<div class="glass empty">Nessun dispositivo in questa stanza.</div>`}
  `;
}
async function Ke(s) {
  const t = s.config.energy || {}, e = [t.house_total, t.solar_total].filter(Boolean);
  if (!e.length) return [];
  const i = /* @__PURE__ */ new Date();
  i.setHours(0, 0, 0, 0), i.setDate(i.getDate() - 6);
  try {
    const a = await s.hass.callWS({
      type: "recorder/statistics_during_period",
      start_time: i.toISOString(),
      end_time: (/* @__PURE__ */ new Date()).toISOString(),
      statistic_ids: e,
      period: "day",
      types: ["change"],
      units: { energy: "kWh" }
    }), n = [];
    for (let c = 0; c < 7; c++) {
      const o = new Date(i.getTime());
      o.setDate(i.getDate() + c), n.push({ label: o.toLocaleDateString("it-IT", { weekday: "short" }).replace(".", "") });
    }
    const r = (c, o) => {
      if (c)
        for (const d of a[c] || []) {
          const h = typeof d.start == "number" ? d.start : Date.parse(d.start), u = Math.round((h - i.getTime()) / 864e5);
          u >= 0 && u < 7 && d.change != null && (n[u][o] = d.change);
        }
    };
    return r(t.house_total, "used"), r(t.solar_total, "solar"), n;
  } catch {
    return "error";
  }
}
function Xe(s) {
  const t = s.config.energy || {};
  if (!t.house_total && !t.solar_total)
    return l`<p class="muted">
      Per il grafico aggiungi <code>house_total</code> e <code>solar_total</code> (contatori cumulativi in kWh) nella sezione
      <code>energy</code> della configurazione.
    </p>`;
  if (s.week === void 0) return l`<p class="muted">Carico le statistiche…</p>`;
  if (s.week === "error") return l`<p class="muted">Statistiche non disponibili.</p>`;
  const e = Math.max(1, ...s.week.flatMap((a) => [a.used || 0, a.solar || 0])), i = s.week.map((a) => `${a.label}: consumo ${q(a.used)}, sole ${q(a.solar)}`).join("; ");
  return l`<div class="bars" role="img" aria-label=${i}>
    ${s.week.map(
    (a) => l`<div class="day">
        <div class="pair">
          ${t.house_total ? l`<span style="height: ${(a.used || 0) / e * 100}%; background: #8f98a8"></span>` : p}
          ${t.solar_total ? l`<span style="height: ${(a.solar || 0) / e * 100}%; background: var(--accent)"></span>` : p}
        </div>
        <div class="lbl" style="text-transform: capitalize">${a.label}</div>
      </div>`
  )}
  </div>`;
}
function Ze(s) {
  const t = s.hass, e = s.config.energy || {}, i = k(t, e.solar_power), a = k(t, e.house_power);
  let n = k(t, e.grid_power);
  n === void 0 && i !== void 0 && a !== void 0 && (n = a - i);
  const r = lt(t, e.house_today), c = lt(t, e.solar_today), o = i !== void 0 && a ? Math.min(100, Math.round(Math.min(i, a) / a * 100)) : void 0, d = s.devices.filter((u) => u.power).map((u) => ({ ...u, w: k(t, u.power) })).filter((u) => (u.w || 0) > 0.5).sort((u, g) => (g.w || 0) - (u.w || 0)), h = d.reduce((u, g) => u + (g.w || 0), 0);
  return !e.solar_power && !e.house_power && !d.length ? l`<div class="section-head"><h2>Energia</h2></div>
      <div class="glass empty">
        Nessun sensore di energia configurato.<br />Aggiungi la sezione <code>energy</code> nella configurazione del pannello.
      </div>` : l`
    <div class="section-head">
      <h2>Energia</h2>
      <span class="muted">${e.peak ? `Impianto ${e.peak}` : ""}</span>
    </div>
    <div class="kpis">
      <div class="kpi" style="background: var(--tint-switch)">
        Consumo<b>${y(a)}</b>${d.length ? `${d.length} dispositivi misurati` : ""}
      </div>
      <div class="kpi" style="background: var(--accent)">
        Sole<b>${y(i)}</b>${c !== void 0 ? `${q(c)} oggi` : ""}
      </div>
      <div class="kpi" style="background: var(--tint-wash)">
        ${n === void 0 ? "Rete" : n > 0 ? "Presi dalla rete" : "Ceduti in rete"}<b>${y(n)}</b>${r !== void 0 ? `${q(r)} consumati oggi` : ""}
      </div>
    </div>
    <div class="layout">
      <div class="main">
        <div class="glass panel">
          <div class="panel-head" style="flex-wrap: wrap">
            <h3>Ultimi 7 giorni</h3>
            <div class="legend">
              ${e.house_total ? l`<span><i style="background: #8f98a8"></i>Consumo</span>` : p}
              ${e.solar_total ? l`<span><i style="background: var(--accent)"></i>Sole</span>` : p}
            </div>
          </div>
          ${Xe(s)}
        </div>
      </div>
      <div class="side">
        ${o !== void 0 ? l`<div class="glass panel">
              <div class="panel-head">
                <h3>Copertura dal sole</h3>
                <span class="muted">adesso</span>
              </div>
              <div style="font-size: 36px; font-weight: 650">${o}%</div>
              <div class="meter"><span style="width: ${o}%"></span></div>
              <span class="muted">del consumo di casa arriva dai pannelli.</span>
            </div>` : p}
        <div class="glass panel">
          <div class="panel-head">
            <h3>Chi consuma adesso</h3>
            ${a !== void 0 && h ? l`<span class="muted">${H(Math.min(100, h / a * 100), 0)}% misurato</span>` : p}
          </div>
          ${d.length ? l`<div class="list">
                ${d.map(
    (u) => l`<div class="item">
                    <span>${u.name} <span class="muted">· ${u.room}</span></span>
                    <span class="r" style="color: var(--ink); font-weight: 600">${y(u.w)}</span>
                  </div>`
  )}
                ${a !== void 0 && a - h > 5 ? l`<div class="item">
                      <span>Altro <span class="muted">· non misurato</span></span>
                      <span class="r">${y(a - h)}</span>
                    </div>` : p}
              </div>` : l`<p class="muted">Aggiungi <code>power</code> ai dispositivi per vedere chi consuma.</p>`}
        </div>
      </div>
    </div>
  `;
}
const Gt = {
  disarmed: "spento",
  armed_home: "inserito in casa",
  armed_away: "inserito fuori",
  armed_night: "inserito notte",
  arming: "in attivazione",
  pending: "in attesa",
  triggered: "SCATTATO"
};
async function Ge(s) {
  const t = s.hass, e = s.devices.filter((n) => x(t, n.entity) === "motion").map((n) => n.entity), i = [...new Set([s.config.alarm, ...st(s.config.openings), ...e].filter(Boolean))];
  if (!i.length) return [];
  const a = /* @__PURE__ */ new Date();
  a.setHours(0, 0, 0, 0);
  try {
    return (await t.callWS({
      type: "logbook/get_events",
      start_time: a.toISOString(),
      entity_ids: i
    })).filter((r) => r.entity_id && r.state).map((r) => {
      const c = r.entity_id, o = rt(t, s.config, c);
      let d;
      return c === s.config.alarm ? d = `Allarme ${Gt[r.state] || r.state}` : x(t, c) === "motion" ? d = r.state === "on" ? `Movimento: ${o}` : "" : d = `${o} ${r.state === "on" ? "aperta" : "chiusa"}`, { when: r.when * 1e3, text: d };
    }).filter((r) => r.text).sort((r, c) => c.when - r.when).slice(0, 30);
  } catch {
    return "error";
  }
}
function Je(s) {
  const t = s.hass, e = s.config.cameras ? st(s.config.cameras) : s.devices.filter((r) => x(t, r.entity) === "camera").map((r) => r.entity), i = (r) => s.devices.find((c) => c.entity === r)?.room, a = st(s.config.openings).filter((r) => t.states[r]?.state === "on").length, n = s.config.alarm ? t.states[s.config.alarm] : void 0;
  return l`
    <div class="section-head">
      <h2>Sicurezza</h2>
      <span class="muted"
        >${n ? `Allarme ${Gt[n.state] || n.state} · ` : ""}${e.length} telecamere${s.config.openings ? ` · ${a ? `${a} ${a === 1 ? "apertura" : "aperture"}` : "tutto chiuso"}` : ""}</span
      >
    </div>
    <div class="layout">
      <div class="main">
        ${e.length ? l`<div class="grid" style="grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr))">
              ${e.map((r) => qt(s, r, rt(t, s.config, r), i(r)))}
            </div>` : l`<div class="glass empty">Nessuna telecamera configurata.</div>`}
        <div class="glass panel">
          <div class="panel-head"><h3>Attività di oggi</h3></div>
          ${s.activity === void 0 ? l`<p class="muted">Carico gli eventi…</p>` : s.activity === "error" ? l`<p class="muted">Registro eventi non disponibile.</p>` : s.activity.length ? l`<div class="list">
                    ${s.activity.map(
    (r) => l`<div class="item"><span>${r.text}</span><span class="r">${F(r.when)}</span></div>`
  )}
                  </div>` : l`<p class="muted">Nessun evento oggi.</p>`}
        </div>
      </div>
      <div class="side">${Kt(s)} ${Xt(s)}</div>
    </div>
  `;
}
function Qe(s) {
  const t = s.hass, e = s.config.automations, i = e === "all" || e === void 0 ? Object.keys(t.states).filter((n) => n.startsWith("automation.")).sort((n, r) => C(t, n).localeCompare(C(t, r), "it")) : e, a = i.filter((n) => t.states[n]?.state === "on").length;
  return l`
    <div class="section-head">
      <h2>Automazioni</h2>
      <span class="muted">${i.length ? `${a} attive su ${i.length}` : ""}</span>
    </div>
    ${Zt(s)}
    ${i.length ? l`<div class="list" style="gap: 10px">
          ${i.map((n) => {
    const r = t.states[n], c = C(t, n), o = r?.state === "on";
    return l`<div class="glass auto ${m(r) ? "off-line" : ""}">
              <div class="txt">
                <b>${c}</b>
                <span class="muted">${r ? `Ultima esecuzione: ${et(r.attributes.last_triggered)}` : `Entità ${n} non trovata`}</span>
              </div>
              <div class="acts">
                <button
                  class="icon-btn"
                  aria-label="Esegui adesso: ${c}"
                  ?disabled=${!r}
                  @click=${() => s.act(() => ot(t, n, c))}
                >
                  ${v("play", 18)}
                </button>
                <button
                  class="switch"
                  aria-pressed=${o ? "true" : "false"}
                  aria-label="Attiva o disattiva: ${c}"
                  ?disabled=${!r}
                  @click=${() => s.act(async () => (await t.callService("automation", o ? "turn_off" : "turn_on", {}, { entity_id: n }), `${c}: ${o ? "disattivata" : "attivata"}`))}
                >
                  <span></span>
                </button>
              </div>
            </div>`;
  })}
        </div>` : l`<div class="glass empty">Nessuna automazione in Home Assistant.</div>`}
  `;
}
var Ye = Object.defineProperty, $ = (s, t, e, i) => {
  for (var a = void 0, n = s.length - 1, r; n >= 0; n--)
    (r = s[n]) && (a = r(t, e, a) || a);
  return a && Ye(t, e, a), a;
};
const ts = [
  { id: "casa", name: "Casa", icon: "home" },
  { id: "dispositivi", name: "Dispositivi", icon: "plug" },
  { id: "energia", name: "Energia", icon: "bolt" },
  { id: "sicurezza", name: "Sicurezza", icon: "shield" },
  { id: "automazioni", name: "Automazioni", icon: "sliders" }
], J = (s, t) => {
  try {
    return t !== void 0 && localStorage.setItem(`casa-panel:${s}`, t), localStorage.getItem(`casa-panel:${s}`);
  } catch {
    return null;
  }
}, yt = class yt extends j {
  constructor() {
    super(...arguments), this.narrow = !1, this.view = "casa", this.room = "", this.started = !1, this.todoStamp = "", this.deviceFilter = "tutte", this.forecast = [], this.tick = 0, this.alarmCode = "", this.dragging = {}, this.place = () => {
      const t = this.getBoundingClientRect();
      this.style.setProperty("--panel-center", `${t.left + t.width / 2}px`), this.style.setProperty("--panel-width", `${t.width}px`);
    }, this.weekLoadedAt = 0, this.activityLoadedAt = 0;
  }
  /** Chiave per ricordare vista e stanza separatamente per ogni pannello (Casa, Pannello…). */
  key(t) {
    return `${this.panel?.url_path || "casa"}:${t}`;
  }
  get config() {
    return this.panel?.config || {};
  }
  get devices() {
    return this.hass ? Ne(this.hass, this.config) : [];
  }
  get roomId() {
    const t = this.config.rooms || [];
    return t.some((e, i) => U(e, i) === this.room) ? this.room : t.length ? U(t[0], 0) : "";
  }
  connectedCallback() {
    super.connectedCallback(), this.resizeObs = new ResizeObserver(this.place), this.resizeObs.observe(this), window.addEventListener("resize", this.place), this.place(), this.camTimer = window.setInterval(() => {
      document.visibilityState === "visible" && this.tick++;
    }, 1e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.clearInterval(this.camTimer), window.clearTimeout(this.idleTimer), this.resizeObs?.disconnect(), window.removeEventListener("resize", this.place), this.unsubForecast?.(), this.unsubForecast = void 0;
  }
  updated(t) {
    if (t.has("panel") && this.panel && !this.started) {
      this.started = !0;
      const e = this.config;
      if (this.view = J(this.key("view")) || e.start_view || "casa", this.room = J(this.key("room")) || e.start_room || "", new URLSearchParams(location.search).has("kiosk") && this.dispatchEvent(new CustomEvent("hass-dock-sidebar", { detail: { dock: "always_hidden" }, bubbles: !0, composed: !0 })), e.return_after) {
        const i = () => this.armIdle();
        for (const a of ["pointerdown", "keydown", "wheel"]) this.addEventListener(a, i, { passive: !0 });
        this.armIdle();
      }
    }
    if (this.hass && this.config.todo) {
      const e = this.hass.states[pt(this.config)], i = e ? `${e.state}|${e.last_updated}` : "";
      i !== this.todoStamp && (this.todoStamp = i, this.loadTodo());
    }
    if (t.has("panel")) {
      const e = this.config;
      e.accent && this.style.setProperty("--accent", e.accent), this.toggleAttribute("no-blur", e.blur === !1);
    }
    this.hass && !this.unsubForecast && this.config.weather && this.isConnected && this.subscribeForecast(), this.hass && this.view === "energia" && Date.now() - this.weekLoadedAt > 30 * 6e4 && (this.weekLoadedAt = Date.now(), Ke(this).then((e) => this.week = e)), this.hass && this.view === "sicurezza" && Date.now() - this.activityLoadedAt > 6e4 && (this.activityLoadedAt = Date.now(), Ge(this).then((e) => this.activity = e));
  }
  subscribeForecast() {
    const t = this.config.weather;
    this.unsubForecast = async () => {
    }, this.hass.connection.subscribeMessage(
      (e) => this.forecast = e.forecast || [],
      { type: "weather/subscribe_forecast", forecast_type: "daily", entity_id: t }
    ).then((e) => this.unsubForecast = e).catch(() => this.forecast = []);
  }
  // ---------- azioni condivise dalle viste ----------
  notify(t, e = !1) {
    this.toast = { text: t, error: e }, window.clearTimeout(this.toastTimer), this.toastTimer = window.setTimeout(() => this.toast = void 0, 3200);
  }
  /** Esegue un'azione su Home Assistant e mostra l'esito nel toast. */
  async act(t) {
    try {
      const e = await t();
      e && this.notify(e);
    } catch (e) {
      this.notify(`Non riuscito: ${e?.message || e}`, !0);
    }
  }
  /** Ritorno automatico alla vista iniziale dopo un periodo senza tocchi. */
  armIdle() {
    const t = this.config.return_after;
    t && (window.clearTimeout(this.idleTimer), this.idleTimer = window.setTimeout(() => {
      const e = this.config;
      this.view = e.start_view || "casa", e.start_room && (this.room = e.start_room), this.deviceFilter = "tutte", window.scrollTo?.({ top: 0 });
    }, t * 1e3));
  }
  async loadTodo() {
    const t = pt(this.config);
    if (!(!t || !this.hass))
      try {
        const e = await this.hass.callWS({ type: "todo/item/list", entity_id: t });
        this.todoItems = e.items;
      } catch {
        this.todoItems = [];
      }
  }
  /** Prima pressione: chiede conferma; seconda entro 4 secondi: esegue. */
  confirmOr(t, e) {
    if (this.confirming === t) {
      this.confirming = void 0, window.clearTimeout(this.confirmTimer), e();
      return;
    }
    this.confirming = t, window.clearTimeout(this.confirmTimer), this.confirmTimer = window.setTimeout(() => this.confirming = void 0, 4e3);
  }
  setView(t) {
    this.view = t, J(this.key("view"), t), this.renderRoot.querySelector(".page")?.scrollIntoView?.({ block: "start" }), window.scrollTo?.({ top: 0 });
  }
  setRoom(t) {
    this.room = t, J(this.key("room"), t);
  }
  toggleMenu() {
    this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }));
  }
  // ---------- render ----------
  renderHeader() {
    const t = this.config, e = this.hass, i = k(e, t.energy?.solar_power), a = t.alarm ? e.states[t.alarm] : void 0, n = {
      disarmed: ["spento", "var(--ink-2)"],
      armed_home: ["in casa", "var(--ok)"],
      armed_night: ["notte", "var(--ok)"],
      armed_away: ["fuori", "var(--warn)"],
      armed_vacation: ["vacanza", "var(--warn)"],
      arming: ["in attivazione", "var(--accent)"],
      pending: ["in attesa", "var(--accent)"],
      triggered: ["SCATTATO", "#ff5a4f"]
    }, [r, c] = a ? n[a.state] || [a.state, "var(--ink-2)"] : ["", ""];
    return l`<header>
      <div class="brand">
        ${this.narrow ? l`<button class="icon-btn" aria-label="Apri il menu di Home Assistant" @click=${this.toggleMenu}>
              ${v("menu", 20)}
            </button>` : p}
        ${t.clock ? this.renderClock() : l`<div>
              <h1>${t.title || "Casa"}</h1>
              ${t.subtitle ? l`<p>${t.subtitle}</p>` : p}
              ${this.renderMenu()}
            </div>`}
      </div>
      <div class="pills">
        ${(t.people || []).map((o) => {
      const d = e.states[o];
      if (!d) return p;
      const h = d.state === "home", u = h ? "a casa" : d.state === "not_home" ? "fuori" : d.state;
      return l`<div class="pill">
            <span class="dot" style="background: ${h ? "var(--ok)" : "var(--ink-2)"}"></span>${d.attributes.friendly_name || o} ${u}
          </div>`;
    })}
        ${i !== void 0 ? l`<div class="pill" style="color: var(--ink)">
              <span style="color: var(--accent); display: flex">${v("sun", 18)}</span>${i >= 10 ? `${y(i)} dal sole` : "Sole: niente"}
            </div>` : p}
        ${a && !m(a) ? l`<button class="pill" @click=${() => this.setView("sicurezza")}>
              <span class="dot" style="background: ${c}"></span>Allarme ${r}
            </button>` : p}
      </div>
    </header>`;
  }
  renderMenu() {
    const t = this.config.menu, e = t ? this.hass.states[t] : void 0;
    return !e || m(e) || !e.state.trim() ? p : l`<p class="menu">${e.state}</p>`;
  }
  renderClock() {
    this.tick;
    const t = /* @__PURE__ */ new Date(), e = t.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" }), i = t.toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" }), a = i.charAt(0).toUpperCase() + i.slice(1);
    return l`<div class="clock">
      <h1>${e}</h1>
      <p>${a}</p>
      ${this.renderMenu()}
    </div>`;
  }
  renderView() {
    switch (this.view) {
      case "dispositivi":
        return qe(this);
      case "energia":
        return Ze(this);
      case "sicurezza":
        return Je(this);
      case "automazioni":
        return Qe(this);
      default:
        return We(this);
    }
  }
  render() {
    if (!this.hass) return l`<div class="page"><p class="empty">Connessione a Home Assistant…</p></div>`;
    const t = this.config.background;
    return l`
      <div class="bg ${t ? "photo" : ""}" style=${t ? `background-image: url("${t}")` : ""}></div>
      <div class="page">${this.renderHeader()} ${this.renderView()}</div>
      <nav aria-label="Sezioni">
        ${ts.map(
      (e) => l`<button aria-current=${this.view === e.id ? "page" : "false"} @click=${() => this.setView(e.id)}>
            ${v(e.icon, 20)}<span>${e.name}</span>
          </button>`
    )}
      </nav>
      ${this.toast ? l`<div class="toast ${this.toast.error ? "err" : ""}" role="status">
            ${this.toast.error ? p : v("check", 18)}${this.toast.text}
          </div>` : p}
    `;
  }
};
yt.styles = Ae;
let b = yt;
$([
  nt({ attribute: !1 })
], b.prototype, "hass");
$([
  nt({ type: Boolean })
], b.prototype, "narrow");
$([
  nt({ attribute: !1 })
], b.prototype, "panel");
$([
  w()
], b.prototype, "view");
$([
  w()
], b.prototype, "room");
$([
  w()
], b.prototype, "todoItems");
$([
  w()
], b.prototype, "confirming");
$([
  w()
], b.prototype, "deviceFilter");
$([
  w()
], b.prototype, "toast");
$([
  w()
], b.prototype, "forecast");
$([
  w()
], b.prototype, "week");
$([
  w()
], b.prototype, "activity");
$([
  w()
], b.prototype, "tick");
$([
  w()
], b.prototype, "alarmCode");
$([
  w()
], b.prototype, "dragging");
customElements.get("casa-panel") || customElements.define("casa-panel", b);
export {
  b as CasaPanel
};
