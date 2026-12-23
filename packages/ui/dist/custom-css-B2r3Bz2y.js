import { ref as pe, reactive as Be, inject as mt, getCurrentInstance as Fr, useId as _t, openBlock as l, createElementBlock as d, mergeProps as E, renderSlot as y, resolveComponent as C, normalizeClass as _, createVNode as x, createCommentVNode as h, createElementVNode as b, toDisplayString as k, createTextVNode as B, createBlock as I, resolveDynamicComponent as ye, withCtx as T, Teleport as tt, Transition as pt, normalizeStyle as ve, Fragment as O, createSlots as it, withModifiers as V, renderList as H, Comment as Dr, Text as Er, useSlots as zr, computed as me, provide as Or, watch as Gt, onMounted as Mr, onBeforeUnmount as Rr, withDirectives as gt, vShow as Br, withKeys as Ht, vModelText as jt, normalizeProps as Pr, guardReactiveProps as Nr, TransitionGroup as Vr } from "vue";
import { RouterLink as Hi } from "vue-router";
const ce = Object.freeze(["sm", "md", "lg"]), ji = Object.freeze(["xs", "sm", "md", "lg", "xl"]), nh = Object.freeze(["xs", "sm", "md", "lg", "xl", "2xl"]), Ki = "(max-width: 1023px)", Wi = pe(!1);
function at() {
  typeof window > "u" || (Wi.value = window.matchMedia(Ki).matches);
}
if (typeof window < "u") {
  at();
  const e = window.matchMedia(Ki);
  typeof e.addEventListener == "function" ? e.addEventListener("change", at) : typeof e.addListener == "function" && e.addListener(at);
}
function J() {
  return Wi.value;
}
function $r() {
  return typeof document > "u" ? !1 : document.documentElement.classList.contains("cap-native");
}
function Gr() {
  return $r();
}
function Kt(e, { defaultSize: t = "md" } = {}) {
  if (e !== t)
    return e;
  const i = Gr();
  return t === "sm" && !i ? "lg" : t === "md" ? i ? "lg" : "md" : e;
}
const xe = {
  iconType: "light",
  buttonRounded: "lg",
  controlSize: "md",
  buttonSize: "md",
  inputSize: "md",
  dateFormat: "d MMM yyyy",
  dateRangeFormat: "d MMM yyyy",
  timeFormat: "HH:mm",
  dialogMaxWidth: "sm",
  dialogGuardUnsaved: !1,
  dialogSubmitOnEnter: !1,
  density: "comfortable"
}, Hr = ["comfortable", "compact"];
function sh(e, t) {
  e != null && e.setAttribute && (t && t !== "comfortable" && Hr.includes(t) ? e.setAttribute("data-ui-density", t) : e.removeAttribute("data-ui-density"));
}
function Tt(e) {
  if (!e || typeof e != "object")
    return { ...xe };
  const t = { ...xe };
  for (const i of Object.keys(xe)) {
    const n = e[i];
    n != null && n !== "" && (t[i] = n);
  }
  return t;
}
const Ct = Symbol("uiDefaults"), jr = ["solid", "regular", "brands", "light", "duotone", "thin"];
function we(e, t, i) {
  if (t != null && t !== "")
    return t;
  const n = e == null ? void 0 : e[i];
  return n != null && n !== "" ? (
    /** @type {T} */
    n
  ) : (
    /** @type {T} */
    xe[i]
  );
}
function he(e, t, { key: i = "controlSize", defaultSize: n = "md" } = {}) {
  if (t != null && t !== "")
    return Kt(t, { defaultSize: n });
  const s = (e == null ? void 0 : e[i]) ?? (e == null ? void 0 : e.controlSize) ?? n;
  return Kt(s, { defaultSize: n });
}
function Me(e, t) {
  const i = we(e, t, "iconType");
  return jr.includes(i) ? i : "light";
}
function ah(e, t) {
  const i = Be(Tt(t));
  return e.provide(Ct, i), i;
}
function oh(e, t) {
  Object.assign(e, Tt(t));
}
function lh() {
  return mt(Ct, xe);
}
const Z = {
  inject: {
    uiDefaults: {
      from: Ct,
      default: () => xe
    }
  }
}, F = (e, t) => {
  const i = e.__vccOpts || e;
  for (const [n, s] of t)
    i[n] = s;
  return i;
};
let bt = 0;
const Ui = [];
function qi() {
  return Fr() ? _t() : null;
}
function Kr(e) {
  const t = qi();
  return t ? `${e}-${t}` : (bt += 1, `${e}-${bt}`);
}
function ne(e) {
  let t = 0;
  const i = () => {
    const n = qi();
    return n ? `${e}-${n}` : (t += 1, `${e}-${t}`);
  };
  return Ui.push(() => {
    t = 0;
  }), i;
}
function uh() {
  bt = 0;
  for (const e of Ui)
    e();
}
const Wr = ["solid", "regular", "brands", "light", "duotone", "thin"], oe = {
  type: String,
  default: void 0,
  validator: (e) => e == null || Wr.includes(e)
};
function Pe(e = "iconType") {
  return {
    resolvedIconType() {
      return Me(this.uiDefaults, this[e]);
    }
  };
}
function M(...e) {
  const t = [];
  for (const i of e)
    if (i) {
      if (typeof i == "string") {
        t.push(i);
        continue;
      }
      if (typeof i == "object")
        for (const [n, s] of Object.entries(i))
          s && t.push(n);
    }
  return t.join(" ");
}
const Ur = ["horizontal", "vertical"], qr = {
  name: "ActionGroup",
  inheritAttrs: !1,
  props: {
    /** Satır (`horizontal`) veya sütun (`vertical`) dizilimi — form alanları için `vertical` + `joined` */
    orientation: {
      type: String,
      default: "horizontal",
      validator: (e) => Ur.includes(e)
    },
    /**
     * true: doğrudan çocukların bitişik iç köşelerinde border-radius sıfırlanır (dış uçlar korunur).
     * Kapsayıcıya border, arka plan veya divide eklenmez.
     * Dikeyde Input / Select / Button yan yana yığılmış tek kontrol gibi görünür.
     */
    joined: {
      type: Boolean,
      default: !1
    },
    /**
     * `joined` ile birlikte: çocuklar arasında ince ayırıcı çizgi
     * (dikeyde üst kenar, yatayda sol kenar — inset).
     */
    divided: {
      type: Boolean,
      default: !1
    },
    /**
     * Yatayda çocuklar eşit büyür; dikeyde grup ve çocuklar tam genişlik.
     * (`min-width` / `min-height: max-content` — erken “…” kesilmesini önler).
     */
    grow: {
      type: Boolean,
      default: !1
    },
    /** `role="group"` erişilebilir adı */
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  computed: {
    rootClass() {
      return M(
        "ui-action-group",
        `ui-action-group--${this.orientation}`,
        this.joined && "ui-action-group--joined",
        this.divided && this.joined && "ui-action-group--divided",
        this.grow && "ui-action-group--grow",
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  }
}, Yr = ["aria-label"];
function Zr(e, t, i, n, s, r) {
  return l(), d("div", E({
    class: r.rootClass,
    role: "group",
    "aria-label": i.ariaLabel || void 0
  }, r.passthroughAttrs), [
    y(e.$slots, "default")
  ], 16, Yr);
}
const dh = /* @__PURE__ */ F(qr, [["render", Zr]]), Qr = ["info", "success", "warning", "danger"], Wt = {
  info: "circle-info",
  success: "circle-check",
  warning: "triangle-exclamation",
  danger: "circle-xmark"
}, Ut = {
  info: "text-[var(--info-ink)]",
  success: "text-[var(--success-ink)]",
  warning: "text-[var(--warning-ink)]",
  danger: "text-[var(--danger-ink)]"
}, Xr = ["", "polite", "assertive"], Jr = {
  name: "Alert",
  inheritAttrs: !1,
  props: {
    /** Durum tonu */
    color: {
      type: String,
      default: "info",
      validator: (e) => Qr.includes(e)
    },
    title: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    /** Varsayılan ikon yerine `circle-info` vb. */
    icon: {
      type: String,
      default: null
    },
    /** `false` — sol ikon gösterilmez; `#icon` slotu ile özelleştirilebilir */
    showIcon: {
      type: Boolean,
      default: !0
    },
    /**
     * Ekran okuyucu duyurusu (WCAG 4.1.3). Varsayılan `''`: sayfada kalıcı bilgi kutusu, duyurulmaz.
     * `polite` → `role="status"` (işlem sonucu), `assertive` → `role="alert"` (acil hata / uyarı).
     * Eskiden rol renkten türetiliyordu: her warning/danger `alert` oluyor, kalıcı kutular araya giriyordu.
     */
    live: {
      type: String,
      default: "",
      validator: (e) => Xr.includes(e)
    },
    dismissible: {
      type: Boolean,
      default: !1
    },
    /** Sayfa üstünde ince, tam genişlikte durum çubuğu. Metin + CTA tek satır. */
    banner: {
      type: Boolean,
      default: !1
    },
    /**
     * Kullanımdan kalktı — alert tek görünümdür; kenarlık temadan gelir (`--ui-alert-border-width`).
     * Eski kullanımlar kırılmasın diye kabul edilir, etkisi yoktur.
     */
    soft: {
      type: Boolean,
      default: !0
    },
    /**
     * Varsayılan slot’u açıklamanın altına değil, satırın sağına koyar.
     * `banner` zaten sağ CTA kullanır; bu prop kart / soft alert için.
     */
    actionsEnd: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["dismiss"],
  computed: {
    alertRole() {
      if (this.live === "assertive") return "alert";
      if (this.live === "polite") return "status";
    },
    toneLabel() {
      const e = { info: "Info", success: "Success", warning: "Warning", danger: "Error" };
      return typeof this.$t == "function" ? this.$t(`ui.alert.tone.${this.color}`) : e[this.color] || e.info;
    },
    resolvedIcon() {
      return this.icon || Wt[this.color] || Wt.info;
    },
    iconToneClass() {
      return Ut[this.color] || Ut.info;
    },
    resolvedActionsEnd() {
      return !!(this.banner || this.actionsEnd);
    },
    rootClasses() {
      return M(
        `ui-alert ui-alert--${this.color}`,
        this.banner ? "ui-alert--banner" : "",
        this.actionsEnd && !this.banner ? "ui-alert--actions-end" : "",
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    },
    dismissLabel() {
      return typeof this.$t == "function" ? this.$t("ui.alert.dismiss") : "Kapat";
    }
  },
  methods: {
    onDismiss() {
      this.$emit("dismiss");
    }
  }
}, en = ["role", "aria-atomic"], tn = { class: "ui-alert-body" }, rn = {
  key: 0,
  class: "ui-alert-copy"
}, nn = {
  key: 0,
  class: "ui-alert-title"
}, sn = { class: "sr-only" }, an = {
  key: 1,
  class: "ui-alert-description ui-text-default"
}, on = {
  key: 0,
  class: "sr-only"
}, ln = {
  key: 1,
  class: "ui-alert-slot"
}, un = {
  key: 1,
  class: "ui-alert-actions"
};
function dn(e, t, i, n, s, r) {
  const a = C("ui-icon"), u = C("ui-button");
  return l(), d("div", E({
    class: r.rootClasses,
    role: r.alertRole,
    "aria-atomic": r.alertRole ? "true" : void 0
  }, r.passthroughAttrs), [
    i.showIcon ? (l(), d("span", {
      key: 0,
      class: _(["ui-alert-icon", r.iconToneClass]),
      "aria-hidden": "true"
    }, [
      y(e.$slots, "icon", {}, () => [
        x(a, {
          name: r.resolvedIcon,
          size: "sm"
        }, null, 8, ["name"])
      ])
    ], 2)) : h("", !0),
    b("div", tn, [
      i.title || i.description ? (l(), d("div", rn, [
        i.title ? (l(), d("p", nn, [
          b("span", sn, k(r.toneLabel) + ": ", 1),
          B(k(i.title), 1)
        ])) : h("", !0),
        i.description ? (l(), d("p", an, [
          i.title ? h("", !0) : (l(), d("span", on, k(r.toneLabel) + ": ", 1)),
          B(k(i.description), 1)
        ])) : h("", !0)
      ])) : h("", !0),
      e.$slots.default && !r.resolvedActionsEnd ? (l(), d("div", ln, [
        y(e.$slots, "default")
      ])) : h("", !0)
    ]),
    e.$slots.default && r.resolvedActionsEnd ? (l(), d("div", un, [
      y(e.$slots, "default")
    ])) : h("", !0),
    i.dismissible ? (l(), I(u, {
      key: 2,
      "native-type": "button",
      variant: "ghost",
      color: "secondary",
      cubed: "",
      size: "sm",
      class: "ui-alert-dismiss shrink-0",
      "prefix-icon": "xmark",
      "aria-label": r.dismissLabel,
      onClick: r.onDismiss
    }, null, 8, ["aria-label", "onClick"])) : h("", !0)
  ], 16, en);
}
const ch = /* @__PURE__ */ F(Jr, [["render", dn]]), cn = ji, qt = {
  xs: "ui-avatar--xs",
  sm: "ui-avatar--sm",
  md: "ui-avatar--md",
  lg: "ui-avatar--lg",
  xl: "ui-avatar--xl"
}, hn = ["circle", "rounded", "square"], fn = {
  circle: "",
  rounded: "ui-avatar--rounded",
  square: "ui-avatar--square"
}, Yt = Object.freeze({
  A: { bg: "hsla(0, 72%, 52%, 0.18)", fg: "hsl(0, 65%, 48%)" },
  B: { bg: "hsla(25, 88%, 52%, 0.18)", fg: "hsl(25, 75%, 45%)" },
  C: { bg: "hsla(38, 92%, 50%, 0.18)", fg: "hsl(38, 80%, 42%)" },
  D: { bg: "hsla(48, 96%, 48%, 0.18)", fg: "hsl(48, 85%, 40%)" },
  E: { bg: "hsla(58, 90%, 46%, 0.18)", fg: "hsl(58, 78%, 38%)" },
  F: { bg: "hsla(75, 72%, 42%, 0.18)", fg: "hsl(75, 65%, 36%)" },
  G: { bg: "hsla(88, 62%, 42%, 0.18)", fg: "hsl(88, 55%, 36%)" },
  H: { bg: "hsla(100, 58%, 40%, 0.18)", fg: "hsl(100, 52%, 34%)" },
  I: { bg: "hsla(142, 58%, 40%, 0.18)", fg: "hsl(142, 52%, 34%)" },
  J: { bg: "hsla(158, 62%, 38%, 0.18)", fg: "hsl(158, 55%, 32%)" },
  K: { bg: "hsla(168, 64%, 38%, 0.18)", fg: "hsl(168, 58%, 32%)" },
  L: { bg: "hsla(175, 68%, 40%, 0.18)", fg: "hsl(175, 60%, 34%)" },
  M: { bg: "hsla(186, 72%, 42%, 0.18)", fg: "hsl(186, 65%, 36%)" },
  N: { bg: "hsla(198, 76%, 44%, 0.18)", fg: "hsl(198, 68%, 38%)" },
  O: { bg: "hsla(210, 78%, 48%, 0.18)", fg: "hsl(210, 70%, 42%)" },
  P: { bg: "hsla(225, 76%, 52%, 0.18)", fg: "hsl(225, 68%, 46%)" },
  Q: { bg: "hsla(238, 72%, 56%, 0.18)", fg: "hsl(238, 65%, 50%)" },
  R: { bg: "hsla(252, 68%, 58%, 0.18)", fg: "hsl(252, 62%, 52%)" },
  S: { bg: "hsla(268, 64%, 58%, 0.18)", fg: "hsl(268, 58%, 52%)" },
  T: { bg: "hsla(282, 62%, 56%, 0.18)", fg: "hsl(282, 56%, 50%)" },
  U: { bg: "hsla(296, 58%, 54%, 0.18)", fg: "hsl(296, 52%, 48%)" },
  V: { bg: "hsla(310, 62%, 52%, 0.18)", fg: "hsl(310, 56%, 46%)" },
  W: { bg: "hsla(322, 66%, 50%, 0.18)", fg: "hsl(322, 60%, 44%)" },
  X: { bg: "hsla(334, 70%, 50%, 0.18)", fg: "hsl(334, 64%, 44%)" },
  Y: { bg: "hsla(346, 74%, 52%, 0.18)", fg: "hsl(346, 68%, 46%)" },
  Z: { bg: "hsla(358, 78%, 52%, 0.18)", fg: "hsl(358, 72%, 46%)" },
  default: { bg: "hsla(220, 14%, 50%, 0.15)", fg: "hsl(220, 12%, 45%)" }
}), Zt = Object.freeze({
  Ç: "C",
  Ğ: "G",
  İ: "I",
  I: "I",
  Ö: "O",
  Ş: "S",
  Ü: "U"
});
function mn(e) {
  if (!e || typeof e != "string") return "default";
  let t = e.toLocaleUpperCase("tr-TR");
  return Zt[t] && (t = Zt[t]), t >= "A" && t <= "Z" ? t : "default";
}
function pn(e) {
  var n;
  const t = (e || "").trim();
  if (!t) return "?";
  const i = t.split(/\s+/).filter(Boolean);
  if (i.length >= 2) {
    const s = i[0][0] || "", r = i[i.length - 1][0] || "";
    return `${s}${r}`.toLocaleUpperCase("tr-TR");
  }
  return (((n = i[0]) == null ? void 0 : n[0]) || "?").toLocaleUpperCase("tr-TR");
}
const gn = {
  name: "Avatar",
  inheritAttrs: !1,
  props: {
    /** Görsel URL; yüklenemezse baş harf yedeği gösterilir. */
    src: {
      type: String,
      default: ""
    },
    /** Tam ad; baş harf ve renk üretimi için birincil kaynak. */
    name: {
      type: String,
      default: ""
    },
    /** `img` alt metni. */
    alt: {
      type: String,
      default: ""
    },
    /** Harf yedek metni (ör. `JD`). Boşsa `name` / `alt` kullanılır. */
    fallback: {
      type: String,
      default: ""
    },
    size: {
      type: String,
      default: "md",
      validator: (e) => cn.includes(e)
    },
    /** `circle` (varsayılan) | `rounded` (albüm kapağı) | `square` */
    shape: {
      type: String,
      default: "circle",
      validator: (e) => hn.includes(e)
    },
    ring: {
      type: Boolean,
      default: !1
    },
    interactive: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["click"],
  data() {
    return {
      imageFailed: !1
    };
  },
  computed: {
    rootTag() {
      return this.interactive ? "button" : "span";
    },
    rootClass() {
      return M(
        "ui-avatar",
        qt[this.size] || qt.md,
        fn[this.shape] || "",
        this.ring ? "ui-avatar--ring" : "",
        this.interactive ? "ui-avatar--interactive" : "",
        this.showLetterTone ? "ui-avatar--letter" : "",
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const e = /* @__PURE__ */ new Set(["class"]), t = {};
      for (const [i, n] of Object.entries(this.$attrs))
        e.has(i) || (t[i] = n);
      return t;
    },
    rootBind() {
      if (!this.interactive)
        return this.passthroughAttrs;
      const e = this.passthroughAttrs["aria-label"] != null && this.passthroughAttrs["aria-label"] !== "" ? this.passthroughAttrs["aria-label"] : this.resolvedAlt;
      return {
        ...this.passthroughAttrs,
        "aria-label": e
      };
    },
    initialsSource() {
      return this.name != null && this.name.trim() !== "" ? this.name.trim() : this.fallback != null && this.fallback.trim() !== "" ? this.fallback.trim() : (this.alt || "").trim();
    },
    displayInitials() {
      return pn(this.initialsSource);
    },
    colorLetterKey() {
      const e = this.initialsSource;
      return e ? mn(e[0]) : "default";
    },
    letterColors() {
      return Yt[this.colorLetterKey] || Yt.default;
    },
    showLetterTone() {
      return (!this.src || this.imageFailed) && this.displayInitials !== "?";
    },
    rootStyle() {
      if (this.showLetterTone)
        return {
          backgroundColor: this.letterColors.bg,
          color: this.letterColors.fg
        };
    },
    resolvedAlt() {
      return this.alt != null && this.alt !== "" ? this.alt : this.initialsSource ? this.initialsSource : this.displayInitials !== "?" ? `Avatar: ${this.displayInitials}` : "Avatar";
    }
  },
  watch: {
    src() {
      this.imageFailed = !1;
    }
  },
  methods: {
    onRootClick(e) {
      this.interactive && this.$emit("click", e);
    }
  }
}, bn = ["src", "alt"], yn = ["role", "aria-label", "aria-hidden"];
function vn(e, t, i, n, s, r) {
  return l(), I(ye(r.rootTag), E({
    type: i.interactive ? "button" : void 0,
    class: r.rootClass,
    style: r.rootStyle
  }, r.rootBind, { onClick: r.onRootClick }), {
    default: T(() => [
      i.src && !s.imageFailed ? (l(), d("img", {
        key: 0,
        src: i.src,
        alt: r.resolvedAlt,
        class: "ui-avatar-img",
        loading: "lazy",
        decoding: "async",
        onError: t[0] || (t[0] = (a) => s.imageFailed = !0)
      }, null, 40, bn)) : (l(), d("span", {
        key: 1,
        class: "ui-avatar-fallback",
        role: i.interactive ? void 0 : "img",
        "aria-label": i.interactive ? void 0 : r.resolvedAlt,
        "aria-hidden": i.interactive ? "true" : void 0
      }, k(r.displayInitials), 9, yn))
    ]),
    _: 1
  }, 16, ["type", "class", "style", "onClick"]);
}
const hh = /* @__PURE__ */ F(gn, [["render", vn]]), kn = Symbol("uiPortal"), It = {
  inject: {
    uiPortalTarget: {
      from: kn,
      default: null
    }
  },
  computed: {
    portalTarget() {
      return typeof this.uiPortalTarget == "function" && this.uiPortalTarget() || "body";
    }
  }
}, yt = {
  dialog: 400,
  confirm: 420,
  floating: 450
}, Sn = 10, de = /* @__PURE__ */ new Map();
function Yi() {
  let e = 0;
  for (const t of de.values()) e = Math.max(e, t.z);
  return e;
}
function Zi(e, t, i, n = 0) {
  const s = t === "modal" ? yt.dialog : yt.floating, r = Math.max(s, n, Yi() + Sn);
  if (de.set(e, { kind: t, z: r, close: i }), t === "modal")
    for (const [a, u] of de)
      a === e || u.kind !== "floating" || xn(a, e) || u.close();
  return r;
}
function xn(e, t) {
  let i = t == null ? void 0 : t.$parent;
  for (; i; ) {
    if (i === e) return !0;
    i = i.$parent;
  }
  return !1;
}
function ot(e) {
  const t = de.get(e);
  if (!t) return !1;
  for (const i of de.values())
    if (i.kind === "modal" && i.z > t.z) return !0;
  return !1;
}
function wn() {
  return Yi();
}
function Qt(e) {
  const t = de.get(e);
  if (!t || t.kind !== "modal") return !1;
  for (const i of de.values())
    if (i.kind === "modal" && i.z > t.z) return !1;
  return !0;
}
function Qi(e) {
  de.delete(e);
}
const _n = ne("ui-tooltip"), Tn = ["top", "bottom", "left", "right"], ee = 8, Cn = 5, In = 'button, a[href], input, select, textarea, [role="button"], [tabindex]:not([tabindex="-1"])', An = {
  name: "Tooltip",
  mixins: [It],
  inheritAttrs: !1,
  props: {
    /** Boşsa yalnızca `content` slot’u kullanılabilir */
    label: {
      type: String,
      default: ""
    },
    placement: {
      type: String,
      default: "top",
      validator: (e) => Tn.includes(e)
    },
    /** Gecikme (ms) */
    showDelay: {
      type: Number,
      default: 0
    },
    hideDelay: {
      type: Number,
      default: 0
    },
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  data() {
    return {
      open: !1,
      portalReady: !1,
      panelStyle: {},
      layerStyle: null,
      tooltipId: _n(),
      showTimer: null,
      hideTimer: null
    };
  },
  computed: {
    hasContent() {
      return !!(this.label || this.$slots.content);
    }
  },
  mounted() {
    this.portalReady = !0, window.addEventListener("scroll", this.onScrollResize, !0), window.addEventListener("resize", this.onScrollResize), document.addEventListener("keydown", this.onDocumentKeydown);
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.onScrollResize, !0), window.removeEventListener("resize", this.onScrollResize), document.removeEventListener("keydown", this.onDocumentKeydown), this.clearTimers(), this.unlinkDescription();
  },
  watch: {
    open(e) {
      e ? this.linkDescription() : this.unlinkDescription();
    }
  },
  methods: {
    clearTimers() {
      this.showTimer && (clearTimeout(this.showTimer), this.showTimer = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null);
    },
    scheduleShow() {
      if (this.disabled || !this.hasContent) return;
      this.clearTimers();
      const e = () => {
        const t = wn();
        this.layerStyle = t > 0 ? { zIndex: String(t + Cn) } : null, this.open = !0, this.$nextTick(() => this.updatePosition());
      };
      this.showDelay > 0 ? this.showTimer = setTimeout(e, this.showDelay) : e();
    },
    scheduleHide() {
      this.clearTimers();
      const e = () => {
        this.open = !1;
      };
      this.hideDelay > 0 ? this.hideTimer = setTimeout(e, this.hideDelay) : e();
    },
    onEnter() {
      this.scheduleShow();
    },
    onLeave() {
      this.scheduleHide();
    },
    onFocusIn() {
      this.scheduleShow();
    },
    onFocusOut(e) {
      const t = this.$refs.wrapperRef;
      t && e.relatedTarget && t.contains(e.relatedTarget) || this.scheduleHide();
    },
    onScrollResize() {
      this.open && this.updatePosition();
    },
    /**
     * Tetikleyiciyi tooltip metnine `aria-describedby` ile bağlar.
     * Metin zaten erişilebilir adın kendisiyse (ikon düğmesi + aynı `aria-label`) çift okunmasın diye bağlanmaz.
     */
    linkDescription() {
      var s;
      if (this.unlinkDescription(), this.disabled || !this.hasContent) return;
      const e = this.$refs.wrapperRef, t = ((s = e == null ? void 0 : e.querySelector) == null ? void 0 : s.call(e, In)) || (e == null ? void 0 : e.firstElementChild);
      if (!t) return;
      const i = (t.getAttribute("aria-label") || t.textContent || "").trim();
      if (this.label && i === this.label.trim()) return;
      const n = (t.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
      n.includes(this.tooltipId) || n.push(this.tooltipId), t.setAttribute("aria-describedby", n.join(" ")), this.describedEl = t;
    },
    unlinkDescription() {
      const e = this.describedEl;
      if (!e) return;
      this.describedEl = null;
      const t = (e.getAttribute("aria-describedby") || "").split(/\s+/).filter((i) => i && i !== this.tooltipId);
      t.length ? e.setAttribute("aria-describedby", t.join(" ")) : e.removeAttribute("aria-describedby");
    },
    onDocumentKeydown(e) {
      e.key === "Escape" && this.open && (this.open = !1, this.clearTimers());
    },
    updatePosition() {
      const e = this.$refs.wrapperRef;
      if (!e) return;
      const t = e.getBoundingClientRect(), i = ee, n = t.left + t.width / 2, s = t.top + t.height / 2;
      let r = this.placement, a = {};
      switch (r) {
        case "bottom":
          a = {
            left: `${n}px`,
            top: `${t.bottom + i}px`,
            transform: "translate(-50%, 0)"
          };
          break;
        case "left":
          a = {
            left: `${t.left - i}px`,
            top: `${s}px`,
            transform: "translate(-100%, -50%)"
          };
          break;
        case "right":
          a = {
            left: `${t.right + i}px`,
            top: `${s}px`,
            transform: "translate(0, -50%)"
          };
          break;
        case "top":
        default:
          a = {
            left: `${n}px`,
            top: `${t.top - i}px`,
            transform: "translate(-50%, -100%)"
          };
      }
      this.panelStyle = a, this.$nextTick(() => {
        this.clampToViewport(t, r, i);
      });
    },
    clampToViewport(e, t, i) {
      const n = this.$refs.panelRef;
      if (!n) return;
      const s = window.innerWidth, r = window.innerHeight;
      let a = n.getBoundingClientRect();
      t === "top" && a.top < ee ? (this.panelStyle = {
        left: `${e.left + e.width / 2}px`,
        top: `${e.bottom + i}px`,
        transform: "translate(-50%, 0)"
      }, a = n.getBoundingClientRect()) : t === "bottom" && a.bottom > r - ee && (this.panelStyle = {
        left: `${e.left + e.width / 2}px`,
        top: `${e.top - i}px`,
        transform: "translate(-50%, -100%)"
      }, a = n.getBoundingClientRect());
      let u = 0, o = 0;
      if (a.left < ee ? u = ee - a.left : a.right > s - ee && (u = s - ee - a.right), a.top < ee ? o = ee - a.top : a.bottom > r - ee && (o = r - ee - a.bottom), u === 0 && o === 0) return;
      const c = parseFloat(this.panelStyle.left), m = parseFloat(this.panelStyle.top);
      !Number.isFinite(c) || !Number.isFinite(m) || (this.panelStyle = {
        ...this.panelStyle,
        left: `${c + u}px`,
        top: `${m + o}px`
      });
    }
  }
}, Ln = ["id"], Fn = { class: "ui-tooltip-motion inline-flex max-w-full min-w-0" };
function Dn(e, t, i, n, s, r) {
  return l(), d("div", {
    ref: "wrapperRef",
    class: "ui-tooltip inline-flex max-w-full min-w-0",
    onMouseenter: t[0] || (t[0] = (...a) => r.onEnter && r.onEnter(...a)),
    onMouseleave: t[1] || (t[1] = (...a) => r.onLeave && r.onLeave(...a)),
    onFocusin: t[2] || (t[2] = (...a) => r.onFocusIn && r.onFocusIn(...a)),
    onFocusout: t[3] || (t[3] = (...a) => r.onFocusOut && r.onFocusOut(...a))
  }, [
    y(e.$slots, "default"),
    s.portalReady ? (l(), I(tt, {
      key: 0,
      to: e.portalTarget
    }, [
      x(pt, { name: "ui-tooltip-fade" }, {
        default: T(() => [
          s.open && !i.disabled && r.hasContent ? (l(), d("div", {
            key: 0,
            id: s.tooltipId,
            ref: "panelRef",
            class: "ui-tooltip-panel pointer-events-none fixed",
            style: ve([s.panelStyle, s.layerStyle]),
            role: "tooltip"
          }, [
            b("span", Fn, [
              y(e.$slots, "content", {}, () => [
                B(k(i.label), 1)
              ])
            ])
          ], 12, Ln)) : h("", !0)
        ]),
        _: 3
      })
    ], 8, ["to"])) : h("", !0)
  ], 544);
}
const Xi = /* @__PURE__ */ F(An, [["render", Dn]]);
function At(e, t = ["class", "style"]) {
  const i = new Set(t), n = {};
  for (const [s, r] of Object.entries(e || {}))
    i.has(s) || (n[s] = r);
  return n;
}
function Ji(e) {
  const t = String(e || "").trim();
  if (!t) return "";
  let i = t.startsWith("#") ? t : `#${t}`;
  return /^#[0-9A-Fa-f]{3}$/.test(i) && (i = `#${i[1]}${i[1]}${i[2]}${i[2]}${i[3]}${i[3]}`), /^#[0-9A-Fa-f]{6}$/.test(i) ? i.toUpperCase() : "";
}
function er(e) {
  const t = parseInt(e.slice(1, 3), 16), i = parseInt(e.slice(3, 5), 16), n = parseInt(e.slice(5, 7), 16);
  return (0.299 * t + 0.587 * i + 0.114 * n) / 255 > 0.58 ? "#0a0a0a" : "#ffffff";
}
const En = ["primary", "secondary", "success", "warning", "info", "danger"], zn = ["solid", "outline", "muted"], On = ["xs", "sm", "md", "lg"], tr = {
  primary: "border border-transparent bg-primary text-primary-foreground",
  secondary: "border border-transparent bg-secondary text-secondary-foreground",
  success: "border border-transparent bg-success text-success-foreground",
  warning: "border border-transparent bg-warning text-warning-foreground",
  info: "border border-transparent bg-info text-info-foreground",
  danger: "border border-transparent bg-danger text-danger-foreground"
}, Mn = {
  primary: "border border-current bg-transparent text-[var(--primary-ink)]",
  secondary: "border border-border bg-transparent text-foreground",
  success: "border border-current bg-transparent text-[var(--success-ink)]",
  warning: "border border-current bg-transparent text-[var(--warning-ink)]",
  info: "border border-current bg-transparent text-[var(--info-ink)]",
  danger: "border border-current bg-transparent text-[var(--danger-ink)]"
}, Rn = {
  primary: "border border-transparent bg-primary/12 text-[var(--primary-ink)]",
  secondary: "border border-transparent bg-muted text-muted-foreground",
  success: "border border-transparent bg-success/12 text-[var(--success-ink)]",
  warning: "border border-transparent bg-warning/15 text-[var(--warning-ink)]",
  info: "border border-transparent bg-info/12 text-[var(--info-ink)]",
  danger: "border border-transparent bg-danger/12 text-[var(--danger-ink)]"
}, Bn = { solid: tr, outline: Mn, muted: Rn }, Xt = {
  xs: "ui-badge--xs",
  sm: "ui-badge--sm",
  md: "ui-badge--md",
  lg: "ui-badge--lg"
}, lt = {
  32: "max-w-32",
  40: "max-w-40",
  48: "max-w-48",
  64: "max-w-64",
  full: "max-w-full"
}, Pn = {
  name: "Badge",
  components: { Tooltip: Xi },
  inheritAttrs: !1,
  props: {
    /** Ton — `primary | secondary | success | warning | info | danger` */
    /** Ton; boşsa `solid`/`outline` için `primary`, `muted` için nötr (`secondary`). */
    color: {
      type: String,
      default: void 0,
      validator: (e) => e == null || En.includes(e)
    },
    /** Görsel stil — `solid` dolgu, `outline` çerçeve, `muted` tonun soluk zemini */
    variant: {
      type: String,
      default: "solid",
      validator: (e) => zn.includes(e)
    },
    /** sm — varsayılan kompakt; md / lg daha geniş padding */
    size: {
      type: String,
      default: "sm",
      validator: (e) => On.includes(e)
    },
    /** Uzun metinde kısaltma (…) — `maxWidth` üst sınırından sonra (varsayılan ~12rem) */
    truncate: {
      type: Boolean,
      default: !0
    },
    /** Tailwind max-w-* anahtarı: 32, 40, 48, 64, full — truncate açıkken üst sınır */
    maxWidth: {
      type: String,
      default: "48",
      validator: (e) => Object.keys(lt).includes(e)
    },
    /** Tooltip metni; boşsa slot metni kullanılır */
    tooltip: {
      type: String,
      default: ""
    },
    /** Geçerli hex renk (#RGB / #RRGGBB); arka plan ve metin kontrastı buna göre uygulanır */
    hex: {
      type: String,
      default: ""
    },
    prefixIcon: {
      type: String,
      default: null
    },
    suffixIcon: {
      type: String,
      default: null
    },
    /** Tıklanabilir etiket — `button` olarak basılır (kaldır / seç). */
    clickable: {
      type: Boolean,
      default: !1
    }
  },
  data() {
    return {
      isTruncated: !1,
      labelText: "",
      resizeObserver: null
    };
  },
  computed: {
    toneClasses() {
      return (Bn[this.variant] || tr)[this.color || (this.variant === "muted" ? "secondary" : "primary")];
    },
    isClickable() {
      return this.clickable || typeof this.$attrs.onClick == "function";
    },
    rootTag() {
      return this.isClickable ? "button" : "span";
    },
    rootAttrs() {
      const e = At(this.$attrs);
      return this.isClickable ? { type: "button", ...e } : e;
    },
    labelWidthClass() {
      return this.truncate ? lt[this.maxWidth] || lt[48] : "";
    },
    hasAdornment() {
      return !!(this.prefixIcon || this.suffixIcon || this.$slots.prepend || this.$slots.append);
    },
    normalizedHex() {
      return Ji(this.hex);
    },
    hexBadgeStyle() {
      if (this.normalizedHex)
        return {
          backgroundColor: this.normalizedHex,
          color: er(this.normalizedHex),
          borderColor: "transparent",
          boxShadow: "0 1px 2px rgb(0 0 0 / 0.12)"
        };
    },
    badgeClasses() {
      return M(
        "ui-badge inline-flex max-w-full items-center font-medium",
        this.hasAdornment ? "gap-1" : "justify-center",
        Xt[this.size] || Xt.sm,
        this.isClickable ? "ui-badge--clickable" : "",
        !this.normalizedHex && this.toneClasses,
        this.$attrs.class
      );
    },
    tooltipLabel() {
      return (this.tooltip || this.labelText || "").trim();
    },
    showTooltip() {
      return this.truncate && this.isTruncated && !!this.tooltipLabel;
    }
  },
  watch: {
    tooltip() {
      this.$nextTick(() => this.measureLabel());
    }
  },
  mounted() {
    this.$nextTick(() => this.observeLabel());
  },
  updated() {
    this.$nextTick(() => this.measureLabel());
  },
  beforeUnmount() {
    var e;
    (e = this.resizeObserver) == null || e.disconnect(), this.resizeObserver = null;
  },
  methods: {
    observeLabel() {
      var t;
      const e = this.$refs.labelRef;
      if (!e || typeof ResizeObserver > "u") {
        this.measureLabel();
        return;
      }
      (t = this.resizeObserver) == null || t.disconnect(), this.measureLabel(), this.resizeObserver = new ResizeObserver(() => this.measureLabel()), this.resizeObserver.observe(e);
    },
    measureLabel() {
      const e = this.$refs.labelRef;
      if (!e) {
        this.isTruncated = !1, this.labelText = "";
        return;
      }
      if (this.labelText = (e.textContent || "").trim(), !this.truncate) {
        this.isTruncated = !1;
        return;
      }
      this.isTruncated = e.scrollWidth > e.clientWidth + 1;
    }
  }
}, Nn = {
  key: 0,
  class: "inline-flex shrink-0 items-center",
  "aria-hidden": "true"
}, Vn = {
  key: 1,
  class: "inline-flex shrink-0 items-center [&_.ui-icon]:leading-none"
}, $n = {
  key: 2,
  class: "inline-flex shrink-0 items-center",
  "aria-hidden": "true"
}, Gn = {
  key: 3,
  class: "inline-flex shrink-0 items-center [&_.ui-icon]:leading-none"
};
function Hn(e, t, i, n, s, r) {
  const a = C("ui-icon"), u = C("Tooltip");
  return l(), I(u, {
    label: r.tooltipLabel,
    disabled: !r.showTooltip,
    placement: "top"
  }, {
    default: T(() => [
      (l(), I(ye(r.rootTag), E(r.hexBadgeStyle ? { ...r.rootAttrs, style: r.hexBadgeStyle } : r.rootAttrs, { class: r.badgeClasses }), {
        default: T(() => [
          i.prefixIcon ? (l(), d("span", Nn, [
            x(a, {
              name: i.prefixIcon,
              size: "xs"
            }, null, 8, ["name"])
          ])) : e.$slots.prepend ? (l(), d("span", Vn, [
            y(e.$slots, "prepend")
          ])) : h("", !0),
          b("span", {
            ref: "labelRef",
            class: _(["ui-badge-label", [r.labelWidthClass, i.truncate ? "ui-badge-label--truncate" : ""]])
          }, [
            y(e.$slots, "default")
          ], 2),
          i.suffixIcon ? (l(), d("span", $n, [
            x(a, {
              name: i.suffixIcon,
              size: "xs"
            }, null, 8, ["name"])
          ])) : e.$slots.append ? (l(), d("span", Gn, [
            y(e.$slots, "append")
          ])) : h("", !0)
        ]),
        _: 3
      }, 16, ["class"]))
    ]),
    _: 3
  }, 8, ["label", "disabled"]);
}
const jn = /* @__PURE__ */ F(Pn, [["render", Hn]]);
function Jt(e, t = {}) {
  let i = String(e ?? "").trim().toLocaleLowerCase().replace(/̇/g, "").replace(/ı/g, "i");
  return t.diacritics && (i = i.normalize("NFD").replace(/[̀-ͯ]/g, "")), i;
}
const Kn = 600;
function ir(e) {
  return typeof e.key == "string" && e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey;
}
function rr() {
  let e = "", t = null;
  return (i, n, s) => {
    t && clearTimeout(t), t = setTimeout(() => {
      e = "", t = null;
    }, Kn);
    const r = Jt(i), a = e !== "" && [...e].every((m) => m === r);
    e += r;
    const u = a ? r : e, o = n.length;
    if (!o) return -1;
    const c = e.length === 1 || a ? s + 1 : Math.max(s, 0);
    for (let m = 0; m < o; m += 1) {
      const f = ((c + m) % o + o) % o;
      if (Jt(n[f]).startsWith(u)) return f;
    }
    return -1;
  };
}
const Wn = ["none", "sm", "md"], ei = {
  none: "",
  sm: "my-2",
  md: "my-4"
}, Un = {
  name: "Divider",
  inheritAttrs: !1,
  props: {
    /** Ortada gösterilecek başlık — `icon` ile birlikte etiketli ayırıcı */
    title: {
      type: String,
      default: ""
    },
    /** Başlık yanında gösterilecek ikon (`ui-icon` `name`) */
    icon: {
      type: String,
      default: ""
    },
    /**
     * Dikey boşluk (üst/alt).
     * `none`: yalnızca çizgi — üst bileşenin kendi gap’i ile hizalamak için.
     */
    spacing: {
      type: String,
      default: "md",
      validator: (e) => Wn.includes(e)
    },
    /**
     * true: yalnızca görsel — `role="presentation"`, ekran okuyucu atlar.
     * false: `role="separator"` + `aria-orientation="horizontal"`.
     */
    decorative: {
      type: Boolean,
      default: !0
    }
  },
  data() {
    return { labelTruncated: !1 };
  },
  mounted() {
    this.syncLabelTitle();
  },
  updated() {
    this.syncLabelTitle();
  },
  methods: {
    /** Kısaltılan başlıkta tam metin, üzerine gelince görünsün. */
    syncLabelTitle() {
      const e = this.$refs.labelRef;
      this.labelTruncated = !!e && e.scrollWidth - e.clientWidth > 1;
    }
  },
  computed: {
    hasLabel() {
      return !!(this.title && this.title.trim() || this.icon);
    },
    rootClass() {
      return ["ui-divider", ei[this.spacing] || "", this.$attrs.class].filter(Boolean).join(" ");
    },
    labeledClass() {
      return [
        "ui-divider",
        "ui-divider--labeled",
        ei[this.spacing] || "",
        this.$attrs.class
      ].filter(Boolean).join(" ");
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    },
    rootAttrs() {
      const e = { ...this.passthroughAttrs };
      return this.decorative ? e.role = "presentation" : (e.role = "separator", e["aria-orientation"] = "horizontal"), e;
    },
    labeledAttrs() {
      const e = { ...this.passthroughAttrs };
      return this.decorative ? e.role = "presentation" : (e.role = "separator", e["aria-orientation"] = "horizontal", this.title && (e["aria-label"] = this.title)), e;
    }
  }
}, qn = { class: "ui-divider__label" }, Yn = ["title"];
function Zn(e, t, i, n, s, r) {
  const a = C("ui-icon");
  return r.hasLabel ? (l(), d("div", E({
    key: 1,
    class: r.labeledClass
  }, r.labeledAttrs), [
    t[0] || (t[0] = b("span", {
      class: "ui-divider__line",
      "aria-hidden": "true"
    }, null, -1)),
    b("span", qn, [
      i.icon ? (l(), I(a, {
        key: 0,
        name: i.icon,
        size: "sm",
        class: "text-muted-foreground"
      }, null, 8, ["name"])) : h("", !0),
      i.title ? (l(), d("span", {
        key: 1,
        ref: "labelRef",
        class: "ui-section-label",
        title: s.labelTruncated ? i.title : void 0
      }, k(i.title), 9, Yn)) : h("", !0)
    ]),
    t[1] || (t[1] = b("span", {
      class: "ui-divider__line",
      "aria-hidden": "true"
    }, null, -1))
  ], 16)) : (l(), d("hr", E({
    key: 0,
    class: r.rootClass
  }, r.rootAttrs), null, 16));
}
const Lt = /* @__PURE__ */ F(Un, [["render", Zn]]), Qn = {
  name: "MenuListItem",
  props: {
    item: {
      type: Object,
      required: !0
    },
    index: {
      type: Number,
      required: !0
    },
    /** Sütunlu satır çizimi (gösterge, ikon, kısayol, alt menü oku). */
    aligned: {
      type: Boolean,
      default: !1
    },
    /** Menüde ayrılacak sütunlar: `{ indicator, icon }`. */
    columns: {
      type: Object,
      default: () => ({ indicator: !1, icon: !1 })
    },
    expanded: {
      type: Boolean,
      default: !1
    },
    submenuId: {
      type: String,
      default: void 0
    }
  },
  computed: {
    described() {
      return !!this.item.description;
    },
    rich() {
      return this.aligned && !this.described;
    },
    /**
     * Klasik (sütunsuz) menüde ikonlu ve ikonsuz öğeler karışıksa, ikonsuz öğenin etiketi
     * ikon sütunu kadar içeriden başlar; ikonlu satırların çizimi değişmez.
     */
    inset() {
      return !this.rich && !this.described && this.columns.icon && !this.item.icon;
    },
    hasChildren() {
      return Array.isArray(this.item.children) && this.item.children.length > 0;
    },
    checkable() {
      return this.item.type === "checkbox" || this.item.type === "radio";
    },
    role() {
      return this.item.type === "checkbox" ? "menuitemcheckbox" : this.item.type === "radio" ? "menuitemradio" : "menuitem";
    },
    /** Öğe `color` (ör. `'danger'` sil eylemi); seçili öğe `primary`. */
    color() {
      return this.item.color ? this.item.color : this.item.selected ? "primary" : "secondary";
    },
    suffixIcon() {
      const e = this.item;
      return e.suffixIcon || e.suffix_icon ? e.suffixIcon || e.suffix_icon : e.selected ? "check" : this.hasChildren ? "chevron-right" : null;
    }
  }
}, Xn = {
  key: 0,
  class: "ui-dropdown-item-copy"
}, Jn = {
  key: 0,
  class: "ui-dropdown-item-icon",
  "aria-hidden": "true"
}, es = { class: "ui-dropdown-item-label" }, ts = { class: "ui-dropdown-item-description" }, is = {
  key: 1,
  class: "ui-dropdown-row"
}, rs = {
  key: 0,
  class: "ui-dropdown-row-indicator",
  "aria-hidden": "true"
}, ns = {
  key: 1,
  class: "ui-dropdown-row-dot"
}, ss = {
  key: 1,
  class: "ui-dropdown-row-icon",
  "aria-hidden": "true"
}, as = { class: "ui-dropdown-row-label" }, os = {
  key: 2,
  class: "ui-kbd ui-kbd--sm ui-text-2xs ui-dropdown-row-shortcut"
};
function ls(e, t, i, n, s, r) {
  const a = C("ui-icon"), u = C("ui-button");
  return l(), I(u, {
    class: _(["ui-dropdown-item", r.inset ? "ui-dropdown-item--inset" : ""]),
    variant: "ghost",
    color: r.color,
    rounded: !r.described,
    block: "",
    "text-align": "left",
    role: r.role,
    tabindex: "-1",
    "data-menu-index": i.index,
    "aria-checked": r.checkable ? i.item.checked ? "true" : "false" : void 0,
    "aria-haspopup": r.hasChildren ? "menu" : void 0,
    "aria-expanded": r.hasChildren ? i.expanded ? "true" : "false" : void 0,
    "aria-controls": r.hasChildren && i.expanded ? i.submenuId : void 0,
    "prefix-icon": r.rich || r.described ? null : i.item.icon || null,
    "suffix-icon": r.rich ? null : r.suffixIcon,
    disabled: i.item.disabled,
    wrap: r.described
  }, {
    default: T(() => [
      r.described ? (l(), d("span", Xn, [
        i.item.icon ? (l(), d("span", Jn, [
          x(a, {
            name: i.item.icon,
            size: "sm"
          }, null, 8, ["name"])
        ])) : h("", !0),
        b("span", es, k(i.item.label), 1),
        b("span", ts, k(i.item.description), 1)
      ])) : r.rich ? (l(), d("span", is, [
        i.columns.indicator ? (l(), d("span", rs, [
          i.item.type === "checkbox" && i.item.checked ? (l(), I(a, {
            key: 0,
            name: "check",
            size: "xs"
          })) : i.item.type === "radio" && i.item.checked ? (l(), d("span", ns)) : h("", !0)
        ])) : h("", !0),
        i.columns.icon ? (l(), d("span", ss, [
          i.item.icon ? (l(), I(a, {
            key: 0,
            name: i.item.icon,
            size: "xs"
          }, null, 8, ["name"])) : h("", !0)
        ])) : h("", !0),
        b("span", as, k(i.item.label), 1),
        i.item.shortcut ? (l(), d("kbd", os, k(i.item.shortcut), 1)) : h("", !0),
        r.hasChildren || r.suffixIcon ? (l(), d("span", {
          key: 3,
          class: _(["ui-dropdown-row-suffix", r.hasChildren ? "ui-dropdown-row-suffix--submenu" : ""]),
          "aria-hidden": "true"
        }, [
          x(a, {
            name: r.hasChildren ? "chevron-right" : r.suffixIcon,
            size: "xs"
          }, null, 8, ["name"])
        ], 2)) : h("", !0)
      ])) : (l(), d(O, { key: 2 }, [
        B(k(i.item.label), 1)
      ], 64))
    ]),
    _: 1
  }, 8, ["class", "color", "rounded", "role", "data-menu-index", "aria-checked", "aria-haspopup", "aria-expanded", "aria-controls", "prefix-icon", "suffix-icon", "disabled", "wrap"]);
}
const us = /* @__PURE__ */ F(Qn, [["render", ls]]);
function nr(e, t) {
  if (typeof window > "u" || typeof document > "u") return "";
  const i = t instanceof Element ? t : document.documentElement;
  return getComputedStyle(i).getPropertyValue(e).trim();
}
function ge(e, t, i) {
  const n = nr(e, i);
  if (!n) return t;
  const s = Number.parseFloat(n);
  return !Number.isFinite(s) || s < 0 ? t : /\ds$/.test(n) ? Math.round(s * 1e3) : Math.round(s);
}
function je(e, t, i) {
  return nr(e, i) || t;
}
const ti = "ui-keyboard-inset-change";
function ds() {
  if (typeof document > "u") return 0;
  const e = document.documentElement, t = e.style.getPropertyValue("--ui-keyboard-inset") || getComputedStyle(e).getPropertyValue("--ui-keyboard-inset"), i = parseFloat(t);
  return Number.isFinite(i) && i > 0 ? i : 0;
}
function ii() {
  if (typeof window > "u") return 0;
  let e = window.innerHeight - ds();
  const t = window.visualViewport;
  return t && t.height > 0 && (e = Math.min(e, t.offsetTop + t.height)), Math.max(0, e);
}
function cs(e) {
  if (typeof window > "u") return () => {
  };
  const t = window.visualViewport;
  return window.addEventListener(ti, e), t == null || t.addEventListener("resize", e), t == null || t.addEventListener("scroll", e), () => {
    window.removeEventListener(ti, e), t == null || t.removeEventListener("resize", e), t == null || t.removeEventListener("scroll", e);
  };
}
function Ye(e) {
  if (typeof window > "u" || typeof document > "u") return !1;
  const t = e && e.nodeType === 1 ? e : document.documentElement;
  return t ? window.getComputedStyle(t).direction === "rtl" : !1;
}
function Ft(e, t) {
  return e !== "ArrowLeft" && e !== "ArrowRight" || !Ye(t) ? e : e === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
}
function hs(e, t) {
  if (!t || typeof e != "string") return e;
  const i = /^(top|bottom)-(start|end)$/.exec(e);
  return i ? `${i[1]}-${i[2] === "start" ? "end" : "start"}` : e;
}
const fs = [
  "bottom-start",
  "bottom-end",
  "bottom",
  "right-start",
  "right-end",
  "left-start",
  "left-end",
  "top-start",
  "top-end",
  "top"
], ms = ne("ui-popover"), ri = 10, ps = 256, ni = 120, gs = 320, bs = [
  ".ui-select-listbox",
  ".ui-datepicker-panel",
  ".ui-daterangepicker-panel",
  ".ui-timepicker-panel"
], ys = {
  name: "Popover",
  mixins: [It],
  inheritAttrs: !1,
  props: {
    /** `v-model:open` */
    open: {
      type: Boolean,
      default: !1
    },
    placement: {
      type: String,
      default: "bottom-start",
      validator: (e) => fs.includes(e)
    },
    /** Tetikleyici ile aynı minimum genişlik */
    matchTriggerWidth: {
      type: Boolean,
      default: !1
    },
    /**
     * Panel genişliği (örn. `13rem`, `208px`). Verildiğinde katman sabitlenir; `matchTriggerWidth` ile birlikteyse bu önceliklidir.
     */
    width: {
      type: [String, Number],
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    /**
     * Konum referansı — verilirse panel tetikleyici yerine bu öğeye göre açılır
     * (HTMLElement, bileşen örneği, CSS seçici ya da sanal referans: `{ x, y }` görünüm noktası /
     * `{ getBoundingClientRect() }`). Tetikleyicisiz kullanımda (`#trigger` boş)
     * `v-model:open` ile programatik açılır; bu öğeye tıklama dış tıklama sayılmaz.
     */
    anchor: {
      type: [String, Object],
      default: null
    },
    closeOnOutsideClick: {
      type: Boolean,
      default: !0
    },
    closeOnEscape: {
      type: Boolean,
      default: !0
    },
    /**
     * Ek `closest` seçicileri (iç içe Select / DatePicker / TimePicker).
     */
    outsideClickIgnoreSelector: {
      type: String,
      default: ""
    },
    /**
     * true: bu popover, üst (ata) popover paneline tıklanınca da açık kalır.
     * false (varsayılan): üst panelde ama kendi panelinin dışında tıklanınca kapanır.
     */
    keepOpenOnAncestorPopoverClick: {
      type: Boolean,
      default: !1
    },
    /**
     * true: panel içinde `[role="option"][aria-selected="true"]` satırının üstü,
     * tetikleyicinin üstü ile aynı hizada olacak şekilde katman kaydırılır (Select).
     */
    alignSelectedOptionToTrigger: {
      type: Boolean,
      default: !1
    },
    /** true: tetikleyici satır genişliğini doldurur (sidebar footer vb.) */
    block: {
      type: Boolean,
      default: !1
    },
    /**
     * true: kök ve tetikleyici kabuğu `display: contents` — flex satırında yalnızca slot
     * (ör. `ui-tab-trigger`) katılır; konumlandırma ilk çocuk öğeden alınır.
     */
    inheritLayout: {
      type: Boolean,
      default: !1
    },
    /**
     * Mobil görünümde paneli ekran ortasında aç (varsayılan).
     * false: tetikleyiciye göre konumlanır (Dropdown menüler).
     */
    mobileCentered: {
      type: Boolean,
      default: !0
    },
    /**
     * Açılış biçimi:
     * `auto` (varsayılan) — telefonda (`mobileCentered` iken) gerçek `ui-dialog`, masaüstünde tetikleyiciye bağlı panel;
     * `popover` — her zaman panel (telefonda ortalı panel);
     * `dialog` — her zaman `ui-dialog`.
     * Slotlar iki biçimde aynı adla çalışır: `header`, `toolbar`, `actions`, varsayılan / `content`, `footer`.
     */
    presentation: {
      type: String,
      default: "auto",
      validator: (e) => ["auto", "popover", "dialog"].includes(e)
    },
    /**
     * Dialog başlığı (dialog sunumunda). Boşsa tetikleyiciden türetilir: `ui-form-row` etiketi,
     * `ui-list-item` başlığı ya da `ariaLabel`. Verilirse dialog'un hazır başlığı `#header`'ın yerini alır.
     */
    title: {
      type: String,
      default: ""
    },
    /** Dialog açıklaması (dialog sunumunda başlığın altında). */
    description: {
      type: String,
      default: ""
    },
    /** Dialog sunumunda genişlik (`ui-dialog` `max-width`). */
    dialogMaxWidth: {
      type: String,
      default: "sm"
    },
    /** Panelin (`role="dialog"`) erişilebilir adı; metin i18n'den gelir. */
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["update:open"],
  data() {
    return {
      panelId: ms(),
      layerStyle: {},
      layerZIndex: 0,
      rafId: 0,
      mobileCenteredActive: !1,
      mobileCenteredLeaving: !1,
      /** Açılışta tetikleyiciden türetilen dialog başlığı */
      derivedTitle: "",
      /** Bu açılış dialog olarak mı çiziliyor (açılış anında çözülür; açıkken değişmez) */
      dialogActive: !1,
      /** Mobil backdrop — `open` ile senkron; leave süresi `motionDuration` ile zorunlu biter. */
      backdropVisible: !1,
      portalReady: !1,
      /** Transition süresi — tema `--ui-popover-enter-duration` / `--ui-popover-leave-duration` verebilir. */
      motionDuration: { enter: 180, leave: 120 }
    };
  },
  computed: {
    /**
     * `#trigger` slot prop'u: tetikleyici düğmeye `v-bind="triggerAttrs"` ile verilir.
     * Kendi ARIA'sını yazan bileşenler (Select, DatePicker) kullanmaz.
     */
    triggerAttrs() {
      return {
        "aria-haspopup": "dialog",
        "aria-expanded": this.open ? "true" : "false",
        "aria-controls": this.open ? this.panelId : void 0
      };
    },
    showMobileBackdrop() {
      return this.backdropVisible;
    },
    popoverMobileCenteredAttr() {
      return this.mobileCenteredActive || this.mobileCenteredLeaving;
    },
    dialogTitle() {
      return this.title || this.derivedTitle || this.ariaLabel || "";
    },
    backdropStyle() {
      return { zIndex: String(this.layerZIndex) };
    },
    rootShellClass() {
      return this.inheritLayout ? "ui-popover ui-popover--inherit-layout" : this.block ? "ui-popover ui-popover--block relative w-full min-w-0 max-w-full" : "ui-popover relative shrink-0";
    },
    triggerShellClass() {
      return this.inheritLayout ? "ui-popover-trigger ui-popover-trigger--inherit-layout" : this.block ? "ui-popover-trigger ui-popover-trigger--block flex w-full min-w-0 max-w-full" : "ui-popover-trigger inline-flex shrink-0";
    },
    resolvedWidth() {
      const e = this.width;
      return e == null || e === "" ? null : typeof e == "number" ? `${e}px` : String(e);
    }
  },
  watch: {
    open(e) {
      if (e) {
        if (this.dialogActive = this.resolveDialogPresentation(), this.dialogActive) {
          this.title || (this.derivedTitle = this.deriveTitleFromTrigger());
          return;
        }
        this.syncMotionDuration(), this.mobileCenteredLeaving = !1, this.mobileCenteredActive = this.mobileCentered && J(), this.backdropVisible = this.mobileCenteredActive, this.acquireLayer(), this.$nextTick(() => {
          this.updatePosition(), this.schedulePosition(), this.bindGlobalListeners();
        });
      } else {
        if (this.dialogActive) return;
        this.mobileCenteredActive && (this.mobileCenteredLeaving = !0), this.mobileCenteredActive = !1, this.backdropVisible = !1, this.releaseLayer(), this.teardownGlobalListeners();
      }
    },
    width() {
      this.open && this.schedulePosition();
    },
    /** Açıkken referans değişirse (bağlam menüsü yeni noktada) panel yeniden konumlanır. */
    anchor() {
      this.open && this.schedulePosition();
    }
  },
  mounted() {
    if (this.portalReady = !0, this.syncMotionDuration(), this.open) {
      if (this.dialogActive = this.resolveDialogPresentation(), this.dialogActive) {
        this.title || (this.derivedTitle = this.deriveTitleFromTrigger());
        return;
      }
      this.acquireLayer(), this.$nextTick(() => {
        this.updatePosition(), this.schedulePosition(), this.bindGlobalListeners();
      });
    }
  },
  beforeUnmount() {
    this.releaseLayer(), this.teardownGlobalListeners(), this.rafId && cancelAnimationFrame(this.rafId);
  },
  methods: {
    onPopoverBeforeEnter() {
      this.updatePosition();
    },
    /** Transition `duration` render’da okunur — açılış render’ından önce çağrılır. */
    syncMotionDuration() {
      const e = this.$refs.rootRef;
      this.motionDuration = {
        enter: ge("--ui-popover-enter-duration", 180, e),
        leave: ge("--ui-popover-leave-duration", 120, e)
      };
    },
    onPopoverAfterLeave() {
      this.mobileCenteredLeaving = !1;
    },
    onBackdropAfterLeave() {
      this.backdropVisible = !1;
    },
    onBackdropDismiss() {
      this.close();
    },
    toggle() {
      this.disabled || this.$emit("update:open", !this.open);
    },
    close() {
      this.open && this.$emit("update:open", !1);
    },
    schedulePosition() {
      this.rafId && cancelAnimationFrame(this.rafId), this.rafId = requestAnimationFrame(() => {
        this.rafId = requestAnimationFrame(() => {
          this.rafId = 0, this.updatePosition();
        });
      });
    },
    /**
     * Katman kaydına girer. Sonra açılan bir dialog bu kaydı kapatır;
     * z-index açılış anında dondurulduğu için aksi halde popover dialogun arkasında kalır.
     */
    acquireLayer() {
      this.layerZIndex || (this.layerZIndex = Zi(this, "floating", () => this.close()), this.layerStyle = this.withLayerZIndex({ ...this.layerStyle }));
    },
    releaseLayer() {
      this.layerZIndex && (Qi(this), this.layerZIndex = 0);
    },
    withLayerZIndex(e) {
      const t = this.layerZIndex;
      return {
        ...e,
        // Panel, mobil backdrop (`layerZIndex`) üzerinde kalsın.
        zIndex: String(t + 1)
      };
    },
    resolveAnchorEl() {
      const e = this.anchor;
      if (!e || typeof document > "u") return null;
      if (typeof e == "string") return document.querySelector(e);
      if (e instanceof HTMLElement) return e;
      if (e.$el instanceof HTMLElement) return e.$el;
      if (typeof e.getBoundingClientRect == "function") return e;
      if (Number.isFinite(e.x) && Number.isFinite(e.y)) {
        const { x: t, y: i } = e;
        return {
          getBoundingClientRect: () => ({ left: t, right: t, top: i, bottom: i, x: t, y: i, width: 0, height: 0 })
        };
      }
      return null;
    },
    resolveTriggerEl() {
      const e = this.resolveAnchorEl();
      if (e) return e;
      const t = this.$refs.triggerRef;
      return t ? this.inheritLayout && t.firstElementChild instanceof HTMLElement ? t.firstElementChild : t : null;
    },
    /**
     * Gruplu liste satırı tetikleyicisinde (`ui-list-group` içinde `ui-list-item`) değer satırın sonundadır:
     * panel satırın başına değil, değerin altına (sona hizalı) açılır — iOS ayar satırı gibi.
     * Önceden `bottom-start` satırın sol kenarına yaslanıp alttaki satırların etiketlerini örtüyordu.
     */
    resolveRowPlacement() {
      const e = this.$refs.triggerRef;
      return e instanceof HTMLElement && !!e.closest(".ui-list-group-card") && !!e.querySelector(".ui-list-item") ? this.placement === "bottom-start" || this.placement === "bottom" ? "bottom-end" : this.placement === "top-start" || this.placement === "top" ? "top-end" : this.placement : this.placement;
    },
    /** `auto`: telefonda ortalanacak panel dialog olur; masaüstünde ve menülerde (`mobileCentered=false`) panel. */
    resolveDialogPresentation() {
      return this.presentation === "dialog" ? !0 : this.presentation === "popover" ? !1 : this.mobileCentered && J();
    },
    onDialogOpenChange(e) {
      this.$emit("update:open", e);
    },
    /** Dialog başlığı: satırın etiketi (form satırı) ya da liste satırı başlığı. */
    deriveTitleFromTrigger() {
      var s;
      const e = this.$refs.triggerRef;
      if (!(e instanceof HTMLElement)) return "";
      const t = (r) => String((r == null ? void 0 : r.textContent) || "").replace(/\s+/g, " ").trim(), i = (s = e.closest(".ui-form-row")) == null ? void 0 : s.querySelector(".ui-form-label");
      if (i) return t(i);
      const n = e.querySelector(".ui-list-item-title");
      return n ? t(n) : "";
    },
    updatePosition() {
      var N, z;
      const e = this.resolveTriggerEl(), t = this.$refs.panelRef;
      if (!e || !t) return;
      const i = window.innerWidth, n = ii(), s = ri, r = this.resolvedWidth;
      (N = this.$refs.layerRef) == null || N.style.removeProperty("--ui-popover-available-h"), r == null && ((z = this.$refs.layerRef) == null || z.style.removeProperty("width"));
      const a = e.getBoundingClientRect(), u = t.offsetWidth || 0, o = Math.ceil(a.width);
      let c;
      r != null ? c = u || 200 : this.matchTriggerWidth ? c = Math.max(u, o) : c = u || 200;
      const m = t.offsetHeight || 120;
      if (J() && this.mobileCentered) {
        this.mobileCenteredActive = !0, this.backdropVisible = !0;
        const j = i - s * 2, q = Math.min(Math.max(c, ps), j), X = Math.max(s, Math.round((i - q) / 2)), Y = n - s * 2, ie = {
          top: `${Math.max(s, Math.round((n - Math.min(m, Y)) / 2))}px`,
          left: `${X}px`,
          "--ui-popover-origin": "center center",
          "--ui-popover-available-h": `${Math.max(ni, Math.floor(Y))}px`
        };
        r != null ? (ie.width = r, ie.minWidth = r) : (ie.width = `${q}px`, this.matchTriggerWidth && (ie.minWidth = `${Math.min(o, j)}px`), ie.maxWidth = `calc(100vw - ${s * 2}px)`), this.layerStyle = this.withLayerZIndex(ie);
        return;
      }
      this.mobileCenteredActive = !1, this.backdropVisible = !1;
      let f, g;
      switch (hs(this.resolveRowPlacement(), Ye(e))) {
        case "right-start":
          f = a.top, g = a.right + s;
          break;
        case "right-end":
          f = a.bottom - m, g = a.right + s;
          break;
        case "left-start":
          f = a.top, g = a.left - s - c;
          break;
        case "left-end":
          f = a.bottom - m, g = a.left - s - c;
          break;
        case "top-start":
          f = a.top - s - m, g = a.left;
          break;
        case "top-end":
          f = a.top - s - m, g = a.right - c;
          break;
        case "top":
          f = a.top - s - m, g = a.left + (a.width - c) / 2;
          break;
        case "bottom-end":
          f = a.bottom + s, g = a.right - c;
          break;
        case "bottom":
          f = a.bottom + s, g = a.left + (a.width - c) / 2;
          break;
        case "bottom-start":
        default:
          f = a.bottom + s, g = a.left;
          break;
      }
      this.placement.startsWith("right") && g + c > i - s && (g = a.left - s - c), this.placement.startsWith("left") && g < s && (g = a.right + s), this.placement.startsWith("top") && f < s && (f = a.bottom + s), g + c > i - s && (g = Math.max(s, i - s - c)), g < s && (g = s);
      let S = null;
      if (this.placement.startsWith("bottom") && f + m > n - s) {
        const j = n - s - f, q = a.top - s * 2;
        q >= m ? f = a.top - s - m : q > j ? (f = s, S = q) : S = j;
      }
      (this.placement.startsWith("right") || this.placement.startsWith("left")) && (f + m > n - s && (f = Math.max(s, n - s - m)), f < s && (f = s));
      const R = this.matchTriggerWidth && r == null ? `${Math.ceil(a.width)}px` : void 0;
      S == null && (S = n - s - f);
      const L = {
        top: `${Math.round(f)}px`,
        left: `${Math.round(g)}px`,
        minWidth: R,
        "--ui-popover-origin": this.resolveMotionOrigin(a, f, g, c, m),
        "--ui-popover-available-h": `${Math.max(ni, Math.floor(S))}px`
      };
      r != null && (L.width = r, L.minWidth = r), this.layerStyle = this.withLayerZIndex(L), this.alignSelectedOptionToTrigger && this.$nextTick(() => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => this.nudgeAlignSelectedToTrigger());
        });
      });
    },
    /**
     * Açılış ölçeğinin merkezi: tetikleyiciye bakan kenar, tetikleyici ortasına hizalı.
     * Yer değiştiren (flip) panelde de doğru kenardan büyür.
     */
    resolveMotionOrigin(e, t, i, n, s) {
      const r = (o, c) => Math.min(c, Math.max(0, o));
      let a;
      i >= e.right - 1 ? a = 0 : i + n <= e.left + 1 ? a = n : a = r(e.left + e.width / 2 - i, n);
      let u;
      return t >= e.bottom - 1 ? u = 0 : t + s <= e.top + 1 ? u = s : u = r(e.top + e.height / 2 - t, s), `${Math.round(a)}px ${Math.round(u)}px`;
    },
    nudgeAlignSelectedToTrigger() {
      const e = this.resolveTriggerEl(), t = this.$refs.panelRef, i = this.$refs.layerRef;
      if (!e || !t || !i) return;
      const n = t.querySelector('[role="listbox"]');
      if (n && n.scrollHeight > n.clientHeight + 2)
        return;
      const s = t.querySelector('[role="option"][aria-selected="true"]');
      if (!s) return;
      const r = e.querySelector("[data-popover-align]") || e.querySelector(".ui-list-item-value") || e, a = s.querySelector("[data-popover-align]") || s, u = r.getBoundingClientRect(), o = a.getBoundingClientRect(), c = o.top - u.top, m = Ye(r) ? o.right - u.right : o.left - u.left, f = i.getBoundingClientRect(), g = this.layerStyle.top, w = this.layerStyle.left;
      let S = typeof g == "string" && g !== "" ? parseFloat(g) : f.top, R = typeof w == "string" && w !== "" ? parseFloat(w) : f.left;
      Number.isNaN(S) && (S = f.top), Number.isNaN(R) && (R = f.left);
      let L = S - c, N = R - m;
      const z = ri, j = ii(), q = window.innerWidth, X = f.height, Y = f.width;
      L + X > j - z && (L = Math.max(z, j - z - X)), L < z && (L = z), N + Y > q - z && (N = Math.max(z, q - z - Y)), N < z && (N = z), this.layerStyle = this.withLayerZIndex({
        ...this.layerStyle,
        top: `${Math.round(L)}px`,
        left: `${Math.round(N)}px`
      });
    },
    bindGlobalListeners() {
      var e;
      (e = this.offVisibleViewport) == null || e.call(this), this.offVisibleViewport = cs(this.onVisibleViewportChange), window.addEventListener("scroll", this.onScrollResize, !0), window.addEventListener("resize", this.onScrollResize), document.addEventListener("pointerdown", this.onDocPointerDown, !0), document.addEventListener("keydown", this.onDocKeydown, !0), this.observePanelSize();
    },
    /**
     * İçerik açıldıktan sonra değişirse (yükleniyor → seçenekler) panel yeniden
     * konumlanır; aksi halde ilk ölçülen yükseklikte (ör. iskelet) kalır.
     */
    observePanelSize() {
      var i;
      (i = this.panelResizeObserver) == null || i.disconnect(), this.panelResizeObserver = null;
      const e = this.$refs.panelRef;
      if (!e || typeof ResizeObserver > "u") return;
      let t = !0;
      this.panelResizeObserver = new ResizeObserver(() => {
        if (t) {
          t = !1;
          return;
        }
        this.open && this.schedulePosition();
      }), this.panelResizeObserver.observe(e);
    },
    teardownGlobalListeners() {
      var e, t;
      (e = this.panelResizeObserver) == null || e.disconnect(), this.panelResizeObserver = null, (t = this.offVisibleViewport) == null || t.call(this), this.offVisibleViewport = null, this.viewportSettleTimer && (clearTimeout(this.viewportSettleTimer), this.viewportSettleTimer = null), window.removeEventListener("scroll", this.onScrollResize, !0), window.removeEventListener("resize", this.onScrollResize), document.removeEventListener("pointerdown", this.onDocPointerDown, !0), document.removeEventListener("keydown", this.onDocKeydown, !0);
    },
    /**
     * Klavye açılıp kapanınca: hemen yerleş, sonra dialog sheet’in klavyeyle
     * yükselme geçişi bitince (tetikleyici yer değiştirir) bir kez daha.
     */
    onVisibleViewportChange() {
      this.open && (this.updatePosition(), this.viewportSettleTimer && clearTimeout(this.viewportSettleTimer), this.viewportSettleTimer = setTimeout(() => {
        this.viewportSettleTimer = null, this.open && this.updatePosition();
      }, gs));
    },
    onScrollResize(e) {
      if (!this.open) return;
      const t = this.$refs.panelRef, i = e == null ? void 0 : e.target;
      t && i instanceof Node && i !== document && i !== document.documentElement && t.contains(i) || this.schedulePosition();
    },
    onDocPointerDown(e) {
      var s, r;
      if (!this.open || !this.closeOnOutsideClick || ot(this)) return;
      const t = e.target, i = this.$refs.triggerRef, n = this.$refs.panelRef;
      i != null && i.contains(t) || n != null && n.contains(t) || (r = (s = this.resolveAnchorEl()) == null ? void 0 : s.contains) != null && r.call(s, t) || this.shouldIgnoreOutsideClick(t) || (e.preventDefault(), e.stopPropagation(), this.close());
    },
    isOpenedInsidePopoverLayer(e) {
      const t = this.$refs.rootRef;
      return !!(e && t && e.contains(t));
    },
    shouldIgnoreOutsideClick(e) {
      var s;
      if (typeof (e == null ? void 0 : e.closest) != "function") return !1;
      const t = this.$refs.layerRef, i = e.closest("[data-ui-popover-layer]");
      if (i && i !== t)
        return this.isOpenedInsidePopoverLayer(i) ? this.keepOpenOnAncestorPopoverClick : !0;
      for (const r of bs)
        if (e.closest(r)) return !0;
      const n = (s = this.outsideClickIgnoreSelector) == null ? void 0 : s.trim();
      return !!(n && e.closest(n));
    },
    onDocKeydown(e) {
      !this.open || !this.closeOnEscape || ot(this) || e.key === "Escape" && (e.preventDefault(), this.close());
    },
    onPanelKeydown(e) {
      e.key !== "Escape" || e.defaultPrevented || ot(this) || this.close();
    }
  }
}, vs = { class: "ui-popover-dialog-body min-w-0" }, ks = ["data-popover-align-active", "data-ui-popover-mobile-centered"], Ss = ["id", "aria-label"], xs = { class: "ui-popover-motion" }, ws = {
  key: 0,
  class: "ui-popover-header__main"
}, _s = {
  key: 1,
  class: "ui-popover-header__actions"
}, Ts = {
  key: 1,
  class: "ui-popover-toolbar"
}, Cs = { class: "ui-popover-body min-h-0 min-w-0" }, Is = {
  key: 2,
  class: "ui-popover-footer"
};
function As(e, t, i, n, s, r) {
  const a = C("ui-dialog");
  return l(), d("div", {
    ref: "rootRef",
    class: _([r.rootShellClass, e.$attrs.class])
  }, [
    b("div", {
      ref: "triggerRef",
      class: _(r.triggerShellClass)
    }, [
      y(e.$slots, "trigger", {
        open: i.open,
        toggle: r.toggle,
        close: r.close,
        triggerAttrs: r.triggerAttrs
      })
    ], 2),
    s.dialogActive ? (l(), I(a, {
      key: 0,
      open: i.open,
      title: r.dialogTitle,
      description: i.description || void 0,
      "max-width": i.dialogMaxWidth,
      "initial-focus": !1,
      "aria-label": i.ariaLabel || r.dialogTitle || void 0,
      "onUpdate:open": r.onDialogOpenChange
    }, it({
      default: T(() => [
        b("div", vs, [
          y(e.$slots, "content", { close: r.close }, () => [
            y(e.$slots, "default", { close: r.close })
          ])
        ])
      ]),
      _: 2
    }, [
      e.$slots.header && !i.title ? {
        name: "header",
        fn: T(() => [
          y(e.$slots, "header", { close: r.close })
        ]),
        key: "0"
      } : void 0,
      e.$slots.actions ? {
        name: "actions",
        fn: T(() => [
          y(e.$slots, "actions", { close: r.close })
        ]),
        key: "1"
      } : void 0,
      e.$slots.toolbar ? {
        name: "toolbar",
        fn: T(() => [
          y(e.$slots, "toolbar", { close: r.close })
        ]),
        key: "2"
      } : void 0,
      e.$slots.footer ? {
        name: "footer",
        fn: T(() => [
          y(e.$slots, "footer", { close: r.close })
        ]),
        key: "3"
      } : void 0
    ]), 1032, ["open", "title", "description", "max-width", "aria-label", "onUpdate:open"])) : s.portalReady ? (l(), I(tt, {
      key: 1,
      to: e.portalTarget
    }, [
      x(pt, {
        name: "ui-overlay-popover-backdrop",
        duration: s.motionDuration,
        onAfterLeave: r.onBackdropAfterLeave
      }, {
        default: T(() => [
          r.showMobileBackdrop ? (l(), d("div", {
            key: "ui-popover-mobile-backdrop",
            class: "ui-popover-backdrop fixed inset-0 bg-black/70",
            style: ve(r.backdropStyle),
            "aria-hidden": "true",
            onPointerdown: t[0] || (t[0] = V((...u) => r.onBackdropDismiss && r.onBackdropDismiss(...u), ["stop", "prevent"])),
            onClick: t[1] || (t[1] = V((...u) => r.onBackdropDismiss && r.onBackdropDismiss(...u), ["stop", "prevent"]))
          }, null, 36)) : h("", !0)
        ]),
        _: 1
      }, 8, ["duration", "onAfterLeave"]),
      x(pt, {
        name: "ui-overlay-popover",
        appear: "",
        duration: s.motionDuration,
        onBeforeEnter: r.onPopoverBeforeEnter,
        onAfterLeave: r.onPopoverAfterLeave
      }, {
        default: T(() => [
          i.open ? (l(), d("div", {
            key: 0,
            ref: "layerRef",
            class: "ui-popover-layer fixed",
            style: ve(s.layerStyle),
            "data-popover-align-active": i.alignSelectedOptionToTrigger ? "" : void 0,
            "data-ui-popover-mobile-centered": r.popoverMobileCenteredAttr ? "" : void 0,
            "data-ui-popover-layer": "",
            onPointerdown: t[3] || (t[3] = V(() => {
            }, ["stop"]))
          }, [
            b("div", {
              ref: "panelRef",
              class: "ui-surface ui-popover-panel w-full min-w-0 outline-none",
              id: s.panelId,
              role: "dialog",
              tabindex: "-1",
              "aria-label": i.ariaLabel || i.title || void 0,
              onKeydown: t[2] || (t[2] = (...u) => r.onPanelKeydown && r.onPanelKeydown(...u))
            }, [
              b("div", xs, [
                e.$slots.header || e.$slots.actions ? (l(), d("div", {
                  key: 0,
                  class: _(["ui-popover-header", { "ui-popover-header--with-actions": e.$slots.actions }])
                }, [
                  e.$slots.header ? (l(), d("div", ws, [
                    y(e.$slots, "header", { close: r.close })
                  ])) : h("", !0),
                  e.$slots.actions ? (l(), d("div", _s, [
                    y(e.$slots, "actions", { close: r.close })
                  ])) : h("", !0)
                ], 2)) : h("", !0),
                e.$slots.toolbar ? (l(), d("div", Ts, [
                  y(e.$slots, "toolbar", { close: r.close })
                ])) : h("", !0),
                b("div", Cs, [
                  y(e.$slots, "content", { close: r.close }, () => [
                    y(e.$slots, "default", { close: r.close })
                  ])
                ]),
                e.$slots.footer ? (l(), d("div", Is, [
                  y(e.$slots, "footer", { close: r.close })
                ])) : h("", !0)
              ])
            ], 40, Ss)
          ], 44, ks)) : h("", !0)
        ]),
        _: 3
      }, 8, ["duration", "onBeforeEnter", "onAfterLeave"])
    ], 8, ["to"])) : h("", !0)
  ], 2);
}
const Ls = /* @__PURE__ */ F(ys, [["render", As]]), Fs = ne("ui-menu"), Ds = [
  '[role="menuitem"]',
  '[role="menuitemcheckbox"]',
  '[role="menuitemradio"]'
].map((e) => `${e}:not([disabled]):not([aria-disabled="true"])`).join(","), Es = 150, zs = 250, Os = 2, Ms = 10;
function Fe(e) {
  return Array.isArray(e == null ? void 0 : e.children) && e.children.length > 0;
}
const Rs = {
  name: "MenuList",
  components: { Divider: Lt, MenuListItem: us, Popover: Ls },
  props: {
    items: {
      type: Array,
      default: () => []
    },
    /** Sütunlu satırlar: gösterge, ikon ve etiket öğeler arasında hizalanır. */
    aligned: {
      type: Boolean,
      default: !1
    },
    /** İç içe derinlik; 0 = kök menü. */
    level: {
      type: Number,
      default: 0
    },
    /** Üst menüde bu alt menüyü açan öğenin dizini. */
    ownerIndex: {
      type: Number,
      default: -1
    },
    menuId: {
      type: String,
      default: void 0
    },
    ariaLabel: {
      type: String,
      default: ""
    },
    ariaLabelledby: {
      type: String,
      default: ""
    }
  },
  emits: ["select", "close", "close-submenu", "navigate", "toggle-submenu"],
  data() {
    return {
      uid: Fs(),
      /** Alt menüsü açık öğenin dizini; -1 = kapalı. */
      openSub: -1,
      subPlacement: "right-start"
    };
  },
  computed: {
    hasDescribedItems() {
      return !!this.$slots.before || this.items.some((e) => e && !e.divider && e.description);
    },
    columns() {
      const e = this.items.filter((t) => t && !t.divider && !t.heading);
      return {
        indicator: e.some((t) => t.type === "checkbox" || t.type === "radio"),
        icon: e.some((t) => t.icon)
      };
    },
    /**
     * Öğeler bölümlere ayrılır: `heading` yeni bir `role="group"` başlatır; grup bir sonraki
     * başlık ya da ayırıcıda biter. Başlıksız öğeler sarmalayıcısız çizilir (eski DOM).
     */
    segments() {
      const e = [];
      let t = null;
      return this.items.forEach((i, n) => {
        if (i) {
          if (i.divider) {
            e.push({ key: `d-${n}`, divider: !0 }), t = null;
            return;
          }
          if (i.heading) {
            t = {
              key: `h-${n}`,
              heading: i.heading,
              headingId: `${this.uid}-heading-${n}`,
              entries: []
            }, e.push(t);
            return;
          }
          t || (t = { key: `s-${n}`, entries: [] }, e.push(t)), t.entries.push({ item: i, index: n });
        }
      }), e;
    },
    submenus() {
      const e = [];
      return this.items.forEach((t, i) => {
        Fe(t) && e.push({ item: t, index: i });
      }), e;
    }
  },
  watch: {
    openSub(e) {
      this.$emit("toggle-submenu", e >= 0);
    },
    items() {
      this.openSub >= 0 && !Fe(this.items[this.openSub]) && (this.openSub = -1);
    }
  },
  created() {
    this.subAnchors = {};
  },
  beforeUnmount() {
    this.clearHoverTimers();
  },
  methods: {
    submenuId(e) {
      return `${this.uid}-sub-${e}`;
    },
    itemEls() {
      const e = this.$el;
      return e != null && e.querySelectorAll ? [...e.querySelectorAll(Ds)] : [];
    },
    /** Odaklanabilir öğeler arasında sırayla (negatif dizin sondan sayar). */
    focusItem(e) {
      const t = this.itemEls();
      if (!t.length) return;
      const i = (e % t.length + t.length) % t.length;
      t[i].focus();
    },
    /** `items` dizinindeki öğeye odaklan. */
    focusIndex(e) {
      var t, i, n;
      (n = (i = (t = this.$el) == null ? void 0 : t.querySelector) == null ? void 0 : i.call(t, `[data-menu-index="${e}"]`)) == null || n.focus();
    },
    /** Odak bu menüde ya da açık alt menülerinden birinde mi? */
    containsFocus() {
      var t, i;
      const e = document.activeElement;
      return e ? (i = (t = this.$el) == null ? void 0 : t.contains) != null && i.call(t, e) ? !0 : this.subRefs().some((n) => n.containsFocus()) : !1;
    },
    subRefs() {
      const e = this.$refs.subs;
      return e ? Array.isArray(e) ? e : [e] : [];
    },
    isRtl() {
      return getComputedStyle(this.$el).direction === "rtl";
    },
    /**
     * Alt menünün konum referansı: üst panelin kenarları + öğenin satırı. Popover tetikleyiciye
     * sabit pay bıraktığı için dikdörtgen o kadar içeri çekilir; alt menü panele bitişik açılır
     * ve ilk satırı üst öğeyle aynı hizaya gelir.
     */
    subAnchor(e) {
      return this.subAnchors[e] || (this.subAnchors[e] = {
        getBoundingClientRect: () => {
          const t = this.$el.getBoundingClientRect(), i = this.$el.querySelector(`[data-menu-index="${e}"]`), n = i ? i.getBoundingClientRect() : t, s = i ? Math.max(0, n.left - t.left) : 0, r = Ms - Os, a = t.left + r, u = t.right - r, o = n.top - s, c = n.bottom + s;
          return { left: a, right: u, top: o, bottom: c, x: a, y: o, width: u - a, height: c - o };
        }
      }), this.subAnchors[e];
    },
    openSubmenu(e, t) {
      this.clearHoverTimers(), this.subPlacement = this.isRtl() ? "left-start" : "right-start", this.openSub = e, t && this.$nextTick(() => requestAnimationFrame(() => {
        const i = this.subRefs().find((n) => n.ownerIndex === e);
        i == null || i.focusItem(0);
      }));
    },
    closeSubmenu(e) {
      this.clearHoverTimers();
      const t = this.openSub;
      if (t < 0) return;
      const i = this.subRefs().some((n) => n.containsFocus());
      this.openSub = -1, (e || i) && this.focusIndex(t);
    },
    onSubOpenChange(e, t) {
      !t && this.openSub === e && this.closeSubmenu(!1);
    },
    clearHoverTimers() {
      this.subOpenTimer && clearTimeout(this.subOpenTimer), this.subCloseTimer && clearTimeout(this.subCloseTimer), this.subOpenTimer = null, this.subCloseTimer = null;
    },
    cancelSubClose() {
      this.subCloseTimer && clearTimeout(this.subCloseTimer), this.subCloseTimer = null;
    },
    onPointerOver(e) {
      var s, r;
      if (e.pointerType === "touch") return;
      const t = (r = (s = e.target) == null ? void 0 : s.closest) == null ? void 0 : r.call(s, "[data-menu-index]");
      if (!t || !this.$el.contains(t)) return;
      const i = Number(t.dataset.menuIndex);
      if (i === this.hoverIndex) return;
      this.hoverIndex = i, this.clearHoverTimers();
      const n = this.items[i];
      Fe(n) && !n.disabled ? this.openSub !== i && (this.subOpenTimer = setTimeout(() => this.openSubmenu(i, !1), Es)) : this.openSub >= 0 && (this.subCloseTimer = setTimeout(() => this.closeSubmenu(!1), zs));
    },
    onPointerLeave() {
      this.hoverIndex = -1, this.subOpenTimer && clearTimeout(this.subOpenTimer), this.subOpenTimer = null;
    },
    onKeydown(e) {
      var s, r, a, u, o, c;
      const t = this.itemEls(), i = t.indexOf(document.activeElement), n = {
        ArrowDown: () => this.focusItem(i + 1),
        ArrowUp: () => this.focusItem(i < 0 ? -1 : i - 1),
        Home: () => this.focusItem(0),
        End: () => this.focusItem(-1)
      };
      if (n[e.key]) {
        e.preventDefault(), this.closeSubmenu(!1), n[e.key]();
        return;
      }
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        if ((r = (s = e.target) == null ? void 0 : s.closest) != null && r.call(s, 'input, textarea, select, [contenteditable="true"]')) return;
        const m = e.key === "ArrowRight" !== this.isRtl(), f = Number(((u = (a = document.activeElement) == null ? void 0 : a.dataset) == null ? void 0 : u.menuIndex) ?? -1), g = f >= 0 ? this.items[f] : null;
        m && Fe(g) && !g.disabled ? (e.preventDefault(), e.stopPropagation(), this.openSubmenu(f, !0)) : !m && this.level > 0 ? (e.preventDefault(), e.stopPropagation(), this.$emit("close-submenu")) : this.$emit("navigate", m ? "next" : "prev");
        return;
      }
      if (e.key === "Escape") {
        this.level > 0 ? (e.preventDefault(), e.stopPropagation(), this.$emit("close-submenu")) : this.openSub >= 0 && (e.preventDefault(), e.stopPropagation(), this.closeSubmenu(!0));
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault(), this.$emit("close");
        return;
      }
      if (ir(e) && !((c = (o = e.target) == null ? void 0 : o.closest) != null && c.call(o, 'input, textarea, select, [contenteditable="true"]'))) {
        this.typeahead || (this.typeahead = rr());
        const m = t.map((g) => {
          var S, R;
          const w = (S = g.dataset) == null ? void 0 : S.menuIndex;
          return w != null && ((R = this.items[w]) == null ? void 0 : R.label) || g.textContent || "";
        }), f = this.typeahead(e.key, m, i);
        f >= 0 && (e.preventDefault(), this.closeSubmenu(!1), this.focusItem(f));
      }
    },
    /**
     * Seçim: `select` olayı öğeyi taşır. İşaretlenebilir öğelerde ikinci argüman
     * `{ checked, group }` — `checked` tıklama sonrası olması gereken değerdir; liste
     * denetimlidir, öğeyi tüketen taraf günceller.
     */
    onItem(e, t) {
      if (!e.disabled) {
        if (Fe(e)) {
          this.openSub === t ? this.closeSubmenu(!0) : this.openSubmenu(t, !0);
          return;
        }
        if (e.type === "checkbox" || e.type === "radio") {
          const i = e.type === "radio" ? !0 : !e.checked;
          this.$emit("select", e, { checked: i, group: e.group }), e.closeOnSelect && this.$emit("close");
          return;
        }
        this.$emit("select", e), !e.keepOpen && !e.keep_open && this.$emit("close");
      }
    }
  }
}, Bs = ["id", "aria-label", "aria-labelledby"], Ps = ["id"], Ns = ["aria-labelledby"];
function Vs(e, t, i, n, s, r) {
  const a = C("Divider"), u = C("MenuListItem"), o = C("MenuList", !0), c = C("Popover");
  return l(), d("div", {
    id: i.menuId,
    class: _(["ui-dropdown-menu", [
      r.hasDescribedItems ? "ui-dropdown-menu--described" : "",
      i.aligned ? "ui-dropdown-menu--aligned" : ""
    ]]),
    role: "menu",
    "aria-label": i.ariaLabel || void 0,
    "aria-labelledby": i.ariaLabelledby || void 0,
    onClick: t[4] || (t[4] = V(() => {
    }, ["stop"])),
    onKeydown: t[5] || (t[5] = (...m) => r.onKeydown && r.onKeydown(...m)),
    onPointerover: t[6] || (t[6] = (...m) => r.onPointerOver && r.onPointerOver(...m)),
    onPointerleave: t[7] || (t[7] = (...m) => r.onPointerLeave && r.onPointerLeave(...m))
  }, [
    y(e.$slots, "before"),
    e.$slots.menu ? y(e.$slots, "menu", { key: 0 }) : (l(), d(O, { key: 1 }, [
      (l(!0), d(O, null, H(r.segments, (m) => (l(), d(O, {
        key: m.key
      }, [
        m.divider ? (l(), I(a, {
          key: 0,
          spacing: "sm"
        })) : m.heading ? (l(), d(O, { key: 1 }, [
          b("span", {
            id: m.headingId,
            class: "ui-dropdown-heading",
            role: "presentation"
          }, k(m.heading), 9, Ps),
          m.entries.length ? (l(), d("div", {
            key: 0,
            class: "ui-dropdown-group",
            role: "group",
            "aria-labelledby": m.headingId
          }, [
            (l(!0), d(O, null, H(m.entries, (f) => (l(), I(u, {
              key: f.index,
              item: f.item,
              index: f.index,
              aligned: i.aligned,
              columns: r.columns,
              expanded: s.openSub === f.index,
              "submenu-id": r.submenuId(f.index),
              onClick: V((g) => r.onItem(f.item, f.index), ["stop"])
            }, null, 8, ["item", "index", "aligned", "columns", "expanded", "submenu-id", "onClick"]))), 128))
          ], 8, Ns)) : h("", !0)
        ], 64)) : (l(!0), d(O, { key: 2 }, H(m.entries, (f) => (l(), I(u, {
          key: f.index,
          item: f.item,
          index: f.index,
          aligned: i.aligned,
          columns: r.columns,
          expanded: s.openSub === f.index,
          "submenu-id": r.submenuId(f.index),
          onClick: V((g) => r.onItem(f.item, f.index), ["stop"])
        }, null, 8, ["item", "index", "aligned", "columns", "expanded", "submenu-id", "onClick"]))), 128))
      ], 64))), 128)),
      (l(!0), d(O, null, H(r.submenus, (m) => (l(), I(c, {
        key: `sub-${m.index}`,
        class: "hidden",
        open: s.openSub === m.index,
        anchor: r.subAnchor(m.index),
        placement: s.subPlacement,
        "mobile-centered": !1,
        "close-on-escape": !1,
        "onUpdate:open": (f) => r.onSubOpenChange(m.index, f)
      }, {
        content: T(() => [
          x(o, {
            ref_for: !0,
            ref: "subs",
            items: m.item.children,
            level: i.level + 1,
            "owner-index": m.index,
            "menu-id": r.submenuId(m.index),
            "aria-label": m.item.label,
            aligned: "",
            onSelect: t[0] || (t[0] = (f, g) => e.$emit("select", f, g)),
            onClose: t[1] || (t[1] = (f) => e.$emit("close")),
            onCloseSubmenu: t[2] || (t[2] = (f) => r.closeSubmenu(!0)),
            onNavigate: t[3] || (t[3] = (f) => e.$emit("navigate", f)),
            onPointerenter: r.cancelSubClose
          }, null, 8, ["items", "level", "owner-index", "menu-id", "aria-label", "onPointerenter"])
        ]),
        _: 2
      }, 1032, ["open", "anchor", "placement", "onUpdate:open"]))), 128))
    ], 64))
  ], 42, Bs);
}
const $s = /* @__PURE__ */ F(Rs, [["render", Vs]]), Gs = [
  "a[href]",
  "button:not([disabled])",
  'input:not([disabled]):not([type="hidden"])',
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]'
].join(",");
function Hs(e) {
  return e ? [...e.querySelectorAll(Gs)].filter(
    (t) => t.getClientRects().length > 0 && !t.closest('[inert], [aria-hidden="true"]')
  ) : [];
}
function js(e, t) {
  var a;
  if (e.key !== "Tab" || !t) return !1;
  const i = document.activeElement;
  if (i && !t.contains(i)) return !1;
  const n = Hs(t);
  if (n.length === 0)
    return e.preventDefault(), (a = t.focus) == null || a.call(t), !0;
  const s = n[0], r = n[n.length - 1];
  return e.shiftKey && (i === s || i === t) ? (e.preventDefault(), r.focus(), !0) : !e.shiftKey && i === r ? (e.preventDefault(), s.focus(), !0) : !1;
}
function Dt() {
  const e = typeof document < "u" ? document.activeElement : null;
  return e && e !== document.body ? e : null;
}
function Et(e) {
  !e || !e.isConnected || typeof e.focus != "function" || e.focus({ preventScroll: !0 });
}
const Ks = [
  "bottom-start",
  "bottom-end",
  "bottom",
  "right-start",
  "right-end",
  "left-start",
  "left-end",
  "top-start",
  "top-end"
], Ws = {
  name: "Dropdown",
  components: { MenuList: $s },
  inheritAttrs: !1,
  props: {
    /** `v-model:open` — verilmezse bileşen kendi iç durumunu yönetir */
    open: {
      type: Boolean,
      default: void 0
    },
    placement: {
      type: String,
      default: "bottom-start",
      validator: (e) => Ks.includes(e)
    },
    matchTriggerWidth: {
      type: Boolean,
      default: !1
    },
    /** Tetikleyici tam genişlik */
    block: {
      type: Boolean,
      default: !1
    },
    /** Flex satırında tetikleyicinin doğrudan katılımı (`ui-tab-list` içi menü sekmesi). */
    inheritLayout: {
      type: Boolean,
      default: !1
    },
    closeOnOutsideClick: {
      type: Boolean,
      default: !0
    },
    closeOnEscape: {
      type: Boolean,
      default: !0
    },
    outsideClickIgnoreSelector: {
      type: String,
      default: ""
    },
    items: {
      type: Array,
      default: () => []
    }
  },
  emits: ["update:open", "select"],
  data() {
    return {
      internalOpen: !1,
      /** Alt menü açıkken Escape yalnız onu kapatır; kök popover tuşu dinlemez. */
      submenuOpen: !1
    };
  },
  watch: {
    /**
     * WAI-ARIA Menu Button: açılınca odak ilk öğeye, kapanınca açan düğmeye döner.
     * `#menu` slotuyla özel içerik verilirse de `[role="menuitem"]` öğeleri gezilir.
     */
    isOpen(e) {
      var t;
      if (e)
        this.returnFocusEl = Dt(), this.$nextTick(() => requestAnimationFrame(() => {
          var i;
          return (i = this.$refs.menu) == null ? void 0 : i.focusItem(0);
        }));
      else {
        const i = document.activeElement;
        (!i || i === document.body || ((t = this.$refs.menu) == null ? void 0 : t.containsFocus())) && Et(this.returnFocusEl), this.returnFocusEl = null, this.submenuOpen = !1;
      }
    }
  },
  computed: {
    isOpen: {
      get() {
        return this.open !== void 0 ? this.open : this.internalOpen;
      },
      set(e) {
        this.open !== void 0 ? this.$emit("update:open", e) : this.internalOpen = e;
      }
    },
    /**
     * Sütunlu satır çizimi yalnız yeni şema kullanılan menüde açılır (alt menü, onay / radyo
     * öğesi, kısayol); eski menülerin görünümü değişmez.
     */
    aligned() {
      return this.items.some((e) => e && (e.type === "checkbox" || e.type === "radio" || e.shortcut || Array.isArray(e.children) && e.children.length > 0));
    }
  },
  methods: {
    onOpenChange(e) {
      this.isOpen = e;
    },
    /**
     * `select` öğeyi taşır; onay / radyo öğelerinde ikinci argüman `{ checked, group }`
     * (tıklama sonrası olması gereken değer — liste denetimlidir).
     */
    onSelect(e, t) {
      t ? this.$emit("select", e, t) : this.$emit("select", e);
    }
  }
};
function Us(e, t, i, n, s, r) {
  const a = C("MenuList"), u = C("ui-popover");
  return l(), I(u, {
    open: r.isOpen,
    placement: i.placement,
    "match-trigger-width": i.matchTriggerWidth,
    block: i.block,
    "inherit-layout": i.inheritLayout,
    "mobile-centered": !1,
    "close-on-outside-click": i.closeOnOutsideClick,
    "close-on-escape": i.closeOnEscape && !s.submenuOpen,
    "outside-click-ignore-selector": i.outsideClickIgnoreSelector,
    "onUpdate:open": r.onOpenChange
  }, {
    trigger: T((o) => [
      y(e.$slots, "trigger", E(o, {
        triggerAttrs: { ...o.triggerAttrs, "aria-haspopup": "menu" }
      }))
    ]),
    content: T(({ close: o }) => [
      x(a, {
        ref: "menu",
        items: i.items,
        aligned: r.aligned,
        onSelect: r.onSelect,
        onClose: (c) => o(),
        onToggleSubmenu: t[0] || (t[0] = (c) => s.submenuOpen = c)
      }, it({ _: 2 }, [
        e.$slots.before ? {
          name: "before",
          fn: T(() => [
            y(e.$slots, "before", { close: o })
          ]),
          key: "0"
        } : void 0,
        e.$slots.menu ? {
          name: "menu",
          fn: T(() => [
            y(e.$slots, "menu", { close: o })
          ]),
          key: "1"
        } : void 0
      ]), 1032, ["items", "aligned", "onSelect", "onClose"])
    ]),
    _: 3
  }, 8, ["open", "placement", "match-trigger-width", "block", "inherit-layout", "close-on-outside-click", "close-on-escape", "outside-click-ignore-selector", "onUpdate:open"]);
}
const fh = /* @__PURE__ */ F(Ws, [["render", Us]]);
function te(e, t, i) {
  if (e && typeof e.$t == "function") {
    const n = e.$t(t);
    if (n != null && n !== "" && n !== t)
      return n;
  }
  return i;
}
const qs = ["sm", "md", "lg"], Ys = ["solid", "outline", "ghost", "muted", "link", "nav"], Zs = ["primary", "secondary", "input", "warning", "success", "info", "danger"], Qs = ["button", "submit", "reset"], si = {
  sm: "ui-control-h-sm",
  md: "ui-control-h-md",
  lg: "ui-control-h-lg"
}, ai = {
  sm: "box-border h-[var(--ui-control-h-sm)] min-h-[var(--ui-control-h-sm)] px-[var(--ui-control-px-sm)] py-0 text-xs leading-4",
  md: "box-border h-[var(--ui-control-h-md)] min-h-[var(--ui-control-h-md)] px-[var(--ui-control-px-md)] py-0 text-sm leading-5",
  lg: "box-border h-[var(--ui-control-h-lg)] min-h-[var(--ui-control-h-lg)] px-[var(--ui-control-px-lg)] py-0 text-base leading-6"
}, oi = {
  sm: "box-border h-auto min-h-[var(--ui-control-h-sm)] items-start px-2.5 py-2 text-xs leading-4",
  md: "box-border h-auto min-h-[var(--ui-control-h-md)] items-start px-3 py-2 text-sm leading-5",
  lg: "box-border h-auto min-h-[var(--ui-control-h-lg)] items-start px-4 py-2 text-base leading-6"
}, li = {
  sm: "ui-control-cubed-sm aspect-square",
  md: "ui-control-cubed-md aspect-square",
  lg: "ui-control-cubed-lg aspect-square"
}, ui = {
  sm: "aspect-square h-auto w-auto self-stretch shrink-0 !min-h-0 !min-w-0 px-1 py-0.5 text-[0.6875rem] leading-none",
  md: "aspect-square h-auto w-auto self-stretch shrink-0 !min-h-0 !min-w-0 px-1 py-0.5 text-[0.6875rem] leading-none",
  lg: "aspect-square h-auto w-auto self-stretch shrink-0 !min-h-0 !min-w-0 px-1 py-0.5 text-[0.6875rem] leading-none"
}, Xs = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base"
}, di = {
  solid: {
    primary: "border border-transparent bg-primary text-primary-foreground shadow-none hover:opacity-90",
    secondary: "border border-transparent text-foreground shadow-none",
    input: "border border-transparent shadow-none",
    warning: "border border-transparent bg-warning text-warning-foreground shadow-none hover:opacity-90",
    success: "border border-transparent bg-success text-success-foreground shadow-none hover:opacity-90",
    info: "border border-transparent bg-info text-info-foreground shadow-none hover:opacity-90",
    danger: "border border-transparent bg-danger text-danger-foreground shadow-none hover:opacity-90"
  },
  outline: {
    primary: "border border-current bg-transparent text-[var(--primary-ink)] shadow-none hover:bg-primary/10",
    secondary: "border bg-transparent text-foreground shadow-none hover:bg-[var(--input-background)]",
    warning: "shadow-none border border-current bg-transparent text-[var(--warning-ink)] hover:bg-warning/10",
    success: "shadow-none border border-current bg-transparent text-[var(--success-ink)] hover:bg-success/10",
    info: "shadow-none border border-current bg-transparent text-[var(--info-ink)] hover:bg-info/10",
    danger: "shadow-none border border-current bg-transparent text-[var(--danger-ink)] hover:bg-danger/10"
  },
  ghost: {
    primary: "shadow-none border-0 bg-transparent text-foreground hover:bg-primary hover:text-primary-foreground",
    secondary: "shadow-none border-0 bg-transparent text-secondary-foreground hover:bg-[var(--ui-hover)] hover:text-secondary-foreground",
    warning: "shadow-none border-0 bg-transparent text-[var(--warning-ink)] hover:bg-warning hover:text-warning-foreground",
    success: "shadow-none border-0 bg-transparent text-[var(--success-ink)] hover:bg-success hover:text-success-foreground",
    info: "shadow-none border-0 bg-transparent text-[var(--info-ink)] hover:bg-info hover:text-info-foreground",
    danger: "shadow-none border-0 bg-transparent text-[var(--danger-ink)] hover:bg-danger hover:text-danger-foreground"
  },
  /** Yumuşak dolgu — seçili filtre / ikincil vurgu; dolu primary'yi CTA'ya bırakır. */
  muted: {
    primary: "border border-transparent shadow-none bg-primary/12 text-[var(--primary-ink)] hover:bg-primary/18",
    secondary: "border border-transparent shadow-none bg-muted text-foreground hover:bg-muted/80",
    warning: "border border-transparent shadow-none bg-warning/14 text-[var(--warning-ink)] hover:bg-warning/20",
    success: "border border-transparent shadow-none bg-success/14 text-[var(--success-ink)] hover:bg-success/20",
    info: "border border-transparent shadow-none bg-info/14 text-[var(--info-ink)] hover:bg-info/20",
    danger: "border border-transparent shadow-none bg-danger/14 text-[var(--danger-ink)] hover:bg-danger/20"
  },
  link: {
    primary: "border-0 bg-transparent p-0 !h-auto !min-h-0 shadow-none font-medium text-[var(--primary-ink)] underline-offset-4 hover:underline",
    secondary: "border-0 bg-transparent p-0 !h-auto !min-h-0 shadow-none text-secondary-foreground underline-offset-4 hover:underline",
    warning: "border-0 bg-transparent p-0 !h-auto !min-h-0 shadow-none text-[var(--warning-ink)] underline-offset-4 hover:underline",
    success: "border-0 bg-transparent p-0 !h-auto !min-h-0 shadow-none text-[var(--success-ink)] underline-offset-4 hover:underline",
    info: "border-0 bg-transparent p-0 !h-auto !min-h-0 shadow-none text-[var(--info-ink)] underline-offset-4 hover:underline",
    danger: "border-0 bg-transparent p-0 !h-auto !min-h-0 shadow-none text-[var(--danger-ink)] underline-offset-4 hover:underline"
  },
  nav: {
    primary: "shadow-none border-0 bg-transparent text-foreground hover:bg-transparent",
    secondary: "shadow-none border-0 bg-transparent text-secondary-foreground hover:bg-transparent",
    input: "shadow-none border-0 bg-transparent text-foreground hover:bg-transparent",
    warning: "shadow-none border-0 bg-transparent text-[var(--warning-ink)] hover:bg-transparent",
    success: "shadow-none border-0 bg-transparent text-[var(--success-ink)] hover:bg-transparent",
    info: "shadow-none border-0 bg-transparent text-[var(--info-ink)] hover:bg-transparent",
    danger: "shadow-none border-0 bg-transparent text-[var(--danger-ink)] hover:bg-transparent"
  }
}, Js = {
  name: "Button",
  mixins: [Z],
  components: { RouterLink: Hi },
  props: {
    /** `vue-router` hedefi; verildiğinde `<a>` + istemci navigasyonu (`RouterLink` custom). */
    to: {
      type: [String, Object],
      default: null
    },
    /** Native `<button type="...">` — `to` yokken; forms için `submit` / `reset`. */
    nativeType: {
      type: String,
      default: "button",
      validator: (e) => Qs.includes(e)
    },
    variant: {
      type: String,
      default: "solid",
      validator: (e) => Ys.includes(e)
    },
    color: {
      type: String,
      default: "primary",
      validator: (e) => Zs.includes(e)
    },
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || qs.includes(e)
    },
    prefixIcon: {
      type: String,
      default: null
    },
    suffixIcon: {
      type: String,
      default: null
    },
    loading: {
      type: Boolean,
      default: !1
    },
    /** Boş bırakılırsa `ui.button.loading` (i18n) kullanılır */
    loadingText: {
      type: String,
      default: null
    },
    cubed: {
      type: Boolean,
      default: !1
    },
    /**
     * İkon + metin dikey yığılır (`prefixIcon` üstte, slot altta).
     * `cubed` ile birlikte kullanılmaz.
     */
    stack: {
      type: Boolean,
      default: !1
    },
    rounded: {
      type: Boolean,
      default: !1
    },
    /** Tam genişlik. */
    block: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    /**
     * Metin slot’u (ve `loading` durumunda görünen satır) yatay hizası.
     */
    textAlign: {
      type: String,
      default: "center",
      validator: (e) => e === "left" || e === "center"
    },
    /** Çok satırlı etiket / açıklama — truncate ve nowrap kapatılır. */
    wrap: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["click"],
  computed: {
    hasRouterTo() {
      return this.to != null && this.to !== "";
    },
    /**
     * Kübik kutu: yalnız ikon veya tek slot (ör. avatar).
     * Slot varken `textContentClass` (`truncate`) kullanılmaz — kesilme olmaz.
     * Boş / comment-only default slot (ör. `v-if` kapalı) merkezi düzeni bozmasın.
     */
    usesCubedCenterLayout() {
      return this.stack || !this.cubed || this.prefixIcon && this.suffixIcon ? !1 : this.prefixIcon || this.suffixIcon ? !this.hasRenderableDefaultSlot : !0;
    },
    hasRenderableDefaultSlot() {
      return this.hasSlotContent();
    },
    isDisabled() {
      return this.disabled || this.loading;
    },
    resolvedSize() {
      return he(this.uiDefaults, this.size, { key: "controlSize", defaultSize: "md" });
    },
    themeButtonRounded() {
      return we(this.uiDefaults, void 0, "buttonRounded");
    },
    resolvedLoadingText() {
      return this.loadingText != null && this.loadingText !== "" ? this.loadingText : te(this, "ui.button.loading", "Loading");
    },
    textContentClass() {
      const e = this.textAlign === "left" ? "text-start" : "text-center", t = this.block;
      return this.wrap ? ["ui-button-text min-w-0 flex-1 whitespace-normal", e].join(" ") : this.stack ? ["ui-button-text max-w-full truncate", e].join(" ") : t || this.variant === "nav" ? ["ui-button-text min-w-0 flex-1 truncate", e].join(" ") : ["ui-button-text whitespace-nowrap", e].join(" ");
    },
    /** Metin yanı ikonlar — küçük kontrollerde `xs`, `lg` düğmede `sm`. */
    inlineIconSize() {
      return this.resolvedSize === "lg" ? "sm" : "xs";
    },
    /** Kübik düğme ikonları — kutu boyutuna göre. */
    cubedIconSize() {
      return { sm: "xs", md: "sm", lg: "sm" }[this.resolvedSize] || "sm";
    },
    /** Dikey yığın: segment sekmelerine yakın dokunma hedefi. */
    stackIconSize() {
      return { sm: "sm", md: "sm", lg: "md" }[this.resolvedSize] || "sm";
    },
    buttonClasses() {
      var u, o;
      const e = this.variant === "link", t = this.variant === "nav";
      let i;
      this.stack && !e && !t ? i = ui[this.resolvedSize] || ui.md : this.cubed && !e && !t ? i = li[this.resolvedSize] || li.md : e ? i = Xs[this.resolvedSize] : t ? i = "h-auto min-h-0 w-full max-w-full justify-start overflow-hidden p-0 !min-h-0" : this.wrap ? i = oi[this.resolvedSize] || oi.md : i = si[this.resolvedSize] || si.md;
      let n = "", s = i;
      !e && !t && (this.wrap ? n = "rounded-xl" : (this.stack || this.rounded || this.cubed || this.themeButtonRounded === "full") && (n = "rounded-full", !this.stack && !this.cubed && (s = ai[this.resolvedSize] || ai.md)));
      const r = ((u = di[this.variant]) == null ? void 0 : u[this.color]) || ((o = di.solid) == null ? void 0 : o.primary), a = this.block;
      return [
        "ui-button ui-control font-sans",
        this.stack ? "ui-button--stack" : "",
        this.textAlign === "left" ? "ui-button--align-start" : "",
        this.wrap && !e && !t && !this.stack && !this.cubed ? "ui-button--wrap" : "",
        r,
        s,
        a ? "ui-button--block w-full" : "",
        n,
        this.isDisabled ? "cursor-not-allowed opacity-50" : "",
        this.hasRouterTo ? "inline-flex items-center" : ""
      ];
    }
  },
  methods: {
    /** Boş metin kabı flex `gap` ile ikonu kaydırır; yalnız ikonlu düğmede basılmaz. */
    hasSlotContent() {
      const e = this.$slots.default;
      return !!e && e().some((t) => this.isRenderableVNode(t));
    },
    isRenderableVNode(e) {
      if (e == null || typeof e != "object" || e.type === Dr) return !1;
      if (e.type === Er)
        return String(e.children ?? "").trim().length > 0;
      if (e.type === O) {
        const t = e.children;
        return Array.isArray(t) ? t.some((i) => this.isRenderableVNode(i)) : !1;
      }
      return !0;
    },
    onClick(e) {
      this.isDisabled || this.$emit("click", e);
    },
    onRouterLinkClick(e, t) {
      if (this.isDisabled) {
        e.preventDefault();
        return;
      }
      this.$emit("click", e), !e.defaultPrevented && t(e);
    }
  }
}, ea = ["href", "data-variant", "data-color", "data-size", "data-loading", "aria-busy", "aria-disabled", "tabindex", "onClick"], ta = {
  class: "ui-button-cubed-inner inline-flex size-full min-h-0 min-w-0 items-center justify-center [&_.ui-icon]:leading-none",
  "aria-hidden": "true"
}, ia = {
  key: 0,
  class: "sr-only"
}, ra = {
  key: 1,
  class: "ui-button-loading-inner inline-flex size-full min-h-0 min-w-0 flex-1 items-center justify-center gap-2 [&_.ui-icon]:leading-none"
}, na = {
  key: 0,
  class: "inline-flex shrink-0 items-center justify-center",
  "aria-hidden": "true"
}, sa = {
  key: 2,
  class: "inline-flex shrink-0 items-center justify-center",
  "aria-hidden": "true"
}, aa = {
  key: 3,
  class: "ui-button-cubed-inner inline-flex size-full min-h-0 min-w-0 items-center justify-center rounded-[inherit] [&_.ui-icon]:leading-none"
}, oa = {
  key: 0,
  class: "ui-button-prefix inline-flex shrink-0 items-center justify-center",
  "aria-hidden": "true"
}, la = {
  key: 2,
  class: "ui-button-suffix inline-flex shrink-0 items-center justify-center",
  "aria-hidden": "true"
}, ua = ["type", "disabled", "data-variant", "data-color", "data-size", "data-loading", "aria-busy"], da = {
  class: "ui-button-cubed-inner inline-flex size-full min-h-0 min-w-0 items-center justify-center [&_.ui-icon]:leading-none",
  "aria-hidden": "true"
}, ca = {
  key: 0,
  class: "sr-only"
}, ha = {
  key: 1,
  class: "ui-button-loading-inner inline-flex size-full min-h-0 min-w-0 flex-1 items-center justify-center gap-2 [&_.ui-icon]:leading-none"
}, fa = {
  key: 0,
  class: "inline-flex shrink-0 items-center justify-center",
  "aria-hidden": "true"
}, ma = {
  key: 2,
  class: "inline-flex shrink-0 items-center justify-center",
  "aria-hidden": "true"
}, pa = {
  key: 3,
  class: "ui-button-cubed-inner inline-flex size-full min-h-0 min-w-0 items-center justify-center rounded-[inherit] [&_.ui-icon]:leading-none"
}, ga = {
  key: 0,
  class: "ui-button-prefix inline-flex shrink-0 items-center justify-center",
  "aria-hidden": "true"
}, ba = {
  key: 2,
  class: "ui-button-suffix inline-flex shrink-0 items-center justify-center",
  "aria-hidden": "true"
};
function ya(e, t, i, n, s, r) {
  const a = C("ui-icon"), u = C("RouterLink");
  return r.hasRouterTo ? (l(), I(u, {
    key: 0,
    to: i.to,
    custom: ""
  }, {
    default: T(({ href: o, navigate: c }) => [
      b("a", {
        href: o,
        class: _(r.buttonClasses),
        "data-variant": i.variant,
        "data-color": i.color,
        "data-size": r.resolvedSize,
        "data-loading": i.loading ? "true" : void 0,
        "aria-busy": i.loading ? "true" : void 0,
        "aria-disabled": r.isDisabled ? "true" : void 0,
        tabindex: r.isDisabled ? -1 : void 0,
        onClick: (m) => r.onRouterLinkClick(m, c)
      }, [
        i.loading && r.usesCubedCenterLayout ? (l(), d(O, { key: 0 }, [
          b("span", ta, [
            x(a, {
              size: r.cubedIconSize,
              name: "spinner",
              class: "fa-spin"
            }, null, 8, ["size"])
          ]),
          r.resolvedLoadingText ? (l(), d("span", ia, k(r.resolvedLoadingText), 1)) : h("", !0)
        ], 64)) : i.loading ? (l(), d("span", ra, [
          x(a, {
            size: r.inlineIconSize,
            name: "spinner",
            class: "fa-spin",
            "aria-hidden": "true"
          }, null, 8, ["size"]),
          b("span", {
            class: _(r.textContentClass)
          }, k(r.resolvedLoadingText), 3)
        ])) : i.stack ? (l(), d(O, { key: 2 }, [
          i.prefixIcon ? (l(), d("span", na, [
            x(a, {
              size: r.stackIconSize,
              name: i.prefixIcon
            }, null, 8, ["size", "name"])
          ])) : h("", !0),
          r.hasSlotContent() ? (l(), d("span", {
            key: 1,
            class: _(r.textContentClass)
          }, [
            y(e.$slots, "default")
          ], 2)) : h("", !0),
          i.suffixIcon ? (l(), d("span", sa, [
            x(a, {
              size: r.stackIconSize,
              name: i.suffixIcon
            }, null, 8, ["size", "name"])
          ])) : h("", !0)
        ], 64)) : r.usesCubedCenterLayout ? (l(), d("span", aa, [
          i.prefixIcon ? (l(), I(a, {
            key: 0,
            size: r.cubedIconSize,
            name: i.prefixIcon
          }, null, 8, ["size", "name"])) : i.suffixIcon ? (l(), I(a, {
            key: 1,
            size: r.cubedIconSize,
            name: i.suffixIcon
          }, null, 8, ["size", "name"])) : y(e.$slots, "default", { key: 2 })
        ])) : (l(), d(O, { key: 4 }, [
          i.prefixIcon ? (l(), d("span", oa, [
            x(a, {
              size: r.inlineIconSize,
              name: i.prefixIcon
            }, null, 8, ["size", "name"])
          ])) : h("", !0),
          r.hasSlotContent() ? (l(), d("span", {
            key: 1,
            class: _(r.textContentClass)
          }, [
            y(e.$slots, "default")
          ], 2)) : h("", !0),
          i.suffixIcon ? (l(), d("span", la, [
            x(a, {
              size: r.inlineIconSize,
              name: i.suffixIcon
            }, null, 8, ["size", "name"])
          ])) : h("", !0)
        ], 64))
      ], 10, ea)
    ]),
    _: 3
  }, 8, ["to"])) : (l(), d("button", {
    key: 1,
    type: i.nativeType,
    disabled: r.isDisabled,
    class: _(r.buttonClasses),
    "data-variant": i.variant,
    "data-color": i.color,
    "data-size": r.resolvedSize,
    "data-loading": i.loading ? "true" : void 0,
    "aria-busy": i.loading ? "true" : void 0,
    onClick: t[0] || (t[0] = (...o) => r.onClick && r.onClick(...o))
  }, [
    i.loading && r.usesCubedCenterLayout ? (l(), d(O, { key: 0 }, [
      b("span", da, [
        x(a, {
          size: r.cubedIconSize,
          name: "spinner",
          class: "fa-spin"
        }, null, 8, ["size"])
      ]),
      r.resolvedLoadingText ? (l(), d("span", ca, k(r.resolvedLoadingText), 1)) : h("", !0)
    ], 64)) : i.loading ? (l(), d("span", ha, [
      x(a, {
        size: r.inlineIconSize,
        name: "spinner",
        class: "fa-spin",
        "aria-hidden": "true"
      }, null, 8, ["size"]),
      b("span", {
        class: _(r.textContentClass)
      }, k(r.resolvedLoadingText), 3)
    ])) : i.stack ? (l(), d(O, { key: 2 }, [
      i.prefixIcon ? (l(), d("span", fa, [
        x(a, {
          size: r.stackIconSize,
          name: i.prefixIcon
        }, null, 8, ["size", "name"])
      ])) : h("", !0),
      r.hasSlotContent() ? (l(), d("span", {
        key: 1,
        class: _(r.textContentClass)
      }, [
        y(e.$slots, "default")
      ], 2)) : h("", !0),
      i.suffixIcon ? (l(), d("span", ma, [
        x(a, {
          size: r.stackIconSize,
          name: i.suffixIcon
        }, null, 8, ["size", "name"])
      ])) : h("", !0)
    ], 64)) : r.usesCubedCenterLayout ? (l(), d("span", pa, [
      i.prefixIcon ? (l(), I(a, {
        key: 0,
        size: r.cubedIconSize,
        name: i.prefixIcon
      }, null, 8, ["size", "name"])) : i.suffixIcon ? (l(), I(a, {
        key: 1,
        size: r.cubedIconSize,
        name: i.suffixIcon
      }, null, 8, ["size", "name"])) : y(e.$slots, "default", { key: 2 })
    ])) : (l(), d(O, { key: 4 }, [
      i.prefixIcon ? (l(), d("span", ga, [
        x(a, {
          size: r.inlineIconSize,
          name: i.prefixIcon
        }, null, 8, ["size", "name"])
      ])) : h("", !0),
      r.hasSlotContent() ? (l(), d("span", {
        key: 1,
        class: _(r.textContentClass)
      }, [
        y(e.$slots, "default")
      ], 2)) : h("", !0),
      i.suffixIcon ? (l(), d("span", ba, [
        x(a, {
          size: r.inlineIconSize,
          name: i.suffixIcon
        }, null, 8, ["size", "name"])
      ])) : h("", !0)
    ], 64))
  ], 10, ua));
}
const mh = /* @__PURE__ */ F(Js, [["render", ya]]), va = ["solid", "dashed", "dotted", "double"], ci = {
  solid: "border-solid",
  dashed: "border-dashed",
  dotted: "border-dotted",
  double: "border-double"
}, ka = ["solid", "regular", "brands", "light", "duotone", "thin"], Sa = {
  name: "Card",
  mixins: [Z],
  components: { Divider: Lt },
  inheritAttrs: !1,
  props: {
    /** Dış çerçeve (1px `border-border`). */
    border: {
      type: Boolean,
      default: !0
    },
    /** `border-*` stili. */
    borderType: {
      type: String,
      default: "solid",
      validator: (e) => va.includes(e)
    },
    title: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    /** Varsayılan üst başlıkta gösterilecek ikon (`ui-icon` `name`). */
    icon: {
      type: String,
      default: null
    },
    /** `ui-icon` `type` prop’u. */
    iconType: {
      type: String,
      default: void 0,
      validator: (e) => e == null || ka.includes(e)
    },
    /** Başlık ikonu karosu tonu (`ui-icon-tile` `color`); verilirse ikon renkli zeminde çizilir. */
    iconColor: {
      type: String,
      default: ""
    },
    /** Başlık ikonu karosu hex rengi (`ui-icon-tile` `hex`) — rapor / kategori rengi */
    iconHex: {
      type: String,
      default: ""
    },
    /** `soft` | `solid` — hex verildiğinde varsayılan `solid` */
    iconVariant: {
      type: String,
      default: ""
    },
    /** Gövde: yatay satır (buton / ikon sıraları). */
    row: {
      type: Boolean,
      default: !1
    },
    /** Üst blok (toolbar + varsayılan başlık) ile gövde arasında ayırıcı */
    headerDivider: {
      type: Boolean,
      default: !1
    },
    /** Kök padding ve bölüm aralığını kaldırır; gövde kenara yaslanır. Başlık/alt bilgi için kompakt iç boşluk kalır. */
    removePadding: {
      type: Boolean,
      default: !1
    },
    /** Dolgu ve gölge olmadan yalnızca çerçeve (boş tablo kabuğu vb.). */
    transparent: {
      type: Boolean,
      default: !1
    },
    /** Hover’da hafif yükselme + primary vurgu (etkinlik / tıklanabilir kart). */
    interactive: {
      type: Boolean,
      default: !1
    },
    /** Primary kenar / zemin vurgusu (ör. “bugün” etkinlik kartı). */
    emphasized: {
      type: Boolean,
      default: !1
    },
    /**
     * Başlık (başlık + `#actions`) sabit kalır, gövde kartın içinde kayar — uzun form kartlarında
     * Kaydet görünür kalsın diye. Yükseklik sınırını üst öğe verir (ör. sticky + max-h sarmalayıcı).
     * Varsayılan kapalı.
     */
    stickyHeader: {
      type: Boolean,
      default: !1
    },
    /** Üst flex satırında kardeşlerle aynı yüksekliğe yayılır (`h-full`). */
    fullHeight: {
      type: Boolean,
      default: !1
    },
    /** `data-table` — sıfır kök padding; toolbar/footer DataTable boşlukları. */
    layout: {
      type: String,
      default: "default",
      validator: (e) => e === "default" || e === "data-table"
    }
  },
  computed: {
    resolvedIconType() {
      return Me(this.uiDefaults, this.iconType);
    },
    hasIconTile() {
      return !!(this.iconColor || this.iconHex);
    },
    resolvedIconVariant() {
      return this.iconVariant || (this.iconHex ? "solid" : "soft");
    },
    hasDefaultHeader() {
      return !!(this.icon || this.title != null && this.title !== "" || this.description != null && this.description !== "" || this.$slots.actions || this.$slots.append);
    },
    hasHeaderBlock() {
      return !!this.$slots.header || this.hasDefaultHeader;
    },
    showHeaderDivider() {
      return this.headerDivider && (!!this.$slots.toolbar || this.hasHeaderBlock);
    },
    borderStyleClass() {
      return ci[this.borderType] || ci.solid;
    },
    rootClasses() {
      const e = [
        "ui-surface",
        "ui-card",
        ...this.border ? ["border", this.borderStyleClass] : ["border-0", "border-transparent"]
      ];
      return this.removePadding && e.push("ui-card--no-padding"), this.stickyHeader && e.push("ui-card--sticky-header"), this.layout === "data-table" && e.push("ui-card--data-table"), this.transparent && e.push("ui-card--transparent"), this.interactive && e.push("ui-card--interactive"), this.emphasized && e.push("ui-card--emphasized"), this.fullHeight && e.push("ui-card--full-height"), M(e.join(" "), this.$attrs.class);
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  }
}, xa = {
  key: 0,
  class: "ui-card-toolbar shrink-0"
}, wa = {
  key: 0,
  class: "ui-header-lead"
}, _a = {
  key: 1,
  class: "ui-header-lead__icon"
}, Ta = { class: "ui-header-lead__text" }, Ca = {
  key: 0,
  class: "ui-heading-3"
}, Ia = {
  key: 1,
  class: "ui-text-default"
}, Aa = {
  key: 0,
  class: "ui-header-lead__actions"
};
function La(e, t, i, n, s, r) {
  const a = C("ui-icon-tile"), u = C("ui-icon"), o = C("Divider");
  return l(), d("div", E({ class: r.rootClasses }, r.passthroughAttrs), [
    e.$slots.toolbar ? (l(), d("div", xa, [
      y(e.$slots, "toolbar")
    ])) : h("", !0),
    r.hasHeaderBlock ? (l(), d("div", {
      key: 1,
      class: _(["ui-card-header shrink-0", { "ui-card-header--inset": i.removePadding }])
    }, [
      y(e.$slots, "header", {}, () => [
        r.hasDefaultHeader ? (l(), d("div", wa, [
          b("div", {
            class: _(["ui-header-lead__main", { "ui-header-lead__main--tile": r.hasIconTile }])
          }, [
            i.icon && r.hasIconTile ? (l(), I(a, {
              key: 0,
              icon: i.icon,
              "icon-type": r.resolvedIconType,
              color: i.iconColor,
              hex: i.iconHex,
              variant: r.resolvedIconVariant,
              size: "md"
            }, null, 8, ["icon", "icon-type", "color", "hex", "variant"])) : i.icon ? (l(), d("span", _a, [
              x(u, {
                name: i.icon,
                type: r.resolvedIconType,
                size: "lg"
              }, null, 8, ["name", "type"])
            ])) : h("", !0),
            b("div", Ta, [
              i.title ? (l(), d("h3", Ca, k(i.title), 1)) : h("", !0),
              i.description ? (l(), d("p", Ia, k(i.description), 1)) : h("", !0)
            ])
          ], 2),
          e.$slots.append || e.$slots.actions ? (l(), d("div", Aa, [
            y(e.$slots, "append"),
            y(e.$slots, "actions")
          ])) : h("", !0)
        ])) : h("", !0)
      ])
    ], 2)) : h("", !0),
    r.showHeaderDivider ? (l(), I(o, {
      key: 2,
      spacing: "none",
      class: "!my-0 shrink-0"
    })) : h("", !0),
    e.$slots.default ? (l(), d("div", {
      key: 3,
      class: _(["ui-card-body ui-text-default", {
        "ui-card-body--row": i.row,
        "ui-card-body--flush": i.removePadding
      }])
    }, [
      y(e.$slots, "default")
    ], 2)) : h("", !0),
    e.$slots.footer ? (l(), d("div", {
      key: 4,
      class: _(["ui-card-footer", { "ui-card-footer--inset": i.removePadding }])
    }, [
      y(e.$slots, "footer")
    ], 2)) : h("", !0)
  ], 16);
}
const ph = /* @__PURE__ */ F(Sa, [["render", La]]), Fa = ce, Da = {
  sm: "sm",
  md: "md",
  lg: "lg"
}, Ea = {
  name: "Empty",
  mixins: [Z],
  inheritAttrs: !1,
  props: {
    /** `ui-icon` `name` (örn. `plus`). Boş string → ikon kutusu gösterilmez. */
    icon: {
      type: String,
      default: "plus"
    },
    title: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    /** `ui-icon` `type` */
    iconType: oe,
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || Fa.includes(e)
    }
  },
  computed: {
    ...Pe(),
    resolvedSize() {
      return he(this.uiDefaults, this.size, { key: "controlSize", defaultSize: "md" });
    },
    iconSize() {
      return Da[this.resolvedSize] ?? "md";
    },
    resolvedIcon() {
      return this.icon == null || this.icon === "" ? null : this.icon;
    },
    rootClass() {
      return M("ui-empty", `ui-empty--${this.resolvedSize}`, this.$attrs.class);
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  }
}, za = {
  key: 0,
  class: "ui-empty-icon"
}, Oa = {
  key: 1,
  class: "ui-empty-title"
}, Ma = {
  key: 2,
  class: "ui-empty-description ui-text-default"
}, Ra = {
  key: 3,
  class: "ui-empty-actions"
};
function Ba(e, t, i, n, s, r) {
  const a = C("ui-icon");
  return l(), d("div", E({ class: r.rootClass }, r.passthroughAttrs), [
    r.resolvedIcon ? (l(), d("div", za, [
      x(a, {
        name: r.resolvedIcon,
        type: e.resolvedIconType,
        size: r.iconSize
      }, null, 8, ["name", "type", "size"])
    ])) : h("", !0),
    i.title ? (l(), d("h2", Oa, k(i.title), 1)) : h("", !0),
    i.description ? (l(), d("p", Ma, k(i.description), 1)) : h("", !0),
    e.$slots.default ? (l(), d("div", Ra, [
      y(e.$slots, "default")
    ])) : h("", !0)
  ], 16);
}
const gh = /* @__PURE__ */ F(Ea, [["render", Ba]]), sr = Symbol.for("fewui.loading-gate");
function Pa() {
  const e = /* @__PURE__ */ new Set();
  let t = [];
  function i() {
    if (e.size > 0) return;
    const n = t;
    t = [];
    for (const s of n) s();
  }
  return {
    /** @param {symbol | string} token */
    register(n) {
      e.add(n);
    },
    /** @param {symbol | string} token */
    release(n) {
      e.delete(n) && i();
    },
    get pendingCount() {
      return e.size;
    },
    /**
     * Bekleyen yükleme kalmayınca veya `timeoutMs` dolunca çözülür.
     * Kontrol bir kare sonra yapılır — aynı karede başlayan yüklemeler de sayılsın.
     * @param {number} timeoutMs
     * @returns {Promise<void>}
     */
    whenSettled(n) {
      return new Promise((s) => {
        let r = !1;
        const a = () => {
          r || (r = !0, clearTimeout(u), s());
        }, u = setTimeout(a, Math.max(0, n)), o = () => {
          if (e.size === 0) {
            a();
            return;
          }
          t.push(a);
        };
        typeof requestAnimationFrame == "function" ? requestAnimationFrame(o) : setTimeout(o, 0);
      });
    }
  };
}
const Na = ["line", "circle", "block", "pill"], hi = Symbol.for("fewui.skeleton-wrapper"), Va = ce, $a = 200, Ga = 150, Ha = 300, fi = {
  line: "ui-skeleton--line",
  circle: "ui-skeleton--circle",
  block: "ui-skeleton--block",
  pill: "ui-skeleton--pill"
}, Ke = {
  sm: "ui-skeleton--size-sm",
  md: "ui-skeleton--size-md",
  lg: "ui-skeleton--size-lg"
}, ja = {
  name: "Skeleton",
  inheritAttrs: !1,
  props: {
    variant: {
      type: String,
      default: "line",
      validator: (e) => Na.includes(e)
    },
    loading: {
      type: Boolean,
      default: !1
    },
    /** Yalnızca `variant="line"` için: sm (16px), md (20px), lg (40px, liste/tablo satırı). */
    size: {
      type: String,
      default: "md",
      validator: (e) => Va.includes(e)
    },
    /** Kutu modu: alt alta bu kadar satır çizer (son satırlar kısalır) — metin bloğu yer tutucusu. */
    lines: {
      type: Number,
      default: 1,
      validator: (e) => Number.isInteger(e) && e >= 1
    },
    /**
     * Sarmalayıcı mod: iskelet ancak yükleme bu süreden (ms) uzun sürerse görünür.
     * Hızlı yanıtta iskelet hiç çizilmez; yer yine de ayrılır (görünmez iskelet), içerik zıplamaz.
     */
    delay: {
      type: Number,
      default: Ga
    },
    /** Sarmalayıcı mod: iskelet bir kez göründüyse en az bu süre (ms) kalır — yanıp sönmez. */
    minDuration: {
      type: Number,
      default: Ha
    }
  },
  setup(e) {
    const t = zr(), i = me(() => !!t.default), n = pe(null), s = pe(null), r = pe(e.loading ? "pending" : "ready"), a = pe(!1), u = pe(null);
    let o = null, c = null, m = 0, f = !1, g = 0;
    function w() {
      o != null && clearTimeout(o), c != null && clearTimeout(c), o = null, c = null;
    }
    function S() {
      return typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    function R() {
      r.value = "pending", o = setTimeout(() => {
        o = null, e.loading && (r.value = "placeholder", m = Date.now());
      }, Math.max(0, e.delay));
    }
    function L() {
      w(), f = !0, r.value = "ready", a.value = !1, u.value = null;
    }
    function N() {
      if (a.value = !1, u.value = null, S()) {
        L();
        return;
      }
      r.value = "revealing", c = setTimeout(L, $a);
    }
    const z = mt(sr, null), j = Symbol("ui-skeleton"), q = mt(hi, !1);
    Or(hi, !0);
    const X = pe(!i.value && !q && e.delay > 0);
    let Y = null;
    !i.value && !q && (X.value && (Y = setTimeout(() => {
      Y = null, X.value = !1;
    }, e.delay)), z == null || z.register(j)), Gt(
      () => r.value === "pending" || r.value === "placeholder",
      (Ie) => {
        z && (Ie && !a.value ? z.register(j) : z.release(j));
      },
      { flush: "sync" }
    ), e.loading && R(), z && e.loading && z.register(j), Mr(() => {
      e.loading || typeof requestAnimationFrame != "function" || (g = requestAnimationFrame(() => {
        g = 0, e.loading || (f = !0);
      }));
    }), Rr(() => {
      w(), g && cancelAnimationFrame(g), Y != null && clearTimeout(Y), z == null || z.release(j);
    }), Gt(
      () => e.loading,
      (Ie) => {
        var p;
        if (w(), Ie) {
          g && cancelAnimationFrame(g), g = 0;
          const v = r.value === "ready" && f ? ((p = n.value) == null ? void 0 : p.offsetHeight) ?? 0 : 0;
          a.value = v > 48, u.value = a.value ? v : null, R();
          return;
        }
        if (r.value === "ready") return;
        if (r.value === "pending") {
          if (a.value) {
            L();
            return;
          }
          N();
          return;
        }
        const Ae = Math.max(0, e.minDuration - (Date.now() - m));
        if (Ae > 0) {
          c = setTimeout(() => {
            c = null, e.loading || N();
          }, Ae);
          return;
        }
        N();
      }
    );
    const Se = me(() => e.loading), ie = me(() => r.value === "pending" ? !a.value : r.value === "placeholder" || r.value === "revealing"), Ve = me(
      () => r.value === "placeholder" || r.value === "pending" && !a.value
    ), $e = me(() => {
      if (u.value != null)
        return { minHeight: `${u.value}px` };
    }), Ge = me(() => ({
      "ui-skeleton-placeholder--flow": (r.value === "pending" || r.value === "placeholder") && !a.value,
      "ui-skeleton-placeholder--overlay": r.value === "revealing" || r.value === "placeholder" && a.value,
      "ui-skeleton-placeholder--fill": r.value === "placeholder" && a.value,
      "ui-skeleton-placeholder--hidden": r.value === "pending",
      "ui-skeleton-placeholder--fade-out": r.value === "revealing"
    })), He = me(() => ({
      "ui-skeleton-content-wrap--loading": Ve.value && !a.value,
      "ui-skeleton-content-wrap--loading-hold": r.value === "placeholder" && a.value,
      "ui-skeleton-content-wrap--revealing": r.value === "revealing",
      "ui-skeleton-content-wrap--ready": r.value === "ready" || r.value === "pending" && a.value
    }));
    return {
      hasDefaultSlot: i,
      boxPending: X,
      hostRef: n,
      placeholderRef: s,
      hostStyle: $e,
      stale: a,
      isBusy: Se,
      showPlaceholder: ie,
      contentHidden: Ve,
      placeholderClass: Ge,
      contentWrapClass: He
    };
  },
  methods: {
    /** Son satır %68, sondan ikinci %92 — paragraf görünümü. */
    lineWidthClass(e) {
      if (e === this.lines) return "ui-skeleton-default-rows__line--sm";
      if (e === this.lines - 1) return "ui-skeleton-default-rows__line--md";
    }
  },
  computed: {
    variantClass() {
      return fi[this.variant] || fi.line;
    },
    lineSizeClass() {
      if (this.variant === "line")
        return Ke[this.size] || Ke.md;
    },
    skeletonClass() {
      return M(
        "ui-skeleton",
        this.variantClass,
        this.lineSizeClass,
        this.boxPending && "ui-skeleton--pending",
        this.$attrs.class
      );
    },
    lineSizeClassFor() {
      return Ke[this.size] || Ke.md;
    },
    linesClass() {
      return M("ui-skeleton-default-rows", this.boxPending && "ui-skeleton--pending", this.$attrs.class);
    },
    hostClass() {
      return M(
        "ui-skeleton-host",
        this.isBusy && "ui-skeleton-host--busy",
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  }
}, Ka = ["aria-busy"], Wa = ["aria-hidden"];
function Ua(e, t, i, n, s, r) {
  return !n.hasDefaultSlot && i.lines > 1 ? (l(), d("div", E({
    key: 0,
    class: r.linesClass,
    "aria-hidden": "true"
  }, r.passthroughAttrs), [
    (l(!0), d(O, null, H(i.lines, (a) => (l(), d("div", {
      key: a,
      class: _(["ui-skeleton ui-skeleton--line", [r.lineSizeClassFor, r.lineWidthClass(a)]])
    }, null, 2))), 128))
  ], 16)) : n.hasDefaultSlot ? (l(), d("div", E({
    key: 2,
    ref: "hostRef",
    class: r.hostClass
  }, n.hostStyle ? { style: n.hostStyle, ...r.passthroughAttrs } : r.passthroughAttrs, {
    "aria-busy": n.isBusy ? "true" : void 0
  }), [
    gt(b("div", {
      ref: "placeholderRef",
      class: _(["ui-skeleton-placeholder", n.placeholderClass]),
      "aria-hidden": "true"
    }, [
      y(e.$slots, "placeholder", {}, () => [
        t[0] || (t[0] = b("div", { class: "ui-skeleton-default-rows" }, [
          b("div", { class: "ui-skeleton ui-skeleton--line ui-skeleton--size-md" }),
          b("div", { class: "ui-skeleton ui-skeleton--line ui-skeleton--size-md ui-skeleton-default-rows__line--md" }),
          b("div", { class: "ui-skeleton ui-skeleton--line ui-skeleton--size-md ui-skeleton-default-rows__line--sm" })
        ], -1))
      ])
    ], 2), [
      [Br, n.showPlaceholder]
    ]),
    b("div", {
      class: _(["ui-skeleton-content-wrap", n.contentWrapClass])
    }, [
      b("div", {
        class: "ui-skeleton-content",
        "aria-hidden": n.contentHidden ? "true" : void 0
      }, [
        y(e.$slots, "default")
      ], 8, Wa)
    ], 2)
  ], 16, Ka)) : (l(), d("div", E({
    key: 1,
    class: r.skeletonClass,
    "aria-hidden": "true"
  }, r.passthroughAttrs), null, 16));
}
const bh = /* @__PURE__ */ F(ja, [["render", Ua]]), Ze = Symbol.for("fewui.form-dirty"), qa = "data-form-untracked", ke = {
  inject: {
    uiFormDirty: { from: Ze, default: null }
  },
  methods: {
    /** Değer kullanıcı etkileşimiyle değiştiğinde çağrılır; programatik prop değişiminde çağrılmaz. */
    notifyFormDirty() {
      var t;
      if (typeof this.uiFormDirty != "function") return;
      const e = (t = this.$attrs) == null ? void 0 : t[qa];
      e !== void 0 && e !== !1 || this.uiFormDirty();
    }
  }
};
let vt = null;
function yh(e) {
  vt = typeof e == "function" ? e : null;
}
function zt(e) {
  if (vt)
    try {
      vt(e);
    } catch {
    }
}
const Ya = [
  "textarea.ui-input-field:not([disabled])",
  "input.ui-input-field:not([disabled])",
  "textarea:not([disabled])",
  "select:not([disabled])",
  'input:not([disabled]):not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="file"])'
].join(","), Za = [
  "button.ui-select-field:not([disabled])",
  "input.ui-pin-cell:not([disabled])"
].join(",");
function Qa(e) {
  if (!(e instanceof HTMLElement) || e.disabled || e.getAttribute("aria-hidden") === "true") return !1;
  const t = getComputedStyle(e);
  return t.display === "none" || t.visibility === "hidden" ? !1 : e.getClientRects().length > 0;
}
function mi(e, t, { skipFooter: i = !1 } = {}) {
  if (!e) return null;
  for (const n of e.querySelectorAll(t))
    if (Qa(n) && !(i && n.closest(".ui-card-footer")))
      return n;
  return null;
}
function Xa(e) {
  const t = [
    e.querySelector(".ui-card-body"),
    e.querySelector(".ui-card-toolbar"),
    e
  ].filter(Boolean), i = [];
  for (const n of t)
    i.includes(n) || i.push(n);
  return i;
}
function pi(e, { skipFooter: t = !1 } = {}) {
  const i = mi(e, Ya, { skipFooter: t });
  if (i)
    return i.focus(), !0;
  const n = mi(e, Za, { skipFooter: t });
  return n ? (n.focus(), !0) : !1;
}
function Ja(e) {
  if (!e) return !1;
  const t = e.querySelector("[data-primary-field]");
  if (t && pi(t))
    return !0;
  for (const i of Xa(e))
    if (pi(i, { skipFooter: i === e }))
      return !0;
  return !1;
}
const ar = "ui-scroll-lock";
let Ee = 0, kt = null;
function eo(e) {
  return (getComputedStyle(e).scrollbarGutter || "").includes("stable");
}
function to() {
  if (!(typeof document > "u")) {
    if (Ee === 0) {
      const e = document.body, t = document.documentElement, i = Math.max(0, window.innerWidth - t.clientWidth);
      kt = {
        htmlOverflow: t.style.overflow,
        bodyOverflow: e.style.overflow,
        htmlOverscroll: t.style.overscrollBehavior,
        bodyOverscroll: e.style.overscrollBehavior,
        htmlPaddingRight: t.style.paddingRight
      }, t.classList.add(ar), t.style.overflow = "hidden", e.style.overflow = "hidden", t.style.overscrollBehavior = "none", e.style.overscrollBehavior = "none", !eo(t) && i > 0 && (t.style.paddingRight = `${i}px`);
    }
    Ee += 1;
  }
}
function gi() {
  if (typeof document > "u" || Ee <= 0 || (Ee -= 1, Ee > 0)) return;
  const e = document.body, t = document.documentElement, i = kt || {
    htmlOverflow: "",
    bodyOverflow: "",
    htmlOverscroll: "",
    bodyOverscroll: "",
    htmlPaddingRight: ""
  };
  t.classList.remove(ar), t.style.overflow = i.htmlOverflow, e.style.overflow = i.bodyOverflow, t.style.overscrollBehavior = i.htmlOverscroll, e.style.overscrollBehavior = i.bodyOverscroll, t.style.paddingRight = i.htmlPaddingRight, kt = null;
}
const io = "[data-ui-popover-layer], .ui-toast-host, .ui-guidance-tour, [data-ui-focus-allow]", ro = ".ui-dialog-root, .ui-sheet-root";
function no(e, t) {
  return !t || !e || typeof e.closest != "function" || t.contains(e) || e.closest(io) ? !1 : e.closest(ro) ? !0 : e.closest('[aria-modal="true"]') ? !1 : !!e.closest("[data-v-app]");
}
const or = 300, bi = { info: 0, success: 1, warning: 2, danger: 3 }, Q = Be({
  /** @type {ToastItem[]} */
  items: []
});
let We = 0, le = null, ze = null;
function rt() {
  ze && (clearTimeout(ze), ze = null);
}
function lr() {
  if (le == null) return null;
  const e = Q.items.find((t) => t.id === le);
  return !e || e.sealed ? (le = null, null) : e;
}
function ur() {
  rt();
  const e = lr();
  e && (e.sealed = !0), le = null;
}
function yi() {
  rt(), ze = setTimeout(() => {
    ze = null, ur();
  }, or);
}
function Re(e) {
  e._timer && (clearTimeout(e._timer), e._timer = null), !e._paused && e.duration > 0 && (e._timer = setTimeout(() => Ot(e.id), e.duration));
}
function vi(e) {
  const t = Q.items.find((i) => i.id === e);
  t && (t._paused = !0, t._timer && (clearTimeout(t._timer), t._timer = null));
}
function ki(e) {
  const t = Q.items.find((i) => i.id === e);
  !t || !t._paused || (t._paused = !1, t.expanded || Re(t));
}
function dr(e, t) {
  const i = bi[e] ?? 0;
  return (bi[t] ?? 0) > i ? t : e;
}
function Si(e, t) {
  return {
    id: t,
    title: e.title ?? "",
    description: e.description ?? "",
    color: e.color ?? "info",
    action: so(e.action)
  };
}
function so(e) {
  return !e || typeof e != "object" || !e.label ? null : {
    label: String(e.label),
    onClick: typeof e.onClick == "function" ? e.onClick : void 0,
    keepOpen: e.keepOpen === !0
  };
}
const ao = { success: "success", warning: "warning", danger: "error" }, St = /* @__PURE__ */ new Set();
function oo(e) {
  return St.add(e), () => St.delete(e);
}
function vh(e = {}) {
  const t = ao[e.color];
  t && zt(t);
  for (const c of St)
    try {
      c(e);
    } catch {
    }
  const i = Date.now(), n = e.group !== !1 && !e.action, s = e.duration !== void 0 ? e.duration : 4500, r = e.color ?? "info";
  if (n) {
    const c = lr();
    if (c && i - c.lastAt <= or)
      return We += 1, c.children.push(Si(e, We)), c.color = dr(c.color, r), c.lastAt = i, s === 0 || c.duration === 0 ? c.duration = 0 : c.duration = Math.max(c.duration, s), Re(c), yi(), c.id;
  }
  ur(), We += 1;
  const a = We, u = Si(e, a), o = {
    id: a,
    title: u.title,
    description: u.description,
    color: r,
    duration: s,
    children: [u],
    sealed: !n,
    expanded: !1,
    lastAt: i,
    _timer: null
  };
  return Q.items.push(o), n && (le = a, yi()), Re(o), a;
}
function lo(e, t) {
  const i = Q.items.find((n) => n.id === e);
  !i || i.children.length < 2 || (i.expanded = t === !0, i.expanded ? i._timer && (clearTimeout(i._timer), i._timer = null) : Re(i));
}
function uo(e) {
  const t = Q.items.find((i) => i.id === e);
  !t || t.children.length < 2 || lo(e, !t.expanded);
}
function Ot(e) {
  const t = Q.items.findIndex((n) => n.id === e);
  if (t === -1) return;
  const i = Q.items[t];
  i._timer && (clearTimeout(i._timer), i._timer = null), le === e && (rt(), le = null), Q.items.splice(t, 1);
}
function co(e, t) {
  const i = Q.items.find((r) => r.id === e);
  if (!i) return;
  const n = i.children.findIndex((r) => r.id === t);
  if (n === -1) return;
  if (i.children.splice(n, 1), i.children.length === 0) {
    Ot(e);
    return;
  }
  const s = i.children[0];
  i.title = s.title, i.description = s.description, i.color = i.children.reduce(
    (r, a) => dr(r, a.color),
    s.color
  ), i.children.length < 2 && (i.expanded = !1, Re(i));
}
function kh() {
  rt(), le = null;
  for (const e of Q.items)
    e._timer && clearTimeout(e._timer);
  Q.items.splice(0);
}
const U = Be({
  open: !1,
  title: "",
  description: "",
  /** Boşsa i18n `ui.confirm.ok` */
  confirmLabel: "",
  /** Boşsa i18n `ui.confirm.cancel` */
  cancelLabel: "",
  /** Onay düğmesi tonu (ör. `'danger'` silme) */
  color: "primary",
  /** @type {((value: boolean) => void) | null} */
  _resolve: null
});
let xt = 0;
function xi(e) {
  xt = Math.max(0, xt + e);
}
function ho() {
  return xt > 0;
}
function fo(e = {}) {
  return e.color === "danger" && zt("warning"), new Promise((t) => {
    U.title = e.title ?? "", U.description = e.description ?? "", U.confirmLabel = e.confirmLabel ?? "", U.cancelLabel = e.cancelLabel ?? "", U.color = e.color || "primary", U._resolve = t, U.open = !0;
  });
}
function wi(e) {
  const t = U._resolve;
  U.open = !1, U._resolve = null, t && t(!!e);
}
const mo = ne("ui-dialog"), po = ["solid", "dashed", "dotted", "double"], _i = {
  solid: "border-solid",
  dashed: "border-dashed",
  dotted: "border-dotted",
  double: "border-double"
}, go = ["solid", "regular", "brands", "light", "duotone", "thin"], bo = ["sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "full"], yo = ["", "text", "email", "number", "tel", "url", "password", "search"], Ti = {
  sm: "ui-dialog-panel--max-sm",
  md: "ui-dialog-panel--max-md",
  lg: "ui-dialog-panel--max-lg",
  xl: "ui-dialog-panel--max-xl",
  "2xl": "ui-dialog-panel--max-2xl",
  "3xl": "ui-dialog-panel--max-3xl",
  "4xl": "ui-dialog-panel--max-4xl",
  "5xl": "ui-dialog-panel--max-5xl",
  full: "ui-dialog-panel--max-full"
}, Ci = 72, vo = 300, ko = {
  name: "Dialog",
  mixins: [It, Z],
  components: { Divider: Lt },
  inheritAttrs: !1,
  props: {
    /** `v-model:open` */
    open: {
      type: Boolean,
      default: !1
    },
    closeOnBackdrop: {
      type: Boolean,
      default: !0
    },
    closeOnEscape: {
      type: Boolean,
      default: !0
    },
    /** İç panel genişliği (`max-w-*`). */
    maxWidth: {
      type: String,
      default: void 0,
      validator: (e) => e == null || bo.includes(e)
    },
    /** Dış çerçeve (1px `border-border`) — `ui-card` ile aynı. */
    border: {
      type: Boolean,
      default: !0
    },
    /** `border-*` stili. */
    borderType: {
      type: String,
      default: "solid",
      validator: (e) => po.includes(e)
    },
    title: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    /**
     * @deprecated Başlıkta süs ikonu çizilmez (DESIGN.md § Ekran anatomisi — başlık). Prop geriye uyum için kalır.
     */
    icon: {
      type: String,
      default: null
    },
    /** `ui-icon` `type` prop’u. */
    iconType: {
      type: String,
      default: void 0,
      validator: (e) => e == null || go.includes(e)
    },
    /** Sağ üst kapat düğmesi. */
    showClose: {
      type: Boolean,
      default: !0
    },
    /** Kapat düğmesi `aria-label`; boşsa `ui.dialog.close` (i18n). */
    closeLabel: {
      type: String,
      default: ""
    },
    /** Başlıkta geri düğmesi; `@back` ile birlikte kullanılır. */
    withBack: {
      type: Boolean,
      default: !1
    },
    /**
     * Geri düğmesi metni — önceki ekranın adı verilir (iOS: "‹ Profil Tercihleri"); boşsa `ui.dialog.back`.
     * Geri düğmesi olan başlıkta üst satır: geri solda, `#actions` (ör. Kaydet) sağda; başlık altta.
     */
    backLabel: {
      type: String,
      default: ""
    },
    /** Gövde: yatay satır (buton / ikon sıraları). */
    row: {
      type: Boolean,
      default: !1
    },
    /** Gövde dolgusu — `none`: kenar padding sıfır (POS ödeme vb.). */
    bodyPadding: {
      type: String,
      default: "default",
      validator: (e) => e === "default" || e === "none"
    },
    /** Gövde düzeni — `flex`: dikey flex + taşma kontrolü (içerik paneli). */
    bodyLayout: {
      type: String,
      default: "default",
      validator: (e) => e === "default" || e === "flex"
    },
    /**
     * Footer şeffaf — arka plan/border yok; gövde üzerine biner.
     * Kaydırılabilir içerik footer altında görünür; gövde alt boşluğu otomatik artar.
     * Varsayılan açık: yalnızca eylem butonları görünür.
     */
    footerTransparent: {
      type: Boolean,
      default: !0
    },
    /** Panel `max-height` — örn. `min(85vh, 36rem)`. */
    panelMaxHeight: {
      type: String,
      default: ""
    },
    /** Üst blok (toolbar + varsayılan başlık) ile gövde arasında ayırıcı. */
    headerDivider: {
      type: Boolean,
      default: !1
    },
    /**
     * Başlık yokken `role="dialog"` için erişilebilir ad.
     * Başlık varsa `aria-labelledby` önceliklidir.
     */
    ariaLabel: {
      type: String,
      default: ""
    },
    /**
     * Açılışta gövdedeki ilk form alanına odaklan (yoksa panele düşer).
     * `false`: alan seçilmez, odak yalnız panele taşınır (klavye / Escape dialoga gider).
     */
    initialFocus: {
      type: Boolean,
      default: !0
    },
    /**
     * Yığılma katmanı — `confirm`: açık modalların üstünde (programatik onay).
     * @type {'default' | 'confirm'}
     */
    stackLayer: {
      type: String,
      default: "default",
      validator: (e) => e === "default" || e === "confirm"
    },
    /**
     * Kaydedilmemiş değişiklik koruması: form kirliyken Escape / arka plan / X / sheet sürükleme
     * kapatmadan önce onay ister. Verilmezse tema varsayılanı `dialogGuardUnsaved` (false).
     * Programatik kapanış (`open=false`) hiçbir zaman sormaz.
     */
    guardUnsaved: {
      type: Boolean,
      default: void 0
    },
    /**
     * Kirli durumu elle belirler; verilmezse içerideki fewui form kontrollerinin
     * kullanıcı değişiklikleri izlenir.
     */
    dirty: {
      type: Boolean,
      default: void 0
    },
    /**
     * Tek satırlı metin alanında Enter (ve her yerde Cmd/Ctrl+Enter) footer'daki birincil
     * eylemi tetikler: `data-ui-dialog-primary` işaretli ilk etkin düğme, yoksa son etkin
     * solid primary `ui-button`. Verilmezse tema varsayılanı `dialogSubmitOnEnter` (false).
     */
    submitOnEnter: {
      type: Boolean,
      default: void 0
    },
    /**
     * Açılışta içerideki yüklemeleri (`ui-skeleton`) en fazla bu kadar (ms) bekle: karartma hemen gelir,
     * panel içerik hazır olunca kayar — boş açılıp sonra dolma / büyüme olmaz. `0` beklemez.
     */
    openHold: {
      type: Number,
      default: vo
    }
  },
  emits: ["update:open", "after-leave", "back"],
  provide() {
    return this.loadingGate || (this.loadingGate = Pa()), {
      [Ze]: () => this.markDirty(),
      [sr]: this.loadingGate
    };
  },
  data() {
    const e = mo();
    return {
      titleId: `ui-dialog-title-${e}`,
      descriptionId: `ui-dialog-desc-${e}`,
      portalReady: !1,
      focusFallbackTimer: null,
      sheetDragCleanup: null,
      layerMounted: !1,
      layerClosing: !1,
      layerMotionActive: !1,
      /** Şeffaf footer gerçek yüksekliği (px) — gövde alt padding */
      footerClearancePx: null,
      /** Katman kaydından gelen z-index */
      rootZIndex: null,
      /** Kullanıcı içerideki bir form kontrolünü değiştirdi. */
      detectedDirty: !1,
      /** Kaydedilmemiş değişiklik onayı ekranda. */
      unsavedPromptOpen: !1
    };
  },
  watch: {
    open: {
      immediate: !0,
      handler(e) {
        if (this.detectedDirty = !1, e) {
          if (this.layerMounted || this.layerClosing) return;
          this.returnFocusEl = Dt(), this.rootZIndex = this.resolveRootZIndex(), this.layerMounted = !0, to(), this.bindFocusGuard(), this.$nextTick(() => {
            this.resetPanelMotionStyles(), this.resetBodyScroll(), this.syncFooterClearance(), this.animateLayerIn(this.$refs.layerRef);
          });
        } else this.layerMounted && !this.layerClosing && this.dismissLayer();
      }
    },
    footerTransparent() {
      this.$nextTick(() => {
        this.bindFooterClearanceObserver();
      });
    },
    hasFooterSlot(e) {
      !e || !this.open || this.$nextTick(() => {
        this.bindFooterClearanceObserver();
      });
    }
  },
  mounted() {
    this.portalReady = !0;
  },
  beforeUnmount() {
    this.clearFocusFallback(), this.clearSheetDragListeners(), this.unbindFooterClearanceObserver(), this.unbindFocusGuard(), this.layerMounted && gi(), this.releaseLayer(), this.layerMounted = !1, this.layerClosing = !1, this.layerMotionActive = !1;
  },
  computed: {
    hasTitle() {
      return !!(this.$slots.title || this.title != null && this.title !== "");
    },
    hasDescription() {
      return !!(this.$slots.description || this.description != null && this.description !== "");
    },
    hasDefaultHeader() {
      return !!(this.hasTitle || this.hasDescription || this.$slots.actions || this.$slots.append || this.showClose || this.withBack);
    },
    /**
     * Geri düğmesi varken X çizilmez (iOS gezinme çubuğu: solda geri, sağda birincil aksiyon).
     * Kapatma Esc / dış tıklama / sheet sürükleme ile sürer; kök ekrana dönünce X geri gelir.
     */
    showHeaderClose() {
      return this.showClose && !this.withBack;
    },
    hasHeaderBlock() {
      return !!this.$slots.header || this.hasDefaultHeader;
    },
    hasFooterSlot() {
      return !!this.$slots.footer;
    },
    /**
     * Şeffaf footer yalnızca gövde varken anlamlıdır (kaydırılabilir içerik altına biner).
     * Gövdesiz uyarı / onay diyaloglarında absolute footer başlık metninin üstüne biner.
     */
    usesFooterTransparentLayout() {
      return this.footerTransparent && this.hasFooterSlot && !!this.$slots.default;
    },
    showHeaderDivider() {
      return this.headerDivider && !!this.$slots.default && (this.hasHeaderBlock || !!this.$slots.toolbar);
    },
    borderStyleClass() {
      return _i[this.borderType] || _i.solid;
    },
    resolvedIconType() {
      return Me(this.uiDefaults, this.iconType);
    },
    resolvedMaxWidth() {
      return we(this.uiDefaults, this.maxWidth, "dialogMaxWidth");
    },
    maxWidthClass() {
      return Ti[this.resolvedMaxWidth] || Ti.lg;
    },
    panelClasses() {
      const e = this.border ? M("border", this.borderStyleClass) : M("border-0", "border-transparent");
      return M(
        "ui-surface ui-card ui-dialog-panel relative z-[1] w-full",
        this.maxWidthClass,
        e,
        this.bodyLayout === "flex" ? "ui-dialog-panel--body-flex" : "",
        this.usesFooterTransparentLayout ? "ui-dialog-panel--footer-transparent" : "",
        this.$attrs.class
      );
    },
    panelStyle() {
      const e = {};
      return this.panelMaxHeight && (e.maxHeight = `min(${this.panelMaxHeight}, var(--ui-dialog-max-height-cap, ${this.panelMaxHeight}))`), this.usesFooterTransparentLayout && this.footerClearancePx != null && (e["--ui-dialog-footer-clearance"] = `${this.footerClearancePx}px`), Object.keys(e).length ? e : void 0;
    },
    passthroughAttrs() {
      return At(this.$attrs, ["class"]);
    },
    ariaLabelledby() {
      if (this.hasTitle)
        return this.titleId;
    },
    ariaDescribedby() {
      if (this.hasDescription)
        return this.descriptionId;
    },
    ariaLabelAttr() {
      if (!this.ariaLabelledby && this.ariaLabel != null && this.ariaLabel !== "")
        return this.ariaLabel;
    },
    resolvedCloseLabel() {
      return this.closeLabel != null && this.closeLabel !== "" ? this.closeLabel : te(this, "ui.dialog.close", "Close");
    },
    resolvedBackLabel() {
      return this.backLabel != null && this.backLabel !== "" ? this.backLabel : te(this, "ui.dialog.back", "Back");
    },
    resolvedGuardUnsaved() {
      return we(this.uiDefaults, this.guardUnsaved, "dialogGuardUnsaved") === !0;
    },
    resolvedSubmitOnEnter() {
      return we(this.uiDefaults, this.submitOnEnter, "dialogSubmitOnEnter") === !0;
    },
    isDirty() {
      return this.dirty !== void 0 ? this.dirty : this.detectedDirty;
    },
    rootLayerClasses() {
      return M(
        "ui-dialog-root fixed inset-0 flex outline-none",
        this.stackLayer === "confirm" && "ui-dialog-root--confirm",
        this.layerMotionActive && "ui-dialog-root--motion",
        this.layerClosing && "ui-dialog-root--leaving"
      );
    },
    rootLayerStyle() {
      if (this.rootZIndex != null)
        return { zIndex: String(this.rootZIndex) };
    }
  },
  methods: {
    bindFocusGuard() {
      this.focusGuardBound || typeof document > "u" || (this.focusGuardBound = !0, document.addEventListener("focusin", this.onDocumentFocusIn), this.stopToastWatch = oo((e) => {
        (e == null ? void 0 : e.color) === "success" && Qt(this) && this.markPristine();
      }));
    },
    unbindFocusGuard() {
      var e;
      (e = this.stopToastWatch) == null || e.call(this), this.stopToastWatch = null, this.focusGuardBound && (this.focusGuardBound = !1, document.removeEventListener("focusin", this.onDocumentFocusIn));
    },
    /** Odak arkadaki sayfaya kaçarsa panele geri çağırır (bkz. `utils/focus-guard.js`). */
    onDocumentFocusIn(e) {
      var t, i;
      this.layerClosing || !Qt(this) || no(e.target, this.$refs.layerRef) && ((i = (t = this.$refs.panelRef) == null ? void 0 : t.focus) == null || i.call(t, { preventScroll: !0 }));
    },
    releaseLayer() {
      this.rootZIndex != null && (Qi(this), this.rootZIndex = null);
    },
    resolveRootZIndex() {
      const e = this.stackLayer === "confirm" ? yt.confirm : 0;
      return Zi(this, "modal", () => {
      }, e);
    },
    prefersReducedMotion() {
      return typeof window > "u" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    },
    mobileSheetEasing() {
      return je("--ui-dialog-sheet-easing", "cubic-bezier(0.32, 0.72, 0, 1)");
    },
    /**
     * Süre / eğri tema token’larından (`--ui-dialog-*`, mobil `--ui-dialog-sheet-*`);
     * yoksa aşağıdaki varsayılanlar.
     */
    layerMotionTimings() {
      if (J()) {
        const t = this.mobileSheetEasing();
        return {
          enterMs: ge("--ui-dialog-sheet-enter-duration", 260),
          leaveMs: ge("--ui-dialog-sheet-leave-duration", 200),
          snapMs: ge("--ui-dialog-sheet-snap-duration", 220),
          easing: t,
          leaveEasing: je("--ui-dialog-sheet-leave-easing", t)
        };
      }
      return {
        enterMs: ge("--ui-dialog-enter-duration", 220),
        leaveMs: ge("--ui-dialog-leave-duration", 150),
        snapMs: 180,
        easing: je("--ui-dialog-easing", "cubic-bezier(0.16, 1, 0.3, 1)"),
        leaveEasing: je("--ui-dialog-leave-easing", "cubic-bezier(0.4, 0, 0.2, 1)")
      };
    },
    /** Cam yüzeyde kayma yok, yalnız hafif ölçek (blur her karede yeniden hesaplanır). */
    desktopEnterTransform(e = !1) {
      return e ? "translate3d(0, 0, 0) scale3d(0.97, 0.97, 1)" : "translate3d(0, 12px, 0) scale3d(0.96, 0.96, 1)";
    },
    desktopLeaveTransform(e = !1) {
      return e ? "translate3d(0, 0, 0) scale3d(0.98, 0.98, 1)" : "translate3d(0, 8px, 0) scale3d(0.97, 0.97, 1)";
    },
    desktopRestTransform() {
      return "translate3d(0, 0, 0) scale3d(1, 1, 1)";
    },
    /**
     * Blur panelin kendisinde (`.ui-surface`); hareket de aynı öğede olduğu için blur
     * geçiş boyunca görünür kalır. Atada opacity verilmez (backdrop root olur).
     */
    surfaceBackdropBlurPx() {
      if (typeof window > "u" || typeof document > "u") return 0;
      const e = getComputedStyle(document.documentElement).getPropertyValue("--ui-surface-backdrop-blur").trim(), t = Number.parseFloat(e);
      return Number.isFinite(t) ? t : 0;
    },
    /**
     * Desktop cam: kaymasız, daha küçük ölçek.
     * Mobil sheet (alttan kayma) her zaman açık — blur animasyon boyunca sabit.
     */
    preferGlassSafeOverlayMotion() {
      return J() ? !1 : this.surfaceBackdropBlurPx() > 0;
    },
    runOnNextFrames(e) {
      requestAnimationFrame(() => {
        requestAnimationFrame(e);
      });
    },
    layerMotionParts(e) {
      return {
        panel: e.querySelector(".ui-dialog-panel"),
        motion: e.querySelector(".ui-dialog-motion"),
        backdrop: e.querySelector(".ui-dialog-backdrop")
      };
    },
    sheetBackdropOpacityForDrag(e, t) {
      if (!e) return 1;
      const i = Math.max(e.offsetHeight || 0, 240), n = Math.min(1, Math.max(0, t) / i);
      return Math.max(0, 1 - n);
    },
    clearLayerInlineMotion(e, { preserveMobilePanelTransform: t = !1, preserveBackdrop: i = !1 } = {}) {
      const n = J(), { panel: s, motion: r, backdrop: a } = this.layerMotionParts(e);
      r && (r.style.removeProperty("transform"), r.style.removeProperty("transition")), s && ((!t || !n) && s.style.removeProperty("transform"), s.style.removeProperty("transition"), s.style.removeProperty("opacity")), a && !i && (a.style.removeProperty("opacity"), a.style.removeProperty("transition"));
    },
    waitLayerTransition(e, t, i) {
      if (!e) {
        i();
        return;
      }
      let n = !1;
      const s = () => {
        n || (n = !0, i());
      }, r = (a) => {
        if (a.target !== e) return;
        const u = a.propertyName || "";
        u && u !== "transform" && u !== "opacity" || (e.removeEventListener("transitionend", r), s());
      };
      e.addEventListener("transitionend", r), window.setTimeout(() => {
        e.removeEventListener("transitionend", r), s();
      }, t);
    },
    animateLayerIn(e) {
      if (!e) {
        this.onOverlayAfterEnter();
        return;
      }
      if (this.prefersReducedMotion()) {
        this.onOverlayAfterEnter();
        return;
      }
      const t = this.layerMotionParts(e), { panel: i, motion: n, backdrop: s } = t, r = J(), a = this.preferGlassSafeOverlayMotion(), { enterMs: u, easing: o } = this.layerMotionTimings(), c = `${u / 1e3}s`, f = `${Math.round(u * 0.72) / 1e3}s`;
      this.layerMotionActive = !0, n && (n.style.removeProperty("transform"), n.style.removeProperty("transition")), s && (s.style.transition = "none", s.style.opacity = "0"), i && (i.style.transition = "none", r ? (i.style.opacity = "1", i.style.transform = "translate3d(0, 100%, 0)") : (i.style.opacity = "0", i.style.transform = this.desktopEnterTransform(a))), e.offsetHeight, this.runOnNextFrames(() => {
        !this.layerMounted || this.layerClosing || s && (s.style.transition = `opacity ${f} ${o}`, s.style.opacity = "1");
      });
      const g = this.loadingGate;
      (g && this.openHold > 0 ? g.whenSettled(this.openHold) : Promise.resolve()).then(() => this.runOnNextFrames(() => {
        !this.layerMounted || this.layerClosing || (i && (r ? (i.style.transition = `transform ${c} ${o}`, i.style.opacity = "1", i.style.transform = "translate3d(0, 0, 0)") : (i.style.transition = `opacity ${c} ${o}, transform ${c} ${o}`, i.style.opacity = "1", i.style.transform = this.desktopRestTransform())), this.waitLayerTransition(i || s, u + 80, () => {
          this.layerClosing || (this.finishLayerMotion(e), this.onOverlayAfterEnter());
        }));
      }));
    },
    /**
     * Kapanışta klavye inset / max-height / footer padding o anki değerde donsun.
     * Aksi halde `--ui-keyboard-inset` veya safe-area değişince footer aşağı kayıp öyle kapanır.
     */
    freezeSheetGeometry(e) {
      if (!e) return;
      const t = getComputedStyle(e);
      e.style.marginBottom = t.marginBottom, e.style.maxHeight = t.maxHeight;
      const i = e.querySelector(".ui-card-footer");
      i && (i.style.paddingBottom = getComputedStyle(i).paddingBottom);
    },
    animateLayerOut(e, t) {
      var S;
      const i = () => {
        this.finishLayerMotion(e), t();
      };
      if (!e || this.prefersReducedMotion() || document.visibilityState === "hidden") {
        i();
        return;
      }
      const n = J(), s = this.preferGlassSafeOverlayMotion(), r = this.layerMotionParts(e);
      this.freezeSheetGeometry(r.panel);
      const a = n && !!((S = r.panel) != null && S.style.transform && r.panel.style.transform !== "none");
      this.clearLayerInlineMotion(e, {
        preserveMobilePanelTransform: n,
        preserveBackdrop: a
      });
      const { panel: u, motion: o, backdrop: c } = r, { leaveMs: m, leaveEasing: f } = this.layerMotionTimings(), g = `${m / 1e3}s`, w = `${Math.round(m * 0.85) / 1e3}s`;
      this.layerMotionActive = !0, o && (o.style.removeProperty("transform"), o.style.removeProperty("transition")), e.offsetHeight, this.runOnNextFrames(() => {
        c && (c.style.transition = `opacity ${w} ${f}`, c.style.opacity = "0"), n && u ? (u.style.transition = `transform ${g} ${f}`, u.style.transform = "translate3d(0, 100%, 0)") : u && (u.style.transition = `opacity ${g} ${f}, transform ${g} ${f}`, u.style.opacity = "0", u.style.transform = this.desktopLeaveTransform(s)), this.waitLayerTransition(u || c, m + 80, i);
      });
    },
    finishLayerMotion(e) {
      this.layerMotionActive = !1, e && this.clearLayerInlineMotion(e);
    },
    dismissLayer() {
      if (!this.layerMounted || this.layerClosing) return;
      this.clearFocusFallback(), this.clearSheetDragListeners(), this.unbindFooterClearanceObserver(), this.layerClosing = !0;
      const e = this.$refs.layerRef;
      this.animateLayerOut(e, () => {
        this.layerMounted = !1, this.layerClosing = !1, this.unbindFocusGuard(), this.releaseLayer(), gi(), this.resetPanelMotionStyles(), this.open && this.$emit("update:open", !1), this.$emit("after-leave"), Et(this.returnFocusEl), this.returnFocusEl = null;
      });
    },
    resetPanelMotionStyles() {
      const e = this.$refs.layerRef, t = this.$refs.panelRef, i = t == null ? void 0 : t.querySelector(".ui-dialog-motion"), n = e == null ? void 0 : e.querySelector(".ui-dialog-backdrop");
      i && (i.style.removeProperty("transform"), i.style.removeProperty("transition")), t && (t.style.removeProperty("transform"), t.style.removeProperty("transition"), t.style.removeProperty("opacity"), n && (n.style.removeProperty("opacity"), n.style.removeProperty("transition")));
    },
    onOverlayAfterEnter() {
      this.bindFooterClearanceObserver(), this.scheduleInitialFocus();
    },
    resetBodyScroll() {
      var i;
      const e = this.$refs.panelRef, t = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, ".ui-card-body");
      t && (t.scrollTop = 0);
    },
    syncFooterClearance() {
      if (!this.usesFooterTransparentLayout || !this.open) {
        this.footerClearancePx = null;
        return;
      }
      const e = this.$refs.footerRef;
      if (!e) {
        this.footerClearancePx = null;
        return;
      }
      const t = Math.ceil(e.getBoundingClientRect().height);
      this.footerClearancePx = t > 0 ? t : null;
    },
    bindFooterClearanceObserver() {
      if (this.unbindFooterClearanceObserver(), !this.usesFooterTransparentLayout || !this.open) {
        this.footerClearancePx = null;
        return;
      }
      this.$nextTick(() => {
        const e = this.$refs.footerRef;
        if (!e) {
          this.footerClearancePx = null;
          return;
        }
        this.syncFooterClearance(), !(typeof ResizeObserver > "u") && (this._footerResizeObserver = new ResizeObserver(() => {
          this.syncFooterClearance();
        }), this._footerResizeObserver.observe(e));
      });
    },
    unbindFooterClearanceObserver() {
      var e, t;
      (t = (e = this._footerResizeObserver) == null ? void 0 : e.disconnect) == null || t.call(e), this._footerResizeObserver = null;
    },
    clearFocusFallback() {
      this.focusFallbackTimer != null && (clearTimeout(this.focusFallbackTimer), this.focusFallbackTimer = null);
    },
    scheduleInitialFocus() {
      this.open && (this.clearFocusFallback(), this.$nextTick(() => {
        const t = this.$refs.panelRef;
        if (!t) {
          this.runInitialFocus();
          return;
        }
        const i = (n) => {
          if (n.target !== t) return;
          const s = n.propertyName || "";
          s && s !== "transform" && s !== "opacity" || (t.removeEventListener("transitionend", i), this.clearFocusFallback(), this.runInitialFocus());
        };
        t.addEventListener("transitionend", i), this.focusFallbackTimer = setTimeout(() => {
          t.removeEventListener("transitionend", i), this.focusFallbackTimer = null, this.runInitialFocus();
        }, this.layerMotionTimings().enterMs + 80);
      }));
    },
    runInitialFocus() {
      this.open && this.$nextTick(() => {
        this.focusInitialField();
      });
    },
    focusInitialField() {
      var t, i;
      const e = this.$refs.panelRef;
      if (!this.initialFocus) {
        e && !e.contains(document.activeElement) && ((t = e.focus) == null || t.call(e, { preventScroll: !0 }));
        return;
      }
      J() || e && Ja(e) || (i = e == null ? void 0 : e.focus) == null || i.call(e);
    },
    /** Koşulsuz kapatır (programatik). Kullanıcı kaynaklı kapanış `requestClose` kullanır. */
    close() {
      this.dismissLayer();
    },
    markDirty() {
      this.layerMounted && !this.layerClosing && (this.detectedDirty = !0);
    },
    /** Kirli işaretini sıfırlar (ör. kaydetmeden sonra dialog açık kalıyorsa). */
    markPristine() {
      this.detectedDirty = !1;
    },
    /** Kapanış onay gerektiriyor mu: koruma açık, form kirli ve onay katmanı kurulu. */
    shouldGuardClose() {
      return this.resolvedGuardUnsaved && this.isDirty && ho();
    },
    /** Kullanıcı kaynaklı kapanış (Escape, arka plan, X, sheet sürükleme). */
    async requestClose() {
      if (!this.shouldGuardClose()) {
        this.close();
        return;
      }
      if (this.unsavedPromptOpen) return;
      this.unsavedPromptOpen = !0;
      let e = !1;
      try {
        e = await fo({
          title: te(this, "ui.dialog.unsavedTitle", "Unsaved changes"),
          description: te(
            this,
            "ui.dialog.unsavedDescription",
            "If you close now, unsaved changes will be discarded."
          ),
          confirmLabel: te(this, "ui.dialog.unsavedConfirm", "Discard changes"),
          color: "danger"
        });
      } finally {
        this.unsavedPromptOpen = !1;
      }
      e && this.layerMounted && this.close();
    },
    /** Footer'daki birincil eylem düğmesi (bkz. `submitOnEnter`). */
    findPrimaryAction() {
      const e = this.$refs.footerRef;
      if (!e) return null;
      const t = (s) => !s.disabled && s.getAttribute("aria-disabled") !== "true" && s.getAttribute("data-loading") !== "true", i = [...e.querySelectorAll("[data-ui-dialog-primary]")].filter(t);
      if (i.length) return i[0];
      const n = [...e.querySelectorAll('.ui-button[data-variant="solid"][data-color="primary"]')].filter(t);
      return n.length ? n[n.length - 1] : null;
    },
    isSubmitKeyTarget(e) {
      return !(!(e instanceof Element) || e.tagName !== "INPUT" || !yo.includes((e.getAttribute("type") || "").toLowerCase()) || e.form || e.readOnly && e.getAttribute("role") !== "combobox" || e.closest('[aria-expanded="true"]') || e.closest('[role="listbox"], [role="menu"], [role="grid"], .ui-popover-panel'));
    },
    /** @returns {boolean} tuş tüketildi */
    handleSubmitKey(e) {
      if (!this.resolvedSubmitOnEnter || e.key !== "Enter" || e.defaultPrevented || e.isComposing || e.keyCode === 229 || e.repeat || e.altKey || e.shiftKey) return !1;
      const t = this.$refs.panelRef;
      if (!t || !(e.target instanceof Node) || !t.contains(e.target) || !(e.metaKey || e.ctrlKey) && !this.isSubmitKeyTarget(e.target)) return !1;
      const n = this.findPrimaryAction();
      return n ? (e.preventDefault(), n.click(), !0) : !1;
    },
    onBack() {
      this.$emit("back");
    },
    onBackdrop() {
      this.closeOnBackdrop && this.requestClose();
    },
    onLayerKeydown(e) {
      if (this.closeOnEscape && e.key === "Escape") {
        if (e.defaultPrevented) return;
        e.preventDefault(), this.requestClose();
        return;
      }
      this.handleSubmitKey(e) || js(e, this.$refs.panelRef);
    },
    clearSheetDragListeners() {
      this.sheetDragCleanup && (this.sheetDragCleanup(), this.sheetDragCleanup = null);
    },
    teardownSheetDrag(e = !0) {
      this.clearSheetDragListeners(), e && this.resetPanelMotionStyles();
    },
    isSheetDragBlockedTarget(e) {
      return e instanceof Element ? !!e.closest(
        'button, a, input, textarea, select, label, [role="button"], [contenteditable="true"], [data-no-sheet-drag]'
      ) : !1;
    },
    onSheetPointerDown(e) {
      if (!J() || e.button !== 0 || this.isSheetDragBlockedTarget(e.target)) return;
      const t = this.$refs.layerRef, i = this.$refs.panelRef;
      if (!t || !i) return;
      e.preventDefault(), this.teardownSheetDrag();
      const n = t.querySelector(".ui-dialog-backdrop"), s = e.clientY, r = i.style.transition, a = (n == null ? void 0 : n.style.transition) || "";
      i.style.transition = "none", n && (n.style.transition = "none");
      let u = !1;
      const o = (g) => {
        const w = Math.max(0, g.clientY - s);
        w >= Ci !== u && (u = !u, zt("impact-light")), i.style.transform = `translate3d(0, ${w}px, 0)`, n && (n.style.opacity = String(this.sheetBackdropOpacityForDrag(i, w)));
      }, c = (g, w) => {
        let S = w;
        if (this.sheetDragCleanup && (this.sheetDragCleanup(), this.sheetDragCleanup = null), S && this.shouldGuardClose() && (S = !1, this.requestClose()), S) {
          i.style.removeProperty("transition"), n && n.style.removeProperty("transition"), this.close();
          return;
        }
        const R = `${this.layerMotionTimings().snapMs / 1e3}s`, L = this.mobileSheetEasing();
        i.style.transition = `transform ${R} ${L}`, i.style.transform = "translate3d(0, 0, 0)", n && (n.style.transition = `opacity ${R} ${L}`, n.style.opacity = "1");
        const N = (z) => {
          z.target !== i && z.target !== n || (i.removeEventListener("transitionend", N), n == null || n.removeEventListener("transitionend", N), i.style.transition = r, i.style.removeProperty("transform"), n && (n.style.transition = a, n.style.removeProperty("opacity")));
        };
        i.addEventListener("transitionend", N), n == null || n.addEventListener("transitionend", N);
      }, m = (g) => {
        const w = Math.max(0, g.clientY - s);
        c(w, w >= Ci);
      }, f = () => {
        c(0, !1);
      };
      window.addEventListener("pointermove", o), window.addEventListener("pointerup", m), window.addEventListener("pointercancel", f), this.sheetDragCleanup = () => {
        window.removeEventListener("pointermove", o), window.removeEventListener("pointerup", m), window.removeEventListener("pointercancel", f);
      };
    }
  }
}, So = ["aria-labelledby", "aria-describedby", "aria-label"], xo = { class: "ui-dialog-motion" }, wo = { class: "ui-dialog-header__lead" }, _o = ["id"], To = {
  key: 2,
  class: "ui-dialog-header__actions"
}, Co = ["id"], Io = {
  key: 1,
  class: "ui-card-toolbar shrink-0"
};
function Ao(e, t, i, n, s, r) {
  const a = C("ui-button"), u = C("Divider");
  return s.portalReady ? (l(), I(tt, {
    key: 0,
    to: e.portalTarget
  }, [
    s.layerMounted ? (l(), d("div", {
      key: 0,
      ref: "layerRef",
      class: _(r.rootLayerClasses),
      style: ve(r.rootLayerStyle),
      tabindex: "-1",
      role: "presentation",
      onKeydown: t[4] || (t[4] = (...o) => r.onLayerKeydown && r.onLayerKeydown(...o))
    }, [
      b("div", {
        class: "ui-dialog-backdrop absolute inset-0 bg-black/70",
        "aria-hidden": "true",
        onClick: t[0] || (t[0] = (...o) => r.onBackdrop && r.onBackdrop(...o))
      }),
      b("div", E({
        ref: "panelRef",
        class: r.panelClasses,
        style: r.panelStyle,
        role: "dialog",
        "aria-modal": "true",
        tabindex: "-1",
        "aria-labelledby": r.ariaLabelledby,
        "aria-describedby": r.ariaDescribedby,
        "aria-label": r.ariaLabelAttr
      }, r.passthroughAttrs, {
        onClick: t[3] || (t[3] = V(() => {
        }, ["stop"]))
      }), [
        b("div", xo, [
          b("div", {
            class: "ui-dialog-sheet-grab shrink-0",
            onPointerdown: t[1] || (t[1] = (...o) => r.onSheetPointerDown && r.onSheetPointerDown(...o))
          }, [...t[5] || (t[5] = [
            b("div", {
              class: "ui-dialog-sheet-handle",
              "aria-hidden": "true"
            }, null, -1)
          ])], 32),
          r.hasHeaderBlock ? (l(), d("div", {
            key: 0,
            class: "ui-card-header ui-dialog-sheet-drag shrink-0",
            onPointerdown: t[2] || (t[2] = (...o) => r.onSheetPointerDown && r.onSheetPointerDown(...o))
          }, [
            y(e.$slots, "header", {}, () => [
              r.hasDefaultHeader ? (l(), d("div", {
                key: 0,
                class: _(["ui-dialog-header", {
                  "ui-dialog-header--with-back": i.withBack,
                  "ui-dialog-header--with-close": r.showHeaderClose
                }])
              }, [
                r.showHeaderClose ? (l(), I(a, {
                  key: 0,
                  type: "button",
                  variant: "solid",
                  color: "secondary",
                  size: "md",
                  cubed: "",
                  "prefix-icon": "xmark",
                  class: "ui-dialog-header__close",
                  "aria-label": r.resolvedCloseLabel,
                  onClick: r.requestClose
                }, null, 8, ["aria-label", "onClick"])) : h("", !0),
                i.withBack ? (l(), I(a, {
                  key: 1,
                  type: "button",
                  variant: "solid",
                  color: "secondary",
                  size: "md",
                  "prefix-icon": "chevron-left",
                  class: "ui-dialog-header__back ui-icon--dir",
                  onClick: r.onBack
                }, {
                  default: T(() => [
                    B(k(r.resolvedBackLabel), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])) : h("", !0),
                b("div", wo, [
                  r.hasTitle ? (l(), d("h3", {
                    key: 0,
                    id: s.titleId,
                    class: "ui-dialog-header__title ui-heading-2"
                  }, [
                    y(e.$slots, "title", {}, () => [
                      B(k(i.title), 1)
                    ])
                  ], 8, _o)) : h("", !0)
                ]),
                e.$slots.append || e.$slots.actions ? (l(), d("div", To, [
                  y(e.$slots, "append"),
                  y(e.$slots, "actions")
                ])) : h("", !0),
                r.hasDescription ? (l(), d("p", {
                  key: 3,
                  id: s.descriptionId,
                  class: "ui-dialog-header__description ui-text-default"
                }, [
                  y(e.$slots, "description", {}, () => [
                    B(k(i.description), 1)
                  ])
                ], 8, Co)) : h("", !0)
              ], 2)) : h("", !0)
            ])
          ], 32)) : h("", !0),
          e.$slots.toolbar ? (l(), d("div", Io, [
            y(e.$slots, "toolbar")
          ])) : h("", !0),
          r.showHeaderDivider ? (l(), I(u, {
            key: 2,
            spacing: "none",
            class: "!my-0 shrink-0"
          })) : h("", !0),
          e.$slots.default ? (l(), d("div", {
            key: 3,
            class: _(["ui-card-body ui-text-default", {
              "ui-card-body--row": i.row,
              "ui-card-body--flush": i.bodyPadding === "none",
              "ui-card-body--flex": i.bodyLayout === "flex"
            }])
          }, [
            y(e.$slots, "default")
          ], 2)) : h("", !0),
          e.$slots.footer ? (l(), d("div", {
            key: 4,
            ref: "footerRef",
            class: _(["ui-card-footer", { "ui-dialog-footer--transparent": i.footerTransparent }])
          }, [
            y(e.$slots, "footer")
          ], 2)) : h("", !0)
        ])
      ], 16, So)
    ], 38)) : h("", !0)
  ], 8, ["to"])) : h("", !0);
}
const Sh = /* @__PURE__ */ F(ko, [["render", Ao]]), Lo = {
  name: "ConfirmDialog",
  mounted() {
    xi(1);
  },
  beforeUnmount() {
    xi(-1);
  },
  computed: {
    confirmState() {
      return U;
    },
    syncOpen: {
      get() {
        return U.open;
      },
      set(e) {
        e ? U.open = !0 : U._resolve ? wi(!1) : U.open = !1;
      }
    },
    confirmText() {
      return U.confirmLabel ? U.confirmLabel : typeof this.$t == "function" ? this.$t("ui.confirm.ok") : "Tamam";
    },
    fallbackAriaLabel() {
      return typeof this.$t == "function" ? this.$t("ui.confirm.fallbackAria") : "Onay";
    }
  },
  methods: {
    onConfirm() {
      wi(!0);
    }
  }
}, Fo = {
  key: 0,
  class: "text-sm text-muted-foreground"
};
function Do(e, t, i, n, s, r) {
  const a = C("ui-button"), u = C("ui-dialog");
  return l(), I(u, {
    open: r.syncOpen,
    "onUpdate:open": t[0] || (t[0] = (o) => r.syncOpen = o),
    "stack-layer": "confirm",
    "max-width": "sm",
    title: r.confirmState.title,
    "close-on-backdrop": !0,
    "close-on-escape": !0,
    "guard-unsaved": !1,
    "aria-label": r.confirmState.title || r.fallbackAriaLabel
  }, {
    footer: T(() => [
      x(a, {
        color: r.confirmState.color,
        block: "",
        size: "lg",
        onClick: r.onConfirm
      }, {
        default: T(() => [
          B(k(r.confirmText), 1)
        ]),
        _: 1
      }, 8, ["color", "onClick"])
    ]),
    default: T(() => [
      r.confirmState.description ? (l(), d("p", Fo, k(r.confirmState.description), 1)) : h("", !0)
    ]),
    _: 1
  }, 8, ["open", "title", "aria-label"]);
}
const xh = /* @__PURE__ */ F(Lo, [["render", Do]]), Eo = /* @__PURE__ */ new Set(["US", "CA", "MX", "BR", "JP", "KR", "IL", "IN", "PH", "TW", "HK", "ZA", "AU"]), zo = /* @__PURE__ */ new Set(["AE", "AF", "BH", "DZ", "EG", "IQ", "IR", "JO", "KW", "LY", "OM", "QA", "SA", "SD", "SY"]);
function Oo(e) {
  var t;
  try {
    const i = new Intl.Locale(String(e || "en-GB").replace(/_/g, "-")), n = typeof i.getWeekInfo == "function" ? i.getWeekInfo() : i.weekInfo;
    if (n && Number.isFinite(n.firstDay)) return n.firstDay % 7;
    const s = (t = i.maximize) == null ? void 0 : t.call(i).region;
    if (Eo.has(s)) return 0;
    if (zo.has(s)) return 6;
  } catch {
  }
  return 1;
}
function Mo(e, t) {
  const i = Number(e);
  return e != null && e !== "" && Number.isInteger(i) && i >= 0 && i <= 6 ? i : Oo(t);
}
const Qe = "en-GB";
function cr(e) {
  const t = typeof e == "object" && e != null && "value" in e ? e.value : e, i = typeof t == "string" ? t.trim().replace(/_/g, "-") : "";
  if (!i) return Qe;
  const n = i.toLowerCase();
  if (n === "tr" || n.startsWith("tr-")) return "tr-TR";
  if (n === "en" || n === "en-gb" || n === "en-us") return "en-GB";
  try {
    if (Intl.DateTimeFormat.supportedLocalesOf(i).length > 0) return i;
  } catch {
  }
  return Qe;
}
function hr(e, t = Qe, i) {
  if (!(e instanceof Date) || Number.isNaN(e.getTime())) return "";
  const n = cr(t);
  return i === "d MMM yyyy" ? e.toLocaleDateString(n, { day: "numeric", month: "short", year: "numeric" }) : e.toLocaleDateString(n, {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}
function wh(e, t = Qe, i) {
  if (e == null || e === "") return "";
  const n = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e).trim());
  if (!n) return "";
  const s = Number(n[1]), r = Number(n[2]) - 1, a = Number(n[3]), u = new Date(s, r, a);
  return u.getFullYear() !== s || u.getMonth() !== r || u.getDate() !== a ? "" : hr(u, t, i);
}
const Ro = ne("ui-datepicker");
function Ii(e) {
  return String(e).padStart(2, "0");
}
function ae(e) {
  return `${e.getFullYear()}-${Ii(e.getMonth() + 1)}-${Ii(e.getDate())}`;
}
function ut(e) {
  if (e == null || e === "") return null;
  const t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e).trim());
  if (!t) return null;
  const i = Number(t[1]), n = Number(t[2]) - 1, s = Number(t[3]), r = new Date(i, n, s);
  return r.getFullYear() !== i || r.getMonth() !== n || r.getDate() !== s ? null : r;
}
const Bo = {
  name: "DatePicker",
  mixins: [Z, ke],
  inheritAttrs: !1,
  props: {
    /**
     * Açılış biçimi (`ui-popover` `presentation`): `auto` telefonda dialog, masaüstünde panel;
     * `popover` her zaman panel; `dialog` her zaman dialog.
     */
    presentation: {
      type: String,
      default: "auto",
      validator: (e) => ["auto", "popover", "dialog"].includes(e)
    },
    /**
     * Haftanın ilk günü (0 pazar … 6 cumartesi). Verilmezse dilden çözülür:
     * `tr` / `en-GB` pazartesi, `en-US` pazar.
     */
    weekStart: {
      type: Number,
      default: void 0,
      validator: (e) => e == null || Number.isInteger(e) && e >= 0 && e <= 6
    },
    /** `YYYY-MM-DD` */
    modelValue: {
      type: String,
      default: ""
    },
    /** Boşsa `ui.datePicker.placeholder` (dile göre) kullanılır. */
    placeholder: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    block: {
      type: Boolean,
      default: !0
    },
    /**
     * true: tetikleyici/popover yok — paneli doğrudan yerleştir (FieldAction vb.).
     */
    embedded: {
      type: Boolean,
      default: !1
    },
    /** Hızlı seçim satırını göster */
    showQuick: {
      type: Boolean,
      default: !0
    },
    id: {
      type: String,
      default: void 0
    },
    /** En erken seçilebilir gün (`YYYY-MM-DD`) */
    min: {
      type: String,
      default: ""
    },
    todayLabel: {
      type: String,
      default: ""
    },
    yesterdayLabel: {
      type: String,
      default: ""
    },
    tomorrowLabel: {
      type: String,
      default: ""
    },
    /**
     * Restaurant day-end (`HH:mm`). When set, dün/bugün/yarın and “today”
     * highlight follow the business day (same as backend `toBusinessDate`).
     */
    businessDayEnd: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue", "change"],
  data() {
    const e = ut(this.modelValue) || /* @__PURE__ */ new Date();
    return {
      fallbackId: Ro(),
      menuOpen: !1,
      /** Klavye ile gezilen gün (roving tabindex); seçim değil. */
      focusDate: null,
      viewYear: e.getFullYear(),
      viewMonth: e.getMonth()
    };
  },
  computed: {
    resolvedId() {
      return this.id != null && this.id !== "" ? this.id : this.fallbackId;
    },
    selectedDate() {
      return ut(this.modelValue);
    },
    locale() {
      var e;
      return cr((e = this.$i18n) == null ? void 0 : e.locale);
    },
    displayText() {
      if (!this.selectedDate)
        return this.placeholder || te(this, "ui.datePicker.placeholder", "Pick a date");
      const e = we(this.uiDefaults, void 0, "dateFormat");
      return hr(this.selectedDate, this.locale, e);
    },
    resolvedPrevMonthLabel() {
      return te(this, "ui.datePicker.prevMonth", "Previous month");
    },
    resolvedNextMonthLabel() {
      return te(this, "ui.datePicker.nextMonth", "Next month");
    },
    monthTitle() {
      return new Date(this.viewYear, this.viewMonth, 1).toLocaleString(this.locale, {
        month: "long",
        year: "numeric"
      });
    },
    minYmd() {
      return this.min ? String(this.min).trim() : "";
    },
    resolvedTodayLabel() {
      return this.todayLabel ? this.todayLabel : typeof this.$t == "function" ? this.$t("ui.datePicker.today") : "Today";
    },
    resolvedYesterdayLabel() {
      return this.yesterdayLabel ? this.yesterdayLabel : typeof this.$t == "function" ? this.$t("ui.datePicker.yesterday") : "Yesterday";
    },
    resolvedTomorrowLabel() {
      return this.tomorrowLabel ? this.tomorrowLabel : typeof this.$t == "function" ? this.$t("ui.datePicker.tomorrow") : "Tomorrow";
    },
    /** Local calendar date representing the current business “today”. */
    referenceTodayDate() {
      const e = String(this.businessDayEnd || "").trim();
      if (!/^\d{1,2}:\d{2}$/.test(e)) {
        const s = /* @__PURE__ */ new Date();
        return new Date(s.getFullYear(), s.getMonth(), s.getDate());
      }
      const [t, i] = e.split(":").map((s) => Number(s) || 0), n = new Date(Date.now() - (t * 60 + i) * 60 * 1e3);
      return new Date(n.getFullYear(), n.getMonth(), n.getDate());
    },
    todayQuickDisabled() {
      return this.isQuickDateDisabled(this.referenceTodayDate);
    },
    yesterdayQuickDisabled() {
      const e = new Date(this.referenceTodayDate);
      return e.setDate(e.getDate() - 1), this.isQuickDateDisabled(e);
    },
    tomorrowQuickDisabled() {
      const e = new Date(this.referenceTodayDate);
      return e.setDate(e.getDate() + 1), this.isQuickDateDisabled(e);
    },
    /** Hafta günü başlıkları dile göre; ızgara dilin hafta başından (`resolvedWeekStart`) başlar. */
    resolvedWeekStart() {
      return Mo(this.weekStart, this.locale);
    },
    weekdayLabels() {
      return Array.from({ length: 7 }, (e, t) => {
        const i = new Date(2024, 0, 7 + this.resolvedWeekStart + t);
        return {
          key: t,
          short: i.toLocaleDateString(this.locale, { weekday: "short" }).replace(".", ""),
          long: i.toLocaleDateString(this.locale, { weekday: "long" })
        };
      });
    },
    /** Izgarada tek Tab durağı: gezilen gün → seçili → bugün → ayın ilk günü. */
    rovingKey() {
      var i, n, s, r;
      const e = this.calendarCells.filter((a) => a.inMonth && !a.disabled), t = this.focusDate ? ae(this.focusDate) : null;
      return ((i = e.find((a) => t && ae(a.date) === t)) == null ? void 0 : i.key) || ((n = e.find((a) => a.sel)) == null ? void 0 : n.key) || ((s = e.find((a) => a.today)) == null ? void 0 : s.key) || ((r = e[0]) == null ? void 0 : r.key);
    },
    calendarCells() {
      const e = this.viewYear, t = this.viewMonth, i = new Date(e, t, 1), n = new Date(e, t, 1 - (i.getDay() - this.resolvedWeekStart + 7) % 7), s = ae(this.referenceTodayDate), r = [];
      for (let a = 0; a < 42; a += 1) {
        const u = new Date(n.getFullYear(), n.getMonth(), n.getDate() + a), o = u.getMonth() === t && u.getFullYear() === e, c = u.getDate(), m = ae(u), f = `${u.getFullYear()}-${u.getMonth()}-${u.getDate()}`, g = !!(this.selectedDate && m === ae(this.selectedDate)), w = s === m, S = !!(this.minYmd && m < this.minYmd);
        r.push({
          key: f,
          d: c,
          out: !o,
          date: u,
          sel: g,
          today: w,
          inMonth: o,
          disabled: S
        });
      }
      return r;
    }
  },
  watch: {
    /** Açılınca odak seçili / bugün gününe (WAI-ARIA date picker dialog). */
    menuOpen(e) {
      var t;
      if (!e) {
        this.focusDate = null;
        const i = document.activeElement;
        (!i || i === document.body || (t = this.$refs.popoverGrid) != null && t.contains(i)) && Et(this.returnFocusEl), this.returnFocusEl = null;
        return;
      }
      this.returnFocusEl = Dt(), this.$nextTick(() => requestAnimationFrame(() => this.focusRovingCell(this.$refs.popoverGrid)));
    },
    modelValue() {
      const e = ut(this.modelValue);
      e && (this.viewYear = e.getFullYear(), this.viewMonth = e.getMonth());
    }
  },
  methods: {
    isQuickDateDisabled(e) {
      if (!e) return !0;
      const t = ae(e);
      return !!(this.minYmd && t < this.minYmd);
    },
    cellLabel(e) {
      return e.date.toLocaleDateString(this.locale, { day: "numeric", month: "long", year: "numeric", weekday: "long" });
    },
    focusRovingCell(e) {
      var t, i, n;
      (n = (i = (t = e == null ? void 0 : e.querySelector) == null ? void 0 : t.call(e, `[data-key="${this.rovingKey}"]`)) == null ? void 0 : i.focus) == null || n.call(i);
    },
    /** ← → ±1 gün, ↑ ↓ ±1 hafta, Home/End hafta başı/sonu, PageUp/PageDown ±1 ay. */
    onGridKeydown(e) {
      const t = e.currentTarget, i = this.calendarCells.find((u) => u.key === this.rovingKey);
      if (!i) return;
      const n = new Date(i.date), s = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1, r = (n.getDay() - this.resolvedWeekStart + 7) % 7, a = {
        // Sağdan sola yazımda ← ileri, → geri gider (görsel sıra).
        ArrowRight: () => n.setDate(n.getDate() + s),
        ArrowLeft: () => n.setDate(n.getDate() - s),
        ArrowDown: () => n.setDate(n.getDate() + 7),
        ArrowUp: () => n.setDate(n.getDate() - 7),
        Home: () => n.setDate(n.getDate() - r),
        End: () => n.setDate(n.getDate() + (6 - r)),
        PageDown: () => n.setMonth(n.getMonth() + 1),
        PageUp: () => n.setMonth(n.getMonth() - 1)
      };
      a[e.key] && (e.preventDefault(), a[e.key](), this.focusDate = n, this.viewYear = n.getFullYear(), this.viewMonth = n.getMonth(), this.$nextTick(() => this.focusRovingCell(t)));
    },
    shiftMonth(e) {
      const t = new Date(this.viewYear, this.viewMonth + e, 1);
      this.viewYear = t.getFullYear(), this.viewMonth = t.getMonth();
    },
    pick(e, t) {
      if (!e.date || e.disabled) return;
      const i = ae(e.date);
      this.notifyFormDirty(), this.$emit("update:modelValue", i), this.$emit("change", i), typeof t == "function" ? t() : this.menuOpen = !1;
    },
    pickQuick(e, t) {
      const i = new Date(this.referenceTodayDate);
      if (e === "yesterday" ? i.setDate(i.getDate() - 1) : e === "tomorrow" && i.setDate(i.getDate() + 1), this.isQuickDateDisabled(i)) return;
      const n = ae(i);
      this.viewYear = i.getFullYear(), this.viewMonth = i.getMonth(), this.notifyFormDirty(), this.$emit("update:modelValue", n), this.$emit("change", n), typeof t == "function" ? t() : this.menuOpen = !1;
    },
    dayVariant(e) {
      return e.sel ? "solid" : "ghost";
    },
    dayColor(e) {
      return e.sel || e.today && !e.sel ? "primary" : "secondary";
    }
  }
}, Po = {
  key: 0,
  class: "ui-datepicker-panel w-full min-w-[17rem]"
}, No = { class: "mb-3 flex items-center justify-between gap-2" }, Vo = {
  class: "text-sm font-medium tabular-nums text-foreground",
  "aria-live": "polite"
}, $o = { class: "ui-datepicker-weekdays mb-2" }, Go = ["title"], Ho = ["aria-label"], jo = {
  key: 0,
  class: "ui-datepicker-quick"
}, Ko = { class: "ui-datepicker-panel w-full min-w-[17rem] p-3" }, Wo = { class: "mb-3 flex items-center justify-between gap-2" }, Uo = {
  class: "text-sm font-medium tabular-nums text-foreground",
  "aria-live": "polite"
}, qo = { class: "ui-datepicker-weekdays mb-2" }, Yo = ["title"], Zo = ["aria-label"], Qo = {
  key: 0,
  class: "ui-datepicker-quick"
};
function Xo(e, t, i, n, s, r) {
  const a = C("ui-button"), u = C("ui-popover");
  return l(), d("div", {
    class: _([
      "ui-datepicker",
      i.embedded ? "ui-datepicker--embedded" : "",
      !i.embedded && i.block ? "ui-datepicker--block w-full" : "",
      !i.embedded && !i.block ? "w-auto shrink-0" : "",
      i.disabled ? "pointer-events-none opacity-50" : "",
      e.$attrs.class
    ])
  }, [
    i.embedded ? (l(), d("div", Po, [
      b("div", No, [
        x(a, {
          variant: "ghost",
          color: "primary",
          cubed: "",
          "prefix-icon": "chevron-left",
          class: "ui-icon--dir",
          "aria-label": r.resolvedPrevMonthLabel,
          onClick: t[0] || (t[0] = V((o) => r.shiftMonth(-1), ["stop"]))
        }, null, 8, ["aria-label"]),
        b("span", Vo, k(r.monthTitle), 1),
        x(a, {
          variant: "ghost",
          color: "primary",
          cubed: "",
          "prefix-icon": "chevron-right",
          class: "ui-icon--dir",
          "aria-label": r.resolvedNextMonthLabel,
          onClick: t[1] || (t[1] = V((o) => r.shiftMonth(1), ["stop"]))
        }, null, 8, ["aria-label"])
      ]),
      b("div", $o, [
        (l(!0), d(O, null, H(r.weekdayLabels, (o) => (l(), d("span", {
          key: o.key,
          title: o.long
        }, k(o.short), 9, Go))), 128))
      ]),
      b("div", {
        class: "ui-datepicker-grid",
        role: "group",
        "aria-label": r.monthTitle,
        onKeydown: t[2] || (t[2] = (...o) => r.onGridKeydown && r.onGridKeydown(...o))
      }, [
        (l(!0), d(O, null, H(r.calendarCells, (o) => (l(), I(a, {
          key: o.key,
          variant: r.dayVariant(o),
          color: r.dayColor(o),
          size: "sm",
          cubed: "",
          disabled: o.disabled,
          "data-key": o.key,
          tabindex: o.key === r.rovingKey ? 0 : -1,
          "aria-label": r.cellLabel(o),
          "aria-pressed": o.sel ? "true" : "false",
          "aria-current": o.today ? "date" : void 0,
          "aria-disabled": o.disabled ? "true" : void 0,
          "data-outside": o.inMonth ? void 0 : "true",
          "data-today": o.today ? "true" : void 0,
          onClick: (c) => r.pick(o)
        }, {
          default: T(() => [
            B(k(o.d), 1)
          ]),
          _: 2
        }, 1032, ["variant", "color", "disabled", "data-key", "tabindex", "aria-label", "aria-pressed", "aria-current", "aria-disabled", "data-outside", "data-today", "onClick"]))), 128))
      ], 40, Ho),
      i.showQuick ? (l(), d("div", jo, [
        x(a, {
          type: "button",
          variant: "ghost",
          color: "secondary",
          size: "sm",
          block: "",
          disabled: r.yesterdayQuickDisabled,
          onClick: t[3] || (t[3] = (o) => r.pickQuick("yesterday"))
        }, {
          default: T(() => [
            B(k(r.resolvedYesterdayLabel), 1)
          ]),
          _: 1
        }, 8, ["disabled"]),
        x(a, {
          type: "button",
          variant: "ghost",
          color: "secondary",
          size: "sm",
          block: "",
          disabled: r.todayQuickDisabled,
          onClick: t[4] || (t[4] = (o) => r.pickQuick("today"))
        }, {
          default: T(() => [
            B(k(r.resolvedTodayLabel), 1)
          ]),
          _: 1
        }, 8, ["disabled"]),
        x(a, {
          type: "button",
          variant: "ghost",
          color: "secondary",
          size: "sm",
          block: "",
          disabled: r.tomorrowQuickDisabled,
          onClick: t[5] || (t[5] = (o) => r.pickQuick("tomorrow"))
        }, {
          default: T(() => [
            B(k(r.resolvedTomorrowLabel), 1)
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : h("", !0)
    ])) : (l(), I(u, {
      key: 1,
      presentation: i.presentation,
      open: s.menuOpen,
      "onUpdate:open": t[9] || (t[9] = (o) => s.menuOpen = o),
      placement: "bottom-start",
      "match-trigger-width": !e.$slots.trigger,
      disabled: i.disabled
    }, {
      trigger: T(({ open: o, toggle: c, close: m }) => [
        y(e.$slots, "trigger", {
          open: o,
          toggle: c,
          close: m
        }, () => [
          x(a, {
            type: "button",
            id: r.resolvedId,
            variant: "solid",
            color: "input",
            block: i.block,
            "text-align": "left",
            "prefix-icon": "calendar",
            disabled: i.disabled,
            "aria-expanded": o ? "true" : "false",
            "aria-haspopup": "dialog",
            onClick: c
          }, {
            default: T(() => [
              b("span", {
                class: _([
                  "min-w-0 flex-1 truncate",
                  r.selectedDate ? "text-foreground" : "text-muted-foreground"
                ])
              }, k(r.displayText), 3)
            ]),
            _: 1
          }, 8, ["id", "block", "disabled", "aria-expanded", "onClick"])
        ])
      ]),
      content: T(({ close: o }) => [
        b("div", Ko, [
          b("div", Wo, [
            x(a, {
              variant: "ghost",
              color: "primary",
              cubed: "",
              "prefix-icon": "chevron-left",
              class: "ui-icon--dir",
              "aria-label": r.resolvedPrevMonthLabel,
              onClick: t[6] || (t[6] = V((c) => r.shiftMonth(-1), ["stop"]))
            }, null, 8, ["aria-label"]),
            b("span", Uo, k(r.monthTitle), 1),
            x(a, {
              variant: "ghost",
              color: "primary",
              cubed: "",
              "prefix-icon": "chevron-right",
              class: "ui-icon--dir",
              "aria-label": r.resolvedNextMonthLabel,
              onClick: t[7] || (t[7] = V((c) => r.shiftMonth(1), ["stop"]))
            }, null, 8, ["aria-label"])
          ]),
          b("div", qo, [
            (l(!0), d(O, null, H(r.weekdayLabels, (c) => (l(), d("span", {
              key: c.key,
              title: c.long
            }, k(c.short), 9, Yo))), 128))
          ]),
          b("div", {
            ref: "popoverGrid",
            class: "ui-datepicker-grid",
            role: "group",
            "aria-label": r.monthTitle,
            onKeydown: t[8] || (t[8] = (...c) => r.onGridKeydown && r.onGridKeydown(...c))
          }, [
            (l(!0), d(O, null, H(r.calendarCells, (c) => (l(), I(a, {
              key: c.key,
              variant: r.dayVariant(c),
              color: r.dayColor(c),
              size: "sm",
              cubed: "",
              disabled: c.disabled,
              "data-key": c.key,
              tabindex: c.key === r.rovingKey ? 0 : -1,
              "aria-label": r.cellLabel(c),
              "aria-pressed": c.sel ? "true" : "false",
              "aria-current": c.today ? "date" : void 0,
              "aria-disabled": c.disabled ? "true" : void 0,
              "data-outside": c.inMonth ? void 0 : "true",
              "data-today": c.today ? "true" : void 0,
              onClick: (m) => r.pick(c, o)
            }, {
              default: T(() => [
                B(k(c.d), 1)
              ]),
              _: 2
            }, 1032, ["variant", "color", "disabled", "data-key", "tabindex", "aria-label", "aria-pressed", "aria-current", "aria-disabled", "data-outside", "data-today", "onClick"]))), 128))
          ], 40, Zo),
          i.showQuick ? (l(), d("div", Qo, [
            x(a, {
              type: "button",
              variant: "ghost",
              color: "secondary",
              size: "sm",
              block: "",
              disabled: r.yesterdayQuickDisabled,
              onClick: (c) => r.pickQuick("yesterday", o)
            }, {
              default: T(() => [
                B(k(r.resolvedYesterdayLabel), 1)
              ]),
              _: 1
            }, 8, ["disabled", "onClick"]),
            x(a, {
              type: "button",
              variant: "ghost",
              color: "secondary",
              size: "sm",
              block: "",
              disabled: r.todayQuickDisabled,
              onClick: (c) => r.pickQuick("today", o)
            }, {
              default: T(() => [
                B(k(r.resolvedTodayLabel), 1)
              ]),
              _: 1
            }, 8, ["disabled", "onClick"]),
            x(a, {
              type: "button",
              variant: "ghost",
              color: "secondary",
              size: "sm",
              block: "",
              disabled: r.tomorrowQuickDisabled,
              onClick: (c) => r.pickQuick("tomorrow", o)
            }, {
              default: T(() => [
                B(k(r.resolvedTomorrowLabel), 1)
              ]),
              _: 1
            }, 8, ["disabled", "onClick"])
          ])) : h("", !0)
        ])
      ]),
      _: 3
    }, 8, ["presentation", "open", "match-trigger-width", "disabled"]))
  ], 2);
}
const _h = /* @__PURE__ */ F(Bo, [["render", Xo]]), fr = Symbol("ui-form-field"), Mt = {
  inject: {
    uiFormField: { from: fr, default: null }
  },
  created() {
    this.uiFormField && this.uiFormField.ownerUid == null && (this.uiFormField.ownerUid = this.$.uid);
  },
  beforeUnmount() {
    this.uiFormField && this.uiFormField.ownerUid === this.$.uid && (this.uiFormField.ownerUid = null);
  },
  computed: {
    ownsFormField() {
      return !!this.uiFormField && this.uiFormField.ownerUid === this.$.uid;
    },
    formFieldId() {
      return this.ownsFormField && this.uiFormField.id || void 0;
    },
    formFieldInvalid() {
      return this.ownsFormField && this.uiFormField.invalid ? "true" : void 0;
    }
  },
  methods: {
    /** Dışarıdan verilen `aria-describedby` ile satırın açıklama/hata id'lerini birleştirir. */
    formFieldDescribedBy(e) {
      const t = [e, this.ownsFormField ? this.uiFormField.describedBy : void 0].filter(Boolean).join(" ").split(/\s+/).filter(Boolean);
      return t.length ? [...new Set(t)].join(" ") : void 0;
    }
  }
}, Jo = Symbol.for("fewui.form-errors");
function qe(e) {
  return Array.isArray(e) ? e.map((t) => t == null ? "" : String(t).trim()).filter(Boolean).join(" ") : e == null ? "" : String(e).trim();
}
function Th() {
  const e = Be({
    /** `{ [field]: mesaj | mesaj[] }` */
    errors: {},
    /** Ekranda `field` ile bağlı satır sayısı. */
    mounted: {},
    set(t) {
      for (const i of Object.keys(e.errors)) delete e.errors[i];
      if (!(!t || typeof t != "object"))
        for (const [i, n] of Object.entries(t))
          i && qe(n) && (e.errors[i] = n);
    },
    clear() {
      e.set(null);
    },
    clearField(t) {
      t in e.errors && delete e.errors[t];
    },
    registerField(t) {
      t && (e.mounted[t] = (e.mounted[t] || 0) + 1);
    },
    unregisterField(t) {
      !t || !e.mounted[t] || (e.mounted[t] <= 1 ? delete e.mounted[t] : e.mounted[t] -= 1);
    },
    has(t) {
      return !!qe(e.errors[t]);
    },
    get fields() {
      return Object.keys(e.errors);
    },
    get firstField() {
      return Object.keys(e.errors)[0] ?? null;
    },
    /** Görünür bir satıra bağlanamayan mesajlar (başka adımda ya da formda karşılığı yok). */
    get unmapped() {
      const t = [];
      for (const [i, n] of Object.entries(e.errors)) {
        if (e.mounted[i]) continue;
        const s = qe(n);
        s && !t.includes(s) && t.push(s);
      }
      return t;
    },
    get hasErrors() {
      return Object.keys(e.errors).length > 0;
    }
  });
  return e;
}
const el = ne("ui-form-control"), tl = ["vertical", "horizontal"], il = ["default", "card", "inset"], rl = {
  name: "FormRow",
  inheritAttrs: !1,
  props: {
    label: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    /**
     * `vertical`: etiket üstte, kontrol altta, açıklama kontrolün altında.
     * `horizontal`: etiket + açıklama solda, kontrol sağda (Preferences).
     */
    direction: {
      type: String,
      default: "vertical",
      validator: (e) => tl.includes(e)
    },
    /**
     * `direction="horizontal"` iken dar viewport’ta dikey yığılır
     * (`max-width: 1023px` — segment `icon-only="mobile"` ile aynı kırılım).
     */
    stackOnMobile: {
      type: Boolean,
      default: !1
    },
    /**
     * `default`: mevcut `direction` düzeni.
     * `card`: kenarlıklı, yuvarlatılmış yüzey; küçük ekranda dikey, `sm+` yatay `space-between`.
     * `inset`: `ui-list-group` kartının satırı (iOS form) — etiket solda, kutusuz kontrol sağda;
     *   etiketsiz satır tam genişlik (`primary` ise büyük ana alan). Açıklama / hata satırın altında.
     */
    variant: {
      type: String,
      default: "default",
      validator: (e) => il.includes(e)
    },
    /** Dışarıdan sabit id vermek için (ör. test); verilmezse otomatik üretilir. */
    id: {
      type: String,
      default: void 0
    },
    /**
     * Alan hatası (WCAG 3.3.1). Verilince kontrolün altında gösterilir; kontrol `aria-invalid`
     * ve `aria-describedby` ile otomatik bağlanır (FormRow içindeki ilk fewui kontrolü).
     */
    error: {
      type: String,
      default: ""
    },
    /**
     * Alan adı. Üstteki form hata bağlamında (`UI_FORM_ERRORS_KEY`) bu ada bir mesaj varsa
     * `error` verilmiş gibi gösterilir; kullanıcı satırdaki kontrolü değiştirince mesaj silinir.
     * Birden çok ad boşlukla ayrılır (`"startDate endDate"`).
     */
    field: {
      type: String,
      default: ""
    },
    /** Dialog oluşturma formlarında ana alan — açılışta odak hedefi (kontrol boyutunu değiştirmez) */
    primary: {
      type: Boolean,
      default: !1
    }
  },
  data() {
    const e = el(), t = e.slice(16);
    return {
      fallbackId: e,
      fallbackDescId: `ui-form-desc-${t}`,
      fallbackErrorId: `ui-form-error-${t}`,
      /** İçerideki kontrolün okuduğu bağlam — id, açıklama/hata bağlantısı, geçersizlik. */
      fieldContext: Be({ id: "", describedBy: void 0, invalid: !1, ownerUid: null })
    };
  },
  inject: {
    uiFormErrors: { from: Jo, default: null },
    uiFormDirtyParent: { from: Ze, default: null }
  },
  provide() {
    return {
      [fr]: this.fieldContext,
      // Kontrol değişince: satırın bağlam hatası silinir, bildirim üst kaba (dialog) iletilir.
      [Ze]: () => this.onControlEdited()
    };
  },
  created() {
    this.registerFields(this.fieldNames);
  },
  beforeUnmount() {
    this.unregisterFields(this.fieldNames);
  },
  watch: {
    fieldNames(e, t) {
      this.unregisterFields(t), this.registerFields(e);
    },
    controlId: { immediate: !0, handler(e) {
      this.fieldContext.id = e;
    } },
    describedBy: { immediate: !0, handler(e) {
      this.fieldContext.describedBy = e;
    } },
    invalid: { immediate: !0, handler(e) {
      this.fieldContext.invalid = e;
    } }
  },
  computed: {
    controlId() {
      return this.id != null && this.id !== "" ? this.id : this.fallbackId;
    },
    descriptionId() {
      return this.description ? this.fallbackDescId : void 0;
    },
    fieldNames() {
      return String(this.field || "").split(/\s+/).filter(Boolean);
    },
    /** Bağlamdaki (sunucudan gelen) alan mesajı. */
    contextError() {
      var t;
      const e = (t = this.uiFormErrors) == null ? void 0 : t.errors;
      if (!e || !this.fieldNames.length) return "";
      for (const i of this.fieldNames) {
        const n = qe(e[i]);
        if (n) return n;
      }
      return "";
    },
    resolvedError() {
      return this.error || this.contextError;
    },
    invalid() {
      return !!this.resolvedError;
    },
    errorId() {
      return this.invalid ? this.fallbackErrorId : void 0;
    },
    /** Kontrolün `aria-describedby` değeri: açıklama + hata. */
    describedBy() {
      return [this.descriptionId, this.errorId].filter(Boolean).join(" ") || void 0;
    },
    /** Yatay / Preferences: açıklama etiketle solda. */
    descriptionWithLabel() {
      return this.direction === "horizontal";
    },
    hasTextBlock() {
      return !!(this.label || this.$slots.action || this.description && this.descriptionWithLabel);
    },
    rootLayoutClass() {
      const e = this.stackOnMobile && this.direction === "horizontal" ? "ui-form-row--stack-mobile" : "";
      return this.variant === "inset" ? "ui-form-row--inset" : this.variant === "card" ? [this.direction === "vertical" ? "ui-form-row--card ui-form-row--card-vertical" : "ui-form-row--card ui-form-row--card-horizontal", e].filter(Boolean).join(" ") : [this.direction === "horizontal" ? "ui-form-row--horizontal" : "ui-form-row--vertical", e].filter(Boolean).join(" ");
    },
    labelLineClass() {
      const e = "ui-form-row-label-line";
      return !this.label && this.$slots.action ? `${e} ui-form-row-label-line--action-only` : e;
    }
  },
  methods: {
    registerFields(e) {
      var i;
      const t = (i = this.uiFormErrors) == null ? void 0 : i.registerField;
      typeof t == "function" && e.forEach((n) => t(n));
    },
    unregisterFields(e) {
      var i;
      const t = (i = this.uiFormErrors) == null ? void 0 : i.unregisterField;
      typeof t == "function" && e.forEach((n) => t(n));
    },
    onControlEdited() {
      const e = this.uiFormErrors;
      if (e != null && e.errors)
        for (const t of this.fieldNames)
          typeof e.clearField == "function" ? e.clearField(t) : t in e.errors && delete e.errors[t];
      typeof this.uiFormDirtyParent == "function" && this.uiFormDirtyParent();
    }
  }
}, nl = ["data-primary-field"], sl = {
  key: 0,
  class: "ui-form-row-text"
}, al = ["for"], ol = {
  key: 1,
  class: "ui-form-row-action shrink-0"
}, ll = ["id"], ul = { class: "ui-form-row-control" }, dl = ["id"], cl = ["id"];
function hl(e, t, i, n, s, r) {
  const a = C("ui-icon");
  return l(), d("div", E({
    class: ["ui-form-row", r.rootLayoutClass],
    "data-primary-field": i.primary ? "" : void 0
  }, e.$attrs), [
    r.hasTextBlock ? (l(), d("div", sl, [
      i.label || e.$slots.action ? (l(), d("div", {
        key: 0,
        class: _(r.labelLineClass)
      }, [
        i.label ? (l(), d("label", {
          key: 0,
          class: "ui-form-label min-w-0",
          for: r.controlId
        }, k(i.label), 9, al)) : h("", !0),
        e.$slots.action ? (l(), d("div", ol, [
          y(e.$slots, "action")
        ])) : h("", !0)
      ], 2)) : h("", !0),
      i.description && r.descriptionWithLabel ? (l(), d("p", {
        key: 1,
        id: r.descriptionId,
        class: "ui-form-row-description ui-text-default"
      }, k(i.description), 9, ll)) : h("", !0)
    ])) : h("", !0),
    b("div", ul, [
      y(e.$slots, "default", {
        controlId: r.controlId,
        descriptionId: r.describedBy,
        invalid: r.invalid
      }),
      i.description && !r.descriptionWithLabel ? (l(), d("p", {
        key: 0,
        id: r.descriptionId,
        class: "ui-form-row-description ui-text-default"
      }, k(i.description), 9, dl)) : h("", !0),
      r.invalid ? (l(), d("p", {
        key: 1,
        id: r.errorId,
        class: "ui-form-row-error"
      }, [
        x(a, {
          name: "circle-exclamation",
          size: "xs",
          class: "ui-form-row-error-icon",
          "aria-hidden": "true"
        }),
        b("span", null, k(r.resolvedError), 1)
      ], 8, cl)) : h("", !0)
    ])
  ], 16, nl);
}
const Ch = /* @__PURE__ */ F(rl, [["render", hl]]), Ai = {
  solid: "fa-solid",
  regular: "fa-regular",
  brands: "fa-brands",
  light: "fa-light",
  duotone: "fa-duotone",
  thin: "fa-thin"
}, fl = ji, ml = {
  xs: "text-xs leading-none",
  sm: "text-sm leading-none",
  md: "text-base leading-none",
  lg: "text-lg leading-none",
  xl: "text-2xl leading-none"
}, pl = {
  name: "Icon",
  mixins: [Z],
  inheritAttrs: !1,
  props: {
    /** Font Awesome icon name without the `fa-` prefix (e.g. `house`). */
    name: {
      type: String,
      required: !0
    },
    /** Font Awesome ağırlığı (`fa-light`, `fa-solid`, …). */
    type: oe,
    /** Visual size (maps to Tailwind `text-*`). */
    size: {
      type: String,
      default: "md",
      validator: (e) => fl.includes(e)
    },
    /**
     * true: `aria-label` i18n `ui.icon.accessible` ile, `role="img"`.
     * false: dekoratif — `aria-hidden="true"`.
     */
    showAccessibleName: {
      type: Boolean,
      default: !1
    }
  },
  computed: {
    ...Pe("type"),
    faWeightClass() {
      return Ai[this.resolvedIconType] || Ai.light;
    },
    iconClass() {
      return M(
        "ui-icon fa not-italic inline-flex shrink-0 items-center justify-center leading-none",
        this.faWeightClass,
        this.name ? `fa-${this.name}` : "",
        ml[this.size],
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    },
    accessibleLabel() {
      return this.showAccessibleName ? typeof this.$t == "function" ? this.$t("ui.icon.accessible", { name: this.name }) : this.name : null;
    },
    rootAttrs() {
      const e = { ...this.passthroughAttrs };
      return this.showAccessibleName ? (e.role = "img", (e["aria-label"] == null || e["aria-label"] === "") && (e["aria-label"] = this.accessibleLabel), e["aria-hidden"] = !1) : e["aria-hidden"] = !0, e;
    }
  }
};
function gl(e, t, i, n, s, r) {
  return l(), d("i", E({ class: r.iconClass }, r.rootAttrs), null, 16);
}
const Ih = /* @__PURE__ */ F(pl, [["render", gl]]), bl = ["primary", "secondary", "success", "warning", "info", "danger"], yl = ["soft", "solid"], vl = ["sm", "md", "lg"], kl = ["rounded", "circle"], Sl = {
  sm: "sm",
  md: "md",
  lg: "lg"
}, xl = {
  name: "IconTile",
  mixins: [Z],
  inheritAttrs: !1,
  props: {
    icon: {
      type: String,
      required: !0
    },
    iconType: oe,
    /** `primary | secondary | success | warning | info | danger`; boş → nötr */
    color: {
      type: String,
      default: "",
      validator: (e) => !e || bl.includes(e)
    },
    /** `soft`: tonun açık zemini + ton rengi ikon · `solid`: dolu ton + ön plan rengi */
    variant: {
      type: String,
      default: "soft",
      validator: (e) => yl.includes(e)
    },
    /** Geçerli hex (#RGB / #RRGGBB); verilirse `color` yerine kullanılır */
    hex: {
      type: String,
      default: ""
    },
    /** sm 28px · md 40px · lg 44px */
    size: {
      type: String,
      default: "md",
      validator: (e) => vl.includes(e)
    },
    shape: {
      type: String,
      default: "rounded",
      validator: (e) => kl.includes(e)
    }
  },
  computed: {
    ...Pe(),
    normalizedHex() {
      return Ji(this.hex);
    },
    iconSize() {
      return Sl[this.size] || "md";
    },
    rootClass() {
      const e = this.normalizedHex ? "hex" : this.color || "muted";
      return M(
        "ui-icon-tile",
        `ui-icon-tile--${this.size}`,
        `ui-icon-tile--${this.shape}`,
        `ui-icon-tile--${this.variant}`,
        `ui-icon-tile--${e}`,
        this.$attrs.class
      );
    },
    hexStyle() {
      if (this.normalizedHex)
        return this.variant === "solid" ? {
          "--ui-icon-tile-bg": this.normalizedHex,
          "--ui-icon-tile-fg": er(this.normalizedHex)
        } : {
          "--ui-icon-tile-bg": `color-mix(in oklab, ${this.normalizedHex} 14%, transparent)`,
          "--ui-icon-tile-fg": this.normalizedHex
        };
    },
    passthroughAttrs() {
      const { class: e, style: t, ...i } = this.$attrs;
      return i;
    }
  }
};
function wl(e, t, i, n, s, r) {
  const a = C("ui-icon");
  return l(), d("span", E({
    class: r.rootClass,
    style: [e.$attrs.style, r.hexStyle],
    "aria-hidden": "true"
  }, r.passthroughAttrs), [
    x(a, {
      name: i.icon,
      type: e.resolvedIconType,
      size: r.iconSize
    }, null, 8, ["name", "type", "size"])
  ], 16);
}
const Ah = /* @__PURE__ */ F(xl, [["render", wl]]), _l = ce, Tl = ["default", "plain"], Cl = {
  name: "Input",
  mixins: [Z, Mt, ke],
  inheritAttrs: !1,
  props: {
    /** `default` dolgulu kabuk; `plain` border/fill yok (inline düzenleme). */
    variant: {
      type: String,
      default: "default",
      validator: (e) => Tl.includes(e)
    },
    /** `sm` 32px, `md` 36px (varsayılan), `lg` 44px — select / segment ile hizalı */
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || _l.includes(e)
    },
    /** `v-model` */
    modelValue: {
      type: [String, Number],
      default: ""
    },
    /** Tek satır için native `type`. */
    type: {
      type: String,
      default: "text"
    },
    /** `<textarea>` kullan. */
    multiline: {
      type: Boolean,
      default: !1
    },
    rows: {
      type: Number,
      default: 3
    },
    prefixIcon: {
      type: String,
      default: null
    },
    suffixIcon: {
      type: String,
      default: null
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    placeholder: {
      type: String,
      default: ""
    },
    name: {
      type: String,
      default: void 0
    },
    id: {
      type: String,
      default: void 0
    },
    autocomplete: {
      type: String,
      default: void 0
    },
    maxlength: {
      type: [Number, String],
      default: void 0
    }
  },
  emits: ["update:modelValue", "input", "change", "focus", "blur"],
  setup() {
    return { fallbackId: _t() };
  },
  computed: {
    /**
     * Form satırındaki tüm kontroller aynı yükseklikte kalır; `ui-form-row primary`
     * yalnızca odak hedefidir, boyutu büyütmez. Büyük alan gerekiyorsa `size="lg"` verilir.
     */
    resolvedSize() {
      return he(this.uiDefaults, this.size, { key: "controlSize", defaultSize: "md" });
    },
    rootClass() {
      return M(
        "ui-input",
        this.variant === "plain" && "ui-input--plain",
        this.multiline && "ui-input--multiline",
        this.resolvedSize !== "md" && `ui-input--${this.resolvedSize}`,
        this.isDisabled && "pointer-events-none opacity-50"
      );
    },
    isDisabled() {
      return this.disabled;
    },
    resolvedId() {
      return this.id != null && this.id !== "" ? this.id : this.formFieldId || this.fallbackId;
    },
    resolvedDescribedBy() {
      return this.formFieldDescribedBy(this.$attrs["aria-describedby"]);
    },
    resolvedInvalid() {
      return this.$attrs["aria-invalid"] ?? this.formFieldInvalid;
    },
    passthroughAttrs() {
      return At(this.$attrs, [
        "aria-describedby",
        "aria-invalid",
        "class",
        "style",
        "type",
        "value",
        "id",
        "rows",
        "disabled",
        "readonly",
        "placeholder",
        "name",
        "autocomplete",
        "maxlength"
      ]);
    }
  },
  methods: {
    onInput(e) {
      this.notifyFormDirty(), this.$emit("update:modelValue", e.target.value), this.$emit("input", e);
    },
    focus() {
      var e, t;
      (t = (e = this.$refs.field) == null ? void 0 : e.focus) == null || t.call(e);
    }
  }
}, Il = {
  key: 0,
  class: "ui-text-default flex shrink-0 items-center"
}, Al = {
  key: 1,
  class: "inline-flex shrink-0 items-center text-muted-foreground",
  "aria-hidden": "true"
}, Ll = ["id", "value", "rows", "disabled", "readonly", "placeholder", "name", "autocomplete", "maxlength", "aria-describedby", "aria-invalid"], Fl = ["id", "type", "value", "disabled", "readonly", "placeholder", "name", "autocomplete", "maxlength", "aria-describedby", "aria-invalid", "enterkeyhint"], Dl = {
  key: 4,
  class: "inline-flex shrink-0 items-center text-muted-foreground",
  "aria-hidden": "true"
}, El = {
  key: 5,
  class: "ui-text-default flex shrink-0 items-center"
};
function zl(e, t, i, n, s, r) {
  const a = C("ui-icon");
  return l(), d("div", {
    class: _([r.rootClass, e.$attrs.class])
  }, [
    e.$slots.prepend ? (l(), d("div", Il, [
      y(e.$slots, "prepend")
    ])) : h("", !0),
    i.prefixIcon ? (l(), d("span", Al, [
      x(a, {
        name: i.prefixIcon,
        size: "xs"
      }, null, 8, ["name"])
    ])) : h("", !0),
    i.multiline ? (l(), d("textarea", E({
      key: 2,
      id: r.resolvedId,
      ref: "field",
      class: "ui-input-field ui-input-field--textarea",
      value: i.modelValue,
      rows: i.rows,
      disabled: i.disabled,
      readonly: i.readonly,
      placeholder: i.placeholder,
      name: i.name,
      autocomplete: i.autocomplete,
      maxlength: i.maxlength,
      "aria-describedby": r.resolvedDescribedBy,
      "aria-invalid": r.resolvedInvalid
    }, r.passthroughAttrs, {
      onInput: t[0] || (t[0] = (...u) => r.onInput && r.onInput(...u)),
      onChange: t[1] || (t[1] = (u) => e.$emit("change", u)),
      onFocus: t[2] || (t[2] = (u) => e.$emit("focus", u)),
      onBlur: t[3] || (t[3] = (u) => e.$emit("blur", u))
    }), null, 16, Ll)) : (l(), d("input", E({
      key: 3,
      id: r.resolvedId,
      ref: "field",
      class: "ui-input-field ui-input-field--single",
      type: i.type,
      value: i.modelValue,
      disabled: i.disabled,
      readonly: i.readonly,
      placeholder: i.placeholder,
      name: i.name,
      autocomplete: i.autocomplete,
      maxlength: i.maxlength,
      "aria-describedby": r.resolvedDescribedBy,
      "aria-invalid": r.resolvedInvalid,
      enterkeyhint: i.type === "search" ? "search" : void 0
    }, r.passthroughAttrs, {
      onInput: t[4] || (t[4] = (...u) => r.onInput && r.onInput(...u)),
      onChange: t[5] || (t[5] = (u) => e.$emit("change", u)),
      onFocus: t[6] || (t[6] = (u) => e.$emit("focus", u)),
      onBlur: t[7] || (t[7] = (u) => e.$emit("blur", u))
    }), null, 16, Fl)),
    i.suffixIcon ? (l(), d("span", Dl, [
      x(a, {
        name: i.suffixIcon,
        size: "xs"
      }, null, 8, ["name"])
    ])) : h("", !0),
    e.$slots.append ? (l(), d("div", El, [
      y(e.$slots, "append")
    ])) : h("", !0)
  ], 2);
}
const Lh = /* @__PURE__ */ F(Cl, [["render", zl]]), Ol = ["ul", "ol", "div"], Ml = ["plain", "bordered", "divided"], Rl = ["compact", "normal", "relaxed"], Bl = {
  name: "List",
  inheritAttrs: !1,
  props: {
    /** Anlamsal etiket: `ul` | `ol` | `div` (rol `list` kalır). */
    tag: {
      type: String,
      default: "ul",
      validator: (e) => Ol.includes(e)
    },
    /**
     * `plain`: dikey gap’li liste.
     * `bordered`: kenarlıklı, satır ayırıcılı grup.
     * `divided`: dış çerçeve yok; yalnızca satır ayırıcı (şarkı sırası vb.).
     */
    variant: {
      type: String,
      default: "plain",
      validator: (e) => Ml.includes(e)
    },
    /**
     * Öğeler arası dikey boşluk.
     * `plain`: gap. `divided` / `bordered`: satır içi dikey padding.
     */
    density: {
      type: String,
      default: "normal",
      validator: (e) => Rl.includes(e)
    }
  },
  computed: {
    listClass() {
      const e = this.density === "compact" ? "ui-list--compact" : this.density === "relaxed" ? "ui-list--relaxed" : "";
      if (this.variant === "bordered")
        return M("ui-list", "ui-list--bordered", e, this.$attrs.class);
      if (this.variant === "divided")
        return M("ui-list", "ui-list--divided", e, this.$attrs.class);
      const t = this.density === "compact" ? "gap-3" : this.density === "relaxed" ? "gap-5" : "gap-4";
      return M("ui-list", t, this.$attrs.class);
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  }
};
function Pl(e, t, i, n, s, r) {
  return l(), I(ye(i.tag), E({
    class: r.listClass,
    role: "list"
  }, r.passthroughAttrs), {
    default: T(() => [
      y(e.$slots, "default")
    ]),
    _: 3
  }, 16, ["class"]);
}
const Fh = /* @__PURE__ */ F(Bl, [["render", Pl]]), Nl = ["start", "center"], Vl = ["li", "div"], $l = ce, Gl = ["danger", "primary"], Hl = ["chevron", "external", "copy", "none"], jl = {
  sm: "sm",
  md: "sm",
  lg: "md"
}, Kl = {
  name: "ListItem",
  mixins: [Z],
  props: {
    /** Dolu daire içinde `ui-icon` (ör. `check`) — serbest içerik düzeni. */
    prefixIcon: {
      type: String,
      default: null
    },
    prefixIconType: oe,
    /** Prefiks / trailing ile dikey hizalama (`center` medya satırları için). */
    align: {
      type: String,
      default: "start",
      validator: (e) => Nl.includes(e)
    },
    /** `div`: `role="list"` taşıyan `div` içinde (ör. kart içi ayar listesi) */
    tag: {
      type: String,
      default: "li",
      validator: (e) => Vl.includes(e)
    },
    title: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    /** Sağdaki kısa durum metni (chevron'un solunda) */
    value: {
      type: String,
      default: ""
    },
    /**
     * Değerin önündeki ikon — değerin türünü bir bakışta anlatır (cihaz, işletim sistemi, tarayıcı, kaynak).
     * Marka ikonları için `value-icon-type="brands"`.
     */
    valueIcon: {
      type: String,
      default: ""
    },
    valueIconType: oe,
    /**
     * Değerin önünde renk noktası (CSS rengi) — renk seçimi satırı ("Renk ●").
     * `value-icon` / `value-swatch` tek başına da değer sayılır (metinsiz gösterilir).
     */
    valueSwatch: {
      type: String,
      default: ""
    },
    /** Değerin önünde küçük görsel önizlemesi (URL) — görsel seçimi satırı; tek başına da değer sayılır. */
    valueImage: {
      type: String,
      default: ""
    },
    /** Değer boşken sağda soluk gösterilen metin (ör. "Masa seçin"); chevron korunur. */
    placeholder: {
      type: String,
      default: ""
    },
    /** Satır başı ikon karosu (`ui-icon-tile`) */
    icon: {
      type: String,
      default: ""
    },
    iconType: oe,
    /** İkon karosu tonu (`ui-icon-tile` `color`) */
    iconColor: {
      type: String,
      default: ""
    },
    /** İkon karosu hex rengi (`ui-icon-tile` `hex`) — kategori / marka rengi */
    iconHex: {
      type: String,
      default: ""
    },
    /** `soft` | `solid` — hex verildiğinde varsayılan `solid` */
    iconVariant: {
      type: String,
      default: ""
    },
    /** `danger`: başlık tehlike tonunda (ör. hesabı sil) · `primary`: ekleme satırı (ör. "Tarih ekle") */
    color: {
      type: String,
      default: "",
      validator: (e) => !e || Gl.includes(e)
    },
    /** sm / md: 14px başlık · lg: 16px başlık */
    size: {
      type: String,
      default: "md",
      validator: (e) => $l.includes(e)
    },
    /** `vue-router` hedefi — satır bağlantı olur */
    to: {
      type: [String, Object],
      default: void 0
    },
    /** Satır düğme olur ve `click` yayar */
    interactive: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    /** Tıklanabilir satırda sağ gösterge: `chevron` | `external` | `copy` (değeri kopyalar) | `none` */
    trailingIcon: {
      type: String,
      default: "chevron",
      validator: (e) => Hl.includes(e)
    },
    /**
     * Değer varken satırın sağında temizle (×) düğmesi; `clear` yayar. Chevron yerine çizilir.
     * Seçim satırlarında (masa, kategori) seçimi kaldırmak için.
     */
    clearable: {
      type: Boolean,
      default: !1
    },
    clearLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["click", "clear"],
  computed: {
    resolvedValueIconType() {
      return Me(this.uiDefaults, this.valueIconType);
    },
    resolvedPrefixIconType() {
      return Me(this.uiDefaults, this.prefixIconType);
    },
    usesRowLayout() {
      return !!(this.title || this.description || this.value || this.icon || this.$slots.title);
    },
    actionable() {
      return this.interactive || this.to != null;
    },
    actionBind() {
      return this.actionable ? {
        type: "button",
        variant: "nav",
        color: this.color === "danger" ? "danger" : "secondary",
        size: "lg",
        block: !0,
        textAlign: "left",
        wrap: !0,
        disabled: this.disabled,
        to: this.to
      } : {};
    },
    tileSize() {
      return jl[this.size] || "sm";
    },
    resolvedIconVariant() {
      return this.iconVariant || (this.iconHex ? "solid" : "soft");
    },
    showClear() {
      return this.usesRowLayout && this.clearable && this.hasValue && !this.disabled;
    },
    resolvedClearLabel() {
      return this.clearLabel || te(this, "ui.listItem.clear", "Clear");
    },
    hasValue() {
      return !!(this.value || this.valueIcon || this.valueSwatch || this.valueImage);
    },
    resolvedTrailingIcon() {
      return !this.actionable || this.$slots.trailing || this.showClear ? "" : this.trailingIcon === "external" ? "arrow-up-right-from-square" : this.trailingIcon === "copy" ? "copy" : this.trailingIcon === "chevron" ? "chevron-right" : "";
    },
    titleClass() {
      return M("ui-list-item-title", this.color ? `ui-list-item-title--${this.color}` : "");
    },
    itemClass() {
      return this.usesRowLayout ? M(
        "ui-list-item",
        "ui-list-item--row",
        `ui-list-item--${this.size}`,
        this.actionable ? "ui-list-item--actionable" : "",
        this.disabled ? "ui-list-item--disabled" : "",
        this.showClear ? "ui-list-item--clearable" : ""
      ) : M(
        "ui-list-item",
        this.align === "center" ? "ui-list-item--center" : ""
      );
    }
  },
  methods: {
    onClick(e) {
      !this.actionable || this.disabled || this.$emit("click", e);
    },
    /** Serbest içerik düzeninde (geriye uyumlu) satır tıklaması `click` olarak iletilir. */
    onRootClick(e) {
      this.usesRowLayout || this.$emit("click", e);
    }
  }
}, Wl = {
  key: 1,
  class: "ui-list-item-prefix-slot shrink-0"
}, Ul = { class: "ui-list-item-text" }, ql = {
  key: 0,
  class: "ui-list-item-description"
}, Yl = {
  key: 2,
  class: "ui-list-item-trailing"
}, Zl = {
  key: 0,
  class: "ui-list-item-value"
}, Ql = ["src"], Xl = {
  key: 3,
  class: "ui-list-item-value-text"
}, Jl = {
  key: 1,
  class: "ui-list-item-value ui-list-item-value--placeholder"
}, eu = {
  key: 3,
  class: "ui-list-item-chevron",
  "aria-hidden": "true"
}, tu = {
  key: 0,
  class: "ui-list-item-prefix",
  "aria-hidden": "true"
}, iu = {
  key: 1,
  class: "ui-list-item-prefix-slot shrink-0"
}, ru = { class: "ui-list-item-content min-w-0 flex-1" }, nu = {
  key: 2,
  class: "ui-list-item-trailing shrink-0"
};
function su(e, t, i, n, s, r) {
  const a = C("ui-icon-tile"), u = C("ui-icon"), o = C("ui-button");
  return l(), I(ye(i.tag), {
    class: _(r.itemClass),
    role: "listitem",
    onClick: r.onRootClick
  }, {
    default: T(() => [
      r.usesRowLayout ? (l(), I(ye(r.actionable ? "ui-button" : "div"), E({ key: 0 }, r.actionBind, {
        class: r.actionable ? void 0 : "ui-list-item-row",
        onClick: r.onClick
      }), {
        default: T(() => [
          b("span", {
            class: _(r.actionable ? "ui-list-item-row" : "contents")
          }, [
            i.icon ? (l(), I(a, {
              key: 0,
              icon: i.icon,
              "icon-type": i.iconType,
              color: i.iconColor,
              hex: i.iconHex,
              variant: r.resolvedIconVariant,
              size: r.tileSize
            }, null, 8, ["icon", "icon-type", "color", "hex", "variant", "size"])) : e.$slots.prefix ? (l(), d("span", Wl, [
              y(e.$slots, "prefix")
            ])) : h("", !0),
            b("span", Ul, [
              b("span", {
                class: _(r.titleClass)
              }, [
                y(e.$slots, "title", {}, () => [
                  B(k(i.title), 1)
                ])
              ], 2),
              i.description || e.$slots.description ? (l(), d("span", ql, [
                y(e.$slots, "description", {}, () => [
                  B(k(i.description), 1)
                ])
              ])) : h("", !0),
              y(e.$slots, "default")
            ]),
            r.hasValue || i.placeholder || e.$slots.trailing ? (l(), d("span", Yl, [
              r.hasValue ? (l(), d("span", Zl, [
                i.valueImage ? (l(), d("img", {
                  key: 0,
                  src: i.valueImage,
                  alt: "",
                  class: "ui-list-item-value-image",
                  loading: "lazy"
                }, null, 8, Ql)) : h("", !0),
                i.valueSwatch ? (l(), d("span", {
                  key: 1,
                  class: "ui-list-item-value-swatch",
                  style: ve({ backgroundColor: i.valueSwatch }),
                  "aria-hidden": "true"
                }, null, 4)) : h("", !0),
                i.valueIcon ? (l(), I(u, {
                  key: 2,
                  name: i.valueIcon,
                  type: r.resolvedValueIconType,
                  size: "sm",
                  class: "ui-list-item-value-icon"
                }, null, 8, ["name", "type"])) : h("", !0),
                i.value ? (l(), d("span", Xl, k(i.value), 1)) : h("", !0)
              ])) : i.placeholder ? (l(), d("span", Jl, k(i.placeholder), 1)) : h("", !0),
              y(e.$slots, "trailing")
            ])) : h("", !0),
            r.resolvedTrailingIcon ? (l(), d("span", eu, [
              x(u, {
                name: r.resolvedTrailingIcon,
                type: "solid",
                size: "sm",
                class: _(i.trailingIcon === "chevron" ? "ui-icon--dir" : void 0)
              }, null, 8, ["name", "class"])
            ])) : h("", !0)
          ], 2)
        ]),
        _: 3
      }, 16, ["class", "onClick"])) : h("", !0),
      r.showClear ? (l(), I(o, {
        key: 1,
        type: "button",
        variant: "ghost",
        color: "secondary",
        size: "sm",
        cubed: "",
        "prefix-icon": "xmark",
        class: "ui-list-item-clear",
        "aria-label": r.resolvedClearLabel,
        onClick: t[0] || (t[0] = V((c) => e.$emit("clear"), ["stop"]))
      }, null, 8, ["aria-label"])) : h("", !0),
      r.usesRowLayout ? h("", !0) : (l(), d(O, { key: 2 }, [
        i.prefixIcon ? (l(), d("span", tu, [
          x(u, {
            name: i.prefixIcon,
            type: r.resolvedPrefixIconType,
            size: "xs",
            class: "ui-list-item-prefix-icon"
          }, null, 8, ["name", "type"])
        ])) : e.$slots.prefix ? (l(), d("span", iu, [
          y(e.$slots, "prefix")
        ])) : h("", !0),
        b("div", ru, [
          y(e.$slots, "default")
        ]),
        e.$slots.trailing ? (l(), d("div", nu, [
          y(e.$slots, "trailing")
        ])) : h("", !0)
      ], 64))
    ]),
    _: 3
  }, 8, ["class", "onClick"]);
}
const Dh = /* @__PURE__ */ F(Kl, [["render", su]]), au = {
  name: "ListGroup",
  props: {
    /** Kartın üstündeki bölüm etiketi (büyük harf, ikincil) */
    label: {
      type: String,
      default: ""
    },
    /** Kartın altındaki açıklama — satırın uzun anlatımı buraya yazılır */
    footer: {
      type: String,
      default: ""
    },
    /** Etiket yoksa listenin erişilebilir adı */
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      labelId: Kr("ui-list-group-label")
    };
  }
}, ou = ["aria-labelledby"], lu = ["id"], uu = ["aria-label"], du = {
  key: 1,
  class: "ui-list-group-footer"
};
function cu(e, t, i, n, s, r) {
  return l(), d("section", {
    class: "ui-list-group",
    "aria-labelledby": i.label ? s.labelId : void 0
  }, [
    i.label ? (l(), d("p", {
      key: 0,
      id: s.labelId,
      class: "ui-list-group-label ui-section-label"
    }, k(i.label), 9, lu)) : h("", !0),
    b("div", {
      role: "list",
      class: "ui-list-group-card",
      "aria-label": i.ariaLabel || void 0
    }, [
      y(e.$slots, "default")
    ], 8, uu),
    i.footer || e.$slots.footer ? (l(), d("p", du, [
      y(e.$slots, "footer", {}, () => [
        B(k(i.footer), 1)
      ])
    ])) : h("", !0)
  ], 8, ou);
}
const Eh = /* @__PURE__ */ F(au, [["render", cu]]), hu = ne("ui-phone-number"), fu = ce, Li = [
  { value: "+90", label: "+90" },
  { value: "+1", label: "+1" },
  { value: "+44", label: "+44" },
  { value: "+49", label: "+49" }
], mu = {
  name: "Phone",
  mixins: [Z, Mt],
  inheritAttrs: !1,
  props: {
    country: {
      type: String,
      default: "+90"
    },
    number: {
      type: String,
      default: ""
    },
    countries: {
      type: Array,
      default: () => Li
    },
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || fu.includes(e)
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    placeholder: {
      type: String,
      default: ""
    },
    numberName: {
      type: String,
      default: void 0
    },
    id: {
      type: String,
      default: void 0
    },
    autocomplete: {
      type: String,
      default: "tel-national"
    },
    numberMaxlength: {
      type: [Number, String],
      default: 15
    },
    countryAriaLabel: {
      type: String,
      default: ""
    },
    ariaDescribedby: {
      type: String,
      default: void 0
    }
  },
  emits: ["update:country", "update:number", "focus", "blur"],
  data() {
    return { fallbackId: hu() };
  },
  computed: {
    countryOptions() {
      var e;
      return (e = this.countries) != null && e.length ? this.countries : Li;
    },
    isSingleCountry() {
      return this.countryOptions.length === 1;
    },
    resolvedSize() {
      return he(this.uiDefaults, this.size, { key: "controlSize", defaultSize: "md" });
    },
    rootClass() {
      return M(
        "ui-phone",
        this.isSingleCountry && "ui-phone--single-country",
        this.resolvedSize !== "md" && `ui-phone--${this.resolvedSize}`
      );
    },
    innerCountry: {
      get() {
        return this.country;
      },
      set(e) {
        this.$emit("update:country", e);
      }
    },
    innerNumber: {
      get() {
        return this.number;
      },
      set(e) {
        this.$emit("update:number", e);
      }
    },
    resolvedNumberId() {
      return this.id != null && this.id !== "" ? this.id : this.formFieldId || this.fallbackId;
    },
    resolvedPlaceholder() {
      return this.placeholder != null && this.placeholder !== "" ? this.placeholder : typeof this.$t == "function" ? this.$t("ui.phone.placeholder") : "";
    },
    /** Görünen değer ("+90") erişilebilir adın başında — WCAG 2.5.3 Label in Name. */
    countryTriggerLabel() {
      return [this.innerCountry, this.resolvedCountryAria].filter(Boolean).join(" ");
    },
    resolvedCountryAria() {
      return this.countryAriaLabel ? this.countryAriaLabel : typeof this.$t == "function" ? this.$t("ui.phone.countryAria") : "Country code";
    },
    numberPassthrough() {
      const e = /* @__PURE__ */ new Set(["class", "style", "id"]), t = {};
      for (const [i, n] of Object.entries(this.$attrs))
        e.has(i) || (t[i] = n);
      return t;
    }
  }
}, pu = { class: "ui-phone-prepend" }, gu = {
  key: 0,
  class: "ui-phone-country-static"
};
function bu(e, t, i, n, s, r) {
  const a = C("ui-icon"), u = C("ui-select"), o = C("ui-input");
  return l(), d("div", {
    class: _(r.rootClass)
  }, [
    x(o, E({
      id: r.resolvedNumberId,
      modelValue: r.innerNumber,
      "onUpdate:modelValue": t[1] || (t[1] = (c) => r.innerNumber = c),
      type: "tel",
      inputmode: "tel",
      size: r.resolvedSize,
      disabled: i.disabled,
      readonly: i.readonly,
      placeholder: r.resolvedPlaceholder,
      name: i.numberName,
      autocomplete: i.autocomplete,
      maxlength: i.numberMaxlength,
      "aria-describedby": e.formFieldDescribedBy(i.ariaDescribedby),
      "aria-invalid": e.formFieldInvalid
    }, r.numberPassthrough, {
      onFocus: t[2] || (t[2] = (c) => e.$emit("focus", c)),
      onBlur: t[3] || (t[3] = (c) => e.$emit("blur", c))
    }), {
      prepend: T(() => [
        b("div", pu, [
          x(a, {
            name: "phone",
            size: "xs",
            class: "text-muted-foreground",
            "aria-hidden": "true"
          }),
          r.isSingleCountry ? (l(), d("span", gu, k(r.innerCountry), 1)) : (l(), I(u, {
            key: 1,
            modelValue: r.innerCountry,
            "onUpdate:modelValue": t[0] || (t[0] = (c) => r.innerCountry = c),
            variant: "inline",
            size: r.resolvedSize,
            options: r.countryOptions,
            disabled: i.disabled,
            "aria-label": r.countryTriggerLabel
          }, null, 8, ["modelValue", "size", "options", "disabled", "aria-label"]))
        ])
      ]),
      _: 1
    }, 16, ["id", "modelValue", "size", "disabled", "readonly", "placeholder", "name", "autocomplete", "maxlength", "aria-describedby", "aria-invalid"])
  ], 2);
}
const zh = /* @__PURE__ */ F(mu, [["render", bu]]), yu = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950], vu = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900], ku = 8, Su = "ui-sans-serif, system-ui, sans-serif", Fi = {
  none: "0",
  sm: "4px",
  DEFAULT: "8px",
  md: "12px",
  lg: "16px",
  xl: "24px",
  "2xl": "40px",
  "3xl": "64px"
}, xu = {
  surface: "var(--surface)",
  foreground: "var(--foreground)",
  background: "var(--background)",
  control: "var(--control)"
}, wu = {
  compact: "calc(var(--spacing, 0.25rem) * 4)",
  default: "calc(var(--spacing, 0.25rem) * 5)",
  comfortable: "calc(var(--spacing, 0.25rem) * 6)",
  spacious: "calc(var(--spacing, 0.25rem) * 8)"
}, _u = ["success", "warning", "info", "danger"], Tu = {
  colors: [
    "background",
    "foreground",
    "surface",
    "surfaceForeground",
    "control",
    "controlForeground",
    "primary",
    "primaryForeground",
    "secondary",
    "secondaryForeground",
    "muted",
    "mutedForeground",
    "accent",
    "accentForeground",
    "border",
    "ring",
    "white",
    "surfaceSubtle",
    "surfaceSunken",
    "borderSubtle"
  ],
  status: _u.flatMap((e) => [e, `${e}Foreground`]),
  chart: [
    ...vu.map((e) => `chart${e}`),
    "chart",
    "chartForeground",
    ...Array.from({ length: ku }, (e, t) => `chartSeries${t + 1}`)
  ],
  surfaces: ["surfaceStyle", "controlStyle", "inputStyle", "popoverStyle"],
  shape: ["radius", "radius4xl", "cardPadding"],
  effects: [
    "uiShadowSm",
    "uiShadowMd",
    "uiShadowSurface",
    "uiFillGradTopPrimary",
    "uiFillGradBottomPrimary",
    "uiFillGradLight",
    "uiFillGradDark",
    "uiScrollbarSize",
    "uiScrollbarTrack",
    "uiScrollbarThumb",
    "uiScrollbarThumbHover"
  ],
  scale: ["base"]
};
new Set(Object.values(Tu).flat());
const Cu = {
  "--font-heading": "var(--font-sans)",
  "--radius-sm": "calc(var(--radius) - 4px)",
  "--radius-md": "calc(var(--radius) - 2px)",
  "--radius-3xl": "var(--radius)",
  /**
   * Kontrol köşesi — yükseklik yarısını geçmez (`--radius` büyükse kontrol hap olur,
   * değer gerçek görünen köşeyi taşır). Kontroller `rounded-lg` yerine bunları kullanır;
   * uygulamanın Tailwind `--radius-*` eşlemesine bağlı kalmaz.
   */
  "--ui-radius-control-sm": "min(var(--radius-md), calc(var(--ui-control-h-sm) / 2))",
  "--ui-radius-control-md": "min(var(--radius), calc(var(--ui-control-h-md) / 2))",
  "--ui-radius-control-lg": "min(var(--radius), calc(var(--ui-control-h-lg) / 2))",
  /**
   * Yüzey içi öğe köşesi — panel (`--radius`) içinde `--ui-surface-inset` boşlukla duran
   * satır / arama kutusu. İç köşe = dış köşe − boşluk (eş merkezli).
   */
  "--ui-surface-inset": "0.5rem",
  /**
   * Liste / menü / popover satırı hover zemini — seçili zeminden (`--primary-soft`) her zaman daha
   * hafif: hover ara durumdur. Eskiden `bg-muted` (light L 0.92) seçili tondan (L 0.95) koyu kalıyordu.
   */
  "--ui-hover": "color-mix(in oklab, var(--foreground) 4%, var(--surface))",
  /** Alert kenarlığı — tek görünüm; kenarlık temanın tercihidir (preset `uiAlertBorderWidth: '1px'`). */
  "--ui-alert-border-width": "0px",
  /**
   * Checkbox köşesi — tema yarıçapından bağımsız küçük kare (4–6px). `rounded-sm` (`--radius − 4px`)
   * 18px kutuda 22px olup checkbox'ı daireye, yani radio'ya çeviriyordu.
   */
  "--ui-radius-checkbox": "clamp(0.25rem, calc(var(--radius) / 4), 0.375rem)",
  "--ui-radius-inner": "max(0.375rem, calc(var(--radius) - var(--ui-surface-inset)))",
  "--surface-bg": "color-mix(in oklab, var(--ui-surface-mix-from) var(--ui-surface-opacity), transparent)",
  /**
   * Yüzen katman malzemesi (popover, menü, Select listesi, takvim) — kart malzemesinden ayrı
   * (`popoverStyle`). Kart camı (%4–8) menüde okunmaz; popover yüksek opaklıkta yarı saydam +
   * bulanık: arkadaki içerik sezilir, metin okunur. Tema `popoverStyle` ile değiştirir.
   */
  "--ui-popover-opacity": "85%",
  "--ui-popover-backdrop-blur": "20px",
  "--ui-popover-mix-from": "var(--surface)",
  "--popover-bg": "color-mix(in oklab, var(--ui-popover-mix-from) var(--ui-popover-opacity), transparent)",
  "--control-bg": "color-mix(in oklab, var(--ui-control-mix-from) var(--ui-control-opacity), transparent)",
  "--input-background": "color-mix(in oklab, var(--ui-input-mix-from) var(--ui-input-opacity), transparent)",
  "--border": "var(--input-background)",
  /** Kart içi ikincil bölge (liste satırı zemini, ikon karosu, boş alan). */
  "--surface-subtle": "color-mix(in oklab, var(--muted) 30%, transparent)",
  /** Belirgin içe gömük bölge (seçili satır, karo zemini, kod/önizleme kutusu). */
  "--surface-sunken": "color-mix(in oklab, var(--muted) 60%, transparent)",
  /** Satır ayırıcı ve ikincil çerçeve. */
  "--border-subtle": "color-mix(in oklab, var(--border) 60%, transparent)",
  /**
   * Klavye odak halkası — WCAG 1.4.11 / 2.4.13: komşu renge ≥3:1. Eskiden `--ring` %45 saydam
   * (light 1.45:1). Primary %20 foreground ile: light'ta koyulaşır, dark'ta açılır.
   */
  "--ui-focus-ring": "color-mix(in oklab, var(--primary) 80%, var(--foreground))",
  /**
   * Tonlu metin ("ink") — ton rengi metin olarak (muted / ghost / outline / link düğme, rozet,
   * etiket, istatistik değişimi). Ton foreground'a karıştırılır: light'ta koyulaşır, dark'ta açılır.
   * Ham ton rengi kendi %18–24 tint zemininde 1.7–3.8:1 kalıyordu (AA 4.5:1). Oranlar web
   * temasında yüzey ve tint üzerinde ≥4.5:1 ölçülerek seçildi. İkon / dolgu ham tonu kullanır.
   */
  /**
   * Seçim zemini — seçili / aktif öğe (sidebar, menü, segment, sekme, çip, takvim, Select): soluk
   * primary zemin + primary metin (`--primary-ink`). Opak: gri iz üstünde de aynı ton.
   */
  "--primary-soft": "color-mix(in oklab, var(--primary) 10%, var(--surface))",
  "--primary-soft-hover": "color-mix(in oklab, var(--primary) 15%, var(--surface))",
  /** Seçili / aktif metin ve ikon rengi — saf primary (tasarım kararı). */
  "--ui-selected-fg": "var(--primary)",
  "--primary-ink": "color-mix(in oklab, var(--primary) 65%, var(--foreground))",
  "--warning-ink": "color-mix(in oklab, var(--warning) 55%, var(--foreground))",
  "--success-ink": "color-mix(in oklab, var(--success) 70%, var(--foreground))",
  "--info-ink": "color-mix(in oklab, var(--info) 75%, var(--foreground))",
  "--danger-ink": "color-mix(in oklab, var(--danger) 75%, var(--foreground))",
  "--ui-button-grad-top": "var(--ui-fill-grad-top-primary)",
  "--ui-button-grad-bottom": "var(--ui-fill-grad-bottom-primary)",
  "--ui-button-grad-light": "var(--ui-fill-grad-light)",
  "--ui-button-grad-dark": "var(--ui-fill-grad-dark)"
}, mr = {
  "--ui-hover": "color-mix(in oklab, var(--foreground) 7%, var(--surface))",
  "--primary-soft": "color-mix(in oklab, var(--primary) 26%, var(--surface))",
  "--primary-soft-hover": "color-mix(in oklab, var(--primary) 34%, var(--surface))",
  "--ui-selected-fg": "color-mix(in oklab, var(--primary) 55%, var(--foreground))",
  "--ui-focus-ring": "color-mix(in oklab, var(--primary) 70%, var(--foreground))"
}, pr = {
  "--ui-selected-fg": "oklch(from var(--primary) min(l, 0.5) c h)",
  "--ui-focus-ring": "oklch(from var(--primary) min(l, 0.55) c h)"
}, gr = {
  "--ui-selected-fg": "oklch(from var(--primary) max(l, 0.8) c h)",
  "--ui-focus-ring": "oklch(from var(--primary) max(l, 0.72) c h)"
}, Iu = "(color: oklch(from red l c h))";
function Au(e) {
  return e.startsWith("--") ? e : `--${e.replace(/([a-z])([A-Z])/g, "$1-$2").replace(/([a-zA-Z])(\d)/g, "$1-$2").replace(/_/g, "-").toLowerCase()}`;
}
function Xe(e) {
  const t = String(e || "").trim();
  return !t || t.includes(",") || t.startsWith("var(") ? t : `${/\s/.test(t) && !/^["'].*["']$/.test(t) ? `"${t.replace(/"/g, "")}"` : t}, ${Su}`;
}
function Lu(e) {
  if (e == null || e === "") return null;
  if (typeof e == "string" && !/^-?\d*\.?\d+$/.test(e.trim()))
    return e.trim();
  const t = Number(e);
  if (Number.isNaN(t)) return null;
  const i = t <= 1 ? Math.round(t * 100) : Math.round(t);
  return `${Math.min(100, Math.max(0, i))}%`;
}
function Fu(e) {
  if (e == null || e === "") return null;
  if (typeof e == "number") return `${e}px`;
  const t = String(e).trim();
  return Fi[t] != null ? Fi[t] : /^\d+$/.test(t) ? t === "0" ? "0" : `${t}px` : t;
}
function Du(e) {
  return e == null || e === "" ? null : xu[e] ?? String(e);
}
function Eu(e) {
  return e == null || e === "" ? null : wu[e] ?? String(e);
}
function zu(e, t, i) {
  if (!i || typeof i != "object") return;
  const n = Lu(i.opacity ?? i.bgOpacity);
  n && (e[`--ui-${t}-opacity`] = n);
  const s = Fu(i.backdropBlur);
  s && (e[`--ui-${t}-backdrop-blur`] = s);
  const r = Du(i.mixFrom);
  r && (e[`--ui-${t}-mix-from`] = r);
}
function ue(e) {
  const t = {};
  if (!e || typeof e != "object") return t;
  for (const [i, n] of Object.entries(e))
    if (!(n == null || n === "")) {
      if (i === "base" && typeof n == "object") {
        for (const s of yu) {
          const r = n[s];
          r != null && r !== "" && (t[`--base-${s}`] = String(r));
        }
        continue;
      }
      if (i === "surfaceStyle" || i === "controlStyle" || i === "inputStyle" || i === "popoverStyle") {
        zu(t, i.replace("Style", ""), n);
        continue;
      }
      if (i === "cardPadding") {
        const s = Eu(String(n));
        s && (t["--ui-card-space"] = s);
        continue;
      }
      typeof n != "object" && (t[Au(i)] = String(n));
    }
  return t;
}
function br(e) {
  const t = {};
  return e && (e.body && (t["--font-sans"] = Xe(e.body)), e.heading && (t["--font-heading"] = Xe(e.heading))), t;
}
function Di(e = {}, t = {}) {
  const i = { ...e };
  for (const [n, s] of Object.entries(t || {}))
    s && typeof s == "object" && e[n] && typeof e[n] == "object" ? i[n] = { ...e[n], ...s } : i[n] = s;
  return i;
}
function yr(e) {
  const t = {
    ...br(e.preset.fonts),
    ...ue(e.preset.tokens.light)
  };
  for (const [i, n] of Object.entries(Cu))
    i in t || (t[i] = n);
  return t;
}
function Ou(e, t = "light") {
  const i = yr(e);
  return t === "dark" && Object.assign(i, kr(e, mr), ue(e.preset.tokens.dark)), typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("color", "oklch(from red l c h)") && Object.assign(i, wt(e, t === "dark" ? gr : pr)), i;
}
function vr(e) {
  return /* @__PURE__ */ new Set([
    ...Object.keys(ue(e.preset.tokens.light)),
    ...Object.keys(ue(e.preset.tokens.dark || {}))
  ]);
}
function kr(e, t) {
  const i = vr(e);
  return Object.fromEntries(Object.entries(t).filter(([n]) => !i.has(n)));
}
function wt(e, t) {
  const i = vr(e);
  return Object.fromEntries(Object.entries(t).filter(([n]) => !i.has(n)));
}
function Ue(e, t) {
  const i = Object.entries(t).map(([n, s]) => `  ${n}: ${s};`);
  return `${e} {
${i.join(`
`)}
}
`;
}
function Oh(e, t = {}) {
  const i = t.selector || ":root", n = t.darkSelector || ".dark", s = `/* fewui theme "${e.id}" — preset.js'ten üretildi (buildThemeCss); elle düzenlemeyin. */
`, r = { ...kr(e, mr), ...ue(e.preset.tokens.dark) }, a = Object.keys(r).length ? Ue(n, r) : "", u = wt(e, pr), o = wt(e, gr), c = (f) => f.replace(/^/gm, "  ").replace(/^  $/gm, ""), m = Object.keys(u).length || Object.keys(o).length ? `@supports ${Iu} {
${c(Ue(i, u) + Ue(n, o))}}
` : "";
  return `${s}${Ue(i, yr(e))}${a}${m}`;
}
function nt(e) {
  const t = String(e || "").trim().replace("#", "");
  return t.length === 3 ? [0, 1, 2].map((i) => parseInt(t[i] + t[i], 16)) : t.length === 6 ? [
    parseInt(t.slice(0, 2), 16),
    parseInt(t.slice(2, 4), 16),
    parseInt(t.slice(4, 6), 16)
  ] : null;
}
function Mu(e) {
  const t = String(e || "").trim().match(/^oklch\(\s*([0-9.]+%?)/i);
  if (!t) return null;
  const i = t[1];
  if (i.endsWith("%")) {
    const s = Number.parseFloat(i);
    return Number.isFinite(s) ? s / 100 : null;
  }
  const n = Number.parseFloat(i);
  return Number.isFinite(n) ? n > 1 ? n / 100 : n : null;
}
function dt(e) {
  return Math.min(255, Math.max(0, Math.round(e))).toString(16).padStart(2, "0");
}
function _e(e, t, i) {
  return `#${dt(e)}${dt(t)}${dt(i)}`;
}
function Je(e, t, i) {
  const [n, s, r] = [e, t, i].map((a) => {
    const u = a / 255;
    return u <= 0.03928 ? u / 12.92 : ((u + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * n + 0.7152 * s + 0.0722 * r;
}
function Rt(e) {
  const t = String(e || "").trim().match(/^oklch\(\s*([0-9.]+%?)\s+([0-9.]+)\s+([0-9.]+)(?:deg)?\s*(?:\/[^)]*)?\)$/i);
  if (!t) return null;
  const i = t[1].endsWith("%") ? Number.parseFloat(t[1]) / 100 : Number.parseFloat(t[1]), n = Number.parseFloat(t[2]), s = Number.parseFloat(t[3]);
  return [i, n, s].every(Number.isFinite) ? { l: i > 1 ? i / 100 : i, c: n, h: s } : null;
}
function Bt(e, t, i) {
  const n = i * Math.PI / 180, s = t * Math.cos(n), r = t * Math.sin(n), a = (e + 0.3963377774 * s + 0.2158037573 * r) ** 3, u = (e - 0.1055613458 * s - 0.0638541728 * r) ** 3, o = (e - 0.0894841775 * s - 1.291485548 * r) ** 3;
  return [
    4.0767416621 * a - 3.3077115913 * u + 0.2309699292 * o,
    -1.2684380046 * a + 2.6097574011 * u - 0.3413193965 * o,
    -0.0041960863 * a - 0.7034186147 * u + 1.707614701 * o
  ].map((m) => {
    const f = Math.min(1, Math.max(0, m));
    return 255 * (f <= 31308e-7 ? 12.92 * f : 1.055 * f ** (1 / 2.4) - 0.055);
  });
}
function Ru(e, t, i) {
  const [n, s, r] = [e, t, i].map((S) => {
    const R = S / 255;
    return R <= 0.04045 ? R / 12.92 : ((R + 0.055) / 1.055) ** 2.4;
  }), a = Math.cbrt(0.4122214708 * n + 0.5363325363 * s + 0.0514459929 * r), u = Math.cbrt(0.2119034982 * n + 0.6806995451 * s + 0.1073969566 * r), o = Math.cbrt(0.0883024619 * n + 0.2817188376 * s + 0.6299787005 * r), c = 0.2104542553 * a + 0.793617785 * u - 0.0040720468 * o, m = 1.9779984951 * a - 2.428592205 * u + 0.4505937099 * o, f = 0.0259040371 * a + 0.7827717662 * u - 0.808675766 * o, g = Math.hypot(m, f), w = g < 1e-5 ? 0 : (Math.atan2(f, m) * 180 / Math.PI + 360) % 360;
  return { l: c, c: g < 1e-5 ? 0 : g, h: w };
}
function Mh(e) {
  const t = String(e || "").trim(), i = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(t);
  if (!i) return t;
  let n = i[1];
  n.length <= 4 && (n = [...n].map((g) => g + g).join(""));
  const [s, r, a] = [0, 2, 4].map((g) => parseInt(n.slice(g, g + 2), 16)), u = n.length === 8 ? parseInt(n.slice(6, 8), 16) / 255 : 1, { l: o, c, h: m } = Ru(s, r, a), f = (g, w) => String(Number(g.toFixed(w)));
  for (const g of [4, 5, 6]) {
    const w = [f(o, g), f(c, g), f(m, Math.max(g - 2, 2))], S = Bt(Number(w[0]), Number(w[1]), Number(w[2])).map(Math.round);
    if (S[0] === s && S[1] === r && S[2] === a)
      return u < 1 ? `oklch(${w.join(" ")} / ${f(u, 3)})` : `oklch(${w.join(" ")})`;
  }
  return t;
}
function Oe(e) {
  const t = nt(e);
  if (t) return t;
  const i = Rt(e);
  return i ? Bt(i.l, i.c, i.h) : null;
}
function Rh(e) {
  const t = Oe(e);
  return t ? _e(Math.round(t[0]), Math.round(t[1]), Math.round(t[2])) : null;
}
function et(e, t) {
  const i = Je(...e), n = Je(...t), [s, r] = i > n ? [i, n] : [n, i];
  return (s + 0.05) / (r + 0.05);
}
function Ei(e, t = "#ffffff", i = 4.5) {
  const n = Oe(t);
  if (!n) return e;
  const s = Rt(e);
  if (s) {
    let { l: c } = s;
    for (let m = 0; m < 60 && et(Bt(c, s.c, s.h), n) < i && c > 0.05; m += 1)
      c -= 0.01;
    return c === s.l ? e : `oklch(${c.toFixed(3)} ${s.c} ${s.h})`;
  }
  const r = nt(e);
  if (!r) return e;
  let [a, u, o] = r;
  for (let c = 0; c < 40 && et([a, u, o], n) < i; c += 1)
    a *= 0.95, u *= 0.95, o *= 0.95;
  return _e(a, u, o);
}
function Bu(e, t = "#ffffff", i = "#0a0a0b") {
  const n = Oe(e), s = Oe(t), r = Oe(i);
  if (n && s && r)
    return et(n, s) >= et(n, r) ? t : i;
  const a = Mu(e);
  return a != null && a > 0.72 ? i : t;
}
function Bh(e, t) {
  if (t === "dark" && Rt(e)) return Ei(e, "#ffffff", 4.5);
  const i = nt(e);
  if (!i) return e;
  let [n, s, r] = i, a = Je(n, s, r);
  if (t === "dark") {
    if (a < 0.12) {
      const o = Math.min(1, (0.28 - a) / Math.max(0.01, 0.28));
      n += (255 - n) * o * 0.55, s += (255 - s) * o * 0.55, r += (255 - r) * o * 0.55, a = Je(n, s, r);
    }
    return Ei(_e(n, s, r), "#ffffff", 4.5);
  }
  return a > 0.82 ? _e(n * 0.22, s * 0.22, r * 0.22) : e;
}
function Sr(e) {
  const t = nt(e);
  if (!t)
    return { accent: e, brandAccent: e };
  const [i, n, s] = t, r = _e(
    i + (255 - i) * 0.12,
    n + (255 - n) * 0.12,
    s + (255 - s) * 0.12
  ), a = _e(
    i + (255 - i) * 0.28,
    n + (255 - n) * 0.32,
    s + (255 - s) * 0.08
  );
  return { accent: r, brandAccent: a };
}
function Ce(e) {
  var r, a;
  if (!e || typeof e != "object" || !e.id)
    throw new Error("[fewui] defineTheme: `id` zorunlu.");
  const t = e.extends, i = e.preset || {}, n = Di(t == null ? void 0 : t.preset.tokens.light, (r = i.tokens) == null ? void 0 : r.light), s = Di(t == null ? void 0 : t.preset.tokens.dark, (a = i.tokens) == null ? void 0 : a.dark);
  return {
    id: String(e.id),
    label: e.label || String(e.id),
    description: e.description || "",
    preset: {
      fonts: { ...t == null ? void 0 : t.preset.fonts, ...i.fonts },
      tokens: { light: n, dark: s }
    },
    defaults: Tt({ ...t == null ? void 0 : t.defaults, ...e.defaults }),
    css: e.css || {}
  };
}
function Ph(e, t = {}) {
  return Ce({
    id: e.id,
    label: e.label,
    description: e.description,
    css: e.css,
    extends: e,
    preset: { fonts: t.fonts, tokens: t.tokens },
    defaults: t.defaults
  });
}
function xr(e) {
  return !!(e && typeof e == "object" && "id" in e && "preset" in e && e.preset && typeof e.preset == "object" && "tokens" in e.preset);
}
const Pu = {
  iconType: "light",
  buttonRounded: "lg",
  controlSize: "md",
  buttonSize: "md",
  inputSize: "md",
  dateFormat: "d MMM yyyy",
  dateRangeFormat: "d MMM yyyy",
  timeFormat: "HH:mm",
  dialogMaxWidth: "sm"
}, Nu = {
  fonts: {
    body: "Inter, ui-sans-serif, system-ui, sans-serif",
    heading: "Inter, ui-sans-serif, system-ui, sans-serif"
  },
  tokens: {
    light: {
      radius: "26px",
      radius4xl: "2rem",
      base: {
        50: "oklch(0.9851 0 0)",
        100: "oklch(0.9702 0 0)",
        200: "oklch(0.9219 0 0)",
        300: "oklch(0.8699 0 0)",
        400: "oklch(0.7155 0 0)",
        500: "oklch(0.5555 0 0)",
        600: "oklch(0.4386 0 0)",
        700: "oklch(0.3715 0 0)",
        800: "oklch(0.2686 0 0)",
        900: "oklch(0.2046 0 0)",
        950: "oklch(0.1448 0 0)"
      },
      white: "oklch(1 0 0)",
      background: "var(--base-50)",
      foreground: "var(--base-950)",
      surface: "var(--white)",
      surfaceForeground: "var(--base-950)",
      surfaceStyle: {
        opacity: "100%",
        backdropBlur: "0",
        mixFrom: "var(--surface)"
      },
      control: "var(--base-200)",
      controlForeground: "var(--base-950)",
      controlStyle: {
        opacity: "100%",
        backdropBlur: "0",
        mixFrom: "var(--control)"
      },
      primary: "oklch(0.5485 0.2494 263.58)",
      primaryForeground: "oklch(1 0 0)",
      secondary: "var(--base-200)",
      secondaryForeground: "var(--base-950)",
      warning: "oklch(0.78 0.15 72)",
      warningForeground: "oklch(0.26 0.055 72)",
      success: "oklch(0.53 0.15 152)",
      successForeground: "oklch(0.99 0.01 152)",
      info: "oklch(0.54 0.125 252)",
      infoForeground: "oklch(0.99 0.01 252)",
      danger: "oklch(0.55 0.22 27)",
      dangerForeground: "oklch(0.985 0.01 27)",
      chart50: "oklch(0.9619 0.0179 272.31)",
      chart100: "oklch(0.9299 0.0334 272.79)",
      chart200: "oklch(0.8699 0.0622 274.04)",
      chart300: "oklch(0.7853 0.1041 274.71)",
      chart400: "oklch(0.6801 0.1583 276.93)",
      chart500: "oklch(0.5854 0.2041 277.12)",
      chart600: "oklch(0.5106 0.2301 276.97)",
      chart700: "oklch(0.4568 0.2146 277.02)",
      chart800: "oklch(0.3984 0.1773 277.37)",
      chart900: "oklch(0.3588 0.1354 278.7)",
      chart: "var(--chart-500)",
      chartForeground: "oklch(1 0 0)",
      /**
       * Kategorik grafik serisi (pasta / çok serili) — sabit sıra: 1 mavi · 2 turuncu · 3 turkuaz ·
       * 4 amber · 5 pembe · 6 yeşil · 7 mor · 8 kırmızı. Komşu sıra renk körlüğü denetiminden geçer;
       * koyu değerler koyu zemin için ayrı seçilir (otomatik ters çevrilmez).
       */
      chartSeries1: "oklch(0.5753 0.1626 255.53)",
      chartSeries2: "oklch(0.6708 0.175 40.64)",
      chartSeries3: "oklch(0.669 0.1408 162.11)",
      chartSeries4: "oklch(0.7644 0.1612 75.12)",
      chartSeries5: "oklch(0.7163 0.1412 357.39)",
      chartSeries6: "oklch(0.5285 0.1798 142.5)",
      chartSeries7: "oklch(0.5271 0.1968 283.44)",
      chartSeries8: "oklch(0.6226 0.1909 24.91)",
      muted: "var(--base-200)",
      /** base-500 tonlu yüzeyde (surface-subtle, field kartı) 4.27:1 kalıyordu; %30 base-600 → ≥4.5. */
      mutedForeground: "color-mix(in oklab, var(--base-500) 70%, var(--base-600))",
      accent: "var(--base-100)",
      accentForeground: "var(--base-900)",
      inputStyle: {
        opacity: "100%",
        backdropBlur: "0",
        mixFrom: "var(--control)"
      },
      uiShadowSm: "0 4px 16px rgb(0 0 0 / 0.04), 0 1px 3px rgb(0 0 0 / 0.03)",
      uiShadowMd: "0 8px 28px rgb(0 0 0 / 0.05), 0 2px 8px rgb(0 0 0 / 0.035)",
      uiShadowSurface: "0 4px 16px rgb(0 0 0 / 0.04), 0 16px 48px rgb(0 0 0 / 0.06)",
      ring: "var(--base-400)",
      uiFillGradTopPrimary: "8%",
      uiFillGradBottomPrimary: "5%",
      uiFillGradLight: "white",
      uiFillGradDark: "black",
      uiScrollbarSize: "8px",
      uiScrollbarTrack: "transparent",
      uiScrollbarThumb: "color-mix(in oklab, var(--foreground) 22%, transparent)",
      uiScrollbarThumbHover: "color-mix(in oklab, var(--foreground) 36%, transparent)"
    },
    dark: {
      /** Primary metin dark'ta soluk zeminde ≥4.5:1 (65% karışım 4.15:1 kalıyordu). */
      primaryInk: "color-mix(in oklab, var(--primary) 50%, var(--foreground))",
      background: "oklch(0 0 0)",
      foreground: "var(--base-50)",
      surface: "var(--base-900)",
      surfaceForeground: "var(--base-50)",
      control: "var(--base-800)",
      controlForeground: "var(--base-50)",
      secondary: "var(--base-800)",
      secondaryForeground: "var(--base-50)",
      warning: "oklch(0.82 0.13 75)",
      warningForeground: "oklch(0.22 0.05 75)",
      /** Dolu tonlar beyaz metinle ≥4.5:1 (eskisi: success 3.4, info 2.4, danger 3.8). Tonlu metin `--*-ink`. */
      success: "oklch(0.54 0.14 152)",
      info: "oklch(0.55 0.11 252)",
      danger: "oklch(0.57 0.19 27)",
      chart50: "oklch(0.2573 0.0861 281.29)",
      chart100: "oklch(0.3588 0.1354 278.7)",
      chart200: "oklch(0.3984 0.1773 277.37)",
      chart300: "oklch(0.4568 0.2146 277.02)",
      chart400: "oklch(0.5106 0.2301 276.97)",
      chart600: "oklch(0.6801 0.1583 276.93)",
      chart700: "oklch(0.7853 0.1041 274.71)",
      chart800: "oklch(0.8699 0.0622 274.04)",
      chart900: "oklch(0.9299 0.0334 272.79)",
      chartForeground: "var(--base-950)",
      chartSeries1: "oklch(0.6221 0.1612 255.05)",
      chartSeries2: "oklch(0.6221 0.1726 40.11)",
      chartSeries3: "oklch(0.6212 0.1283 163.11)",
      chartSeries4: "oklch(0.6699 0.1425 73.23)",
      chartSeries5: "oklch(0.6224 0.1712 0.84)",
      chartSeries6: "oklch(0.5285 0.1798 142.5)",
      chartSeries7: "oklch(0.6696 0.1452 286.83)",
      chartSeries8: "oklch(0.6693 0.1586 22.31)",
      muted: "var(--base-800)",
      mutedForeground: "var(--base-400)",
      accent: "var(--base-800)",
      accentForeground: "var(--base-50)",
      uiShadowSm: "0 2px 8px rgb(0 0 0 / 0.2), 0 1px 3px rgb(0 0 0 / 0.14)",
      uiShadowMd: "0 6px 20px rgb(0 0 0 / 0.22), 0 2px 8px rgb(0 0 0 / 0.16)",
      uiShadowSurface: "0 2px 8px rgb(0 0 0 / 0.22), 0 14px 36px rgb(0 0 0 / 0.18)",
      ring: "var(--base-500)",
      uiFillGradTopPrimary: "7%",
      uiFillGradBottomPrimary: "4%",
      uiScrollbarThumb: "color-mix(in oklab, var(--foreground) 30%, transparent)",
      uiScrollbarThumbHover: "color-mix(in oklab, var(--foreground) 44%, transparent)"
    }
  }
}, wr = Ce({
  id: "web",
  label: "Web",
  description: "Restta panel — opak yüzeyler, Inter, geniş radius.",
  defaults: Pu,
  preset: Nu,
  css: {
    color: "fewui/themes/web/color.css",
    styles: "fewui/themes/web/styles.css"
  }
}), Vu = {
  iconType: "light",
  buttonRounded: "lg",
  controlSize: "md",
  buttonSize: "md",
  inputSize: "md",
  dateFormat: "d MMM yyyy",
  dateRangeFormat: "d MMM yyyy",
  timeFormat: "HH:mm",
  dialogMaxWidth: "sm"
}, $u = {
  fonts: {
    body: "-apple-system, BlinkMacSystemFont, system-ui, sans-serif",
    heading: "-apple-system, BlinkMacSystemFont, system-ui, sans-serif"
  },
  tokens: {
    light: {
      /**
       * Grouped canvas — iOS `systemGroupedBackground` (oklch(0.9626 0.0066 286.27)) parlaklığı. `base-50` beyaz kartla
       * neredeyse aynı tondaydı (kart seçilmiyordu); dark'taki siyah zemin / gri kart basamağının karşılığı.
       */
      background: "color-mix(in oklab, var(--base-100) 80%, var(--base-200))",
      surfaceStyle: {
        opacity: "100%",
        backdropBlur: "0px",
        mixFrom: "var(--surface)"
      },
      controlStyle: {
        opacity: "100%",
        backdropBlur: "0px",
        mixFrom: "var(--control)"
      },
      inputStyle: {
        opacity: "100%",
        backdropBlur: "0px",
        mixFrom: "var(--control)"
      }
    },
    dark: {}
  }
}, Gu = Ce({
  id: "liquidglass",
  label: "Liquid Glass",
  description: "iOS native — opak grouped yüzeyler; cam chrome / popover / kontrol.",
  extends: wr,
  defaults: Vu,
  preset: $u,
  css: {
    color: "fewui/themes/liquidglass/color.css",
    styles: "fewui/themes/liquidglass/styles.css",
    platform: {
      ios: "fewui/themes/liquidglass/platform/ios.css"
    }
  }
}), Hu = {
  iconType: "light",
  buttonRounded: "full",
  controlSize: "md",
  buttonSize: "md",
  inputSize: "md",
  dateFormat: "d MMM yyyy",
  dateRangeFormat: "d MMM yyyy",
  timeFormat: "HH:mm",
  dialogMaxWidth: "sm"
}, ju = {
  fonts: {
    body: "Roboto, ui-sans-serif, system-ui, sans-serif",
    heading: "Roboto, ui-sans-serif, system-ui, sans-serif"
  },
  tokens: {
    light: {
      radius: "16px",
      radiusSm: "12px",
      radiusMd: "14px",
      radius3xl: "16px",
      radius4xl: "28px",
      base: {
        50: "oklch(0.99 0.004 285)",
        100: "oklch(0.97 0.008 285)",
        200: "oklch(0.93 0.012 285)",
        300: "oklch(0.87 0.016 285)",
        400: "oklch(0.72 0.02 285)",
        500: "oklch(0.58 0.022 285)",
        600: "oklch(0.48 0.024 285)",
        700: "oklch(0.4 0.026 285)",
        800: "oklch(0.32 0.024 285)",
        900: "oklch(0.24 0.02 285)",
        950: "oklch(0.18 0.018 285)"
      },
      white: "oklch(1 0 0)",
      background: "oklch(0.992 0.0058 333.98)",
      foreground: "oklch(0.2249 0.0078 297.21)",
      surface: "oklch(0.992 0.0058 333.98)",
      surfaceForeground: "oklch(0.2249 0.0078 297.21)",
      "--ui-m3-surface-lowest": "oklch(1 0 0)",
      "--ui-m3-surface-low": "oklch(0.9673 0.0118 313.22)",
      "--ui-m3-surface-container": "oklch(0.9536 0.0147 312.24)",
      "--ui-m3-surface-high": "oklch(0.9325 0.0148 312.24)",
      "--ui-m3-surface-highest": "oklch(0.914 0.0137 314.75)",
      "--ui-m3-outline": "oklch(0.5667 0.0163 308.14)",
      "--ui-m3-outline-variant": "oklch(0.8287 0.0178 308.22)",
      surfaceStyle: {
        opacity: "100%",
        backdropBlur: "0px",
        mixFrom: "var(--surface)"
      },
      control: "var(--ui-m3-surface-highest)",
      controlForeground: "oklch(0.2249 0.0078 297.21)",
      controlStyle: {
        opacity: "100%",
        backdropBlur: "0px",
        mixFrom: "var(--control)"
      },
      primary: "oklch(0.4955 0.1305 293.71)",
      primaryForeground: "oklch(1 0 0)",
      secondary: "oklch(0.9163 0.0365 303.11)",
      secondaryForeground: "oklch(0.2272 0.0347 293.65)",
      warning: "oklch(0.78 0.15 72)",
      warningForeground: "oklch(0.26 0.055 72)",
      success: "oklch(0.53 0.15 152)",
      successForeground: "oklch(0.99 0.01 152)",
      info: "oklch(0.54 0.125 252)",
      infoForeground: "oklch(0.99 0.01 252)",
      danger: "oklch(0.5013 0.1783 28.7)",
      dangerForeground: "oklch(1 0 0)",
      muted: "var(--ui-m3-surface-container)",
      mutedForeground: "oklch(0.3981 0.0174 303.72)",
      accent: "var(--ui-m3-surface-high)",
      accentForeground: "oklch(0.2272 0.0347 293.65)",
      inputStyle: {
        opacity: "100%",
        backdropBlur: "0px",
        mixFrom: "var(--control)"
      },
      border: "var(--ui-m3-outline-variant)",
      uiShadowSm: "0 1px 2px rgb(0 0 0 / 0.08), 0 1px 3px rgb(0 0 0 / 0.06)",
      uiShadowMd: "0 1px 2px rgb(0 0 0 / 0.08), 0 2px 6px rgb(0 0 0 / 0.1)",
      uiShadowSurface: "0 1px 3px rgb(0 0 0 / 0.08), 0 4px 12px rgb(0 0 0 / 0.06)",
      ring: "oklch(0.4955 0.1305 293.71)",
      uiFillGradTopPrimary: "0%",
      uiFillGradBottomPrimary: "0%",
      uiFillGradLight: "white",
      uiFillGradDark: "black",
      uiScrollbarSize: "8px",
      uiScrollbarTrack: "transparent",
      uiScrollbarThumb: "color-mix(in oklab, var(--foreground) 22%, transparent)",
      uiScrollbarThumbHover: "color-mix(in oklab, var(--foreground) 36%, transparent)",
      chart50: "oklch(0.9536 0.0147 312.24)",
      chart100: "oklch(0.9163 0.0365 303.11)",
      chart200: "oklch(0.8349 0.0946 298.02)",
      chart300: "oklch(0.7529 0.1303 295.75)",
      chart400: "oklch(0.6651 0.1307 295.01)",
      chart500: "oklch(0.5756 0.1315 294.62)",
      chart600: "oklch(0.4955 0.1305 293.71)",
      chart700: "oklch(0.4103 0.1337 292.71)",
      chart800: "oklch(0.3251 0.1353 291.15)",
      chart900: "oklch(0.242 0.1404 286.09)",
      chart: "var(--chart-500)",
      chartForeground: "oklch(1 0 0)",
      /**
       * Kategorik grafik serisi (pasta / çok serili) — sabit sıra: 1 mavi · 2 turuncu · 3 turkuaz ·
       * 4 amber · 5 pembe · 6 yeşil · 7 mor · 8 kırmızı. Komşu sıra renk körlüğü denetiminden geçer;
       * koyu değerler koyu zemin için ayrı seçilir (otomatik ters çevrilmez).
       */
      chartSeries1: "oklch(0.5753 0.1626 255.53)",
      chartSeries2: "oklch(0.6708 0.175 40.64)",
      chartSeries3: "oklch(0.669 0.1408 162.11)",
      chartSeries4: "oklch(0.7644 0.1612 75.12)",
      chartSeries5: "oklch(0.7163 0.1412 357.39)",
      chartSeries6: "oklch(0.5285 0.1798 142.5)",
      chartSeries7: "oklch(0.5271 0.1968 283.44)",
      chartSeries8: "oklch(0.6226 0.1909 24.91)"
    },
    dark: {
      background: "oklch(0.2249 0.0078 297.21)",
      foreground: "oklch(0.9148 0.0076 332.13)",
      surface: "oklch(0.2249 0.0078 297.21)",
      surfaceForeground: "oklch(0.9148 0.0076 332.13)",
      "--ui-m3-surface-lowest": "oklch(0.1645 0.0128 300.23)",
      "--ui-m3-surface-low": "oklch(0.2265 0.01 303.71)",
      "--ui-m3-surface-container": "oklch(0.2445 0.0134 298.46)",
      "--ui-m3-surface-high": "oklch(0.2859 0.0129 298.63)",
      "--ui-m3-surface-highest": "oklch(0.3298 0.0125 298.76)",
      "--ui-m3-outline": "oklch(0.6566 0.0153 304.01)",
      "--ui-m3-outline-variant": "oklch(0.3981 0.0174 303.72)",
      controlForeground: "oklch(0.9148 0.0076 332.13)",
      danger: "oklch(0.8345 0.0677 22.01)",
      dangerForeground: "oklch(0.3245 0.1092 28.01)",
      mutedForeground: "oklch(0.8287 0.0178 308.22)",
      accentForeground: "oklch(0.9163 0.0365 303.11)",
      uiShadowSm: "0 1px 2px rgb(0 0 0 / 0.35)",
      uiShadowMd: "0 2px 6px rgb(0 0 0 / 0.4)",
      uiShadowSurface: "0 2px 8px rgb(0 0 0 / 0.35)",
      ring: "oklch(0.8349 0.0946 298.02)",
      chart50: "oklch(0.242 0.1404 286.09)",
      chart100: "oklch(0.3251 0.1353 291.15)",
      chart200: "oklch(0.4103 0.1337 292.71)",
      chart300: "oklch(0.4955 0.1305 293.71)",
      chart400: "oklch(0.5756 0.1315 294.62)",
      chart500: "oklch(0.6651 0.1307 295.01)",
      chart600: "oklch(0.7529 0.1303 295.75)",
      chart700: "oklch(0.8349 0.0946 298.02)",
      chart800: "oklch(0.9163 0.0365 303.11)",
      chart900: "oklch(0.9536 0.0147 312.24)",
      chartForeground: "oklch(0.3251 0.1353 291.15)",
      chartSeries1: "oklch(0.6221 0.1612 255.05)",
      chartSeries2: "oklch(0.6221 0.1726 40.11)",
      chartSeries3: "oklch(0.6212 0.1283 163.11)",
      chartSeries4: "oklch(0.6699 0.1425 73.23)",
      chartSeries5: "oklch(0.6224 0.1712 0.84)",
      chartSeries6: "oklch(0.5285 0.1798 142.5)",
      chartSeries7: "oklch(0.6696 0.1452 286.83)",
      chartSeries8: "oklch(0.6693 0.1586 22.31)"
    }
  }
}, Ku = Ce({
  id: "android",
  label: "Android",
  description: "Material 3 — Roboto, surface containers, filled/tonal buttons, elevated cards.",
  defaults: Hu,
  preset: ju,
  css: {
    color: "fewui/themes/android/color.css",
    styles: "fewui/themes/android/styles.css",
    platform: {
      android: "fewui/themes/android/platform/android.css"
    }
  }
}), Wu = {
  iconType: "light",
  buttonRounded: "lg",
  controlSize: "md",
  buttonSize: "md",
  inputSize: "md",
  dateFormat: "d MMM yyyy",
  dateRangeFormat: "d MMM yyyy",
  timeFormat: "HH:mm",
  dialogMaxWidth: "md"
}, Uu = {
  fonts: {
    body: "Poppins, ui-sans-serif, system-ui, sans-serif",
    heading: "Poppins, ui-sans-serif, system-ui, sans-serif"
  },
  tokens: {
    light: {
      radius: "20px",
      radius4xl: "2rem",
      base: {
        50: "oklch(0.9851 0 0)",
        100: "oklch(0.9702 0 0)",
        200: "oklch(0.9219 0 0)",
        300: "oklch(0.8699 0 0)",
        400: "oklch(0.7155 0 0)",
        500: "oklch(0.5555 0 0)",
        600: "oklch(0.4386 0 0)",
        700: "oklch(0.3715 0 0)",
        800: "oklch(0.2686 0 0)",
        900: "oklch(0.2046 0 0)",
        950: "oklch(0.1448 0 0)"
      },
      white: "oklch(1 0 0)",
      background: "oklch(0.1448 0 0)",
      foreground: "oklch(0.9851 0 0)",
      surface: "oklch(0.2046 0 0)",
      surfaceForeground: "oklch(0.9851 0 0)",
      surfaceStyle: {
        opacity: "6%",
        backdropBlur: "12px",
        mixFrom: "var(--foreground)"
      },
      control: "oklch(0.2686 0 0)",
      controlForeground: "oklch(0.9851 0 0)",
      controlStyle: {
        opacity: "8%",
        backdropBlur: "12px",
        mixFrom: "var(--foreground)"
      },
      primary: "oklch(0.7049 0.1867 47.6)",
      primaryForeground: "oklch(1 0 0)",
      secondary: "oklch(0.3715 0 0)",
      secondaryForeground: "oklch(0.9851 0 0)",
      warning: "oklch(0.78 0.15 72)",
      warningForeground: "oklch(0.26 0.055 72)",
      success: "oklch(0.53 0.15 152)",
      successForeground: "oklch(0.99 0.01 152)",
      info: "oklch(0.54 0.125 252)",
      infoForeground: "oklch(0.99 0.01 252)",
      danger: "oklch(0.55 0.22 27)",
      dangerForeground: "oklch(0.985 0.01 27)",
      /** Yüzeyler koyu olduğundan sönük / vurgu dolguları da koyu skaladan (base-200 koyu kartta beyaz kutu çiziyordu). */
      muted: "var(--base-800)",
      mutedForeground: "oklch(0.7155 0 0)",
      /** Landing "light" modu da koyu yüzeyli — seçim tonları dark kuralıyla (light türetimi koyulaştırırdı). */
      primarySoft: "color-mix(in oklab, var(--primary) 26%, var(--surface))",
      primarySoftHover: "color-mix(in oklab, var(--primary) 34%, var(--surface))",
      uiSelectedFg: "color-mix(in oklab, var(--primary) 55%, var(--foreground))",
      uiFocusRing: "color-mix(in oklab, var(--primary) 70%, var(--foreground))",
      accent: "var(--base-800)",
      accentForeground: "var(--base-50)",
      brandAccent: "oklch(0.8369 0.1644 84.43)",
      inputStyle: {
        opacity: "8%",
        backdropBlur: "4px",
        mixFrom: "var(--foreground)"
      },
      uiShadowSm: "0 4px 16px rgb(0 0 0 / 0.04)",
      uiShadowMd: "0 8px 28px rgb(0 0 0 / 0.05)",
      uiShadowSurface: "0 4px 16px rgb(0 0 0 / 0.04), 0 16px 48px rgb(0 0 0 / 0.06)",
      ring: "var(--base-400)",
      uiFillGradTopPrimary: "8%",
      uiFillGradBottomPrimary: "5%",
      uiFillGradLight: "white",
      uiFillGradDark: "black",
      uiScrollbarSize: "8px",
      uiScrollbarTrack: "transparent",
      uiScrollbarThumb: "color-mix(in oklab, var(--foreground) 22%, transparent)",
      uiScrollbarThumbHover: "color-mix(in oklab, var(--foreground) 36%, transparent)"
    },
    dark: {
      muted: "var(--base-800)",
      accent: "var(--base-800)",
      accentForeground: "var(--base-50)",
      uiShadowSm: "0 2px 8px rgb(0 0 0 / 0.2)",
      uiShadowMd: "0 6px 20px rgb(0 0 0 / 0.22)",
      uiShadowSurface: "0 2px 8px rgb(0 0 0 / 0.22), 0 14px 36px rgb(0 0 0 / 0.18)",
      ring: "var(--base-500)"
    }
  }
}, qu = Ce({
  id: "landing",
  label: "Landing",
  description: "Restta.com tenant siteleri — Poppins, cam kartlar, turuncu marka.",
  defaults: Wu,
  preset: Uu,
  css: {
    color: "fewui/themes/landing/color.css",
    styles: "fewui/themes/landing/styles.css"
  }
}), Yu = {
  iconType: "light",
  buttonRounded: "lg",
  controlSize: "md",
  buttonSize: "md",
  inputSize: "md",
  dateFormat: "d MMM yyyy",
  dateRangeFormat: "d MMM yyyy",
  timeFormat: "HH:mm",
  dialogMaxWidth: "md"
}, Zu = {
  fonts: {
    body: "Inter, ui-sans-serif, system-ui, sans-serif",
    heading: "Inter, ui-sans-serif, system-ui, sans-serif"
  },
  tokens: {
    light: {
      radius: "18px",
      radius4xl: "2rem",
      base: {
        50: "oklch(0.985 0 0)",
        100: "oklch(0.967 0.001 286)",
        200: "oklch(0.92 0.004 286)",
        300: "oklch(0.871 0.006 286)",
        400: "oklch(0.705 0.015 286)",
        500: "oklch(0.552 0.016 286)",
        600: "oklch(0.442 0.017 286)",
        700: "oklch(0.37 0.018 286)",
        800: "oklch(0.274 0.018 286)",
        900: "oklch(0.21 0.018 286)",
        950: "oklch(0.141 0.018 286)"
      },
      white: "oklch(1 0 0)",
      background: "oklch(0.1408 0.0044 285.82)",
      foreground: "oklch(0.9851 0 0)",
      surface: "oklch(0.2103 0.0059 285.89)",
      surfaceForeground: "oklch(0.9851 0 0)",
      surfaceStyle: {
        opacity: "4%",
        backdropBlur: "4px",
        mixFrom: "var(--foreground)"
      },
      control: "oklch(0.2739 0.0055 286.03)",
      controlForeground: "oklch(0.9851 0 0)",
      controlStyle: {
        opacity: "6%",
        backdropBlur: "4px",
        mixFrom: "var(--foreground)"
      },
      primary: "oklch(0.5854 0.2041 277.12)",
      primaryForeground: "oklch(1 0 0)",
      /** Light mod da koyu yüzeyli — ikincil / sönük / vurgu dolguları koyu tondan (base-200 koyu kartta beyaz kutu çiziyordu). */
      secondary: "var(--base-800)",
      secondaryForeground: "var(--base-50)",
      warning: "oklch(0.78 0.15 72)",
      warningForeground: "oklch(0.26 0.055 72)",
      success: "oklch(0.53 0.15 152)",
      successForeground: "oklch(0.99 0.01 152)",
      info: "oklch(0.54 0.125 252)",
      infoForeground: "oklch(0.99 0.01 252)",
      danger: "oklch(0.55 0.22 27)",
      dangerForeground: "oklch(0.985 0.01 27)",
      muted: "var(--base-800)",
      mutedForeground: "var(--base-400)",
      accent: "oklch(0.3588 0.1354 278.7)",
      accentForeground: "oklch(0.9299 0.0334 272.79)",
      brandAccent: "oklch(0.7853 0.1041 274.71)",
      inputStyle: {
        opacity: "6%",
        backdropBlur: "4px",
        mixFrom: "var(--foreground)"
      },
      uiShadowSm: "0 4px 16px rgb(0 0 0 / 0.04)",
      uiShadowMd: "0 8px 28px rgb(0 0 0 / 0.05)",
      uiShadowSurface: "0 4px 16px rgb(0 0 0 / 0.04), 0 16px 48px rgb(0 0 0 / 0.06)",
      ring: "oklch(0.5854 0.2041 277.12)",
      uiFillGradTopPrimary: "8%",
      uiFillGradBottomPrimary: "5%",
      uiFillGradLight: "white",
      uiFillGradDark: "black",
      uiScrollbarSize: "8px",
      uiScrollbarTrack: "transparent",
      uiScrollbarThumb: "color-mix(in oklab, var(--foreground) 22%, transparent)",
      uiScrollbarThumbHover: "color-mix(in oklab, var(--foreground) 36%, transparent)"
    },
    dark: {
      /** Primary metin dark'ta soluk zeminde ≥4.5:1 (65% karışım 4.15:1 kalıyordu). */
      primaryInk: "color-mix(in oklab, var(--primary) 50%, var(--foreground))",
      secondary: "oklch(0.2739 0.0055 286.03)",
      secondaryForeground: "oklch(0.9851 0 0)",
      muted: "var(--base-800)",
      mutedForeground: "var(--base-400)",
      accent: "oklch(0.3588 0.1354 278.7)",
      accentForeground: "oklch(0.9299 0.0334 272.79)",
      uiShadowSm: "0 2px 8px rgb(0 0 0 / 0.2)",
      uiShadowMd: "0 6px 20px rgb(0 0 0 / 0.22)",
      uiShadowSurface: "0 2px 8px rgb(0 0 0 / 0.22), 0 14px 36px rgb(0 0 0 / 0.18)",
      ring: "oklch(0.6801 0.1583 276.93)"
    }
  }
}, Qu = Ce({
  id: "fewui",
  label: "Fewui",
  description: "fewui.com — indigo marka, koyu marketing kabuğu.",
  defaults: Yu,
  preset: Zu,
  css: {
    color: "fewui/themes/fewui/color.css",
    styles: "fewui/themes/fewui/styles.css"
  }
}), zi = "web", st = /* @__PURE__ */ new Map();
function Xu(e) {
  if (!xr(e))
    throw new Error("[fewui] registerTheme: geçerli bir tema paketi bekleniyor (defineTheme).");
  return st.set(e.id, e), e;
}
for (const e of [wr, Gu, Ku, qu, Qu])
  Xu(e);
function Ju(e) {
  return st.get(String(e || "").trim()) ?? null;
}
function Nh() {
  return [...st.values()];
}
function Pt(e) {
  if (xr(e)) return e;
  const t = Ju(
    /** @type {string} */
    e || zi
  );
  return t || /** @type {ThemePackage} */
  st.get(zi);
}
function Vh(e) {
  return `fewui/themes/${Pt(e).id}.css`;
}
const Te = /* @__PURE__ */ new WeakMap(), be = /* @__PURE__ */ new WeakMap(), Oi = /* @__PURE__ */ new WeakMap(), Nt = "(prefers-color-scheme: dark)", Mi = "ui-theme-transition", ed = "ui-theme-mode-change", td = 260;
function Ne(e) {
  return typeof document > "u" ? null : e ? typeof e == "string" ? document.querySelector(e) : e : document.documentElement;
}
function id() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? "light" : window.matchMedia(Nt).matches ? "dark" : "light";
}
function Vt(e, t = "light") {
  return e === "system" ? id() : e === "dark" || e === "light" ? e : t;
}
function $h(e) {
  var n;
  const t = Ne(e);
  if (!t) return { mode: "light", preference: "light" };
  const i = t.classList.contains("dark") ? "dark" : "light";
  return { mode: i, preference: ((n = be.get(t)) == null ? void 0 : n.preference) ?? i };
}
function _r(e, t) {
  var r, a;
  const i = be.get(e);
  if ((i == null ? void 0 : i.preference) === t) return;
  if ((r = i == null ? void 0 : i.unwatch) == null || r.call(i), t !== "system" || typeof window > "u" || typeof window.matchMedia != "function") {
    be.set(e, { preference: t });
    return;
  }
  const n = window.matchMedia(Nt), s = () => ad("system", e);
  (a = n.addEventListener) == null || a.call(n, "change", s), be.set(e, { preference: t, unwatch: () => {
    var u;
    return (u = n.removeEventListener) == null ? void 0 : u.call(n, "change", s);
  } });
}
function Tr(e) {
  var t;
  typeof window > "u" || (t = window.matchMedia) != null && t.call(window, "(prefers-reduced-motion: reduce)").matches || (e.classList.add(Mi), clearTimeout(Oi.get(e)), Oi.set(
    e,
    setTimeout(() => e.classList.remove(Mi), td)
  ));
}
function Cr(e, t, i) {
  typeof CustomEvent == "function" && e.dispatchEvent(new CustomEvent(ed, { detail: { mode: t, preference: i } }));
}
function rd(e, t) {
  const i = Object.keys(e);
  return i.length === Object.keys(t).length && i.every((n) => e[n] === t[n]);
}
function nd(e, t) {
  if (!e || typeof e != "object") return {};
  if ("light" in e || "dark" in e) {
    const i = (
      /** @type {{ light?: UiThemeTokens, dark?: UiThemeTokens }} */
      e
    );
    return {
      ...ue(i.light),
      ...t === "dark" ? ue(i.dark) : {}
    };
  }
  return ue(
    /** @type {UiThemeTokens} */
    e
  );
}
function $t(e, t = {}) {
  const i = Pt(e), n = Vt(t.mode);
  return { ...t.inline ? Ou(i, n) : br(i.preset.fonts), ...nd(t.overrides, n) };
}
function sd(e, t = {}) {
  var f;
  const i = Ne(t.root);
  if (!i) return {};
  const n = Pt(e), s = i.classList.contains("dark"), r = t.mode ?? ((f = be.get(i)) == null ? void 0 : f.preference), a = Vt(r, s ? "dark" : "light"), u = !!t.inline, o = $t(n, { mode: a, inline: u, overrides: t.overrides }), c = Te.get(i);
  if (!!c && (s !== (a === "dark") || !rd(c.vars, o)) && t.transition !== !1 && Tr(i), i.classList.toggle("dark", a === "dark"), c)
    for (const g of c.keys)
      g in o || i.style.removeProperty(g);
  for (const [g, w] of Object.entries(o))
    i.style.setProperty(g, w);
  return Te.set(i, { theme: n, inline: u, overrides: t.overrides, keys: Object.keys(o), vars: o }), r && _r(i, r), s !== (a === "dark") && Cr(i, a, r ?? a), o;
}
function Gh(e) {
  var i;
  const t = Ne(e);
  return t && ((i = Te.get(t)) == null ? void 0 : i.theme) || null;
}
function ad(e, t, i = {}) {
  const n = Ne(t);
  if (!n) return;
  const s = Te.get(n);
  if (s) {
    sd(s.theme, {
      mode: e,
      root: n,
      inline: s.inline,
      overrides: s.overrides,
      transition: i.transition
    });
    return;
  }
  const r = n.classList.contains("dark"), a = Vt(e, r ? "dark" : "light");
  r !== (a === "dark") && i.transition !== !1 && Tr(n), n.classList.toggle("dark", a === "dark"), _r(n, e), r !== (a === "dark") && Cr(n, a, e);
}
function Hh(e) {
  var n, s;
  const t = Ne(e);
  if (!t) return;
  (s = (n = be.get(t)) == null ? void 0 : n.unwatch) == null || s.call(n), be.delete(t);
  const i = Te.get(t);
  if (i) {
    for (const r of i.keys) t.style.removeProperty(r);
    Te.delete(t);
  }
}
function jh(e, t = {}) {
  const i = $t(e, t);
  return {
    // `system` sunucuda bilinemez: sınıf boş kalır, `buildThemeModeScript()` ilk boyamadan önce ekler.
    classAttr: t.mode === "dark" ? "dark" : "",
    styleAttr: Object.entries(i).map(([n, s]) => `${n}: ${s}`).join("; ")
  };
}
function Kh(e = {}) {
  const t = e.storageKey ? JSON.stringify(e.storageKey) : "null", i = JSON.stringify(e.defaultMode ?? "system");
  return `(function(){try{var k=${t},m=(k&&localStorage.getItem(k))||${i};if(m!=='light'&&m!=='dark')m=matchMedia('${Nt}').matches?'dark':'light';document.documentElement.classList.toggle('dark',m==='dark')}catch(e){}})()`;
}
function Wh(e, t = {}) {
  const i = $t(e, t), n = [], s = Object.entries(i).map(([u, o]) => `${u}: ${o} !important`).join("; ");
  s && n.push(`:root, html, html.dark { ${s} }`);
  const r = i["--font-sans"], a = i["--font-heading"] || r;
  return r && n.push(`html, body { font-family: ${r} !important; }`), a && n.push(`h1, h2, h3, h4, h5, h6 { font-family: ${a} !important; }`), n.join(`
`);
}
function Uh(e) {
  if (!e || typeof e != "object") return {};
  const t = {}, i = /* @__PURE__ */ new Set([
    "mode",
    "root",
    "primaryColor",
    "secondaryColor",
    "baseColor",
    "fontFamily",
    "bodyFontFamily",
    "headingFontFamily",
    "colors"
  ]);
  for (const [u, o] of Object.entries(e))
    i.has(u) || o == null || o === "" || (t[u] = o);
  for (const [u, o] of [["destructive", "danger"], ["destructiveForeground", "dangerForeground"]])
    u in t && (t[o] ?? (t[o] = t[u]), delete t[u]);
  const n = e.primaryColor || e.primary;
  n && (t.primary = String(n), t.primaryForeground ?? (t.primaryForeground = Bu(t.primary)), t.ring ?? (t.ring = `color-mix(in oklab, ${t.primary} 55%, transparent)`));
  const s = e.secondaryColor || e.secondary;
  s && (t.secondary = String(s)), e.baseColor && typeof e.baseColor == "object" && (t.base = { ...e.baseColor });
  const r = e.bodyFontFamily || e.fontFamily;
  r && (t["--font-sans"] = Xe(String(r)));
  const a = e.headingFontFamily || r;
  if (a && (t["--font-heading"] = Xe(String(a))), e.colors && typeof e.colors == "object")
    for (const [u, o] of Object.entries(e.colors))
      o != null && o !== "" && (t[u] = String(o));
  return t;
}
function qh(e, t = {}) {
  if (!e || typeof e != "object") return e;
  const i = e.primaryColor || e.primary;
  if (!i) return e;
  const n = Sr(String(i)), s = { ...e.colors && typeof e.colors == "object" ? e.colors : {} };
  return (t.force || !s["brand-accent"]) && (s["brand-accent"] = n.brandAccent), {
    ...e,
    accent: t.force || !e.accent ? n.accent : e.accent,
    colors: s
  };
}
const od = ["numeric", "alphanumeric"], ld = {
  name: "Pin",
  mixins: [ke],
  inheritAttrs: !1,
  props: {
    /** Tam kod — `v-model` */
    modelValue: {
      type: String,
      default: ""
    },
    /** Hane sayısı */
    length: {
      type: Number,
      default: 6,
      validator: (e) => e >= 1 && e <= 12
    },
    /** `numeric` yalnızca rakam; `alphanumeric` harf + rakam */
    type: {
      type: String,
      default: "numeric",
      validator: (e) => od.includes(e)
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    /** Haneleri gizler (PIN / şifre); OTP için kapalı bırakın. */
    mask: {
      type: Boolean,
      default: !1
    },
    autocomplete: {
      type: String,
      default: "one-time-code"
    },
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue", "complete", "focus", "blur"],
  data() {
    return {
      activeIndex: 0
    };
  },
  computed: {
    isDisabled() {
      return this.disabled;
    },
    cells() {
      return String(this.modelValue ?? "").slice(0, this.length).split("");
    },
    cellInputType() {
      return this.mask ? "password" : this.type === "numeric" ? "tel" : "text";
    },
    resolvedAutocomplete() {
      return this.mask && this.autocomplete === "one-time-code" ? "off" : this.autocomplete;
    },
    resolvedAriaLabel() {
      return this.ariaLabel ? this.ariaLabel : typeof this.$t == "function" ? this.$t("ui.pin.ariaLabel") : "Verification code";
    }
  },
  watch: {
    modelValue(e) {
      const t = this.normalizeValue(e);
      t !== e && this.$emit("update:modelValue", t);
    }
  },
  methods: {
    cellEl(e) {
      const t = this.$refs.cells;
      return Array.isArray(t) ? t[e] : t;
    },
    cellAriaLabel(e) {
      return typeof this.$t == "function" ? this.$t("ui.pin.cell", { n: e + 1, total: this.length }) : `Digit ${e + 1} of ${this.length}`;
    },
    normalizeChar(e) {
      if (!e) return "";
      if (this.type === "numeric")
        return /\d/.test(e) ? e : "";
      const t = e.toUpperCase();
      return /^[A-Z0-9]$/.test(t) ? t : "";
    },
    normalizeValue(e) {
      return String(e ?? "").split("").map((i) => this.normalizeChar(i)).filter(Boolean).slice(0, this.length).join("");
    },
    emitValue(e) {
      var i;
      const t = e.join("").slice(0, this.length);
      this.notifyFormDirty(), this.$emit("update:modelValue", t), t.length === this.length && (this.$emit("complete", t), (i = this.cellEl(this.length - 1)) == null || i.blur());
    },
    onCellInput(e, t) {
      const n = t.target.value.split("").map((u) => this.normalizeChar(u)).filter(Boolean);
      if (n.length === 0) {
        const u = [...this.cells];
        u[e] = "", this.emitValue(u);
        return;
      }
      const s = [...this.cells];
      let r = e;
      for (const u of n) {
        if (r >= this.length) break;
        s[r] = u, r += 1;
      }
      this.emitValue(s);
      const a = Math.min(r, this.length - 1);
      this.$nextTick(() => {
        var u, o;
        (u = this.cellEl(a)) == null || u.focus(), (o = this.cellEl(a)) == null || o.select();
      });
    },
    onCellKeydown(e, t) {
      var n, s;
      if (t.key === "Backspace") {
        t.preventDefault();
        const r = [...this.cells];
        if (r[e]) {
          r[e] = "", this.emitValue(r);
          return;
        }
        e > 0 && (r[e - 1] = "", this.emitValue(r), this.$nextTick(() => {
          var a;
          (a = this.cellEl(e - 1)) == null || a.focus();
        }));
        return;
      }
      const i = Ft(t.key, this.$el);
      i === "ArrowLeft" && e > 0 && (t.preventDefault(), (n = this.cellEl(e - 1)) == null || n.focus()), i === "ArrowRight" && e < this.length - 1 && (t.preventDefault(), (s = this.cellEl(e + 1)) == null || s.focus());
    },
    onCellFocus(e) {
      this.activeIndex = e, this.$emit("focus", e), this.$nextTick(() => {
        var t;
        (t = this.cellEl(e)) == null || t.select();
      });
    },
    onPaste(e) {
      var s;
      e.preventDefault();
      const t = ((s = e.clipboardData) == null ? void 0 : s.getData("text")) ?? "", i = this.normalizeValue(t);
      if (!i) return;
      this.emitValue(i.split(""));
      const n = Math.min(i.length, this.length) - 1;
      this.$nextTick(() => {
        var r;
        (r = this.cellEl(Math.max(0, n))) == null || r.focus();
      });
    }
  }
}, ud = ["aria-label", "data-mask"], dd = ["value", "type", "inputmode", "pattern", "disabled", "readonly", "autocomplete", "aria-label", "onInput", "onKeydown", "onFocus"];
function cd(e, t, i, n, s, r) {
  return l(), d("div", {
    role: "group",
    "aria-label": r.resolvedAriaLabel,
    "data-mask": i.mask ? "true" : void 0,
    style: ve({ "--ui-pin-cols": String(i.length) }),
    class: _([
      "ui-pin",
      r.isDisabled ? "pointer-events-none opacity-50" : "",
      e.$attrs.class
    ])
  }, [
    (l(!0), d(O, null, H(i.length, (a, u) => (l(), d("span", {
      key: u,
      class: "ui-pin-slot"
    }, [
      b("input", {
        ref_for: !0,
        ref: "cells",
        class: "ui-pin-cell",
        value: r.cells[u] ?? "",
        type: r.cellInputType,
        inputmode: i.type === "numeric" ? "numeric" : "text",
        pattern: i.type === "numeric" ? "[0-9]*" : void 0,
        disabled: i.disabled,
        readonly: i.readonly,
        autocomplete: u === 0 ? r.resolvedAutocomplete : "off",
        maxlength: "1",
        "aria-label": r.cellAriaLabel(u),
        onInput: (o) => r.onCellInput(u, o),
        onKeydown: (o) => r.onCellKeydown(u, o),
        onFocus: (o) => r.onCellFocus(u),
        onPaste: t[0] || (t[0] = (...o) => r.onPaste && r.onPaste(...o))
      }, null, 40, dd)
    ]))), 128))
  ], 14, ud);
}
const Yh = /* @__PURE__ */ F(ld, [["render", cd]]), hd = {
  name: "Radio",
  mixins: [ke],
  inject: {
    uiRadioGroup: {
      default: null
    }
  },
  props: {
    value: {
      type: [String, Number, Boolean],
      required: !0
    },
    label: {
      type: String,
      required: !0
    },
    description: {
      type: String,
      default: ""
    },
    /** `list` varyantında satırları eşit iç boşluklu kutu yapar; seçili satır dolgu ile vurgulanır (kenarlık yok). */
    highlight: {
      type: Boolean,
      default: !1
    }
  },
  computed: {
    groupVariant() {
      var e;
      return ((e = this.uiRadioGroup) == null ? void 0 : e.normalizedVariant) || "list";
    },
    isChecked() {
      if (!this.uiRadioGroup) return !1;
      const e = this.uiRadioGroup.modelValue;
      return e == null ? !1 : e === this.value || String(e) === String(this.value);
    },
    stringValue() {
      return String(this.value);
    }
  },
  mounted() {
    !this.uiRadioGroup && typeof import.meta < "u";
  },
  methods: {
    select() {
      this.uiRadioGroup && (this.notifyFormDirty(), this.uiRadioGroup.$emit("update:modelValue", this.value));
    }
  }
}, fd = ["name", "value", "checked"], md = {
  class: "ui-radio-indicator",
  "aria-hidden": "true"
}, pd = {
  key: 0,
  class: "ui-radio-dot"
}, gd = { class: "ui-radio-body" }, bd = { class: "ui-radio-label" }, yd = {
  key: 0,
  class: "ui-radio-description"
};
function vd(e, t, i, n, s, r) {
  var u;
  const a = C("ui-icon");
  return l(), d("label", {
    class: _([
      "ui-radio",
      `ui-radio--${r.groupVariant}`,
      {
        "ui-radio--checked": r.isChecked,
        "ui-radio--highlight": i.highlight
      }
    ]),
    onClick: t[1] || (t[1] = (...o) => r.select && r.select(...o)),
    onKeydown: [
      t[2] || (t[2] = Ht(V((...o) => r.select && r.select(...o), ["prevent"]), ["enter"])),
      t[3] || (t[3] = Ht(V((...o) => r.select && r.select(...o), ["prevent"]), ["space"]))
    ]
  }, [
    b("input", {
      type: "radio",
      name: (u = r.uiRadioGroup) == null ? void 0 : u.groupName,
      value: r.stringValue,
      checked: r.isChecked,
      class: "sr-only",
      onChange: t[0] || (t[0] = (...o) => r.select && r.select(...o))
    }, null, 40, fd),
    b("span", md, [
      r.isChecked ? (l(), d("span", pd)) : h("", !0)
    ]),
    b("span", gd, [
      b("span", bd, k(i.label), 1),
      i.description ? (l(), d("span", yd, k(i.description), 1)) : h("", !0)
    ]),
    r.groupVariant === "inset" && r.isChecked ? (l(), I(a, {
      key: 0,
      name: "check",
      type: "solid",
      size: "sm",
      class: "ui-radio-check",
      "aria-hidden": "true"
    })) : h("", !0)
  ], 34);
}
const Zh = /* @__PURE__ */ F(hd, [["render", vd]]), kd = ne("ui-radio-group"), Ri = ["list", "button", "inset"], Sd = ["vertical", "horizontal"], xd = {
  name: "RadioGroup",
  props: {
    modelValue: {
      type: [String, Number, Boolean],
      default: null
    },
    /**
     * `list` — satır listesi; `button` — kart seçenekleri;
     * `inset` — iOS seçim listesi: gruplu kartın satırları, seçili satırda sağda ✓ (daire yok).
     */
    variant: {
      type: String,
      default: "list",
      validator: (e) => Ri.includes(e)
    },
    /**
     * `list`: varsayılan dikey; `horizontal` yan yana.
     * `button`: varsayılan yatay; `vertical` alt alta (uzun açıklamalı plan seçimi vb.).
     */
    orientation: {
      type: String,
      default: null,
      validator: (e) => e == null || e === "" || Sd.includes(e)
    },
    /**
     * `button` + yatay: sabit sütun sayısı (dar dialog'da 3 seçenek yan yana).
     * `0` (varsayılan) — `auto-fit` ile genişliğe göre sarılır.
     */
    columns: {
      type: Number,
      default: 0,
      validator: (e) => Number.isInteger(e) && e >= 0 && e <= 6
    },
    /**
     * Yalnız `button`: kartlar kontrol boyuna iner (button / input ile aynı yükseklik ve köşe),
     * etiket tek satır ortalı, seçim dolgu ile gösterilir. Boş (varsayılan) — açıklamalı kart.
     */
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || ce.includes(e)
    },
    /** `radiogroup` erişilebilir adı */
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  data() {
    return { groupName: kd() };
  },
  computed: {
    normalizedVariant() {
      const e = this.variant || "list";
      return Ri.includes(e) ? e : "list";
    },
    effectiveOrientation() {
      return this.normalizedVariant === "button" ? this.orientation === "vertical" ? "vertical" : "horizontal" : this.orientation === "horizontal" ? "horizontal" : "vertical";
    },
    rootClass() {
      return M(
        "ui-radio-group",
        `ui-radio-group--${this.normalizedVariant}`,
        this.normalizedVariant === "list" && this.effectiveOrientation === "horizontal" ? "ui-radio-group--horizontal" : "",
        this.normalizedVariant === "button" && this.effectiveOrientation === "vertical" ? "ui-radio-group--vertical" : "",
        this.normalizedVariant === "button" && this.size ? `ui-radio-group--control ui-radio-group--control-${this.size}` : ""
      );
    }
  },
  methods: {
    rootStyle() {
      if (!(this.normalizedVariant !== "button" || this.effectiveOrientation !== "horizontal") && this.columns)
        return { gridTemplateColumns: `repeat(${this.columns}, minmax(0, 1fr))` };
    }
  },
  provide() {
    return {
      uiRadioGroup: this
    };
  }
}, wd = ["aria-label"];
function _d(e, t, i, n, s, r) {
  return l(), d("div", {
    class: _(r.rootClass),
    style: ve(r.rootStyle()),
    role: "radiogroup",
    "aria-label": i.ariaLabel || void 0
  }, [
    y(e.$slots, "default")
  ], 14, wd);
}
const Qh = /* @__PURE__ */ F(xd, [["render", _d]]), Td = {
  name: "Segment",
  components: { RouterLink: Hi },
  mixins: [Z, ke],
  inject: {
    uiSegmentGroup: {
      default: null
    }
  },
  props: {
    value: {
      type: [String, Number, Boolean],
      required: !0
    },
    label: {
      type: String,
      required: !0
    },
    /** Font Awesome ikon adı; `iconOnly` veya dar düzenlerde yalnız ikon gösterilir */
    icon: {
      type: String,
      default: null
    },
    iconType: oe,
    disabled: {
      type: Boolean,
      default: !1
    },
    /**
     * `vue-router` hedefi; verildiğinde segment `<a>` olarak çizilir (gezinme kapsülü).
     * Seçili durum yine grubun `modelValue` değerinden gelir; seçili bağlantı `aria-current="page"` alır.
     */
    to: {
      type: [String, Object],
      default: null
    }
  },
  computed: {
    ...Pe("iconType"),
    /** Varsayılan `duotone`; `icon-type` verilirse o kullanılır. */
    segmentIconType() {
      return this.iconType != null && this.iconType !== "" ? this.resolvedIconType : "duotone";
    },
    hasRouterTo() {
      return this.to != null && this.to !== "" && !this.disabled;
    },
    rootAttrs() {
      var t;
      if (this.hasRouterTo)
        return { to: this.to, "aria-current": this.isSelected ? "page" : void 0 };
      const e = !!((t = this.uiSegmentGroup) != null && t.navigation);
      return {
        type: "button",
        role: e ? void 0 : "radio",
        "aria-checked": e ? void 0 : this.isSelected ? "true" : "false",
        tabindex: e ? void 0 : this.rovingTabindex,
        disabled: this.disabled
      };
    },
    hasPrepend() {
      return !!this.$slots.prepend;
    },
    hasAppend() {
      return !!this.$slots.append;
    },
    hasAffixes() {
      return this.hasPrepend || this.hasAppend;
    },
    /** Radio grubunda tek Tab durağı: seçili segment; seçim yoksa hepsi odaklanabilir. */
    rovingTabindex() {
      var t;
      const e = (t = this.uiSegmentGroup) == null ? void 0 : t.modelValue;
      return e == null || e === "" || this.isSelected ? 0 : -1;
    },
    isSelected() {
      return this.uiSegmentGroup ? Object.is(this.uiSegmentGroup.modelValue, this.value) : !1;
    },
    iconOnly() {
      const e = this.uiSegmentGroup;
      return e ? typeof e.resolvedIconOnly == "boolean" ? e.resolvedIconOnly : !!e.iconOnly : !1;
    },
    showLabel() {
      return !this.iconOnly;
    },
    iconSize() {
      var t;
      const e = ((t = this.uiSegmentGroup) == null ? void 0 : t.resolvedSize) || "md";
      return this.iconOnly, e === "lg" ? "sm" : "xs";
    },
    segmentClass() {
      return [
        "ui-segment",
        { "ui-segment--selected": this.isSelected },
        this.icon && "ui-segment--with-icon",
        this.iconOnly && "ui-segment--icon-only",
        this.hasAffixes && "ui-segment--affixed"
      ];
    }
  },
  mounted() {
    !this.uiSegmentGroup && typeof import.meta < "u";
  },
  methods: {
    select() {
      this.disabled || !this.uiSegmentGroup || this.hasRouterTo || (this.notifyFormDirty(), this.uiSegmentGroup.$emit("update:modelValue", this.value));
    }
  }
}, Cd = {
  key: 0,
  class: "ui-segment-affix ui-segment-affix--prepend"
}, Id = {
  key: 1,
  class: "ui-segment-icon",
  "aria-hidden": "true"
}, Ad = {
  key: 2,
  class: "ui-segment-label"
}, Ld = {
  key: 3,
  class: "sr-only"
}, Fd = {
  key: 4,
  class: "ui-segment-affix ui-segment-affix--append"
};
function Dd(e, t, i, n, s, r) {
  const a = C("ui-icon");
  return l(), I(ye(r.hasRouterTo ? "RouterLink" : "button"), E(r.rootAttrs, {
    class: r.segmentClass,
    onClick: r.select
  }), {
    default: T(() => [
      r.hasPrepend ? (l(), d("span", Cd, [
        y(e.$slots, "prepend")
      ])) : h("", !0),
      i.icon ? (l(), d("span", Id, [
        x(a, {
          name: i.icon,
          type: r.segmentIconType,
          size: r.iconSize
        }, null, 8, ["name", "type", "size"])
      ])) : h("", !0),
      r.showLabel ? (l(), d("span", Ad, k(i.label), 1)) : i.label ? (l(), d("span", Ld, k(i.label), 1)) : h("", !0),
      r.hasAppend ? (l(), d("span", Fd, [
        y(e.$slots, "append")
      ])) : h("", !0)
    ]),
    _: 3
  }, 16, ["class", "onClick"]);
}
const Xh = /* @__PURE__ */ F(Td, [["render", Dd]]), Ed = 6, zd = 10, Od = 140, Md = 80, Bi = 340, Rd = "cubic-bezier(0.22, 1, 0.36, 1)", Bd = 1500, Pd = { x: 12, y: 10 }, Nd = { x: 6, y: 6 }, Pi = { stiffness: 460, damping: 30 }, ct = 40, Vd = 0.5, ht = (e, t, i) => Math.min(Math.max(e, t), i);
function $d() {
  var e, t;
  return !!((t = (e = window.matchMedia) == null ? void 0 : e.call(window, "(prefers-reduced-motion: reduce)")) != null && t.matches);
}
function Ir(e) {
  let t = e;
  for (let i = 0; t && i < 3; i += 1) {
    const { overflowX: n } = getComputedStyle(t);
    if ((n === "auto" || n === "scroll") && t.scrollWidth > t.clientWidth + 6) return t;
    t = t.parentElement;
  }
  return null;
}
function Gd(e) {
  let t = null, i = null, n = 0, s = 0, r = 0, a = 0, u = null, o = [], c = null;
  function m(p) {
    var v;
    t && t.over === p || ((v = e.root()) == null || v.querySelectorAll("[data-ui-indicator-over]").forEach((A) => A.removeAttribute("data-ui-indicator-over")), p == null || p.setAttribute("data-ui-indicator-over", ""), t && (t.over = p));
  }
  function f() {
    var p;
    clearTimeout(s), i = null, m(null), (p = e.root()) == null || p.removeAttribute("data-ui-indicator-dragging");
  }
  function g() {
    var v;
    clearTimeout(r), r = 0;
    for (const A of o) A.cancel();
    o = [];
    const p = e.indicator();
    p == null || p.removeAttribute("data-dragging"), p == null || p.removeAttribute("data-pressed"), p != null && p.firstElementChild && (p.firstElementChild.style.transform = ""), (v = e.root()) == null || v.removeAttribute("data-ui-indicator-pressed");
  }
  function w() {
    cancelAnimationFrame(a), clearTimeout(a);
    const p = u;
    u = null, p == null || p.click();
  }
  function S(p) {
    if (!t || p.pointerId !== t.pointerId || (t.x = p.clientX, t.active)) return;
    const v = p.clientX - t.startX, A = p.clientY - t.startY;
    if (Math.abs(A) > zd && Math.abs(A) > Math.abs(v)) {
      Ae(null);
      return;
    }
    Math.abs(v) >= Ed && Math.abs(v) >= Math.abs(A) && q();
  }
  function R(p) {
    !t || p.pointerId !== t.pointerId || (t.x = p.clientX, Ae(p.type === "pointerup" && t.active ? Se(Y()) : null));
  }
  function L(p) {
    p.preventDefault();
  }
  function N(p) {
    var A, D;
    const v = p ? "addEventListener" : "removeEventListener";
    window[v]("pointermove", S, { passive: !0 }), window[v]("pointerup", R), window[v]("pointercancel", R), (A = e.root()) == null || A[v]("dragstart", L), (D = e.root()) == null || D[v]("contextmenu", L);
  }
  function z(p) {
    if (t) return;
    c == null || c();
    const v = e.root(), A = e.indicator(), D = e.items(), P = D.find((re) => re.contains(p.target));
    if (!v || !A || !P) return;
    const $ = i ? i.item === P : e.isSelected(P), G = Ir(v);
    if (G && !$) return;
    u && w();
    const K = v.getBoundingClientRect(), se = v.offsetWidth > 0 && K.width / v.offsetWidth || 1, W = G == null ? void 0 : G.getBoundingClientRect();
    t = {
      pointerId: p.pointerId,
      startX: p.clientX,
      startY: p.clientY,
      x: p.clientX,
      active: !1,
      over: void 0,
      scroller: G,
      scrollerLeft: W == null ? void 0 : W.left,
      scrollerRight: W == null ? void 0 : W.right,
      scrollStart: (G == null ? void 0 : G.scrollLeft) || 0,
      scale: se,
      // Ekran → kapsayıcı koordinatı; kaydırma farkı `fingerLocal` içinde eklenir.
      origin: K.left + v.clientLeft * se - v.scrollLeft * se,
      stops: D.map((re) => ({ el: re, rect: e.measure(re) })).map(({ el: re, rect: fe }) => ({ el: re, rect: fe, center: fe.x + fe.width / 2 })).sort((re, fe) => re.center - fe.center),
      grow: 0,
      growV: 0,
      growPx: G ? Nd : Pd,
      reduced: $d(),
      center: 0,
      width: 0,
      speed: 0,
      offset: 0,
      last: 0,
      timer: 0
    }, N(!0), $ ? j() : t.timer = setTimeout(q, Od);
  }
  function j() {
    var p, v;
    (p = e.indicator()) == null || p.setAttribute("data-pressed", "true"), t.scroller || (v = e.root()) == null || v.setAttribute("data-ui-indicator-pressed", "true"), n || (t.last = performance.now(), n = requestAnimationFrame($e));
  }
  function q() {
    if (!t || t.active) return;
    clearTimeout(t.timer);
    const p = e.indicator(), v = e.root();
    if (!p || !v) return;
    const A = p.getBoundingClientRect(), D = X(A.left), P = X(A.right);
    for (const $ of o) $.cancel();
    o = [], clearTimeout(r), clearTimeout(s), i = null, t.active = !0, t.center = (D + P) / 2, t.width = P - D, t.y = t.stops[0].rect.y, t.offset = t.reduced ? 0 : t.center - Y(), p.setAttribute("data-dragging", "true"), v.setAttribute("data-ui-indicator-dragging", "true"), He(p), m(Se(Y())), j();
  }
  function X(p) {
    const v = t.scroller ? t.scroller.scrollLeft - t.scrollStart : 0;
    return (p - t.origin) / t.scale + v;
  }
  function Y() {
    return X(t.x);
  }
  function Se(p) {
    let v = null, A = 1 / 0;
    for (const { el: D, rect: P } of t.stops) {
      const $ = Math.max(P.x - p, p - (P.x + P.width), 0);
      $ < A && (A = $, v = D);
    }
    return v;
  }
  function ie(p) {
    const { stops: v } = t, A = v.findIndex((G) => G.center >= p);
    if (A === 0) return v[0].rect.width;
    if (A === -1) return v[v.length - 1].rect.width;
    const D = v[A - 1], P = v[A], $ = (p - D.center) / (P.center - D.center || 1);
    return D.rect.width + (P.rect.width - D.rect.width) * $;
  }
  function Ve(p) {
    const { scroller: v, x: A, scrollerLeft: D, scrollerRight: P } = t;
    if (!v) return;
    const $ = D + ct - A, G = A - (P - ct), K = ht(Math.max($, G) / ct, 0, 1);
    K > 0 && (v.scrollLeft += ($ > G ? -1 : 1) * K * Vd * p);
  }
  function $e(p) {
    n = 0;
    const v = e.indicator();
    if (!t || !v) return;
    const A = ht(p - t.last, 1, 32);
    if (t.last = p, !t.reduced) {
      const D = A / 1e3;
      t.growV += ((1 - t.grow) * Pi.stiffness - t.growV * Pi.damping) * D, t.grow += t.growV * D;
    }
    if (t.active) {
      Ve(A), t.offset *= Math.exp(-A / Md);
      const D = Y(), { stops: P } = t, $ = ht(D + t.offset, P[0].center, P[P.length - 1].center), G = Math.abs($ - t.center) / A;
      t.speed += (G - t.speed) * (1 - Math.exp(-A / 70)), t.center = $;
      const K = ie($);
      t.width += (K - t.width) * (1 - Math.exp(-A / 40)), m(Se(D));
    }
    He(v), n = requestAnimationFrame($e);
  }
  function Ge() {
    const p = t.width || t.stops[0].rect.width, v = t.stops[0].rect.height || 1, A = t.reduced ? 0 : Math.min(t.speed * 0.05, 0.07), D = 1 + t.grow * t.growPx.x / (p || 1) + (t.scroller ? 0 : A), P = 1 + t.grow * t.growPx.y / v - A / 2;
    return `scale(${D.toFixed(4)}, ${P.toFixed(4)})`;
  }
  function He(p) {
    t.active && (p.style.width = `${t.width.toFixed(2)}px`, p.style.transform = `translate3d(${(t.center - t.width / 2).toFixed(2)}px, ${t.y}px, 0)`), p.firstElementChild && (p.firstElementChild.style.transform = Ge());
  }
  function Ie() {
    const p = e.root(), v = (D) => {
      D.isTrusted && (D.preventDefault(), D.stopPropagation());
    }, A = setTimeout(() => c == null ? void 0 : c(), 300);
    c = () => {
      clearTimeout(A), p == null || p.removeEventListener("click", v, { capture: !0 }), c = null;
    }, p == null || p.addEventListener("click", v, { capture: !0 });
  }
  function Ae(p) {
    const v = t, A = e.indicator();
    if (N(!1), clearTimeout(v.timer), cancelAnimationFrame(n), n = 0, !A || !v.active && !A.hasAttribute("data-pressed")) {
      t = null;
      return;
    }
    const D = A.firstElementChild, P = Ge(), $ = v.reduced ? 0 : Bi, G = (K, se, W) => {
      $ && (K != null && K.animate) && o.push(K.animate([{ transform: se }, { transform: W }], { duration: $, easing: Rd }));
    };
    if (v.active) {
      const K = v.stops.find((Le) => e.isSelected(Le.el)), se = v.stops.find((Le) => Le.el === p) || K || v.stops[0], { rect: W } = se, re = `translate3d(${v.center - v.width / 2}px, ${v.y}px, 0) scaleX(${v.width / (W.width || 1)})`, fe = `translate3d(${W.x}px, ${W.y}px, 0) scaleX(1)`;
      if (A.style.width = `${W.width}px`, A.style.transform = `translate3d(${W.x}px, ${W.y}px, 0)`, G(A, re, fe), m(se.el), t = null, e.commit(W, { ...W, x: v.center - v.width / 2, width: v.width }, $), p && Ie(), p && !e.isSelected(p)) {
        i = { from: (K == null ? void 0 : K.el) || null, item: p };
        const Le = p.hasAttribute("aria-haspopup");
        s = setTimeout(() => {
          f(), e.sync();
        }, Le ? Bi : Bd), u = p, a = requestAnimationFrame(() => {
          a = setTimeout(w, 0);
        });
      } else
        f();
    }
    t = null, D && (D.style.transform = ""), G(D, P, "scale(1)"), r = setTimeout(g, $);
  }
  return {
    start: z,
    /** Sürüklenirken veya bırakılan öğenin seçimi beklenirken ölçüm göstergeyi yerinden oynatmaz. */
    blocks(p) {
      if (t != null && t.active) return !0;
      if (!i) return !1;
      if (p === i.from) return !0;
      const v = p === i.item;
      return f(), v || g(), !1;
    },
    destroy() {
      t && (clearTimeout(t.timer), N(!1)), cancelAnimationFrame(n), n = 0, t = null, c == null || c(), cancelAnimationFrame(a), clearTimeout(a), u = null, f(), g();
    }
  };
}
const De = /* @__PURE__ */ new Map();
function Hd(e, t) {
  const i = e.getBoundingClientRect();
  let n = e.parentElement;
  for (; n && n !== t; ) {
    const { overflowX: s, overflowY: r } = getComputedStyle(n);
    if (s !== "visible" || r !== "visible") {
      const a = n.getBoundingClientRect(), u = Math.min(i.right, a.right) - Math.max(i.left, a.left), o = Math.min(i.bottom, a.bottom) - Math.max(i.top, a.top);
      if (u < 1 || o < 1) return !0;
    }
    n = n.parentElement;
  }
  return !1;
}
const Ar = {
  data() {
    return {
      indicatorRect: null,
      indicatorInstant: !0,
      /** Büyüme animasyonunu her geçişte yeniden başlatmak için `a` / `b` arasında değişir. */
      indicatorPop: "",
      /** Kapsayıcı (veya kaydırma ebeveyni) yatayda taşıyor: sürükleme yalnız seçili öğeden başlar. */
      indicatorScrollable: !1
    };
  },
  computed: {
    indicatorRootAttrs() {
      if (!this.indicatorEnabled) return {};
      const e = { "data-ui-indicator": this.indicatorRect ? "ready" : "pending" };
      return this.indicatorDragEnabled && (e["data-ui-indicator-drag"] = this.indicatorScrollable ? "selected" : "all"), e;
    },
    /** Sürükleme açık mı — bileşen `indicatorItemSelector` ve `indicatorDraggable` sağlar. */
    indicatorDragEnabled() {
      return !!(this.indicatorEnabled && this.indicatorItemSelector && this.indicatorDraggable !== !1);
    },
    indicatorBind() {
      const e = this.indicatorRect;
      return {
        "aria-hidden": "true",
        "data-instant": this.indicatorInstant ? "true" : void 0,
        "data-pop": this.indicatorPop || void 0,
        style: e ? {
          width: `${e.width}px`,
          height: `${e.height}px`,
          transform: `translate3d(${e.x}px, ${e.y}px, 0)`,
          "--ui-indicator-radius": e.radius || void 0
        } : { opacity: "0" }
      };
    }
  },
  watch: {
    indicatorEnabled(e) {
      e ? this.$nextTick(() => this.startIndicator()) : this.stopIndicator();
    }
  },
  mounted() {
    this.indicatorEnabled && this.startIndicator();
  },
  beforeUnmount() {
    var e;
    this.stopIndicator(), (e = this._indicatorDrag) == null || e.destroy(), this._indicatorDrag = null;
  },
  methods: {
    /** Ölçüm kapsayıcısı — varsayılan bileşenin kökü; `ui-selection-indicator` üst öğeyi kullanır. */
    indicatorRootEl() {
      return this.$el;
    },
    startIndicator() {
      var i, n;
      const e = this.indicatorRootEl();
      if (!e || typeof window > "u") return;
      this.stopIndicator();
      const t = this.indicatorPersistKey || "";
      if (this._indicatorPersisted = t && De.get(t) || null, this.measureIndicator({ animate: !1 }), this._indicatorMutation = new MutationObserver((s) => {
        s.some(
          (a) => a.type === "childList" || a.target !== this.$refs.indicator && a.attributeName !== "style"
        ) && this.scheduleIndicator(!0);
      }), this._indicatorMutation.observe(e, {
        subtree: !0,
        childList: !0,
        attributes: !0,
        attributeFilter: ["class", "aria-selected", "aria-checked", "aria-expanded", "data-open", "hidden"]
      }), typeof ResizeObserver < "u") {
        this._indicatorResize = new ResizeObserver(() => this.scheduleIndicator(!1)), this._indicatorResize.observe(e);
        for (const s of e.children)
          s !== this.$refs.indicator && this._indicatorResize.observe(s);
      }
      (n = (i = document.fonts) == null ? void 0 : i.ready) == null || n.then(() => this.scheduleIndicator(!1));
    },
    stopIndicator() {
      var e, t;
      (e = this._indicatorMutation) == null || e.disconnect(), (t = this._indicatorResize) == null || t.disconnect(), this._indicatorMutation = null, this._indicatorResize = null, this._indicatorRaf != null && cancelAnimationFrame(this._indicatorRaf), this._indicatorRaf = null;
    },
    scheduleIndicator(e) {
      this._indicatorAnimate = !!(this._indicatorAnimate || e), this._indicatorRaf == null && (this._indicatorRaf = requestAnimationFrame(() => {
        this._indicatorRaf = null;
        const t = this._indicatorAnimate;
        this._indicatorAnimate = !1, this.measureIndicator({ animate: t });
      }));
    },
    indicatorRectOf(e) {
      const t = this.indicatorRootEl(), i = t.getBoundingClientRect(), n = e.getBoundingClientRect(), s = t.offsetWidth > 0 ? i.width / t.offsetWidth : 1, r = t.offsetHeight > 0 ? i.height / t.offsetHeight : 1, a = e.offsetWidth, u = e.offsetHeight, o = ((n.left + n.right) / 2 - i.left) / (s || 1) - t.clientLeft + t.scrollLeft, c = ((n.top + n.bottom) / 2 - i.top) / (r || 1) - t.clientTop + t.scrollTop;
      return {
        x: Math.round((o - a / 2) * 2) / 2,
        y: Math.round((c - u / 2) * 2) / 2,
        width: a,
        height: u,
        // Göstergenin köşesi seçili öğeninkini alır (segment hap, sidebar satırı farklı köşe).
        radius: getComputedStyle(e).borderTopLeftRadius,
        rootWidth: t.offsetWidth,
        rootHeight: t.offsetHeight
      };
    },
    measureIndicator({ animate: e }) {
      var o, c, m;
      if (this._indicatorHandoff) return;
      const t = this.indicatorRootEl(), i = (o = t == null ? void 0 : t.querySelector) == null ? void 0 : o.call(t, this.indicatorSelector);
      if ((c = this._indicatorDrag) != null && c.blocks(i)) return;
      if (!i || i.offsetWidth === 0 || Hd(i, t)) {
        this.indicatorRect = null;
        return;
      }
      (m = this._indicatorResize) == null || m.observe(i);
      const n = this.indicatorRectOf(i);
      this.indicatorScrollable = !!Ir(t);
      const s = this.indicatorRect, r = this.indicatorPersistKey || "";
      if (r && De.set(r, n), !s && r && this._indicatorPersisted) {
        const f = this._indicatorPersisted;
        if (this._indicatorPersisted = null, f.rootHeight === n.rootHeight && (f.x !== n.x || f.y !== n.y)) {
          this.indicatorInstant = !0, this.indicatorRect = f, this._indicatorHandoff = !0, requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              this._indicatorHandoff = !1, this.indicatorInstant = !1, this.indicatorPop = this.indicatorPop === "a" ? "b" : "a", this.indicatorRect = n;
            });
          });
          return;
        }
      }
      if (s && s.x === n.x && s.y === n.y && s.width === n.width && s.height === n.height)
        return;
      const a = s && s.rootWidth === n.rootWidth && s.rootHeight === n.rootHeight, u = !!s && a && e && (s.x !== n.x || s.y !== n.y);
      this.indicatorInstant = !u, u && (this.indicatorPop = this.indicatorPop === "a" ? "b" : "a"), this.indicatorRect = n, u || requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          this.indicatorInstant = !1;
        });
      });
    },
    /* ---------- Basılı tutma / sürükleme ---------- */
    indicatorItems() {
      const e = this.indicatorRootEl();
      return !e || !this.indicatorItemSelector ? [] : Array.from(e.querySelectorAll(this.indicatorItemSelector)).filter(
        (t) => t.offsetWidth > 0 && !t.disabled && t.getAttribute("aria-disabled") !== "true"
      );
    },
    onIndicatorPointerDown(e) {
      !this.indicatorDragEnabled || !this.indicatorRect || e.isPrimary === !1 || e.pointerType === "mouse" && e.button !== 0 || (this._indicatorDrag || (this._indicatorDrag = Gd({
        root: () => this.indicatorRootEl(),
        indicator: () => this.$refs.indicator,
        items: () => this.indicatorItems(),
        isSelected: (t) => t.matches(this.indicatorSelector),
        measure: (t) => this.indicatorRectOf(t),
        commit: (t, i, n) => {
          const s = this.indicatorPersistKey || "";
          s && (De.set(s, i), setTimeout(() => {
            De.get(s) === i && De.set(s, t);
          }, n)), this.indicatorPop = "", this.indicatorRect = t;
        },
        sync: () => this.scheduleIndicator(!0)
      })), this._indicatorDrag.start(e));
    }
  }
}, jd = ce, Kd = ["horizontal", "vertical"];
function Wd(e) {
  return typeof e == "boolean" || e === "mobile";
}
const Ud = {
  name: "SegmentGroup",
  mixins: [Z, Ar],
  inheritAttrs: !1,
  emits: ["update:modelValue"],
  data() {
    return {
      /** Kaydırılabilir grupta içerik gerçekten taşıyor mu — taşmıyorsa kırpma kapanır (gösterge büyümesi kesilmez). */
      overflowing: null
    };
  },
  props: {
    modelValue: {
      type: [String, Number, Boolean],
      default: null
    },
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || jd.includes(e)
    },
    /** `horizontal` (varsayılan) veya `vertical` — dar yan menü gibi düzenler */
    direction: {
      type: String,
      default: "horizontal",
      validator: (e) => Kd.includes(e)
    },
    /**
     * Yalnız ikon; etiketler ekran okuyucu için gizli kalır.
     * `true` — her zaman; `mobile` — yalnızca dar viewport (`max-width: 1023px`).
     */
    iconOnly: {
      type: [Boolean, String],
      default: !1,
      validator: Wd
    },
    /** false: başlık çubuğu gibi içeriğe göre genişlik (`w-full` değil) */
    block: {
      type: Boolean,
      default: !0
    },
    /**
     * Yatay taşmada grup içinde kaydırma; seçili segment ortalanır.
     * Varsayılan açık — dar kart / mobil’de etiketler patlamasın.
     * Dikey yönde etkisiz. `block=false` (fit) gruplarda da taşmayı keser.
     */
    scrollable: {
      type: Boolean,
      default: !0
    },
    /**
     * Seçili zemin yeni seçilinin arkasına kayarak geçer (yolda hafif büyür).
     * `false`: her segment kendi zeminini çizer (eski davranış).
     */
    animated: {
      type: Boolean,
      default: !0
    },
    /**
     * Gezinme kapsülü: segmentler `to` ile bağlantıdır, grup `radiogroup` rolü taşımaz.
     * Erişilebilir ad sarmalayan `<nav aria-label>` öğesinden gelir; `modelValue` etkin rotanın değeridir.
     */
    navigation: {
      type: Boolean,
      default: !1
    },
    /** `radiogroup` erişilebilir adı */
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  provide() {
    return {
      uiSegmentGroup: this
    };
  },
  computed: {
    resolvedSize() {
      return he(this.uiDefaults, this.size, { key: "controlSize", defaultSize: "md" });
    },
    /** Segment çocukları bunu okur (`iconOnly` ham prop değil). */
    resolvedIconOnly() {
      return this.iconOnly === "mobile" ? J() : !!this.iconOnly;
    },
    indicatorEnabled() {
      return this.animated;
    },
    indicatorSelector() {
      return ".ui-segment--selected";
    },
    indicatorItemSelector() {
      return ".ui-segment";
    },
    /** Basılı tutup sürükleyerek seçme yalnız yatay grupta. */
    indicatorDraggable() {
      return this.direction !== "vertical";
    },
    isScrollable() {
      return this.scrollable === !0 && this.direction !== "vertical";
    },
    rootClass() {
      return M(
        "ui-segment-group",
        this.block ? "ui-segment-group--block" : "ui-segment-group--fit",
        this.direction === "vertical" && "ui-segment-group--vertical",
        this.resolvedIconOnly && "ui-segment-group--icon-only",
        !this.block && this.direction !== "vertical" && "ui-segment-group--inline",
        this.isScrollable && "ui-segment-group--scrollable",
        this.indicatorEnabled && "ui-segment-group--indicator",
        this.resolvedSize !== "md" && `ui-segment-group--${this.resolvedSize}`,
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  },
  watch: {
    modelValue() {
      this.scheduleScrollSelected("smooth");
    },
    scrollable(e) {
      e && this.scheduleScrollSelected("auto");
    },
    isScrollable: {
      handler(e) {
        e ? this.$nextTick(() => this.watchOverflow()) : this.unwatchOverflow();
      }
    }
  },
  mounted() {
    this.scheduleScrollSelected("auto"), this.isScrollable && this.watchOverflow();
  },
  beforeUnmount() {
    this.unwatchOverflow(), this._scrollSelectedRaf != null && (cancelAnimationFrame(this._scrollSelectedRaf), this._scrollSelectedRaf = null);
  },
  methods: {
    watchOverflow() {
      this.unwatchOverflow();
      const e = this.$el;
      if (!e || typeof ResizeObserver > "u") return;
      const t = () => {
        let i = 1 / 0, n = -1 / 0;
        for (const s of e.children) {
          if (s === this.$refs.indicator) continue;
          const r = s.getBoundingClientRect();
          r.width !== 0 && (i = Math.min(i, r.left), n = Math.max(n, r.right));
        }
        this.overflowing = n > i && n - i > e.clientWidth + 1;
      };
      this._overflowResize = new ResizeObserver(t), this._overflowResize.observe(e);
      for (const i of e.children) this._overflowResize.observe(i);
      t();
    },
    unwatchOverflow() {
      var e;
      (e = this._overflowResize) == null || e.disconnect(), this._overflowResize = null, this.overflowing = null;
    },
    /**
     * WAI-ARIA Radio Group: ok tuşları seçimi değiştirir ve odağı taşır; grup tek Tab durağıdır
     * (seçili segment `tabindex=0`, diğerleri `-1`). Gezinme kapsülü (`navigation`) bağlantıdır, dahil değil.
     */
    onRadioKeydown(e) {
      if (this.navigation) return;
      const t = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[Ft(e.key, this.$el)], i = e.key === "Home" ? "first" : e.key === "End" ? "last" : null;
      if (!t && !i) return;
      const n = [...this.$el.querySelectorAll('[role="radio"]:not([disabled])')];
      if (!n.length) return;
      e.preventDefault();
      const s = n.indexOf(document.activeElement);
      let r;
      i === "first" ? r = 0 : i === "last" ? r = n.length - 1 : r = ((s < 0 ? 0 : s + t) % n.length + n.length) % n.length, n[r].click(), n[r].focus();
    },
    scheduleScrollSelected(e = "smooth") {
      this.isScrollable && (this._scrollSelectedRaf != null && cancelAnimationFrame(this._scrollSelectedRaf), this.$nextTick(() => {
        this._scrollSelectedRaf = requestAnimationFrame(() => {
          this._scrollSelectedRaf = null, this.scrollSelectedIntoView(e);
        });
      }));
    },
    scrollSelectedIntoView(e = "smooth") {
      if (!this.isScrollable) return;
      const t = this.$el;
      if (!t || typeof t.querySelector != "function") return;
      const i = t.querySelector(".ui-segment--selected");
      if (!i) return;
      const n = t.clientWidth;
      if (n <= 0) return;
      const s = Math.max(0, t.scrollWidth - n);
      if (s <= 0) return;
      const r = i.offsetLeft + i.offsetWidth / 2, a = Ye(t), u = Math.min(a ? 0 : s, Math.max(a ? -s : 0, r - n / 2));
      Math.abs(t.scrollLeft - u) < 1 || (typeof t.scrollTo == "function" ? t.scrollTo({ left: u, behavior: e }) : t.scrollLeft = u);
    }
  }
}, qd = ["role", "aria-label", "data-overflowing"];
function Yd(e, t, i, n, s, r) {
  return l(), d("div", E({
    class: r.rootClass,
    role: i.navigation ? void 0 : "radiogroup",
    "aria-label": !i.navigation && i.ariaLabel || void 0
  }, { ...r.passthroughAttrs, ...e.indicatorRootAttrs }, {
    "data-overflowing": r.isScrollable && s.overflowing != null ? String(s.overflowing) : void 0,
    onKeydown: t[0] || (t[0] = (...a) => r.onRadioKeydown && r.onRadioKeydown(...a)),
    onPointerdown: t[1] || (t[1] = (...a) => e.onIndicatorPointerDown && e.onIndicatorPointerDown(...a))
  }), [
    r.indicatorEnabled ? (l(), d("span", E({
      key: 0,
      ref: "indicator",
      class: "ui-selection-indicator"
    }, e.indicatorBind), [...t[2] || (t[2] = [
      b("span", { class: "ui-selection-indicator-fill" }, null, -1)
    ])], 16)) : h("", !0),
    y(e.$slots, "default")
  ], 16, qd);
}
const Jh = /* @__PURE__ */ F(Ud, [["render", Yd]]), Zd = {
  name: "Tag",
  components: { Badge: jn, Tooltip: Xi },
  props: {
    /** Ton — Badge ile aynı sözlük */
    color: {
      type: String,
      default: "secondary",
      validator: (e) => ["primary", "secondary", "success", "warning", "info", "danger"].includes(e)
    },
    variant: {
      type: String,
      default: "solid",
      validator: (e) => ["solid", "outline", "muted"].includes(e)
    },
    size: {
      type: String,
      default: "sm",
      validator: (e) => ["sm", "md", "lg"].includes(e)
    },
    removable: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["remove"],
  computed: {
    removeLabel() {
      return typeof this.$t == "function" ? this.$t("ui.tag.remove") : "Kaldır";
    }
  }
}, Qd = ["aria-label"];
function Xd(e, t, i, n, s, r) {
  const a = C("ui-icon"), u = C("Tooltip"), o = C("Badge");
  return l(), I(o, {
    color: i.color,
    variant: i.variant,
    size: i.size,
    class: "ui-tag max-w-[min(100%,14rem)] shrink-0"
  }, it({
    default: T(() => [
      y(e.$slots, "default")
    ]),
    _: 2
  }, [
    i.removable ? {
      name: "append",
      fn: T(() => [
        x(u, {
          label: r.removeLabel,
          placement: "bottom"
        }, {
          default: T(() => [
            b("button", {
              type: "button",
              class: "ui-tag-remove",
              "aria-label": r.removeLabel,
              onClick: t[0] || (t[0] = V((c) => e.$emit("remove"), ["stop"]))
            }, [
              x(a, {
                name: "xmark",
                size: "xs"
              })
            ], 8, Qd)
          ]),
          _: 1
        }, 8, ["label"])
      ]),
      key: "0"
    } : void 0
  ]), 1032, ["color", "variant", "size"]);
}
const Jd = /* @__PURE__ */ F(Zd, [["render", Xd]]), ec = ne("ui-select"), tc = ["field", "inline"], ic = ce, rc = {
  name: "Select",
  mixins: [Z, Mt, ke],
  components: { Tag: Jd },
  inheritAttrs: !1,
  props: {
    /**
     * Açılış biçimi (`ui-popover` `presentation`): `auto` telefonda dialog, masaüstünde panel;
     * `popover` her zaman panel; `dialog` her zaman dialog.
     */
    presentation: {
      type: String,
      default: "auto",
      validator: (e) => ["auto", "popover", "dialog"].includes(e)
    },
    variant: {
      type: String,
      default: "field",
      validator: (e) => tc.includes(e)
    },
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || ic.includes(e)
    },
    modelValue: {
      type: [String, Number, Boolean, Array],
      default: void 0
    },
    /** Çoklu seçim — `modelValue` dizi; tetikleyicide etiketler + arama, listede onay işareti */
    multiple: {
      type: Boolean,
      default: !1
    },
    options: {
      type: Array,
      default: () => []
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    loading: {
      type: Boolean,
      default: !1
    },
    placeholder: {
      type: String,
      default: void 0
    },
    clearable: {
      type: Boolean,
      default: !1
    },
    filterable: {
      type: Boolean,
      default: !1
    },
    filterPlaceholder: {
      type: String,
      default: ""
    },
    /** Tetikleyici sol ikon (`ui-icon` `name`) */
    prefixIcon: {
      type: String,
      default: null
    },
    name: {
      type: String,
      default: void 0
    },
    id: {
      type: String,
      default: void 0
    },
    ariaDescribedby: {
      type: String,
      default: void 0
    },
    block: {
      type: Boolean,
      default: !0
    },
    matchTriggerWidth: {
      type: Boolean,
      default: !0
    },
    /**
     * Seçenek panelinin sabit genişliği (ör. `'18rem'`). Özel `#trigger` ile açılan
     * ve seçenekleri açılınca yüklenen listelerde panel boş/iskelet hâliyle daralmaz.
     */
    width: {
      type: [String, Number],
      default: null
    },
    scrollListThreshold: {
      type: Number,
      default: 6
    },
    /** Sunucu tarafı arama — liste yerel filtrelenmez; `filter-change` yayınlanır */
    remoteFilter: {
      type: Boolean,
      default: !1
    },
    /** Liste açık durumu — `v-model:open` ile kontrol edilebilir */
    open: {
      type: Boolean,
      default: void 0
    }
  },
  emits: ["update:modelValue", "change", "update:open", "filter-change"],
  data() {
    const e = ec(), t = e.slice(10);
    return {
      fallbackId: e,
      fallbackListboxId: `ui-select-listbox-${t}`,
      menuOpen: this.open ?? !1,
      filterQuery: "",
      filterDebounceTimer: null,
      /** Klavye / fare vurgusu — `aria-activedescendant`; odak tetikleyicide veya aramada kalır. */
      activeIndex: -1
    };
  },
  computed: {
    /**
     * Form satırındaki tüm kontroller aynı yükseklikte kalır; `ui-form-row primary`
     * yalnızca odak hedefidir, boyutu büyütmez. Büyük alan gerekiyorsa `size="lg"` verilir.
     */
    resolvedSize() {
      return he(this.uiDefaults, this.size, { key: "controlSize", defaultSize: "md" });
    },
    /** Popover seçenekleri tetikleyici ile aynı boyutta (sm/md/lg). */
    optionButtonSize() {
      return this.resolvedSize;
    },
    emptyStateSize() {
      return this.resolvedSize === "lg" ? "md" : "sm";
    },
    listboxClass() {
      return this.resolvedSize !== "md" ? `ui-select-listbox--${this.resolvedSize}` : void 0;
    },
    filterInputClass() {
      return this.resolvedSize !== "md" ? `ui-select-filter-input--${this.resolvedSize}` : void 0;
    },
    rootClass() {
      const e = this.variant === "inline";
      return M(
        "ui-select",
        e && "ui-select--inline",
        !e && this.block && "ui-select--block w-full",
        !e && !this.block && "w-auto shrink-0",
        this.resolvedSize !== "md" && `ui-select--${this.resolvedSize}`,
        this.multiple && "ui-select--multiple",
        this.isFilterable && "ui-select--filterable",
        this.isDisabled && "pointer-events-none opacity-50",
        this.$attrs.class
      );
    },
    isFilterable() {
      return this.filterable || this.multiple;
    },
    showPopoverHeader() {
      return this.isFilterable && !this.multiple;
    },
    listboxRole() {
      return "listbox";
    },
    resolvedMatchTriggerWidth() {
      return this.variant === "inline" ? !1 : this.matchTriggerWidth;
    },
    isDisabled() {
      return this.disabled;
    },
    resolvedId() {
      return this.id != null && this.id !== "" ? this.id : this.formFieldId || this.fallbackId;
    },
    activeOptionId() {
      return this.activeIndex >= 0 && this.activeIndex < this.filteredOptions.length ? this.optionId(this.activeIndex) : void 0;
    },
    listboxId() {
      const e = this.id || this.formFieldId;
      return e ? `${e}-listbox` : this.fallbackListboxId;
    },
    resolvedPlaceholder() {
      return this.placeholder !== void 0 && this.placeholder !== null ? this.placeholder : typeof this.$t == "function" ? this.$t("ui.select.placeholder") : "Seçiniz";
    },
    normalizedOptions() {
      const e = this.resolvedPlaceholder;
      return (this.options || []).map((t) => t != null && typeof t == "object" && "value" in t && "label" in t ? { ...t, value: t.value, label: t.label } : { value: t, label: String(t) }).filter((t) => {
        if (t.value === "" || t.value == null) return !1;
        const i = String(t.label), n = String(t.value);
        return i !== e && n !== e;
      });
    },
    filteredOptions() {
      if (!this.isFilterable || this.remoteFilter)
        return this.normalizedOptions;
      const e = this.normalizeFilter(this.filterQuery);
      return e ? this.normalizedOptions.filter(
        (t) => this.normalizeFilter(t.label).includes(e) || this.normalizeFilter(String(t.value)).includes(e) || this.normalizeFilter(t.description || "").includes(e) || this.normalizeFilter(t.badge || "").includes(e)
      ) : this.normalizedOptions;
    },
    selectedValues() {
      return this.multiple ? Array.isArray(this.modelValue) ? this.modelValue.filter((e) => e !== "" && e != null) : [] : [];
    },
    stringValue() {
      return this.multiple || this.modelValue === "" || this.modelValue == null ? "" : String(this.modelValue);
    },
    hiddenFieldValue() {
      return this.multiple ? this.selectedValues.map((e) => String(e)).join(",") : this.stringValue;
    },
    isPlaceholderDisplay() {
      return this.multiple ? !1 : this.stringValue === "";
    },
    displayLabel() {
      if (this.isPlaceholderDisplay)
        return this.resolvedPlaceholder;
      const e = this.normalizedOptions.find((t) => String(t.value) === this.stringValue);
      return e ? e.label : this.stringValue;
    },
    selectedDisplayStyle() {
      if (this.multiple || this.isPlaceholderDisplay) return;
      const e = this.normalizedOptions.find((t) => String(t.value) === this.stringValue);
      return this.optionDisplayStyle(e);
    },
    multipleInputPlaceholder() {
      return this.selectedValues.length > 0 ? "" : this.resolvedPlaceholder;
    },
    showClearButton() {
      return this.isDisabled ? !1 : this.multiple ? this.clearable && this.selectedValues.length > 0 : this.clearable && this.stringValue !== "";
    },
    clearAriaLabel() {
      return typeof this.$t == "function" ? this.$t("ui.select.clear") : "Clear selection";
    },
    resolvedFilterPlaceholder() {
      return this.filterPlaceholder ? this.filterPlaceholder : typeof this.$t == "function" ? this.$t("ui.select.filterPlaceholder") : "Search…";
    },
    noResultsText() {
      return typeof this.$t == "function" ? this.$t("ui.select.noResults") : "No results";
    },
    emptyOptionsText() {
      return typeof this.$t == "function" ? this.$t("ui.select.empty") : "No options";
    },
    resolvedLoadingLabel() {
      return typeof this.$t == "function" ? this.$t("ui.select.loading") : "Loading…";
    },
    triggerPassthrough() {
      const e = /* @__PURE__ */ new Set(["class", "style", "id", "disabled", "name"]), t = {};
      for (const [i, n] of Object.entries(this.$attrs))
        e.has(i) || (t[i] = n);
      return t;
    },
    optionCount() {
      return this.normalizedOptions.length;
    },
    useScrollListMode() {
      return this.isFilterable ? !0 : this.optionCount > this.scrollListThreshold;
    },
    alignSelectedToTrigger() {
      return !this.useScrollListMode;
    }
  },
  watch: {
    filterQuery(e) {
      this.activeIndex = this.filteredOptions.length ? 0 : -1, this.multiple && !this.menuOpen && !this.isDisabled && String(e ?? "").length > 0 && (this.menuOpen = !0), this.remoteFilter && (this.filterDebounceTimer && clearTimeout(this.filterDebounceTimer), this.filterDebounceTimer = setTimeout(() => {
        this.$emit("filter-change", String(e ?? "").trim());
      }, 300));
    },
    open(e) {
      e != null && e !== this.menuOpen && (this.menuOpen = e);
    },
    menuOpen(e) {
      if (e !== this.open && this.$emit("update:open", e), !e) {
        this.filterDebounceTimer && (clearTimeout(this.filterDebounceTimer), this.filterDebounceTimer = null), this.filterQuery = "", this.activeIndex = -1;
        return;
      }
      this.activeIndex = this.initialActiveIndex(), this.$nextTick(() => {
        this.isFilterable && this.focusSearch(), (this.useScrollListMode || this.isListboxScrollable()) && this.scrollSelectedIntoView();
      });
    }
  },
  methods: {
    /** Odaktaki arama kutusuna tekrar tıklama odağı kaçırmasın; ilk dokunuşta odak alınabilsin (dialog sunumu). */
    onFilterMousedown(e) {
      document.activeElement === e.target && e.preventDefault();
    },
    /**
     * Tetikleyici öznitelikleri. Tek seçim: `button` combobox tetikleyicisi. Çoklu seçim: kapsayıcı
     * `div` — içinde etiket silme düğmeleri ve arama input'u olduğundan `button` içinde iç içe
     * etkileşim oluşuyordu (axe nested-interactive). Aramalı çoklu seçimde combobox rolü input'tadır;
     * aramasızda kapsayıcı odaklanabilir combobox olur.
     */
    triggerAttrs(e) {
      const t = {
        "aria-expanded": e ? "true" : "false",
        "aria-haspopup": this.listboxRole,
        "aria-controls": e ? this.listboxId : void 0,
        "aria-activedescendant": e ? this.activeOptionId : void 0,
        "aria-describedby": this.formFieldDescribedBy(this.ariaDescribedby),
        "aria-invalid": this.formFieldInvalid
      };
      return this.multiple ? this.isFilterable ? { "aria-disabled": this.isDisabled ? "true" : void 0 } : {
        id: this.resolvedId,
        role: "combobox",
        tabindex: this.isDisabled ? -1 : 0,
        "aria-disabled": this.isDisabled ? "true" : void 0,
        ...t,
        ...this.triggerPassthrough
      } : { type: "button", id: this.resolvedId, disabled: this.isDisabled, ...t, ...this.triggerPassthrough };
    },
    normalizeFilter(e) {
      return String(e ?? "").trim().toLocaleLowerCase();
    },
    focusSearch() {
      var t;
      const e = this.multiple ? this.$refs.searchInput : this.$refs.filterInput;
      e && typeof e.focus == "function" && (e.focus(), (t = e.select) == null || t.call(e));
    },
    onSearchInputActivate() {
      this.isDisabled || this.menuOpen || (this.menuOpen = !0);
    },
    onTriggerClick(e) {
      this.isDisabled || (e(), this.multiple && this.menuOpen && this.$nextTick(() => this.focusSearch()));
    },
    isListboxScrollable() {
      const e = this.$refs.listbox;
      return e ? e.scrollHeight > e.clientHeight + 2 : !1;
    },
    scrollSelectedIntoView() {
      const e = this.$refs.listbox;
      if (!e) return;
      const t = e.querySelector('[role="option"][aria-selected="true"]');
      t && t.scrollIntoView({ block: "nearest", inline: "nearest" });
    },
    labelForValue(e) {
      const t = this.normalizedOptions.find((i) => String(i.value) === String(e));
      return t ? t.label : String(e);
    },
    optionDisplayStyle(e) {
      if (!(!e || typeof e != "object")) {
        if (e.style && typeof e.style == "object") return e.style;
        if (typeof e.fontFamily == "string" && e.fontFamily.trim())
          return { fontFamily: e.fontFamily.trim() };
      }
    },
    isSelected(e) {
      return this.multiple ? this.selectedValues.some((t) => String(t) === String(e.value)) : String(e.value) === this.stringValue;
    },
    pick(e, t) {
      if (this.multiple) {
        this.toggleValue(e), this.$nextTick(() => this.focusSearch());
        return;
      }
      this.notifyFormDirty(), this.$emit("update:modelValue", e.value), this.$emit("change", { type: "change", target: { value: String(e.value) } }), this.menuOpen = !1, t();
    },
    toggleValue(e) {
      const t = Array.isArray(this.modelValue) ? [...this.modelValue] : [], i = t.findIndex((n) => String(n) === String(e.value));
      i >= 0 ? t.splice(i, 1) : t.push(e.value), this.notifyFormDirty(), this.$emit("update:modelValue", t), this.$emit("change", { type: "change", target: { value: t.map(String).join(",") } });
    },
    removeValue(e) {
      if (!this.multiple) return;
      const t = Array.isArray(this.modelValue) ? [...this.modelValue] : [], i = t.findIndex((n) => String(n) === String(e));
      i < 0 || (t.splice(i, 1), this.notifyFormDirty(), this.$emit("update:modelValue", t), this.$emit("change", { type: "change", target: { value: t.map(String).join(",") } }));
    },
    clearSelection() {
      this.multiple ? (this.notifyFormDirty(), this.$emit("update:modelValue", []), this.$emit("change", { type: "change", target: { value: "" } })) : (this.notifyFormDirty(), this.$emit("update:modelValue", ""), this.$emit("change", { type: "change", target: { value: "" } })), this.menuOpen = !1;
    },
    optionId(e) {
      return `${this.listboxId}-option-${e}`;
    },
    /** Açılışta seçili seçenek (yoksa ilki) vurgulanır. */
    initialActiveIndex() {
      if (!this.filteredOptions.length) return -1;
      const e = this.filteredOptions.findIndex((t) => this.isSelected(t));
      return e >= 0 ? e : 0;
    },
    moveActive(e) {
      const t = this.filteredOptions.length;
      t && (this.activeIndex = Math.max(0, Math.min(t - 1, e)), this.$nextTick(() => {
        var n;
        const i = this.activeOptionId && document.getElementById(this.activeOptionId);
        (n = i == null ? void 0 : i.scrollIntoView) == null || n.call(i, { block: "nearest", inline: "nearest" });
      }));
    },
    /**
     * Liste gezinmesi — ↑ ↓ Home End; tetikleyici, panel araması ve çoklu arama aynı yolu kullanır.
     * @returns {boolean} tuş işlendi mi
     */
    handleListKey(e) {
      const i = {
        ArrowDown: () => this.activeIndex + 1,
        ArrowUp: () => this.activeIndex - 1,
        Home: () => 0,
        End: () => this.filteredOptions.length - 1,
        PageDown: () => this.activeIndex + 8,
        PageUp: () => this.activeIndex - 8
      };
      return i[e.key] ? (e.preventDefault(), this.menuOpen ? (this.moveActive(i[e.key]()), !0) : ((e.key === "ArrowDown" || e.key === "ArrowUp") && (this.menuOpen = !0), !0)) : !1;
    },
    /** Vurgulanan seçeneği seçer; tek seçimde odak tetikleyiciye döner (panel araması kapanır). */
    pickActive(e) {
      const t = this.filteredOptions[this.activeIndex];
      return t ? (this.pick(t, e), this.multiple || this.$nextTick(() => {
        var i, n, s, r;
        return (r = (s = (n = (i = this.$el) == null ? void 0 : i.querySelector) == null ? void 0 : n.call(i, ".ui-select-field")) == null ? void 0 : s.focus) == null ? void 0 : r.call(s);
      }), !0) : !1;
    },
    onTriggerKeydown(e, t) {
      if (!this.isDisabled) {
        if (this.multiple) {
          if (this.isFilterable || e.target !== e.currentTarget || this.handleListKey(e)) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault(), this.menuOpen ? this.pickActive(() => {
            }) : t();
            return;
          }
          this.handleTypeahead(e);
          return;
        }
        if (!this.handleListKey(e)) {
          if (this.menuOpen && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault(), this.pickActive(() => {
            });
            return;
          }
          this.isFilterable || this.handleTypeahead(e);
        }
      }
    },
    /** Aramasız listede yazarak arama: açık menüde basılan harflerle başlayan seçeneği vurgular. */
    handleTypeahead(e) {
      if (!this.menuOpen || !ir(e)) return;
      this.typeahead || (this.typeahead = rr());
      const t = this.filteredOptions.map((n) => String(n.label ?? "")), i = this.typeahead(e.key, t, this.activeIndex);
      i < 0 || (e.preventDefault(), this.moveActive(i));
    },
    onFilterKeydown(e, t) {
      if (!this.handleListKey(e)) {
        if (e.key === "Enter") {
          e.preventDefault(), this.pickActive(t) || this.pickFirstFiltered(t);
          return;
        }
        e.key === "Escape" && (e.preventDefault(), t(), this.$nextTick(() => {
          var i, n, s, r;
          return (r = (s = (n = (i = this.$el) == null ? void 0 : i.querySelector) == null ? void 0 : n.call(i, ".ui-select-field")) == null ? void 0 : s.focus) == null ? void 0 : r.call(s);
        }));
      }
    },
    pickFirstFiltered(e) {
      if (this.filteredOptions.length === 0) return;
      const t = this.filteredOptions[0];
      if (this.multiple) {
        this.isSelected(t) || this.toggleValue(t);
        return;
      }
      this.pick(t, e);
    },
    onSearchKeydown(e) {
      if (!this.handleListKey(e)) {
        if (e.key === "Enter") {
          if (e.preventDefault(), !this.menuOpen) {
            this.menuOpen = !0;
            return;
          }
          this.pickActive(() => {
          }) || this.pickFirstFiltered(() => {
          });
          return;
        }
        if (e.key === "Escape") {
          if (!this.menuOpen) return;
          e.preventDefault(), this.menuOpen = !1;
          return;
        }
        if (this.multiple && e.key === "Backspace" && !this.filterQuery && this.selectedValues.length > 0) {
          e.preventDefault();
          const t = this.selectedValues[this.selectedValues.length - 1];
          this.removeValue(t);
        }
      }
    }
  }
}, nc = ["name", "value"], sc = {
  key: 0,
  class: "ui-select-prefix inline-flex shrink-0 items-center text-muted-foreground",
  "aria-hidden": "true"
}, ac = {
  key: 1,
  class: "ui-select-values-inner"
}, oc = ["placeholder", "id", "aria-label", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-describedby", "aria-invalid", "disabled"], lc = {
  key: 2,
  class: "ui-select-value ui-select-value--placeholder",
  "data-popover-align": ""
}, uc = { class: "ui-select-field-suffix" }, dc = ["aria-label"], cc = {
  class: "ui-select-chevron",
  "aria-hidden": "true"
}, hc = ["data-size", "placeholder", "aria-label", "aria-activedescendant", "aria-controls", "onKeydown"], fc = ["id", "data-size", "role", "aria-multiselectable", "aria-labelledby"], mc = {
  key: 0,
  class: "flex flex-col gap-2 px-1 py-2"
}, pc = { class: "flex w-full min-w-0 items-center justify-between gap-2" }, gc = {
  key: 1,
  class: "shrink-0 text-muted-foreground"
};
function bc(e, t, i, n, s, r) {
  const a = C("ui-icon"), u = C("Tag"), o = C("ui-skeleton"), c = C("ui-badge"), m = C("ui-button"), f = C("ui-empty"), g = C("ui-popover");
  return l(), d("div", {
    class: _(r.rootClass)
  }, [
    i.name ? (l(), d("input", {
      key: 0,
      type: "hidden",
      name: i.name,
      value: r.hiddenFieldValue
    }, null, 8, nc)) : h("", !0),
    x(g, {
      presentation: i.presentation,
      open: s.menuOpen,
      "onUpdate:open": t[7] || (t[7] = (w) => s.menuOpen = w),
      placement: "bottom-start",
      "match-trigger-width": i.matchTriggerWidth && !e.$slots.trigger,
      width: i.width,
      disabled: r.isDisabled,
      "align-selected-option-to-trigger": r.alignSelectedToTrigger
    }, it({
      trigger: T(({ open: w, toggle: S, close: R }) => [
        y(e.$slots, "trigger", {
          open: w,
          toggle: S,
          close: R,
          label: r.displayLabel,
          hasValue: !r.isPlaceholderDisplay
        }, () => [
          (l(), I(ye(i.multiple ? "div" : "button"), E({
            class: ["ui-select-field", {
              "ui-select-field--values": i.multiple,
              "ui-select-field--bare": i.variant === "inline",
              "ui-select-field--disabled": i.multiple && r.isDisabled
            }]
          }, r.triggerAttrs(w), {
            onClick: (L) => r.onTriggerClick(S),
            onKeydown: (L) => r.onTriggerKeydown(L, S)
          }), {
            default: T(() => [
              i.prefixIcon ? (l(), d("span", sc, [
                x(a, {
                  name: i.prefixIcon,
                  size: "xs"
                }, null, 8, ["name"])
              ])) : h("", !0),
              i.multiple ? (l(), d("div", ac, [
                (l(!0), d(O, null, H(r.selectedValues, (L) => (l(), I(u, {
                  key: String(L),
                  color: "primary",
                  variant: "muted",
                  size: "sm",
                  removable: "",
                  onRemove: (N) => r.removeValue(L)
                }, {
                  default: T(() => [
                    B(k(r.labelForValue(L)), 1)
                  ]),
                  _: 2
                }, 1032, ["onRemove"]))), 128)),
                r.isFilterable ? gt((l(), d("input", {
                  key: 0,
                  ref: "searchInput",
                  "onUpdate:modelValue": t[0] || (t[0] = (L) => s.filterQuery = L),
                  type: "text",
                  class: _(["ui-select-values-input", {
                    "ui-select-values-input--solo": !r.selectedValues.length,
                    "ui-select-values-input--open": s.menuOpen
                  }]),
                  placeholder: r.multipleInputPlaceholder,
                  id: r.resolvedId,
                  role: "combobox",
                  "aria-label": r.resolvedFilterPlaceholder,
                  "aria-haspopup": "listbox",
                  "aria-expanded": s.menuOpen ? "true" : "false",
                  "aria-controls": s.menuOpen ? r.listboxId : void 0,
                  "aria-activedescendant": s.menuOpen ? r.activeOptionId : void 0,
                  "aria-describedby": e.formFieldDescribedBy(i.ariaDescribedby),
                  "aria-invalid": e.formFieldInvalid,
                  autocomplete: "off",
                  disabled: r.isDisabled,
                  onClick: t[1] || (t[1] = V((...L) => r.onSearchInputActivate && r.onSearchInputActivate(...L), ["stop"])),
                  onFocus: t[2] || (t[2] = (...L) => r.onSearchInputActivate && r.onSearchInputActivate(...L)),
                  onKeydown: t[3] || (t[3] = (...L) => r.onSearchKeydown && r.onSearchKeydown(...L))
                }, null, 42, oc)), [
                  [jt, s.filterQuery]
                ]) : h("", !0)
              ])) : i.loading ? (l(), d("span", lc, k(r.resolvedLoadingLabel), 1)) : (l(), d("span", E({
                key: 3,
                class: ["ui-select-value", { "ui-select-value--placeholder": r.isPlaceholderDisplay }]
              }, r.selectedDisplayStyle ? { style: r.selectedDisplayStyle } : {}, { "data-popover-align": "" }), k(r.displayLabel), 17)),
              b("span", uc, [
                r.showClearButton ? (l(), d("button", {
                  key: 0,
                  type: "button",
                  class: "ui-select-clear",
                  "aria-label": r.clearAriaLabel,
                  onClick: t[4] || (t[4] = V((...L) => r.clearSelection && r.clearSelection(...L), ["stop"]))
                }, [
                  x(a, {
                    name: "xmark",
                    size: "xs"
                  })
                ], 8, dc)) : h("", !0),
                b("span", cc, [
                  x(a, {
                    name: "chevron-down",
                    size: "xs"
                  })
                ])
              ])
            ]),
            _: 1
          }, 16, ["class", "onClick", "onKeydown"]))
        ])
      ]),
      content: T(({ close: w }) => [
        b("div", {
          ref: "listbox",
          id: r.listboxId,
          class: _(["ui-select-listbox", r.listboxClass]),
          "data-size": r.resolvedSize,
          role: r.listboxRole,
          "aria-multiselectable": i.multiple ? "true" : void 0,
          "aria-labelledby": r.resolvedId
        }, [
          i.loading && !r.filteredOptions.length ? (l(), d("div", mc, [
            (l(), d(O, null, H(3, (S) => x(o, {
              key: S,
              variant: "line",
              class: _(S === 3 ? "max-w-[72%]" : void 0)
            }, null, 8, ["class"])), 64))
          ])) : r.filteredOptions.length ? (l(!0), d(O, { key: 1 }, H(r.filteredOptions, (S, R) => (l(), I(m, {
            id: r.optionId(R),
            key: String(S.value),
            variant: "ghost",
            color: "secondary",
            size: r.optionButtonSize,
            block: "",
            "text-align": "left",
            role: "option",
            class: _(["ui-select-option", {
              "ui-select-option--selected": r.isSelected(S),
              "ui-select-option--active": R === s.activeIndex
            }]),
            "suffix-icon": r.isSelected(S) ? "check" : void 0,
            "aria-selected": r.isSelected(S) ? "true" : "false",
            tabindex: "-1",
            onClick: (L) => r.pick(S, w),
            onMousemove: (L) => s.activeIndex = R
          }, {
            default: T(() => [
              y(e.$slots, "option", {
                option: S,
                selected: r.isSelected(S)
              }, () => [
                b("span", pc, [
                  b("span", E({
                    "data-popover-align": "",
                    class: "min-w-0 truncate"
                  }, { ref_for: !0 }, r.optionDisplayStyle(S) ? { style: r.optionDisplayStyle(S) } : {}), k(S.label), 17),
                  S.badge ? (l(), I(c, {
                    key: 0,
                    color: S.badgeColor || "secondary",
                    variant: S.badgeVariant || "solid",
                    size: "xs"
                  }, {
                    default: T(() => [
                      B(k(S.badge), 1)
                    ]),
                    _: 2
                  }, 1032, ["color", "variant"])) : S.description ? (l(), d("span", gc, k(S.description), 1)) : h("", !0)
                ])
              ])
            ]),
            _: 2
          }, 1032, ["id", "size", "class", "suffix-icon", "aria-selected", "onClick", "onMousemove"]))), 128)) : r.isFilterable && s.filterQuery ? (l(), I(f, {
            key: 2,
            icon: "magnifying-glass",
            size: r.emptyStateSize,
            title: r.noResultsText
          }, null, 8, ["size", "title"])) : (l(), I(f, {
            key: 3,
            icon: "table-cells",
            size: r.emptyStateSize,
            title: r.emptyOptionsText
          }, null, 8, ["size", "title"]))
        ], 10, fc)
      ]),
      _: 2
    }, [
      r.showPopoverHeader ? {
        name: "toolbar",
        fn: T(({ close: w }) => [
          gt(b("input", {
            ref: "filterInput",
            "onUpdate:modelValue": t[5] || (t[5] = (S) => s.filterQuery = S),
            type: "text",
            class: _(["ui-select-filter-input w-full", r.filterInputClass]),
            "data-size": r.resolvedSize,
            placeholder: r.resolvedFilterPlaceholder,
            "aria-label": r.resolvedFilterPlaceholder,
            "aria-activedescendant": r.activeOptionId,
            "aria-controls": r.listboxId,
            autocomplete: "off",
            onMousedown: t[6] || (t[6] = (...S) => r.onFilterMousedown && r.onFilterMousedown(...S)),
            onKeydown: (S) => r.onFilterKeydown(S, w)
          }, null, 42, hc), [
            [jt, s.filterQuery]
          ])
        ]),
        key: "0"
      } : void 0,
      e.$slots.footer ? {
        name: "footer",
        fn: T((w) => [
          y(e.$slots, "footer", Pr(Nr(w)))
        ]),
        key: "1"
      } : void 0
    ]), 1032, ["presentation", "open", "match-trigger-width", "width", "disabled", "align-selected-option-to-trigger"])
  ], 2);
}
const ef = /* @__PURE__ */ F(rc, [["render", bc]]), yc = ne("ui-switch"), vc = {
  name: "Switch",
  mixins: [ke],
  inheritAttrs: !1,
  props: {
    /** `v-model` */
    modelValue: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    id: {
      type: String,
      default: void 0
    },
    ariaDescribedby: {
      type: String,
      default: void 0
    }
  },
  emits: ["update:modelValue", "change"],
  data() {
    return { fallbackId: yc() };
  },
  computed: {
    isDisabled() {
      return this.disabled;
    },
    resolvedId() {
      return this.id != null && this.id !== "" ? this.id : this.fallbackId;
    },
    passthroughAttrs() {
      const e = /* @__PURE__ */ new Set(["class", "style", "id", "disabled"]), t = {};
      for (const [i, n] of Object.entries(this.$attrs))
        e.has(i) || (t[i] = n);
      return t;
    }
  },
  methods: {
    onKeydown(e) {
      this.isDisabled || (e.key === " " || e.key === "Enter") && (e.preventDefault(), this.toggle());
    },
    toggle() {
      if (this.isDisabled) return;
      const e = !this.modelValue;
      this.notifyFormDirty(), this.$emit("update:modelValue", e), this.$emit("change", e);
    }
  }
}, kc = ["id", "aria-checked", "disabled", "aria-describedby"];
function Sc(e, t, i, n, s, r) {
  return l(), d("button", E({
    type: "button",
    role: "switch",
    id: r.resolvedId,
    class: [
      "ui-switch",
      r.isDisabled ? "ui-switch--disabled" : "",
      e.$attrs.class
    ],
    "aria-checked": i.modelValue ? "true" : "false",
    disabled: i.disabled,
    "aria-describedby": i.ariaDescribedby
  }, r.passthroughAttrs, {
    onClick: t[0] || (t[0] = (...a) => r.toggle && r.toggle(...a)),
    onKeydown: t[1] || (t[1] = (...a) => r.onKeydown && r.onKeydown(...a))
  }), [
    b("span", {
      class: _(["ui-switch-track", i.modelValue ? "ui-switch-track--on" : ""]),
      "aria-hidden": "true"
    }, [
      b("span", {
        class: _(["ui-switch-thumb", i.modelValue ? "ui-switch-thumb--on" : ""])
      }, null, 2)
    ], 2)
  ], 16, kc);
}
const tf = /* @__PURE__ */ F(vc, [["render", Sc]]), xc = {
  name: "TabList",
  mixins: [Ar],
  inheritAttrs: !1,
  inject: {
    uiTabs: {
      default: null
    }
  },
  props: {
    /** `tablist` erişilebilir adı (birden fazla sekme şeridi için önerilir). */
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  computed: {
    indicatorEnabled() {
      var e, t;
      return ((e = this.uiTabs) == null ? void 0 : e.variant) === "segmented" && ((t = this.uiTabs) == null ? void 0 : t.animated) !== !1;
    },
    indicatorSelector() {
      return ".ui-tab-trigger--segmented-selected";
    },
    indicatorItemSelector() {
      return ".ui-tab-trigger--segmented";
    },
    /** Basılı tutup sürükleyerek seçme yalnız yatay şeritte. */
    indicatorDraggable() {
      var e;
      return ((e = this.uiTabs) == null ? void 0 : e.orientation) !== "vertical";
    },
    indicatorPersistKey() {
      var e;
      return ((e = this.uiTabs) == null ? void 0 : e.indicatorKey) || "";
    },
    ariaOrientation() {
      var e;
      return ((e = this.uiTabs) == null ? void 0 : e.orientation) === "vertical" ? "vertical" : "horizontal";
    },
    listClass() {
      var n, s;
      const e = ((n = this.uiTabs) == null ? void 0 : n.orientation) === "vertical", i = ((s = this.uiTabs) == null ? void 0 : s.variant) === "segmented" ? "segmented" : "line";
      return M(
        "ui-tab-list",
        i === "segmented" ? "ui-tab-list--segmented" : "ui-tab-list--line",
        e ? "ui-tab-list--vertical" : "ui-tab-list--horizontal",
        this.indicatorEnabled ? "ui-tab-list--indicator" : "",
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  },
  mounted() {
    !this.uiTabs && typeof import.meta < "u";
  },
  methods: {
    /** Klavye: ok tuşları ile tetikleyiciler arasında odak (yatay/dikey). */
    onKeydown(e) {
      var m, f, g, w;
      if (!this.uiTabs) return;
      const t = this.uiTabs.orientation === "vertical", i = Array.from(this.$el.querySelectorAll('[role="tab"]:not([disabled])'));
      if (i.length === 0) return;
      const n = t ? ["ArrowDown", "ArrowRight"] : ["ArrowRight", "ArrowDown"], s = t ? ["ArrowUp", "ArrowLeft"] : ["ArrowLeft", "ArrowUp"], r = Ft(e.key, this.$el);
      let a = 0;
      if (n.includes(r)) a = 1;
      else if (s.includes(r)) a = -1;
      else if (r === "Home" || r === "End") {
        e.preventDefault(), (f = (m = i[r === "Home" ? 0 : i.length - 1]) == null ? void 0 : m.focus) == null || f.call(m);
        return;
      } else return;
      e.preventDefault();
      const u = document.activeElement;
      let o = i.indexOf(u);
      o === -1 && (o = i.findIndex((S) => S.getAttribute("aria-selected") === "true")), o === -1 && (o = 0);
      let c = o + a;
      c < 0 && (c = i.length - 1), c >= i.length && (c = 0), (w = (g = i[c]) == null ? void 0 : g.focus) == null || w.call(g);
    }
  }
}, wc = ["aria-label", "aria-orientation"];
function _c(e, t, i, n, s, r) {
  return l(), d("div", E({
    class: r.listClass,
    role: "tablist",
    "aria-label": i.ariaLabel || void 0,
    "aria-orientation": r.ariaOrientation
  }, { ...r.passthroughAttrs, ...e.indicatorRootAttrs }, {
    onKeydown: t[0] || (t[0] = (...a) => r.onKeydown && r.onKeydown(...a)),
    onPointerdown: t[1] || (t[1] = (...a) => e.onIndicatorPointerDown && e.onIndicatorPointerDown(...a))
  }), [
    r.indicatorEnabled ? (l(), d("span", E({
      key: 0,
      ref: "indicator",
      class: "ui-selection-indicator"
    }, e.indicatorBind), [...t[2] || (t[2] = [
      b("span", { class: "ui-selection-indicator-fill" }, null, -1)
    ])], 16)) : h("", !0),
    y(e.$slots, "default")
  ], 16, wc);
}
const rf = /* @__PURE__ */ F(xc, [["render", _c]]), ft = ["sm", "md", "lg"];
function Tc(e) {
  const t = ft.indexOf(e);
  return t < 0 ? "md" : ft[Math.min(t + 1, ft.length - 1)];
}
function Cc(e, t, { inlineControls: i = !1, nativeChrome: n = !1 } = {}) {
  const s = he(e, t, { key: "controlSize", defaultSize: "md" });
  return i ? s : n ? "lg" : Tc(s);
}
const Ic = ["line", "segmented"];
function Ac(e) {
  return typeof e == "boolean" || e === "mobile";
}
const Lc = {
  name: "Tabs",
  mixins: [Z],
  inheritAttrs: !1,
  props: {
    /** Aktif sekme kimliği (`TabTrigger` / `TabPanel` `value` ile eşleşir). */
    modelValue: {
      type: [String, Number],
      default: null
    },
    /** `line` — alt çizgi; `segmented` — düğme kartları (yatay: ikon üstte; dikey: yan ray). */
    variant: {
      type: String,
      default: "line",
      validator: (e) => Ic.includes(e)
    },
    /** `horizontal` — yan yana tetikleyiciler; `vertical` — sol şerit + içerik. */
    orientation: {
      type: String,
      default: "horizontal",
      validator: (e) => e === "horizontal" || e === "vertical"
    },
    /** `full` — segmented tab listesi tam genişlik (hub / show sayfaları). */
    fit: {
      type: String,
      default: "",
      validator: (e) => e === "" || e === "full"
    },
    /** Segmented yükseklik / tipografi — `sm` | `md` (varsayılan) | `lg`. */
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || e === "sm" || e === "md" || e === "lg"
    },
    /** Segmented iz arka planını kaldırır (mobil sabit üst şerit vb.). */
    transparent: {
      type: Boolean,
      default: !1
    },
    /** Dar alanlarda (sheet, mobil) segmented listede yatay kaydırma — varsayılan açık. */
    scrollable: {
      type: Boolean,
      default: !0
    },
    /**
     * Button ile aynı satırda / hizada — tab yüksekliği button ile aynı kalır (`--ui-control-h-*`).
     * Varsayılan kapalı: segmented tab bir kademe büyük (`--ui-tab-h-*`).
     */
    inlineControls: {
      type: Boolean,
      default: !1
    },
    /**
     * Native mobil alt dock — `cap-ios` / `cap-android` ile liquid glass veya opak blur.
     * Web’de etkisiz; yalnızca `variant="segmented"` ile kullanılır.
     */
    nativeChrome: {
      type: Boolean,
      default: !1
    },
    /**
     * Dikey segmented ray — yalnız ikon; etiketler ekran okuyucu için gizli kalır.
     * `true` — her zaman; `mobile` — dar viewport (`max-width: 1023px`).
     */
    iconOnly: {
      type: [Boolean, String],
      default: !1,
      validator: Ac
    },
    /**
     * `segmented`: seçili zemin yeni sekmenin arkasına kayarak geçer (yolda hafif büyür).
     * `false`: her tetikleyici kendi zeminini çizer (eski davranış).
     */
    animated: {
      type: Boolean,
      default: !0
    },
    /**
     * Kayan göstergenin son konumunu aynı anahtarlı şeritler arasında taşır. Her rotada yeniden kurulan
     * sekme şeridi (sayfa başına `ui-tabs`) önceki sekmeden kayarak gelir; anahtarsız şerit anlık yerleşir.
     */
    indicatorKey: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  setup() {
    return { baseId: _t() };
  },
  provide() {
    return {
      uiTabs: this
    };
  },
  computed: {
    resolvedSize() {
      return this.variant === "segmented" ? Cc(this.uiDefaults, this.size, {
        inlineControls: this.inlineControls,
        nativeChrome: this.nativeChrome
      }) : he(this.uiDefaults, this.size, { key: "controlSize", defaultSize: "md" });
    },
    resolvedIconOnly() {
      return this.iconOnly === "mobile" ? J() : !!this.iconOnly;
    },
    rootClass() {
      return M(
        "ui-tabs flex min-w-0 flex-col",
        this.variant === "segmented" ? "ui-tabs--segmented" : "ui-tabs--line",
        this.orientation === "vertical" ? "ui-tabs--vertical" : "",
        this.resolvedIconOnly ? "ui-tabs--icon-only" : "",
        this.fit === "full" ? "ui-tabs--fit-full" : "",
        this.variant === "segmented" && this.resolvedSize === "lg" ? "ui-tabs--segmented-lg" : "",
        this.variant === "segmented" && this.resolvedSize === "sm" ? "ui-tabs--segmented-sm" : "",
        this.inlineControls ? "ui-tabs--inline-controls" : "",
        this.transparent ? "ui-tabs--transparent" : "",
        this.nativeChrome ? "ui-tabs--native-chrome" : "",
        this.scrollable ? "ui-tabs--scrollable" : "",
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  },
  methods: {
    setValue(e) {
      this.$emit("update:modelValue", e);
    },
    tabSlug(e) {
      return String(e).replace(/[^a-zA-Z0-9_-]/g, "_");
    },
    triggerId(e) {
      return `${this.baseId}-tab-${this.tabSlug(e)}`;
    },
    panelId(e) {
      return `${this.baseId}-panel-${this.tabSlug(e)}`;
    },
    isSelected(e) {
      return Object.is(this.modelValue, e);
    }
  }
};
function Fc(e, t, i, n, s, r) {
  return l(), d("div", E({ class: r.rootClass }, r.passthroughAttrs), [
    y(e.$slots, "default")
  ], 16);
}
const nf = /* @__PURE__ */ F(Lc, [["render", Fc]]), Dc = {
  name: "TabTrigger",
  mixins: [Z],
  inheritAttrs: !1,
  inject: {
    uiTabs: {
      default: null
    }
  },
  props: {
    value: {
      type: [String, Number],
      required: !0
    },
    /** Slot kullanılmazsa gösterilen metin. */
    label: {
      type: String,
      default: ""
    },
    /** `ui-icon` `name` — doluysa ikon + metin (veya yalnız ikon). */
    icon: {
      type: String,
      default: null
    },
    /** `ui-icon` `type` prop’u. */
    iconType: oe,
    disabled: {
      type: Boolean,
      default: !1
    },
    /** Doluysa sekme köşesinde sayı rozeti (ör. sepet adedi). */
    badge: {
      type: [String, Number],
      default: null
    },
    /** Verilirse `ui-tabs` seçim durumunun üzerine yazar (menü tetikleyici sekmeler). */
    active: {
      type: Boolean,
      default: void 0
    },
    /** `menu` — `aria-haspopup` / `aria-expanded` (panel `aria-controls` kapatılır). */
    popup: {
      type: String,
      default: ""
    },
    /** `popup` doluysa menü açık/kapalı durumu. */
    expanded: {
      type: Boolean,
      default: !1
    }
  },
  computed: {
    ...Pe(),
    triggerKind() {
      return this.uiTabs && this.uiTabs.variant === "segmented" ? "segmented" : "line";
    },
    tabIconSize() {
      var e;
      return this.triggerKind === "segmented" ? ((e = this.uiTabs) == null ? void 0 : e.resolvedSize) === "sm" ? "md" : "lg" : "xs";
    },
    labelClass() {
      var e;
      return (e = this.uiTabs) != null && e.resolvedIconOnly ? "sr-only" : "";
    },
    /** Varsayılan `duotone`; `icon-type` verilirse o kullanılır. */
    tabIconType() {
      return this.iconType != null && this.iconType !== "" ? this.resolvedIconType : "duotone";
    },
    isSelected() {
      return typeof this.active == "boolean" ? this.active : this.uiTabs ? this.uiTabs.isSelected(this.value) : !1;
    },
    showBadge() {
      if (this.badge == null || this.badge === "") return !1;
      const e = String(this.badge).trim();
      return /^\d+(\.\d+)?$/.test(e) ? Number(e) > 0 : e.length > 0;
    },
    badgeLabel() {
      if (this.badge == null || this.badge === "") return "";
      const e = String(this.badge).trim();
      if (/^\d+(\.\d+)?$/.test(e)) {
        const t = Number(e);
        return t <= 0 ? "" : t > 99 ? "99+" : String(t);
      }
      return e;
    },
    triggerDomId() {
      return this.uiTabs ? this.uiTabs.triggerId(this.value) : void 0;
    },
    panelDomId() {
      return this.uiTabs ? this.uiTabs.panelId(this.value) : void 0;
    },
    triggerClass() {
      const e = this.triggerKind;
      return M(
        "ui-tab-trigger",
        e === "segmented" ? "ui-tab-trigger--segmented" : "ui-tab-trigger--line",
        this.isSelected && (e === "segmented" ? "ui-tab-trigger--segmented-selected" : "ui-tab-trigger--line-selected"),
        this.disabled ? "ui-tab-trigger--disabled" : "",
        this.$attrs.class
      );
    }
  },
  mounted() {
    !this.uiTabs && typeof import.meta < "u";
  },
  methods: {
    select() {
      this.disabled || !this.uiTabs || this.uiTabs.setValue(this.value);
    }
  }
}, Ec = ["id", "aria-selected", "aria-controls", "aria-haspopup", "aria-expanded", "tabindex", "disabled"], zc = {
  key: 0,
  class: "ui-tab-trigger-icon",
  "aria-hidden": "true"
}, Oc = {
  key: 1,
  class: "ui-tab-trigger-badge",
  "aria-hidden": "true"
};
function Mc(e, t, i, n, s, r) {
  const a = C("ui-icon"), u = C("ui-badge");
  return l(), d("button", {
    type: "button",
    role: "tab",
    id: r.triggerDomId,
    class: _(r.triggerClass),
    "aria-selected": r.isSelected ? "true" : "false",
    "aria-controls": i.popup ? void 0 : r.panelDomId,
    "aria-haspopup": i.popup || void 0,
    "aria-expanded": i.popup ? i.expanded ? "true" : "false" : void 0,
    tabindex: r.isSelected ? 0 : -1,
    disabled: i.disabled,
    onClick: t[0] || (t[0] = (...o) => r.select && r.select(...o))
  }, [
    i.icon ? (l(), d("span", zc, [
      x(a, {
        name: i.icon,
        type: r.tabIconType,
        size: r.tabIconSize
      }, null, 8, ["name", "type", "size"])
    ])) : h("", !0),
    b("span", {
      class: _([r.labelClass, "ui-tab-trigger-label min-w-0 whitespace-nowrap"])
    }, [
      y(e.$slots, "default", {}, () => [
        B(k(i.label), 1)
      ])
    ], 2),
    r.showBadge ? (l(), d("span", Oc, [
      x(u, {
        variant: "solid",
        size: "sm",
        truncate: !1
      }, {
        default: T(() => [
          B(k(r.badgeLabel), 1)
        ]),
        _: 1
      })
    ])) : h("", !0)
  ], 10, Ec);
}
const sf = /* @__PURE__ */ F(Dc, [["render", Mc]]), Ni = {
  info: "circle-info",
  success: "circle-check",
  warning: "triangle-exclamation",
  danger: "circle-xmark"
}, Vi = {
  info: "text-info",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger"
}, Rc = {
  name: "Toast",
  data() {
    return {
      /** @type {{ id: number, text: string, assertive: boolean }[]} */
      liveMessages: []
    };
  },
  computed: {
    items() {
      return Q.items;
    },
    /** Görünen tüm bildirimlerin (grup çocukları dahil) kimlikleri — yeni geleni ayırt etmek için. */
    childIds() {
      return this.items.flatMap((e) => e.children.map((t) => t.id));
    },
    politeMessages() {
      return this.liveMessages.filter((e) => !e.assertive);
    },
    assertiveMessages() {
      return this.liveMessages.filter((e) => e.assertive);
    },
    dismissLabel() {
      return te(this, "ui.alert.dismiss", "Dismiss");
    }
  },
  watch: {
    childIds(e) {
      this.announceNew(e);
    }
  },
  created() {
    this.announcedIds = new Set(this.childIds), this.liveTimers = /* @__PURE__ */ new Set();
  },
  beforeUnmount() {
    for (const e of this.liveTimers) clearTimeout(e);
    this.liveTimers.clear();
  },
  methods: {
    pauseToast: vi,
    resumeToast: ki,
    /** Yeni gelen bildirimi canlı bölgeye yazar; metin okunduktan sonra bölgeden kaldırılır. */
    announceNew(e) {
      const t = new Set(e);
      for (const i of this.announcedIds)
        t.has(i) || this.announcedIds.delete(i);
      for (const i of this.items)
        for (const n of i.children) {
          if (this.announcedIds.has(n.id)) continue;
          this.announcedIds.add(n.id);
          const s = [n.title, n.description].filter(Boolean).join(". ");
          if (!s) continue;
          this.liveMessages.push({ id: n.id, text: s, assertive: n.color === "danger" });
          const r = setTimeout(() => {
            this.liveTimers.delete(r), this.liveMessages = this.liveMessages.filter((a) => a.id !== n.id);
          }, 8e3);
          this.liveTimers.add(r);
        }
    },
    /** Dokunmatik ekranda `pointerleave` gelmez; bekletme yalnız fare imleciyle çalışır. */
    onToastPointerEnter(e, t) {
      e.pointerType === "mouse" && vi(t.id);
    },
    onToastPointerLeave(e, t) {
      e.pointerType === "mouse" && ki(t.id);
    },
    queueDismissToast: Ot,
    queueDismissToastChild: co,
    toggleToastExpanded: uo,
    isGrouped(e) {
      return Array.isArray(e.children) && e.children.length > 1;
    },
    /** Kapalı grupta arkada görünen katman sayısı (1–2). */
    stackSheetCount(e) {
      return !this.isGrouped(e) || e.expanded ? 0 : Math.min(e.children.length - 1, 2);
    },
    deckClasses(e) {
      if (!this.isGrouped(e)) return "ui-toast-deck";
      const t = this.stackSheetCount(e);
      return [
        "ui-toast-deck",
        "ui-toast-deck--grouped",
        t > 0 ? `ui-toast-deck--layers-${t}` : ""
      ].filter(Boolean);
    },
    t(e, t) {
      return typeof this.$t == "function" ? this.$t(e, t) : e === "ui.toast.groupCount" ? `${(t == null ? void 0 : t.count) ?? 0}` : e === "ui.toast.expand" ? `Show ${(t == null ? void 0 : t.count) ?? 0} notifications` : e === "ui.toast.collapse" ? "Collapse notifications" : e === "ui.toast.groupHeading" ? `${(t == null ? void 0 : t.count) ?? 0}` : e;
    },
    collapsedTitle(e) {
      var n, s, r;
      if (!this.isGrouped(e))
        return e.title || ((s = (n = e.children) == null ? void 0 : n[0]) == null ? void 0 : s.title) || "";
      const t = e.children.map((a) => String(a.title || "").trim()).filter(Boolean), i = [...new Set(t)];
      return i.length === 1 ? i[0] : ((r = e.children[0]) == null ? void 0 : r.title) || e.title || "";
    },
    collapsedDescription(e) {
      var a, u;
      if (!this.isGrouped(e))
        return e.description || ((u = (a = e.children) == null ? void 0 : a[0]) == null ? void 0 : u.description) || "";
      const t = e.children.length, i = e.children.map((o) => String(o.title || "").trim()).filter(Boolean), n = [...new Set(i)], s = e.children.map((o) => String(o.description || "").trim()).filter(Boolean), r = [...new Set(s)];
      return n.length === 1 && r.length === 1 && r[0] ? `${r[0]} · ${this.t("ui.toast.groupCount", { count: t })}` : this.t("ui.toast.groupCount", { count: t });
    },
    groupHeading(e) {
      return this.t("ui.toast.groupHeading", { count: e.children.length });
    },
    onToastClick(e) {
      this.isGrouped(e) && this.toggleToastExpanded(e.id);
    },
    iconFor(e) {
      return Ni[e] || Ni.info;
    },
    iconToneClass(e) {
      return Vi[e] || Vi.info;
    },
    toastClasses(e) {
      return [
        `ui-alert ui-alert--${e.color ?? "info"} ui-alert--toast`,
        this.isGrouped(e) ? "ui-alert--toast-grouped" : ""
      ].filter(Boolean);
    },
    childToastClasses(e) {
      return [
        `ui-alert ui-alert--${e.color ?? "info"} ui-alert--toast`,
        "ui-alert--toast-grouped"
      ];
    },
    /** Eylem yalnız tekil toastta gösterilir. */
    singleAction(e) {
      var t, i;
      return this.isGrouped(e) ? null : ((i = (t = e.children) == null ? void 0 : t[0]) == null ? void 0 : i.action) || null;
    },
    runAction(e) {
      var i;
      const t = this.singleAction(e);
      t && ((i = t.onClick) == null || i.call(t), t.keepOpen || this.queueDismissToast(e.id));
    }
  }
}, Bc = { class: "ui-toast-host" }, Pc = {
  class: "sr-only",
  "aria-live": "polite",
  "aria-relevant": "additions"
}, Nc = {
  class: "sr-only",
  "aria-live": "assertive",
  "aria-relevant": "additions"
}, Vc = ["aria-label"], $c = ["onClick"], Gc = { class: "ui-alert-body min-w-0 flex-1" }, Hc = {
  key: 0,
  class: "ui-alert-title"
}, jc = {
  key: 1,
  class: "ui-alert-description ui-text-default"
}, Kc = ["onPointerenter", "onPointerleave", "onFocusin", "onFocusout", "onClick"], Wc = { class: "ui-alert-body min-w-0 flex-1" }, Uc = {
  key: 0,
  class: "ui-alert-title"
}, qc = {
  key: 1,
  class: "ui-alert-description ui-text-default"
};
function Yc(e, t, i, n, s, r) {
  const a = C("ui-icon"), u = C("ui-button");
  return l(), I(tt, { to: "body" }, [
    b("div", Bc, [
      b("div", Pc, [
        (l(!0), d(O, null, H(r.politeMessages, (o) => (l(), d("p", {
          key: o.id
        }, k(o.text), 1))), 128))
      ]),
      b("div", Nc, [
        (l(!0), d(O, null, H(r.assertiveMessages, (o) => (l(), d("p", {
          key: o.id
        }, k(o.text), 1))), 128))
      ]),
      x(Vr, {
        name: "ui-toast",
        tag: "div",
        class: "ui-toast-stack pointer-events-none"
      }, {
        default: T(() => [
          (l(!0), d(O, null, H(r.items, (o) => (l(), d("div", {
            key: o.id,
            class: "pointer-events-none flex w-full justify-center"
          }, [
            r.isGrouped(o) && o.expanded ? (l(), d("div", {
              key: 0,
              class: "ui-toast-expanded-stack",
              role: "group",
              "aria-label": r.groupHeading(o)
            }, [
              (l(!0), d(O, null, H(o.children, (c, m) => (l(), d("div", {
                key: c.id,
                class: _([r.childToastClasses(c), "pointer-events-auto"]),
                onClick: (f) => r.onToastClick(o)
              }, [
                b("span", {
                  class: _(["ui-alert-icon", r.iconToneClass(c.color)]),
                  "aria-hidden": "true"
                }, [
                  x(a, {
                    name: r.iconFor(c.color),
                    size: "sm"
                  }, null, 8, ["name"])
                ], 2),
                b("div", Gc, [
                  c.title ? (l(), d("p", Hc, k(c.title), 1)) : h("", !0),
                  c.description ? (l(), d("p", jc, k(c.description), 1)) : h("", !0)
                ]),
                x(u, {
                  "native-type": "button",
                  variant: "ghost",
                  color: "secondary",
                  cubed: "",
                  size: "sm",
                  class: "ui-toast-dismiss shrink-0",
                  "prefix-icon": "xmark",
                  "aria-label": r.dismissLabel,
                  onClick: V((f) => r.queueDismissToastChild(o.id, c.id), ["stop"])
                }, null, 8, ["aria-label", "onClick"]),
                m === 0 ? (l(), I(u, {
                  key: 0,
                  "native-type": "button",
                  variant: "ghost",
                  color: "secondary",
                  cubed: "",
                  size: "sm",
                  class: "ui-toast-dismiss shrink-0",
                  "prefix-icon": "chevron-up",
                  "aria-expanded": "true",
                  "aria-label": r.t("ui.toast.collapse"),
                  onClick: V((f) => r.toggleToastExpanded(o.id), ["stop"])
                }, null, 8, ["aria-label", "onClick"])) : h("", !0)
              ], 10, $c))), 128))
            ], 8, Vc)) : (l(), d("div", {
              key: 1,
              class: _(r.deckClasses(o))
            }, [
              (l(!0), d(O, null, H(r.stackSheetCount(o), (c) => (l(), d("span", {
                key: `${o.id}-sheet-${c}`,
                class: "ui-toast-deck-sheet",
                "aria-hidden": "true"
              }))), 128)),
              b("div", {
                class: _([r.toastClasses(o), "pointer-events-auto"]),
                onPointerenter: (c) => r.onToastPointerEnter(c, o),
                onPointerleave: (c) => r.onToastPointerLeave(c, o),
                onFocusin: (c) => r.pauseToast(o.id),
                onFocusout: (c) => r.resumeToast(o.id),
                onClick: (c) => r.onToastClick(o)
              }, [
                b("span", {
                  class: _(["ui-alert-icon", r.iconToneClass(o.color)]),
                  "aria-hidden": "true"
                }, [
                  x(a, {
                    name: r.iconFor(o.color),
                    size: "sm"
                  }, null, 8, ["name"])
                ], 2),
                b("div", Wc, [
                  r.collapsedTitle(o) ? (l(), d("p", Uc, k(r.collapsedTitle(o)), 1)) : h("", !0),
                  r.collapsedDescription(o) ? (l(), d("p", qc, k(r.collapsedDescription(o)), 1)) : h("", !0)
                ]),
                r.singleAction(o) ? (l(), I(u, {
                  key: 0,
                  "native-type": "button",
                  variant: "ghost",
                  color: "primary",
                  size: "sm",
                  class: "ui-toast-action shrink-0",
                  onClick: V((c) => r.runAction(o), ["stop"])
                }, {
                  default: T(() => [
                    B(k(r.singleAction(o).label), 1)
                  ]),
                  _: 2
                }, 1032, ["onClick"])) : h("", !0),
                x(u, {
                  "native-type": "button",
                  variant: "ghost",
                  color: "secondary",
                  cubed: "",
                  size: "sm",
                  class: "ui-toast-dismiss shrink-0",
                  "prefix-icon": "xmark",
                  "aria-label": r.dismissLabel,
                  onClick: V((c) => r.queueDismissToast(o.id), ["stop"])
                }, null, 8, ["aria-label", "onClick"]),
                r.isGrouped(o) ? (l(), I(u, {
                  key: 1,
                  "native-type": "button",
                  variant: "ghost",
                  color: "secondary",
                  cubed: "",
                  size: "sm",
                  class: "ui-toast-dismiss shrink-0",
                  "prefix-icon": "chevron-down",
                  "aria-expanded": "false",
                  "aria-label": r.t("ui.toast.expand", { count: o.children.length }),
                  onClick: V((c) => r.toggleToastExpanded(o.id), ["stop"])
                }, null, 8, ["aria-label", "onClick"])) : h("", !0)
              ], 42, Kc)
            ], 2))
          ]))), 128))
        ]),
        _: 1
      })
    ])
  ]);
}
const af = /* @__PURE__ */ F(Rc, [["render", Yc]]), of = {
  ui: {
    button: {
      loading: "Loading"
    },
    icon: {
      accessible: "{name} icon"
    },
    alert: {
      dismiss: "Dismiss",
      tone: { info: "Info", success: "Success", warning: "Warning", danger: "Error" }
    },
    toast: {
      expand: "Show {count} notifications",
      collapse: "Collapse notifications",
      groupCount: "{count} notifications",
      groupHeading: "{count} notifications"
    },
    dialog: {
      close: "Close",
      back: "Back",
      unsavedTitle: "Unsaved changes",
      unsavedDescription: "If you close now, unsaved changes will be discarded.",
      unsavedConfirm: "Discard changes"
    },
    guidance: {
      go: "Continue",
      close: "Close"
    },
    intro: {
      skip: "Skip",
      next: "Next",
      finish: "Get started",
      stepsAria: "Introduction",
      carouselRole: "carousel"
    },
    confirm: {
      ok: "OK",
      cancel: "Cancel",
      fallbackAria: "Confirm"
    },
    tag: {
      remove: "Remove tag"
    },
    fieldAction: {
      clear: "Clear",
      done: "Done"
    },
    phone: {
      countryAria: "Country code",
      placeholder: "555 000 0000"
    },
    password: {
      show: "Show password",
      hide: "Hide password",
      strength: {
        weak: "Weak",
        fair: "Fair",
        good: "Good",
        strong: "Strong"
      }
    },
    pin: {
      ariaLabel: "Verification code",
      cell: "Digit {n} of {total}"
    },
    progress: {
      ariaLabel: "Progress"
    },
    select: {
      placeholder: "Select",
      filterPlaceholder: "Search…",
      noResults: "No results",
      empty: "No options",
      loading: "Loading…",
      clear: "Clear selection"
    },
    colorPicker: {
      triggerPlaceholder: "Pick a color",
      popoverTitle: "Color palette",
      clear: "Clear",
      customHex: "Custom color (hex)"
    },
    iconPicker: {
      triggerPlaceholder: "Pick an icon",
      popoverTitle: "Icons",
      clear: "Clear",
      searchPlaceholder: "Search icons…",
      noResults: "No results"
    },
    datePicker: {
      placeholder: "Pick a date",
      today: "Today",
      yesterday: "Yesterday",
      tomorrow: "Tomorrow",
      prevMonth: "Previous month",
      nextMonth: "Next month"
    },
    dateRangePicker: {
      placeholder: "Select date range",
      selectEnd: "Select end date",
      prevMonth: "Previous month",
      nextMonth: "Next month",
      quickAria: "Quick date ranges",
      today: "Today",
      yesterday: "Yesterday",
      tomorrow: "Tomorrow",
      thisWeek: "This week",
      thisYear: "This year ({year})",
      thisMonth: "This month ({month})",
      lastMonth: "Last month ({month})"
    },
    timePicker: {
      placeholder: "Select time",
      hourAria: "Hour",
      minuteAria: "Minute"
    },
    photo: {
      fallbackAlt: "Photo",
      previewAria: "Photo preview",
      prev: "Previous photo",
      next: "Next photo",
      counter: "{current} / {total}"
    },
    mediaViewer: {
      aria: "Media viewer",
      prev: "Previous",
      next: "Next",
      counter: "{current} / {total}",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      thumbnails: "All items",
      noPreview: "This file can't be previewed here."
    },
    photos: {
      more: "+{count}"
    },
    breadcrumb: {
      ariaLabel: "Breadcrumb",
      more: "Show hidden pages"
    },
    pagination: {
      ariaLabel: "Pagination",
      prev: "Previous page",
      next: "Next page",
      page: "Page {page}"
    },
    scrollArea: {
      ariaLabel: "Scrollable area"
    },
    command: {
      placeholder: "Type a command or search…",
      empty: "No results found.",
      loading: "Searching…",
      label: "Command palette"
    },
    chart: {
      empty: "No data to show",
      legend: "Series",
      total: "Total",
      category: "Category",
      keyboardHint: "Use the arrow keys to read the values."
    },
    resizable: {
      handle: "Resize panels"
    },
    numberStepper: {
      decrease: "Decrease",
      increase: "Increase"
    },
    listItem: {
      clear: "Clear"
    },
    slider: {
      minThumb: "Minimum",
      maxThumb: "Maximum"
    }
  }
}, lf = {
  ui: {
    button: {
      /** Yükleme sırasında ekran okuyucu / varsayılan `loading-text` */
      loading: "Yükleniyor"
    },
    icon: {
      /** `show-accessible-name` açıkken `aria-label` (name = ikon adı, fa- öneki yok) */
      accessible: "{name} ikon"
    },
    alert: {
      /** Alert / Toast kapat düğmesi */
      dismiss: "Kapat",
      /** Ekran okuyucu ton öneki — önem renge tek başına bırakılmaz (WCAG 1.4.1) */
      tone: { info: "Bilgi", success: "Başarılı", warning: "Uyarı", danger: "Hata" }
    },
    toast: {
      expand: "{count} bildirimi göster",
      collapse: "Bildirimleri daralt",
      /** Daraltılmış grup özeti */
      groupCount: "{count} bildirim",
      /** Açılmış grup başlığı */
      groupHeading: "{count} bildirim"
    },
    dialog: {
      close: "Kapat",
      back: "Geri",
      unsavedTitle: "Değişiklikler kaydedilmedi",
      unsavedDescription: "Kapatırsanız kaydedilmemiş değişiklikler yoksayılır.",
      unsavedConfirm: "Değişiklikleri yoksay"
    },
    guidance: {
      go: "Devam",
      close: "Kapat"
    },
    intro: {
      skip: "Geç",
      next: "Sonraki",
      finish: "Başla",
      stepsAria: "Tanıtım",
      carouselRole: "karusel"
    },
    confirm: {
      ok: "Tamam",
      cancel: "İptal",
      /** Başlık yokken diyalog erişilebilir adı */
      fallbackAria: "Onay"
    },
    tag: {
      /** Tag kapat düğmesi `aria-label` */
      remove: "Etiketi kaldır"
    },
    fieldAction: {
      clear: "Temizle",
      done: "Tamam"
    },
    phone: {
      countryAria: "Ülke kodu",
      placeholder: "5XX XXX XX XX"
    },
    password: {
      show: "Şifreyi göster",
      hide: "Şifreyi gizle",
      strength: {
        weak: "Zayıf",
        fair: "Orta",
        good: "İyi",
        strong: "Güçlü"
      }
    },
    pin: {
      ariaLabel: "Doğrulama kodu",
      cell: "{n}. hane, toplam {total}"
    },
    progress: {
      ariaLabel: "İlerleme"
    },
    select: {
      placeholder: "Seçiniz",
      filterPlaceholder: "Ara…",
      noResults: "Sonuç bulunamadı",
      empty: "Seçenek yok",
      loading: "Yükleniyor…",
      clear: "Seçimi temizle"
    },
    colorPicker: {
      triggerPlaceholder: "Renk seçin",
      popoverTitle: "Renk paleti",
      clear: "Temizle",
      customHex: "Özel renk (hex)"
    },
    iconPicker: {
      triggerPlaceholder: "İkon seçin",
      popoverTitle: "İkonlar",
      clear: "Temizle",
      searchPlaceholder: "İkon ara…",
      noResults: "Sonuç bulunamadı"
    },
    datePicker: {
      placeholder: "Tarih seçin",
      today: "Bugün",
      yesterday: "Dün",
      tomorrow: "Yarın",
      prevMonth: "Önceki ay",
      nextMonth: "Sonraki ay"
    },
    dateRangePicker: {
      placeholder: "Tarih aralığı seçin",
      selectEnd: "Bitiş tarihini seçin",
      prevMonth: "Önceki ay",
      nextMonth: "Sonraki ay",
      quickAria: "Hızlı tarih aralığı",
      today: "Bugün",
      yesterday: "Dün",
      tomorrow: "Yarın",
      thisWeek: "Bu hafta",
      thisMonth: "Bu ay ({month})",
      thisYear: "Bu yıl ({year})",
      lastMonth: "Geçen ay ({month})"
    },
    timePicker: {
      placeholder: "Saat seçin",
      hourAria: "Saat",
      minuteAria: "Dakika"
    },
    photo: {
      fallbackAlt: "Görsel",
      previewAria: "Görsel önizleme",
      prev: "Önceki görsel",
      next: "Sonraki görsel",
      counter: "{current} / {total}"
    },
    mediaViewer: {
      aria: "Medya görüntüleyici",
      prev: "Önceki",
      next: "Sonraki",
      counter: "{current} / {total}",
      zoomIn: "Yakınlaştır",
      zoomOut: "Uzaklaştır",
      thumbnails: "Tüm öğeler",
      noPreview: "Bu dosya burada önizlenemiyor."
    },
    photos: {
      more: "+{count}"
    },
    breadcrumb: {
      ariaLabel: "Sayfa yolu",
      more: "Gizlenen sayfaları göster"
    },
    pagination: {
      ariaLabel: "Sayfalama",
      prev: "Önceki sayfa",
      next: "Sonraki sayfa",
      page: "Sayfa {page}"
    },
    scrollArea: {
      ariaLabel: "Kaydırılabilir alan"
    },
    command: {
      placeholder: "Komut yazın veya arayın…",
      empty: "Sonuç bulunamadı.",
      loading: "Aranıyor…",
      label: "Komut paleti"
    },
    chart: {
      empty: "Gösterilecek veri yok",
      legend: "Seriler",
      total: "Toplam",
      category: "Kategori",
      keyboardHint: "Değerleri okumak için ok tuşlarını kullanın."
    },
    resizable: {
      handle: "Panelleri yeniden boyutlandır"
    },
    numberStepper: {
      decrease: "Azalt",
      increase: "Artır"
    },
    listItem: {
      clear: "Temizle"
    },
    slider: {
      minThumb: "En az",
      maxThumb: "En çok"
    }
  }
}, Zc = "fewui-local-fonts", Qc = "fewui-local-fonts-catalog-preview";
let $i = !1;
const Xc = Object.freeze([
  // Sans — readable body / modern UI
  { value: "Inter", label: "Inter" },
  { value: "Poppins", label: "Poppins" },
  { value: "Montserrat", label: "Montserrat" },
  { value: "Nunito", label: "Nunito" },
  { value: "Outfit", label: "Outfit" },
  { value: "Plus Jakarta Sans", label: "Plus Jakarta Sans" },
  { value: "Space Grotesk", label: "Space Grotesk" },
  { value: "Josefin Sans", label: "Josefin Sans" },
  { value: "Oswald", label: "Oswald" },
  { value: "DM Sans", label: "DM Sans" },
  // Serif — editorial / classic hospitality
  { value: "Merriweather", label: "Merriweather", fallback: "serif" },
  { value: "Lora", label: "Lora", fallback: "serif" },
  { value: "Libre Baskerville", label: "Libre Baskerville", fallback: "serif" },
  { value: "Cormorant Garamond", label: "Cormorant Garamond", fallback: "serif" },
  { value: "EB Garamond", label: "EB Garamond", fallback: "serif" },
  { value: "Crimson Pro", label: "Crimson Pro", fallback: "serif" },
  { value: "Spectral", label: "Spectral", fallback: "serif" },
  { value: "Bitter", label: "Bitter", fallback: "serif" },
  // Display — strong headlines
  { value: "Playfair Display", label: "Playfair Display", fallback: "serif" },
  { value: "DM Serif Display", label: "DM Serif Display", fallback: "serif" },
  { value: "Fraunces", label: "Fraunces", fallback: "serif" },
  { value: "Bodoni Moda", label: "Bodoni Moda", fallback: "serif" },
  { value: "Cinzel", label: "Cinzel", fallback: "serif" },
  { value: "Abril Fatface", label: "Abril Fatface", fallback: "serif" },
  { value: "Anton", label: "Anton" },
  // Script — accent / logo-like titles
  { value: "Pacifico", label: "Pacifico", fallback: "cursive" },
  { value: "Great Vibes", label: "Great Vibes", fallback: "cursive" },
  { value: "Dancing Script", label: "Dancing Script", fallback: "cursive" },
  { value: "Caveat", label: "Caveat", fallback: "cursive" },
  { value: "Satisfy", label: "Satisfy", fallback: "cursive" }
]);
function Jc(e, t = "sans-serif") {
  const i = String(e || "").trim();
  if (!i) return "";
  const s = /\s/.test(i) && !/^["'].*["']$/.test(i) ? `"${i.replace(/"/g, "")}"` : i, r = String(t || "sans-serif").trim() || "sans-serif";
  return `${s}, ${r}`;
}
function uf() {
  return Xc.map((e) => ({
    value: e.value,
    label: e.label,
    fontFamily: Jc(e.value, e.fallback)
  }));
}
function df(e = {}) {
  const t = String(e.bodyFontFamily || e.fontFamily || "").trim(), i = String(e.headingFontFamily || t).trim();
  return { body: t, heading: i };
}
function cf(e) {
  return null;
}
function hf(e = {}) {
  return "";
}
function ff(e = {}, t = {}) {
  var i;
  return typeof document > "u" ? null : ((i = document.getElementById(t.id || Zc)) == null ? void 0 : i.getAttribute("href")) || "local";
}
function mf(e = {}) {
  var t;
  return typeof document > "u" ? null : $i && !e.force ? ((t = document.getElementById(e.id || Qc)) == null ? void 0 : t.getAttribute("href")) || "local" : ($i = !0, "local");
}
function pf(e, t = {}) {
  if (!e || typeof e != "object" || !e.primary) return e;
  const i = Sr(String(e.primary)), n = { ...e };
  return (t.force || !n.accent) && (n.accent = i.accent), (t.force || !n.brandAccent) && (n.brandAccent = i.brandAccent), n;
}
const gf = "few", eh = "#1B5CFF", bf = "#ffffff", Gi = {
  50: "#F0F5FF",
  100: "#DBE7FF",
  200: "#BDD4FF",
  300: "#90B6FF",
  400: "#5A8FFF",
  500: "#2F6BFF",
  600: eh,
  700: "#1447DB",
  800: "#163AB0",
  900: "#18358A",
  950: "#102054"
};
function yf() {
  return {
    light: Gi[600],
    dark: Gi[600]
  };
}
const Lr = "fewui-theme-custom-css";
function th(e, t = Lr) {
  if (typeof document > "u") return;
  const i = String(e || "").trim();
  let n = document.getElementById(t);
  if (!i) {
    n == null || n.remove();
    return;
  }
  n || (n = document.createElement("style"), n.id = t, document.head.appendChild(n)), n.textContent = i;
}
function vf(e = Lr) {
  th("", e);
}
export {
  sf as $,
  dh as A,
  Fi as B,
  wu as C,
  Lr as D,
  gh as E,
  Gi as F,
  Xc as G,
  $s as H,
  Ih as I,
  Yh as J,
  Ls as K,
  Fh as L,
  xu as M,
  Qh as N,
  nh as O,
  zh as P,
  _u as Q,
  Zh as R,
  ji as S,
  Xh as T,
  Jh as U,
  ef as V,
  bh as W,
  tf as X,
  or as Y,
  Tu as Z,
  rf as _,
  ch as a,
  Qt as a$,
  nf as a0,
  Jd as a1,
  af as a2,
  Xi as a3,
  Ct as a4,
  Hr as a5,
  Ze as a6,
  Jo as a7,
  Wr as a8,
  ti as a9,
  Kr as aA,
  ne as aB,
  Ce as aC,
  Sr as aD,
  Ot as aE,
  of as aF,
  Bh as aG,
  Ei as aH,
  ue as aI,
  Ph as aJ,
  Ja as aK,
  Jt as aL,
  ke as aM,
  Xe as aN,
  Jc as aO,
  wh as aP,
  Gh as aQ,
  yf as aR,
  Vh as aS,
  Ju as aT,
  $h as aU,
  uf as aV,
  Mh as aW,
  oe as aX,
  J as aY,
  Ye as aZ,
  xr as a_,
  kn as aa,
  ed as ab,
  Mi as ac,
  F as ad,
  mf as ae,
  ff as af,
  th as ag,
  sh as ah,
  sd as ai,
  hf as aj,
  cf as ak,
  Oh as al,
  Wh as am,
  Kh as an,
  jh as ao,
  Dt as ap,
  vf as aq,
  kh as ar,
  Hh as as,
  M as at,
  Rh as au,
  Oe as av,
  $t as aw,
  et as ax,
  Th as ay,
  rr as az,
  hh as b,
  ir as b0,
  Nh as b1,
  to as b2,
  Ft as b3,
  Di as b4,
  Tt as b5,
  Mo as b6,
  Bt as b7,
  cs as b8,
  nt as b9,
  Ru as bA,
  Ar as bB,
  lo as bC,
  oh as bD,
  yh as bE,
  ad as bF,
  no as bG,
  Uh as bH,
  Pe as bI,
  Au as bJ,
  uo as bK,
  lf as bL,
  js as bM,
  Z as bN,
  zt as bO,
  It as bP,
  gi as bQ,
  lh as bR,
  ii as bS,
  pf as bT,
  qh as bU,
  Rt as ba,
  Mu as bb,
  Bu as bc,
  At as bd,
  ah as be,
  Zi as bf,
  vh as bg,
  ds as bh,
  Xu as bi,
  Je as bj,
  Qi as bk,
  fo as bl,
  uh as bm,
  Kt as bn,
  cr as bo,
  nd as bp,
  id as bq,
  Pt as br,
  he as bs,
  we as bt,
  df as bu,
  Me as bv,
  Ou as bw,
  te as bx,
  Vt as by,
  Et as bz,
  yu as c,
  xe as d,
  jn as e,
  mh as f,
  vu as g,
  ku as h,
  ce as i,
  ph as j,
  xh as k,
  zi as l,
  Cu as m,
  _h as n,
  Sh as o,
  Lt as p,
  fh as q,
  gf as r,
  eh as s,
  bf as t,
  Ch as u,
  Ah as v,
  Lh as w,
  Eh as x,
  Dh as y,
  Ki as z
};
//# sourceMappingURL=custom-css-B2r3Bz2y.js.map
