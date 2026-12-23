import { ad as x, bN as K, bs as rt, i as U, aB as Y, aX as me, bI as Fe, at as z, S as Di, q as Zt, bx as M, W as qt, E as jt, aM as de, b3 as nt, o as Xt, aL as Ri, K as $e, H as Qt, ap as Te, bz as Ie, bO as Vi, bt as Jt, b6 as Ni, bo as Bi, z as Fi, aY as ei, aP as $i, bv as we, aZ as ti, bd as ii, b0 as Hi, az as Ui, a3 as ri, f as ni, bP as si, bM as ai, br as Se, aQ as Ki, l as Yi, bw as Re, bk as li, bf as oi, bB as Wi, p as ui, aK as di, b2 as Gi, a$ as Zi, bG as qi, bQ as ji, d as ct, a4 as ht, b5 as Xi, bp as Qi, aa as Ji, bJ as ci, c as hi, g as fi, m as Je, Z as er, Q as tr, h as ir, ba as rr, b7 as nr, bA as sr, ar, aE as lr, bg as be, bl as or, be as ur, bL as dr, aF as cr, A as hr, a as fr, b as mr, e as pr, j as gr, k as br, n as yr, u as vr, I as _r, v as kr, w as xr, L as wr, y as Sr, x as Cr, P as Tr, J as Ir, R as Lr, N as zr, T as Mr, U as Ar, V as Pr, X as Er, _ as Or, $ as Dr, a0 as Rr, a1 as Vr, a2 as Nr, aT as Br, bi as Fr, ai as $r, bD as Hr, ah as Ur } from "./custom-css-B2r3Bz2y.js";
import { B as Cg, C as Tg, F as Ig, r as Lg, s as zg, t as Mg, G as Ag, M as Pg, O as Eg, D as Og, Y as Dg, a5 as Rg, a6 as Vg, a7 as Ng, a8 as Bg, a9 as Fg, ab as $g, ac as Hg, ae as Ug, af as Kg, ag as Yg, aj as Wg, ak as Gg, al as Zg, am as qg, an as jg, ao as Xg, aq as Qg, as as Jg, au as eb, av as tb, aw as ib, ax as rb, ay as nb, aA as sb, aC as ab, aD as lb, aG as ob, aH as ub, aI as db, aJ as cb, aN as hb, aO as fb, aR as mb, aS as pb, aU as gb, aV as bb, aW as yb, a_ as vb, b1 as _b, b4 as kb, b8 as xb, b9 as wb, bb as Sb, bc as Cb, bh as Tb, bj as Ib, bm as Lb, bn as zb, bq as Mb, bu as Ab, by as Pb, bC as Eb, bE as Ob, bF as Db, bH as Rb, bK as Vb, bR as Nb, bS as Bb, bT as Fb, bU as $b } from "./custom-css-B2r3Bz2y.js";
import { openBlock as u, createElementBlock as d, normalizeClass as k, renderSlot as b, resolveComponent as y, createBlock as v, resolveDynamicComponent as ne, withCtx as _, createElementVNode as f, createVNode as w, createCommentVNode as m, createTextVNode as E, toDisplayString as p, normalizeStyle as B, mergeProps as P, Fragment as S, renderList as I, withKeys as Ce, withModifiers as Z, createSlots as ue, normalizeProps as Kr, guardReactiveProps as Yr, Teleport as He, Transition as Ue, Comment as mi, Text as pi, readonly as Wr, reactive as st, markRaw as ft, withDirectives as gi, vShow as bi, unref as Gr, computed as Zr } from "vue";
import { RouterLink as yi } from "vue-router";
const qr = ["line", "card"], jr = [...U], Xr = {
  name: "Accordion",
  mixins: [K],
  provide() {
    return {
      uiAccordion: this
    };
  },
  props: {
    /**
     * Açık öğe(ler): tekli kullanımda `value` (yoksa `null`), `multiple` ile dizi.
     * Verilmezse bileşen kendi iç durumunu yönetir (`defaultValue`).
     */
    modelValue: {
      type: [String, Number, Array],
      default: void 0
    },
    /** Kontrolsüz kullanımda ilk açık öğe(ler). */
    defaultValue: {
      type: [String, Number, Array],
      default: null
    },
    /** Aynı anda birden fazla öğe açık kalabilir. */
    multiple: {
      type: Boolean,
      default: !1
    },
    /** Tekli kullanımda açık öğe yeniden tıklanınca kapanır. `false`: her zaman bir öğe açık kalır. */
    collapsible: {
      type: Boolean,
      default: !0
    },
    /** `line` — ayırıcı çizgili satırlar; `card` — her öğe ayrı yüzey. */
    variant: {
      type: String,
      default: "line",
      validator: (e) => qr.includes(e)
    },
    /** Satır dikey dolgusu; verilmezse tema kontrol boyutu. */
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || jr.includes(e)
    },
    /** Başlık düğmesini saran başlık seviyesi (`h2`–`h6`); sayfa hiyerarşisine göre seçilir. */
    headingLevel: {
      type: Number,
      default: 3,
      validator: (e) => Number.isInteger(e) && e >= 1 && e <= 6
    }
  },
  emits: ["update:modelValue", "change"],
  data() {
    return {
      internalValue: this.defaultValue
    };
  },
  computed: {
    resolvedSize() {
      return rt(this.uiDefaults, this.size, { key: "controlSize", defaultSize: "md" });
    },
    /** Tek biçim: her zaman dizi. */
    openValues() {
      const e = this.modelValue !== void 0 ? this.modelValue : this.internalValue;
      return Array.isArray(e) ? this.multiple ? e : e.slice(0, 1) : e == null || e === "" ? [] : [e];
    },
    rootClass() {
      return ["ui-accordion", `ui-accordion--${this.variant}`, `ui-accordion--${this.resolvedSize}`];
    }
  },
  methods: {
    isOpen(e) {
      return this.openValues.some((t) => Object.is(t, e));
    },
    /** Tekli + `collapsible: false`: açık öğe kapatılamaz (APG: düğme `aria-disabled`). */
    isLocked(e) {
      return !this.multiple && !this.collapsible && this.isOpen(e);
    },
    toggle(e) {
      const t = this.isOpen(e);
      let i;
      if (this.multiple)
        i = t ? this.openValues.filter((n) => !Object.is(n, e)) : [...this.openValues, e];
      else if (t) {
        if (!this.collapsible) return;
        i = null;
      } else
        i = e;
      this.internalValue = i, this.$emit("update:modelValue", i), this.$emit("change", i);
    },
    /** İç içe akordeonda yalnız bu akordeonun başlıkları gezilir. */
    triggers() {
      const e = this.$el;
      return e != null && e.querySelectorAll ? [...e.querySelectorAll(".ui-accordion-trigger:not(:disabled)")].filter(
        (t) => t.closest(".ui-accordion") === e
      ) : [];
    },
    /** APG Accordion: ok tuşları başlıklar arasında dolaşır (uçlarda sarar), Home / End uçlara gider. */
    onKeydown(e) {
      var o;
      const t = e.target;
      if (!((o = t == null ? void 0 : t.classList) != null && o.contains("ui-accordion-trigger"))) return;
      const i = this.triggers(), n = i.indexOf(t);
      if (n < 0) return;
      const s = i.length - 1, r = {
        ArrowDown: n === s ? 0 : n + 1,
        ArrowUp: n === 0 ? s : n - 1,
        Home: 0,
        End: s
      };
      e.key in r && (e.preventDefault(), i[r[e.key]].focus());
    }
  }
};
function Qr(e, t, i, n, s, r) {
  return u(), d("div", {
    class: k(r.rootClass),
    onKeydown: t[0] || (t[0] = (...o) => r.onKeydown && r.onKeydown(...o))
  }, [
    b(e.$slots, "default")
  ], 34);
}
const Jr = /* @__PURE__ */ x(Xr, [["render", Qr]]), en = Y("ui-accordion-item"), tn = {
  name: "AccordionItem",
  inject: {
    uiAccordion: {
      default: null
    }
  },
  props: {
    /** `ui-accordion` `modelValue` ile eşleşen kimlik. */
    value: {
      type: [String, Number],
      required: !0
    },
    title: {
      type: String,
      default: ""
    },
    /** Başlığın altında ikincil satır. */
    description: {
      type: String,
      default: ""
    },
    /** `ui-icon` `name` — başlığın ilk satırıyla hizalanır. */
    icon: {
      type: String,
      default: null
    },
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  data() {
    return {
      uid: en()
    };
  },
  computed: {
    triggerId() {
      return `${this.uid}-trigger`;
    },
    panelId() {
      return `${this.uid}-panel`;
    },
    headingTag() {
      var e;
      return `h${((e = this.uiAccordion) == null ? void 0 : e.headingLevel) ?? 3}`;
    },
    isOpen() {
      return this.uiAccordion ? this.uiAccordion.isOpen(this.value) : !1;
    },
    locked() {
      return this.uiAccordion ? this.uiAccordion.isLocked(this.value) : !1;
    },
    itemClass() {
      return [
        "ui-accordion-item",
        this.isOpen ? "ui-accordion-item--open" : "",
        this.icon ? "ui-accordion-item--with-icon" : "",
        this.disabled ? "ui-accordion-item--disabled" : ""
      ];
    }
  },
  mounted() {
    !this.uiAccordion && typeof import.meta < "u";
  },
  methods: {
    toggle() {
      this.disabled || !this.uiAccordion || this.uiAccordion.toggle(this.value);
    }
  }
}, rn = ["data-state"], nn = ["id", "aria-expanded", "aria-controls", "aria-disabled", "disabled"], sn = {
  key: 0,
  class: "ui-accordion-icon",
  "aria-hidden": "true"
}, an = { class: "ui-accordion-text" }, ln = { class: "ui-accordion-title" }, on = {
  key: 0,
  class: "ui-accordion-description"
}, un = {
  key: 1,
  class: "ui-accordion-append"
}, dn = {
  class: "ui-accordion-chevron",
  "aria-hidden": "true"
}, cn = ["id", "aria-labelledby"], hn = { class: "ui-collapse-inner" }, fn = { class: "ui-accordion-content" };
function mn(e, t, i, n, s, r) {
  const o = y("ui-icon");
  return u(), d("div", {
    class: k(r.itemClass),
    "data-state": r.isOpen ? "open" : "closed"
  }, [
    (u(), v(ne(r.headingTag), { class: "ui-accordion-header" }, {
      default: _(() => [
        f("button", {
          id: r.triggerId,
          type: "button",
          class: "ui-accordion-trigger",
          "aria-expanded": r.isOpen ? "true" : "false",
          "aria-controls": r.panelId,
          "aria-disabled": r.locked ? "true" : void 0,
          disabled: i.disabled,
          onClick: t[0] || (t[0] = (...l) => r.toggle && r.toggle(...l))
        }, [
          i.icon ? (u(), d("span", sn, [
            w(o, {
              name: i.icon,
              size: "sm"
            }, null, 8, ["name"])
          ])) : m("", !0),
          f("span", an, [
            f("span", ln, [
              b(e.$slots, "title", {}, () => [
                E(p(i.title), 1)
              ])
            ]),
            i.description ? (u(), d("span", on, p(i.description), 1)) : m("", !0)
          ]),
          e.$slots.append ? (u(), d("span", un, [
            b(e.$slots, "append")
          ])) : m("", !0),
          f("span", dn, [
            w(o, {
              name: "chevron-down",
              size: "xs"
            })
          ])
        ], 8, nn)
      ]),
      _: 3
    })),
    f("div", {
      id: r.panelId,
      class: k(["ui-collapse ui-accordion-panel", r.isOpen ? "ui-collapse--open" : ""]),
      role: "region",
      "aria-labelledby": r.triggerId
    }, [
      f("div", hn, [
        f("div", fn, [
          b(e.$slots, "default")
        ])
      ])
    ], 10, cn)
  ], 10, rn);
}
const pn = /* @__PURE__ */ x(tn, [["render", mn]]), gn = {
  name: "ActionCard",
  mixins: [K],
  props: {
    title: {
      type: String,
      required: !0
    },
    description: {
      type: String,
      default: ""
    },
    icon: {
      type: String,
      default: ""
    },
    iconType: me,
    selected: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    showTrailing: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["click"],
  computed: {
    ...Fe(),
    hasLeadingSlot() {
      return !!this.$slots.leading;
    },
    showDefaultLeading() {
      return this.icon && !this.hasLeadingSlot;
    }
  }
}, bn = ["disabled"], yn = {
  key: 0,
  class: "ui-action-card__icon",
  "aria-hidden": "true"
}, vn = { class: "ui-action-card__content" }, _n = { class: "ui-action-card__title" }, kn = {
  key: 0,
  class: "ui-action-card__description"
};
function xn(e, t, i, n, s, r) {
  const o = y("ui-icon");
  return u(), d("button", {
    type: "button",
    class: k(["ui-action-card", { "ui-action-card--selected": i.selected }]),
    disabled: i.disabled,
    onClick: t[0] || (t[0] = (l) => e.$emit("click", l))
  }, [
    b(e.$slots, "leading", {}, () => [
      r.showDefaultLeading ? (u(), d("span", yn, [
        w(o, {
          name: i.icon,
          type: e.resolvedIconType,
          size: "lg"
        }, null, 8, ["name", "type"])
      ])) : m("", !0)
    ]),
    f("span", vn, [
      f("span", _n, p(i.title), 1),
      i.description ? (u(), d("span", kn, p(i.description), 1)) : m("", !0)
    ]),
    b(e.$slots, "trailing", {}, () => [
      i.showTrailing ? (u(), v(o, {
        key: 0,
        name: "chevron-right",
        type: "light",
        size: "sm",
        class: "ui-action-card__trailing ui-icon--dir",
        "aria-hidden": "true"
      })) : m("", !0)
    ])
  ], 10, bn);
}
const wn = /* @__PURE__ */ x(gn, [["render", xn]]), Sn = {
  name: "ActionCardList",
  props: {
    ariaLabel: {
      type: String,
      default: ""
    },
    maxHeight: {
      type: String,
      default: ""
    }
  },
  computed: {
    listStyle() {
      if (this.maxHeight)
        return { maxHeight: this.maxHeight };
    }
  }
}, Cn = ["aria-label"];
function Tn(e, t, i, n, s, r) {
  return u(), d("div", {
    class: "ui-action-card-list",
    role: "list",
    "aria-label": i.ariaLabel || void 0,
    style: B(r.listStyle)
  }, [
    b(e.$slots, "default")
  ], 12, Cn);
}
const In = /* @__PURE__ */ x(Sn, [["render", Tn]]), Ln = {
  name: "AiButton",
  mixins: [K],
  inheritAttrs: !1,
  props: {
    prefixIcon: {
      type: String,
      default: "wand-magic-sparkles"
    },
    size: {
      type: String,
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: !1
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
    block: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["click"],
  computed: {
    isBlock() {
      return this.block;
    },
    resolvedSize() {
      const e = rt(this.uiDefaults, this.size, { key: "controlSize", defaultSize: "md" });
      return e === "sm" || e === "lg" ? e : "md";
    },
    rootStyle() {
      return {
        "--ui-ai-button-radius": this.resolvedSize === "sm" ? "calc(var(--radius) - 2px)" : "var(--radius)"
      };
    }
  }
}, zn = ["data-size"], Mn = { class: "ui-ai-button__surface" };
function An(e, t, i, n, s, r) {
  const o = y("ui-button");
  return u(), d("span", {
    class: k(["ui-ai-button", {
      "ui-ai-button--block": r.isBlock,
      "ui-ai-button--disabled": i.disabled || i.loading
    }]),
    "data-size": r.resolvedSize,
    style: B(r.rootStyle)
  }, [
    t[1] || (t[1] = f("span", {
      class: "ui-ai-button__glow",
      "aria-hidden": "true"
    }, null, -1)),
    f("span", Mn, [
      w(o, P({
        type: "button",
        variant: "solid",
        color: "secondary",
        size: r.resolvedSize,
        "prefix-icon": i.prefixIcon,
        disabled: i.disabled,
        loading: i.loading,
        "loading-text": i.loadingText,
        block: r.isBlock
      }, e.$attrs, {
        onClick: t[0] || (t[0] = (l) => e.$emit("click", l))
      }), {
        default: _(() => [
          b(e.$slots, "default")
        ]),
        _: 3
      }, 16, ["size", "prefix-icon", "disabled", "loading", "loading-text", "block"])
    ])
  ], 14, zn);
}
const Pn = /* @__PURE__ */ x(Ln, [["render", An]]), En = Di, qe = {
  xs: "ui-avatar-group--xs",
  sm: "ui-avatar-group--sm",
  md: "ui-avatar-group--md",
  lg: "ui-avatar-group--lg",
  xl: "ui-avatar-group--xl"
}, On = {
  name: "AvatarGroup",
  SIZE_CLASS: qe,
  props: {
    size: {
      type: String,
      default: "md",
      validator: (e) => En.includes(e)
    },
    /** Extra count shown as +N after visible avatars. */
    overflowCount: {
      type: Number,
      default: 0
    },
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  computed: {
    rootClass() {
      return z(
        "ui-avatar-group",
        qe[this.size] || qe.md,
        this.$attrs.class
      );
    },
    overflowText() {
      return `+${Math.max(0, Math.trunc(Number(this.overflowCount) || 0))}`;
    }
  }
}, Dn = ["aria-label"], Rn = {
  key: 0,
  class: "ui-avatar-group-overflow"
};
function Vn(e, t, i, n, s, r) {
  return u(), d("div", {
    class: k(r.rootClass),
    role: "group",
    "aria-label": i.ariaLabel || void 0
  }, [
    b(e.$slots, "default"),
    i.overflowCount > 0 ? (u(), d("span", Rn, p(r.overflowText), 1)) : m("", !0)
  ], 10, Dn);
}
const Nn = /* @__PURE__ */ x(On, [["render", Vn]]), Bn = {
  name: "BreadcrumbItem",
  components: { RouterLink: yi },
  props: {
    /** `vue-router` hedefi; `href`'e göre önceliklidir. */
    to: {
      type: [String, Object],
      default: null
    },
    /** Düz bağlantı adresi (`to` yokken). */
    href: {
      type: String,
      default: ""
    },
    /** Slot kullanılmazsa gösterilen metin. */
    label: {
      type: String,
      default: ""
    },
    icon: {
      type: String,
      default: null
    },
    /** Bulunulan sayfa: bağlantı değil, `aria-current="page"` taşıyan metin. */
    current: {
      type: Boolean,
      default: !1
    }
  },
  computed: {
    hasRouterTo() {
      return this.to != null && this.to !== "";
    }
  }
}, Fn = { class: "ui-breadcrumb-item" }, $n = {
  class: "ui-breadcrumb-separator",
  "aria-hidden": "true"
}, Hn = {
  key: 0,
  class: "ui-breadcrumb-current",
  "aria-current": "page"
}, Un = { class: "ui-breadcrumb-label" }, Kn = { class: "ui-breadcrumb-label" }, Yn = ["href"], Wn = { class: "ui-breadcrumb-label" }, Gn = {
  key: 3,
  class: "ui-breadcrumb-text"
}, Zn = { class: "ui-breadcrumb-label" };
function qn(e, t, i, n, s, r) {
  const o = y("ui-icon"), l = y("RouterLink");
  return u(), d("li", Fn, [
    f("span", $n, [
      w(o, {
        name: "chevron-right",
        size: "xs"
      })
    ]),
    i.current ? (u(), d("span", Hn, [
      i.icon ? (u(), v(o, {
        key: 0,
        name: i.icon,
        size: "xs",
        "aria-hidden": "true"
      }, null, 8, ["name"])) : m("", !0),
      f("span", Un, [
        b(e.$slots, "default", {}, () => [
          E(p(i.label), 1)
        ])
      ])
    ])) : r.hasRouterTo ? (u(), v(l, {
      key: 1,
      to: i.to,
      class: "ui-breadcrumb-link"
    }, {
      default: _(() => [
        i.icon ? (u(), v(o, {
          key: 0,
          name: i.icon,
          size: "xs",
          "aria-hidden": "true"
        }, null, 8, ["name"])) : m("", !0),
        f("span", Kn, [
          b(e.$slots, "default", {}, () => [
            E(p(i.label), 1)
          ])
        ])
      ]),
      _: 3
    }, 8, ["to"])) : i.href ? (u(), d("a", {
      key: 2,
      href: i.href,
      class: "ui-breadcrumb-link"
    }, [
      i.icon ? (u(), v(o, {
        key: 0,
        name: i.icon,
        size: "xs",
        "aria-hidden": "true"
      }, null, 8, ["name"])) : m("", !0),
      f("span", Wn, [
        b(e.$slots, "default", {}, () => [
          E(p(i.label), 1)
        ])
      ])
    ], 8, Yn)) : (u(), d("span", Gn, [
      i.icon ? (u(), v(o, {
        key: 0,
        name: i.icon,
        size: "xs",
        "aria-hidden": "true"
      }, null, 8, ["name"])) : m("", !0),
      f("span", Zn, [
        b(e.$slots, "default", {}, () => [
          E(p(i.label), 1)
        ])
      ])
    ]))
  ]);
}
const vi = /* @__PURE__ */ x(Bn, [["render", qn]]), jn = {
  name: "Breadcrumb",
  components: { BreadcrumbItem: vi, Dropdown: Zt },
  props: {
    /**
     * Kısa yol: `[{ label, to, href, icon }]`. Son öğe bulunulan sayfadır.
     * Verilmezse öğeler slot'a `ui-breadcrumb-item` olarak yazılır.
     */
    items: {
      type: Array,
      default: () => []
    },
    /**
     * `items` bu sayıyı aşarsa ilk öğe ile son öğeler kalır, aradakiler `…` menüsünde toplanır.
     * `0`: daraltma yok. Yalnız `items` ile çalışır (slot öğeleri daraltılmaz).
     */
    maxItems: {
      type: Number,
      default: 0
    },
    /** Verilmezse `ui.breadcrumb.ariaLabel`. */
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  computed: {
    resolvedAriaLabel() {
      return this.ariaLabel || M(this, "ui.breadcrumb.ariaLabel", "Breadcrumb");
    },
    moreLabel() {
      return M(this, "ui.breadcrumb.more", "Show hidden pages");
    },
    /** Görünen sıra: öğe ya da daraltılmış grup. */
    entries() {
      const e = this.items.filter(Boolean), t = e.length - 1, i = (r, o) => ({ key: `item-${o}`, item: r, current: o === t }), n = Math.floor(this.maxItems);
      if (!(n >= 2) || e.length <= n) return e.map(i);
      const s = e.length - (n - 1);
      return [
        i(e[0], 0),
        { key: "collapsed", collapsed: !0, items: e.slice(1, s) },
        ...e.slice(s).map((r, o) => i(r, s + o))
      ];
    }
  },
  methods: {
    /** Menü öğesi bağlantı değil düğmedir; gezinme burada yapılır. */
    onCollapsedSelect(e) {
      if ((e == null ? void 0 : e.to) != null && e.to !== "" && this.$router) {
        this.$router.push(e.to);
        return;
      }
      e != null && e.href && window.location.assign(e.href);
    }
  }
}, Xn = ["aria-label"], Qn = { class: "ui-breadcrumb-list" }, Jn = {
  key: 0,
  class: "ui-breadcrumb-item"
}, es = {
  class: "ui-breadcrumb-separator",
  "aria-hidden": "true"
}, ts = ["aria-label", "onClick"];
function is(e, t, i, n, s, r) {
  const o = y("ui-icon"), l = y("Dropdown"), a = y("BreadcrumbItem");
  return u(), d("nav", {
    class: "ui-breadcrumb",
    "aria-label": r.resolvedAriaLabel
  }, [
    f("ol", Qn, [
      (u(!0), d(S, null, I(r.entries, (c) => (u(), d(S, {
        key: c.key
      }, [
        c.collapsed ? (u(), d("li", Jn, [
          f("span", es, [
            w(o, {
              name: "chevron-right",
              size: "xs"
            })
          ]),
          w(l, {
            items: c.items,
            onSelect: r.onCollapsedSelect
          }, {
            trigger: _(({ toggle: h, triggerAttrs: g }) => [
              f("button", P({
                type: "button",
                class: "ui-breadcrumb-ellipsis",
                "aria-label": r.moreLabel
              }, { ref_for: !0 }, g, { onClick: h }), [
                w(o, {
                  name: "ellipsis",
                  size: "xs"
                })
              ], 16, ts)
            ]),
            _: 1
          }, 8, ["items", "onSelect"])
        ])) : (u(), v(a, {
          key: 1,
          to: c.item.to,
          href: c.item.href,
          icon: c.item.icon,
          label: c.item.label,
          current: c.current
        }, null, 8, ["to", "href", "icon", "label", "current"]))
      ], 64))), 128)),
      b(e.$slots, "default")
    ])
  ], 8, Xn);
}
const rs = /* @__PURE__ */ x(jn, [["render", is]]), _i = Math.PI * 2;
function A(e) {
  return Math.round(e * 100) / 100;
}
function ae(e) {
  if (e == null || e === "") return null;
  const t = Number(e);
  return Number.isFinite(t) ? t : null;
}
function ns(e, t = 5) {
  if (!(e > 0) || !(t > 0)) return 1;
  const i = e / t, n = 10 ** Math.floor(Math.log10(i)), s = i / n;
  let r = 10;
  return s <= 1 ? r = 1 : s <= 2 ? r = 2 : s <= 5 && (r = 5), r * n;
}
function ss(e, t, i = 5) {
  let n = Number.isFinite(e) ? e : 0, s = Number.isFinite(t) ? t : 0;
  n > s && ([n, s] = [s, n]), n === s && (n === 0 ? s = 1 : n > 0 ? n = 0 : s = 0);
  const r = ns(s - n, Math.max(1, Math.floor(i))), o = Math.floor(n / r + 1e-9) * r, l = Math.ceil(s / r - 1e-9) * r, a = Math.max(1, Math.round((l - o) / r)), c = Math.max(0, -Math.floor(Math.log10(r))) + 1, h = [];
  for (let g = 0; g <= a; g += 1)
    h.push(Number((o + g * r).toFixed(c)));
  return h;
}
function as(e, t, i, n) {
  const s = t - e;
  return s === 0 ? () => i : (r) => i + (r - e) / s * (n - i);
}
function ls(e, t, i) {
  const n = e > 0 ? Math.max(0, i - t) / e : 0;
  return { step: n, center: (s) => t + n * (s + 0.5) };
}
function os(e, t, i, n) {
  return n > 0 ? i > 0 ? Math.min(n - 1, Math.max(0, Math.floor((e - t) / i))) : 0 : -1;
}
function us(e, t) {
  return !(t > 0) || !(e > 0) ? 1 : Math.max(1, Math.ceil(e / t));
}
function ds(e, t) {
  const i = t.map(() => []);
  return e.forEach((n, s) => {
    let r = 0, o = 0;
    t.forEach((l, a) => {
      const c = ae(n == null ? void 0 : n[l]) ?? 0;
      c >= 0 ? (i[a][s] = [r, r + c], r += c) : (i[a][s] = [o, o + c], o += c);
    });
  }), i;
}
function cs(e) {
  let t = 1 / 0, i = -1 / 0;
  for (const n of e)
    n == null || !Number.isFinite(n) || (n < t && (t = n), n > i && (i = n));
  return t === 1 / 0 ? [0, 0] : [t, i];
}
function ki(e) {
  let t = "", i = !1;
  for (const n of e) {
    if (!n || !Number.isFinite(n[0]) || !Number.isFinite(n[1])) {
      i = !1;
      continue;
    }
    t += `${i ? "L" : "M"}${A(n[0])} ${A(n[1])}`, i = !0;
  }
  return t;
}
function hs(e, t) {
  const i = [], n = [];
  for (let o = 0; o < e.length; o += 1)
    !e[o] || !t[o] || (i.push(e[o]), n.push(t[o]));
  if (!i.length) return "";
  const s = ki(i), r = n.reverse().map((o) => `L${A(o[0])} ${A(o[1])}`).join("");
  return `${s}${r}Z`;
}
function mt(e, t, i, n, s = 0, r = !1) {
  if (!(i > 0) || !(n > 0)) return "";
  const o = Math.max(0, Math.min(s, i / 2, n)), l = A(e), a = A(e + i), c = A(t), h = A(t + n);
  if (o === 0) return `M${l} ${c}H${a}V${h}H${l}Z`;
  const g = A(o);
  return r ? `M${l} ${c}H${a}V${A(h - o)}A${g} ${g} 0 0 1 ${A(a - o)} ${h}H${A(l + o)}A${g} ${g} 0 0 1 ${l} ${A(h - o)}Z` : `M${l} ${h}V${A(c + o)}A${g} ${g} 0 0 1 ${A(l + o)} ${c}H${A(a - o)}A${g} ${g} 0 0 1 ${a} ${A(c + o)}V${h}Z`;
}
function xi(e, t, i, n) {
  return [e + i * Math.sin(n), t - i * Math.cos(n)];
}
function fs(e, t, i, n, s, r) {
  const o = r - s;
  if (!(o > 0) || !(i > 0)) return "";
  const l = A(i), a = A(Math.max(0, Math.min(n, i))), c = (C, T) => {
    const [D, F] = xi(e, t, C, T);
    return `${A(D)} ${A(F)}`;
  };
  if (o >= _i - 1e-6) {
    const C = s + Math.PI;
    let T = `M${c(l, s)}A${l} ${l} 0 1 1 ${c(l, C)}A${l} ${l} 0 1 1 ${c(l, s)}Z`;
    return a > 0 && (T += `M${c(a, s)}A${a} ${a} 0 1 0 ${c(a, C)}A${a} ${a} 0 1 0 ${c(a, s)}Z`), T;
  }
  const h = o > Math.PI ? 1 : 0, g = `M${c(l, s)}A${l} ${l} 0 ${h} 1 ${c(l, r)}`;
  return a === 0 ? `${g}L${A(e)} ${A(t)}Z` : `${g}L${c(a, r)}A${a} ${a} 0 ${h} 0 ${c(a, s)}Z`;
}
function ms(e, t = 0) {
  const i = e.map((l) => l != null && Number.isFinite(l) && l > 0 ? l : 0), n = i.reduce((l, a) => l + a, 0), r = i.filter((l) => l > 0).length > 1 ? Math.max(0, t) : 0;
  let o = 0;
  return i.map((l) => {
    const a = n > 0 ? l / n : 0, c = a * _i, h = Math.min(r, c) / 2, g = o + h, C = o + c - h, T = o + c / 2;
    return o += c, { start: g, end: C, mid: T, value: l, ratio: a };
  });
}
const ps = Y("ui-chart"), gs = ["bar", "line", "area", "donut"], bs = 8, pt = ["", "6 4", "2 4", "10 4 2 4"], gt = 24, se = 2, bt = 4, yt = 12, ys = 7;
function vt(e) {
  return `var(--chart-series-${e % bs + 1})`;
}
const vs = {
  name: "Chart",
  components: { "ui-chart-empty": jt, "ui-chart-skeleton": qt },
  inheritAttrs: !1,
  props: {
    type: {
      type: String,
      default: "bar",
      validator: (e) => gs.includes(e)
    },
    /** Satır nesneleri: `[{ day: 'Pzt', salon: 12400, paket: 3200 }]`. */
    data: {
      type: Array,
      default: () => []
    },
    /** Kategori (x ekseni / dilim etiketi) alanı. */
    categoryKey: {
      type: String,
      default: "label"
    },
    /**
     * `[{ key, label, color? }]`. Renk verilmezse sıra ile `--chart-series-1…8`.
     * `donut` yalnız ilk seriyi okur; dilimler satırlardır.
     */
    series: {
      type: Array,
      default: () => []
    },
    /** `bar` ve `area` için serileri üst üste yığar. */
    stacked: {
      type: Boolean,
      default: !1
    },
    /** Çizim alanı yüksekliği (CSS uzunluğu). Genişlik kapsayıcıdan gelir. */
    height: {
      type: String,
      default: "240px"
    },
    showLegend: {
      type: Boolean,
      default: !0
    },
    showGrid: {
      type: Boolean,
      default: !0
    },
    showAxis: {
      type: Boolean,
      default: !0
    },
    showTooltip: {
      type: Boolean,
      default: !0
    },
    /**
     * `(value, context) => string` — `context`: `'axis' | 'tooltip' | 'table'`.
     * Eksen için kısa, ipucu için tam biçim döndürülebilir.
     */
    valueFormatter: {
      type: Function,
      default: null
    },
    /** Grafiğin erişilebilir adı; gizli tablonun başlığı da budur. */
    ariaLabel: {
      type: String,
      default: ""
    },
    /** Gizli tablodaki kategori sütunu başlığı (varsayılan `ui.chart.category`). */
    categoryLabel: {
      type: String,
      default: ""
    },
    loading: {
      type: Boolean,
      default: !1
    },
    emptyTitle: {
      type: String,
      default: ""
    },
    emptyDescription: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      hintId: `${ps()}-hint`,
      /** Ölçüm mount sonrası gelir; SSR'da boyuta bağlı hiçbir şey çizilmez. */
      width: 0,
      plotHeight: 0,
      activeIndex: null,
      /** Etkin kategori klavyeyle seçildiyse canlı bölgede okunur. */
      keyboardActive: !1,
      hiddenKeys: []
    };
  },
  computed: {
    rootClass() {
      return z("ui-chart", `ui-chart--${this.type}`, this.$attrs.class);
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    },
    rows() {
      return Array.isArray(this.data) ? this.data : [];
    },
    isDonut() {
      return this.type === "donut";
    },
    /** Renk seriye bağlıdır (sıraya değil): gizlenen seri diğerlerini yeniden boyamaz. */
    normalizedSeries() {
      return (Array.isArray(this.series) ? this.series : []).filter((e) => e && e.key != null).map((e, t) => ({
        key: String(e.key),
        label: e.label != null && e.label !== "" ? String(e.label) : String(e.key),
        color: e.color || vt(t),
        dash: this.type === "line" ? pt[t % pt.length] : ""
      }));
    },
    visibleSeries() {
      return this.normalizedSeries.filter((e) => !this.hiddenKeys.includes(e.key));
    },
    tableSeries() {
      return this.isDonut ? this.normalizedSeries.slice(0, 1) : this.normalizedSeries;
    },
    /** Halka: her satır bir dilim. */
    donutItems() {
      const e = this.normalizedSeries[0];
      return !this.isDonut || !e ? [] : this.rows.map((t, i) => ({
        key: `${i}:${this.categoryText(t)}`,
        index: i,
        label: this.categoryText(t),
        value: ae(t == null ? void 0 : t[e.key]),
        color: vt(i),
        dash: ""
      }));
    },
    isEmpty() {
      return this.rows.length === 0 || this.normalizedSeries.length === 0;
    },
    ready() {
      return this.width > 0 && this.plotHeight > 0;
    },
    interactive() {
      return this.showTooltip && !this.loading && !this.isEmpty;
    },
    itemCount() {
      return this.rows.length;
    },
    legendItems() {
      if (!this.showLegend || this.loading || this.isEmpty) return [];
      const e = this.isDonut ? this.donutItems : this.normalizedSeries;
      return e.length < 2 ? [] : e.map((t) => ({ ...t, hidden: this.hiddenKeys.includes(t.key) }));
    },
    legendLabel() {
      return M(this, "ui.chart.legend", "Series");
    },
    totalLabel() {
      return M(this, "ui.chart.total", "Total");
    },
    keyboardHint() {
      return M(this, "ui.chart.keyboardHint", "Use the arrow keys to read the values.");
    },
    resolvedCategoryLabel() {
      return this.categoryLabel || M(this, "ui.chart.category", "Category");
    },
    resolvedEmptyTitle() {
      return this.emptyTitle || M(this, "ui.chart.empty", "No data to show");
    },
    cartesian() {
      if (this.isDonut || !this.ready) return null;
      const e = this.rows, t = e.length, i = this.visibleSeries, n = i.map((L) => L.key), s = this.type === "bar", o = this.stacked && (s || this.type === "area") ? ds(e, n) : null, l = [0];
      if (o)
        for (const L of o) for (const N of L) l.push(N[0], N[1]);
      else
        for (const L of e) for (const N of n) l.push(ae(L == null ? void 0 : L[N]));
      const [a, c] = cs(l), h = 8, g = this.plotHeight - (this.showAxis ? 24 : 4), C = Math.max(1, g - h), T = ss(a, c, Math.min(6, Math.max(2, Math.floor(C / 44)))), D = T.map((L) => this.formatValue(L, "axis")), F = this.showAxis ? Math.ceil(Math.max(...D.map((L) => this.measureText(L)))) + 12 : 4, R = Math.max(F + 1, this.width - 8), O = as(T[0], T[T.length - 1], g, h), V = ls(t, F, R), q = A(O(0)), Ye = T.map((L, N) => ({ value: L, y: A(O(L)), label: D[N] })), Le = e.map((L) => this.categoryText(L)), pe = Le.map((L) => this.measureText(L)), We = us(Math.max(0, ...pe) + 12, V.step), ot = [];
      for (let L = 0; L < t; L += We) {
        const N = pe[L] / 2, $ = Math.min(this.width - N, Math.max(N, V.center(L)));
        ot.push({ index: L, text: Le[L], x: A($) });
      }
      const Ge = [], ut = [], dt = [];
      if (s && i.length) {
        const L = V.step * 0.72;
        if (o) {
          const N = Math.max(1, Math.min(gt, L));
          for (let $ = 0; $ < t; $ += 1) {
            let Q = -1, W = -1;
            i.forEach((j, X) => {
              const [J, G] = o[X][$];
              G > J ? Q = X : G < J && (W = X);
            }), i.forEach((j, X) => {
              const [J, G] = o[X][$];
              if (J === G) return;
              const ce = G < J;
              let ge = Math.min(O(J), O(G)), Ze = Math.abs(O(G) - O(J));
              J !== 0 && Ze > se + 1 && (Ze -= se, ce && (ge += se));
              const Oi = ce ? X === W : X === Q;
              Ge.push({
                id: `${j.key}:${$}`,
                color: j.color,
                d: mt(V.center($) - N / 2, ge, N, Ze, Oi ? bt : 0, ce)
              });
            });
          }
        } else {
          const N = i.length, $ = Math.max(1, Math.min(gt, (L - se * (N - 1)) / N)), Q = $ * N + se * (N - 1);
          for (let W = 0; W < t; W += 1) {
            const j = V.center(W) - Q / 2;
            i.forEach((X, J) => {
              var ge;
              const G = ae((ge = e[W]) == null ? void 0 : ge[X.key]);
              if (G == null || G === 0) return;
              const ce = O(G);
              Ge.push({
                id: `${X.key}:${W}`,
                color: X.color,
                d: mt(
                  j + J * ($ + se),
                  Math.min(ce, q),
                  $,
                  Math.abs(ce - q),
                  bt,
                  G < 0
                )
              });
            });
          }
        }
      } else s || i.forEach((L, N) => {
        const $ = e.map((Q, W) => {
          const j = o ? o[N][W][1] : ae(Q == null ? void 0 : Q[L.key]);
          return j == null ? null : [A(V.center(W)), A(O(j))];
        });
        if (ut.push({ key: L.key, color: L.color, dash: L.dash, points: $, d: ki($) }), this.type === "area") {
          const Q = e.map((W, j) => [
            A(V.center(j)),
            o ? A(O(o[N][j][0])) : q
          ]);
          dt.push({ key: L.key, color: L.color, d: hs($, Q) });
        }
      });
      return {
        left: F,
        right: R,
        top: h,
        bottom: g,
        zeroY: q,
        step: V.step,
        count: t,
        ticks: Ye,
        xLabels: ot,
        bars: Ge,
        lines: ut,
        areas: dt,
        stacked: !!o,
        // Tek noktalı çizgi yol üretmez; nokta ile gösterilir.
        showDots: t === 1,
        center: (L) => A(V.center(L)),
        bandX: (L) => A(F + V.step * L)
      };
    },
    donut() {
      if (!this.isDonut || !this.ready) return null;
      const e = this.donutItems, t = this.width / 2, i = this.plotHeight / 2, n = Math.max(0, Math.min(this.width, this.plotHeight) / 2 - 2), s = n * 0.66, r = e.map((c) => this.hiddenKeys.includes(c.key) ? 0 : c.value), o = ms(r, n > 0 ? se / ((n + s) / 2) : 0), l = r.reduce((c, h) => c + (h > 0 ? h : 0), 0), a = e.map((c, h) => {
        const g = o[h], [C, T] = xi(t, i, (n + s) / 2, g.mid);
        return {
          id: c.key,
          index: h,
          color: c.color,
          ratio: g.ratio,
          d: fs(t, i, n, s, g.start, g.end),
          tx: A(C),
          ty: A(T)
        };
      }).filter((c) => c.d);
      return {
        cx: A(t),
        cy: A(i),
        slices: a,
        total: l,
        inner: s
      };
    },
    /**
     * Halka ortası: boşta toplam, etkin dilimde o dilimin değeri ve payı (ipucu ortadaki metni örtmesin).
     * Metin iç çapa sığmıyorsa `null` — etkin dilim o zaman yüzen ipucuna düşer.
     */
    donutCenter() {
      var o;
      const e = this.donut;
      if (!e) return null;
      const t = e.inner * 2 - 16, i = (l, a) => (
        // Değer satırı 16px, ölçüm 12px fontla yapılır.
        Math.max(this.measureText(l) * (16 / yt), this.measureText(a)) <= t
      ), n = this.isDonut ? this.activeModel : null;
      if (n) {
        const l = n.valueText, a = `${n.title} · ${n.percentText}`;
        return e.inner >= 44 && i(l, a) ? { value: l, label: a, active: !0 } : null;
      }
      const s = this.formatValue(e.total, "axis"), r = ((o = this.normalizedSeries[0]) == null ? void 0 : o.label) || this.totalLabel;
      return e.inner >= 44 && i(s, r) ? { value: s, label: r, active: !1 } : null;
    },
    /** Klavye / imleç gezinebileceği dizinler (halkada gizli ve sıfır dilimler atlanır). */
    navigableIndexes() {
      return this.isDonut ? this.donut ? this.donut.slices.map((e) => e.index) : [] : this.rows.map((e, t) => t);
    },
    activeModel() {
      var r;
      const e = this.activeIndex;
      if (e == null || !this.navigableIndexes.includes(e)) return null;
      if (this.isDonut) {
        const o = this.donutItems[e], l = this.donut.slices.find((h) => h.index === e), a = this.formatValue(o.value, "tooltip"), c = this.formatPercent(l.ratio);
        return {
          title: o.label,
          valueText: a,
          percentText: c,
          rows: [
            {
              key: o.key,
              label: this.normalizedSeries[0].label,
              color: o.color,
              dash: "",
              value: `${a} · ${c}`
            }
          ],
          total: null,
          x: l.tx,
          y: l.ty
        };
      }
      const t = this.rows[e], i = this.visibleSeries;
      let n = 0;
      const s = i.map((o) => {
        const l = ae(t == null ? void 0 : t[o.key]);
        return n += l ?? 0, { key: o.key, label: o.label, color: o.color, dash: o.dash, value: this.formatValue(l, "tooltip") };
      });
      return {
        title: this.categoryText(t),
        rows: s,
        total: (r = this.cartesian) != null && r.stacked && i.length > 1 ? this.formatValue(n, "tooltip") : null,
        x: this.cartesian ? this.cartesian.center(e) : 0,
        y: null
      };
    },
    tooltip() {
      var i;
      const e = this.activeModel;
      if (!e || !this.showTooltip || this.isDonut && ((i = this.donutCenter) != null && i.active)) return null;
      const t = { left: `${e.x}px`, top: e.y == null ? "8px" : `${e.y}px` };
      return { ...e, style: t, flip: e.x > this.width / 2, middle: e.y != null };
    },
    liveText() {
      const e = this.activeModel;
      if (!e || !this.keyboardActive) return "";
      const t = e.rows.map((i) => `${i.label} ${i.value}`);
      return e.total != null && t.push(`${this.totalLabel} ${e.total}`), `${e.title}: ${t.join(", ")}`;
    }
  },
  watch: {
    type() {
      this.hiddenKeys = [], this.activeIndex = null;
    }
  },
  mounted() {
    this.measureContext = this.createMeasureContext();
    const e = this.$refs.plot;
    e && (this.applySize(e.clientWidth, e.clientHeight), typeof ResizeObserver == "function" ? (this.resizeObserver = new ResizeObserver((t) => {
      var n;
      const i = (n = t[t.length - 1]) == null ? void 0 : n.contentRect;
      i && this.applySize(i.width, i.height);
    }), this.resizeObserver.observe(e)) : (this.onWindowResize = () => this.applySize(e.clientWidth, e.clientHeight), window.addEventListener("resize", this.onWindowResize)));
  },
  beforeUnmount() {
    var e;
    (e = this.resizeObserver) == null || e.disconnect(), this.resizeObserver = null, this.onWindowResize && window.removeEventListener("resize", this.onWindowResize);
  },
  methods: {
    applySize(e, t) {
      const i = Math.floor(e), n = Math.floor(t);
      i !== this.width && (this.width = i), n !== this.plotHeight && (this.plotHeight = n);
    },
    /** Eksen payı ve etiket seyreltme gerçek yazı genişliğine dayanır (tema fontu değişebilir). */
    createMeasureContext() {
      try {
        const e = document.createElement("canvas").getContext("2d");
        if (!e) return null;
        const t = getComputedStyle(this.$el).fontFamily || "sans-serif";
        return e.font = `${yt}px ${t}`, e;
      } catch {
        return null;
      }
    },
    measureText(e) {
      const t = String(e ?? "");
      return this.measureContext ? this.measureContext.measureText(t).width : t.length * ys;
    },
    categoryText(e) {
      const t = e == null ? void 0 : e[this.categoryKey];
      return t == null ? "" : String(t);
    },
    cell(e, t) {
      return ae(e == null ? void 0 : e[t]);
    },
    /** Sabit yedek dil: SSR ve tarayıcı aynı metni üretsin. */
    numberLocale() {
      var i;
      const e = (i = this.$i18n) == null ? void 0 : i.locale, t = e && typeof e == "object" ? e.value : e;
      return typeof t == "string" && t ? t : "en-US";
    },
    formatValue(e, t) {
      if (e == null) return "–";
      if (typeof this.valueFormatter == "function") return String(this.valueFormatter(e, t));
      try {
        return new Intl.NumberFormat(this.numberLocale(), { maximumFractionDigits: 2 }).format(e);
      } catch {
        return String(e);
      }
    },
    /** Yüzde işaretinin yeri dile göre değişir (`%12` / `12%`). */
    formatPercent(e) {
      try {
        return new Intl.NumberFormat(this.numberLocale(), { style: "percent", maximumFractionDigits: 1 }).format(e);
      } catch {
        return `${Math.round(e * 1e3) / 10}%`;
      }
    },
    toggleSeries(e) {
      this.hiddenKeys = this.hiddenKeys.includes(e) ? this.hiddenKeys.filter((t) => t !== e) : [...this.hiddenKeys, e];
    },
    onPointerMove(e) {
      var s, r;
      if (!this.interactive || !this.ready) return;
      if (this.keyboardActive = !1, this.isDonut) {
        const o = (r = (s = e.target) == null ? void 0 : s.getAttribute) == null ? void 0 : r.call(s, "data-index");
        this.activeIndex = o == null ? null : Number(o);
        return;
      }
      const t = this.$refs.plot.getBoundingClientRect(), i = this.cartesian, n = os(e.clientX - t.left, i.left, i.step, i.count);
      this.activeIndex = n < 0 ? null : n;
    },
    onPointerLeave(e) {
      (e == null ? void 0 : e.pointerType) !== "touch" && (this.keyboardActive || (this.activeIndex = null));
    },
    onFocus(e) {
      var t, i;
      !this.interactive || !((i = (t = e.target).matches) != null && i.call(t, ":focus-visible")) || (this.keyboardActive = !0, (this.activeIndex == null || !this.navigableIndexes.includes(this.activeIndex)) && (this.activeIndex = this.navigableIndexes[0] ?? null));
    },
    onBlur() {
      this.keyboardActive = !1, this.activeIndex = null;
    },
    onKeydown(e) {
      if (!this.interactive) return;
      const t = this.navigableIndexes;
      if (!t.length) return;
      if (e.key === "Escape") {
        if (this.activeIndex == null) return;
        e.stopPropagation(), this.activeIndex = null;
        return;
      }
      const i = t.indexOf(this.activeIndex);
      let n;
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
          n = i < 0 ? 0 : this.isDonut ? (i + 1) % t.length : Math.min(t.length - 1, i + 1);
          break;
        case "ArrowLeft":
        case "ArrowUp":
          i < 0 ? n = t.length - 1 : n = this.isDonut ? (i - 1 + t.length) % t.length : Math.max(0, i - 1);
          break;
        case "Home":
          n = 0;
          break;
        case "End":
          n = t.length - 1;
          break;
        default:
          return;
      }
      e.preventDefault(), this.keyboardActive = !0, this.activeIndex = t[n];
    }
  }
}, _s = ["role", "aria-label", "aria-describedby", "aria-busy", "tabindex"], ks = {
  key: 1,
  class: "ui-chart-empty"
}, xs = ["width", "height", "viewBox", "aria-label"], ws = {
  key: 0,
  "aria-hidden": "true"
}, Ss = ["x1", "x2", "y1", "y2"], Cs = ["x", "y", "width", "height"], Ts = {
  key: 2,
  "aria-hidden": "true"
}, Is = ["x", "y"], Ls = ["x", "y"], zs = { key: 3 }, Ms = ["d", "fill"], As = { key: 0 }, Ps = ["d", "fill"], Es = ["d", "stroke", "stroke-dasharray"], Os = { key: 1 }, Ds = ["cx", "cy", "fill"], Rs = ["x1", "x2", "y1", "y2"], Vs = { key: 5 }, Ns = ["x1", "x2", "y1", "y2"], Bs = ["cx", "cy", "fill"], Fs = ["d", "fill", "data-index"], $s = {
  key: 0,
  "aria-hidden": "true"
}, Hs = ["x", "y"], Us = ["x", "y"], Ks = { class: "ui-chart-tooltip-title" }, Ys = {
  class: "ui-chart-key",
  width: "12",
  height: "12",
  viewBox: "0 0 12 12",
  focusable: "false"
}, Ws = ["stroke", "stroke-dasharray"], Gs = { class: "ui-chart-tooltip-label" }, Zs = { class: "ui-chart-tooltip-value" }, qs = {
  key: 0,
  class: "ui-chart-tooltip-row ui-chart-tooltip-row--total"
}, js = { class: "ui-chart-tooltip-label" }, Xs = { class: "ui-chart-tooltip-value" }, Qs = ["aria-label"], Js = ["aria-pressed", "onClick"], ea = {
  class: "ui-chart-key",
  width: "12",
  height: "12",
  viewBox: "0 0 12 12",
  "aria-hidden": "true",
  focusable: "false"
}, ta = ["stroke", "stroke-dasharray"], ia = ["fill"], ra = { class: "ui-chart-legend-label" }, na = {
  key: 1,
  class: "sr-only"
}, sa = { key: 0 }, aa = { scope: "col" }, la = { scope: "row" }, oa = ["id"], ua = {
  class: "sr-only",
  "aria-live": "polite"
};
function da(e, t, i, n, s, r) {
  const o = y("ui-chart-skeleton"), l = y("ui-chart-empty");
  return u(), d("div", P({ class: r.rootClass }, r.passthroughAttrs), [
    f("div", {
      ref: "plot",
      class: "ui-chart-plot",
      style: B({ height: i.height }),
      role: r.interactive ? "group" : void 0,
      "aria-label": r.interactive && i.ariaLabel || void 0,
      "aria-describedby": r.interactive ? s.hintId : void 0,
      "aria-busy": i.loading ? "true" : void 0,
      tabindex: r.interactive ? 0 : void 0,
      onPointermove: t[0] || (t[0] = (...a) => r.onPointerMove && r.onPointerMove(...a)),
      onPointerdown: t[1] || (t[1] = (...a) => r.onPointerMove && r.onPointerMove(...a)),
      onPointerleave: t[2] || (t[2] = (...a) => r.onPointerLeave && r.onPointerLeave(...a)),
      onFocus: t[3] || (t[3] = (...a) => r.onFocus && r.onFocus(...a)),
      onBlur: t[4] || (t[4] = (...a) => r.onBlur && r.onBlur(...a)),
      onKeydown: t[5] || (t[5] = (...a) => r.onKeydown && r.onKeydown(...a))
    }, [
      i.loading ? (u(), v(o, {
        key: 0,
        variant: "block",
        class: "ui-chart-skeleton"
      })) : r.isEmpty ? (u(), d("div", ks, [
        b(e.$slots, "empty", {}, () => [
          w(l, {
            icon: "chart-column",
            size: "sm",
            title: r.resolvedEmptyTitle,
            description: i.emptyDescription
          }, null, 8, ["title", "description"])
        ])
      ])) : r.ready ? (u(), d(S, { key: 2 }, [
        (u(), d("svg", {
          class: "ui-chart-svg",
          width: s.width,
          height: s.plotHeight,
          viewBox: `0 0 ${s.width} ${s.plotHeight}`,
          role: "img",
          "aria-label": i.ariaLabel || void 0,
          focusable: "false"
        }, [
          r.cartesian ? (u(), d(S, { key: 0 }, [
            i.showGrid ? (u(), d("g", ws, [
              (u(!0), d(S, null, I(r.cartesian.ticks, (a) => (u(), d("line", {
                key: `g${a.value}`,
                class: "ui-chart-grid-line",
                x1: r.cartesian.left,
                x2: r.cartesian.right,
                y1: a.y,
                y2: a.y
              }, null, 8, Ss))), 128))
            ])) : m("", !0),
            i.type === "bar" && s.activeIndex != null ? (u(), d("rect", {
              key: 1,
              class: "ui-chart-band",
              x: r.cartesian.bandX(s.activeIndex),
              y: r.cartesian.top,
              width: r.cartesian.step,
              height: r.cartesian.bottom - r.cartesian.top,
              rx: "4"
            }, null, 8, Cs)) : m("", !0),
            i.showAxis ? (u(), d("g", Ts, [
              (u(!0), d(S, null, I(r.cartesian.ticks, (a) => (u(), d("text", {
                key: `y${a.value}`,
                class: "ui-chart-tick",
                x: r.cartesian.left - 8,
                y: a.y,
                "text-anchor": "end",
                "dominant-baseline": "middle"
              }, p(a.label), 9, Is))), 128)),
              (u(!0), d(S, null, I(r.cartesian.xLabels, (a) => (u(), d("text", {
                key: `x${a.index}`,
                class: "ui-chart-tick",
                x: a.x,
                y: r.cartesian.bottom + 16,
                "text-anchor": "middle"
              }, p(a.text), 9, Ls))), 128))
            ])) : m("", !0),
            i.type === "bar" ? (u(), d("g", zs, [
              (u(!0), d(S, null, I(r.cartesian.bars, (a) => (u(), d("path", {
                key: a.id,
                class: "ui-chart-bar",
                d: a.d,
                fill: a.color
              }, null, 8, Ms))), 128))
            ])) : (u(), d(S, { key: 4 }, [
              i.type === "area" ? (u(), d("g", As, [
                (u(!0), d(S, null, I(r.cartesian.areas, (a) => (u(), d("path", {
                  key: `a${a.key}`,
                  class: "ui-chart-area",
                  d: a.d,
                  fill: a.color
                }, null, 8, Ps))), 128))
              ])) : m("", !0),
              (u(!0), d(S, null, I(r.cartesian.lines, (a) => (u(), d("path", {
                key: `l${a.key}`,
                class: "ui-chart-line",
                d: a.d,
                stroke: a.color,
                "stroke-dasharray": a.dash || void 0
              }, null, 8, Es))), 128)),
              r.cartesian.showDots ? (u(), d("g", Os, [
                (u(!0), d(S, null, I(r.cartesian.lines, (a) => (u(), d(S, {
                  key: `d${a.key}`
                }, [
                  (u(!0), d(S, null, I(a.points, (c, h) => (u(), d(S, { key: h }, [
                    c ? (u(), d("circle", {
                      key: 0,
                      class: "ui-chart-dot",
                      cx: c[0],
                      cy: c[1],
                      r: "4",
                      fill: a.color
                    }, null, 8, Ds)) : m("", !0)
                  ], 64))), 128))
                ], 64))), 128))
              ])) : m("", !0)
            ], 64)),
            f("line", {
              class: "ui-chart-baseline",
              x1: r.cartesian.left,
              x2: r.cartesian.right,
              y1: r.cartesian.zeroY,
              y2: r.cartesian.zeroY
            }, null, 8, Rs),
            i.type !== "bar" && s.activeIndex != null ? (u(), d("g", Vs, [
              f("line", {
                class: "ui-chart-crosshair",
                x1: r.cartesian.center(s.activeIndex),
                x2: r.cartesian.center(s.activeIndex),
                y1: r.cartesian.top,
                y2: r.cartesian.bottom
              }, null, 8, Ns),
              (u(!0), d(S, null, I(r.cartesian.lines, (a) => (u(), d(S, {
                key: `c${a.key}`
              }, [
                a.points[s.activeIndex] ? (u(), d("circle", {
                  key: 0,
                  class: "ui-chart-dot ui-chart-dot--active",
                  cx: a.points[s.activeIndex][0],
                  cy: a.points[s.activeIndex][1],
                  r: "4",
                  fill: a.color
                }, null, 8, Bs)) : m("", !0)
              ], 64))), 128))
            ])) : m("", !0)
          ], 64)) : r.donut ? (u(), d(S, { key: 1 }, [
            (u(!0), d(S, null, I(r.donut.slices, (a) => (u(), d("path", {
              key: a.id,
              class: k(["ui-chart-slice", s.activeIndex != null && s.activeIndex !== a.index && "ui-chart-slice--dim"]),
              d: a.d,
              fill: a.color,
              "data-index": a.index
            }, null, 10, Fs))), 128)),
            r.donutCenter ? (u(), d("g", $s, [
              f("text", {
                class: "ui-chart-donut-value",
                x: r.donut.cx,
                y: r.donut.cy - 2,
                "text-anchor": "middle"
              }, p(r.donutCenter.value), 9, Hs),
              f("text", {
                class: "ui-chart-tick",
                x: r.donut.cx,
                y: r.donut.cy + 16,
                "text-anchor": "middle"
              }, p(r.donutCenter.label), 9, Us)
            ])) : m("", !0)
          ], 64)) : m("", !0)
        ], 8, xs)),
        r.tooltip ? (u(), d("div", {
          key: 0,
          class: k(["ui-chart-tooltip", r.tooltip.flip && "ui-chart-tooltip--flip", r.tooltip.middle && "ui-chart-tooltip--middle"]),
          style: B(r.tooltip.style),
          "aria-hidden": "true"
        }, [
          f("p", Ks, p(r.tooltip.title), 1),
          (u(!0), d(S, null, I(r.tooltip.rows, (a) => (u(), d("div", {
            key: a.key,
            class: "ui-chart-tooltip-row"
          }, [
            (u(), d("svg", Ys, [
              f("line", {
                x1: "0",
                x2: "12",
                y1: "6",
                y2: "6",
                stroke: a.color,
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-dasharray": a.dash || void 0
              }, null, 8, Ws)
            ])),
            f("span", Gs, p(a.label), 1),
            f("span", Zs, p(a.value), 1)
          ]))), 128)),
          r.tooltip.total != null ? (u(), d("div", qs, [
            f("span", js, p(r.totalLabel), 1),
            f("span", Xs, p(r.tooltip.total), 1)
          ])) : m("", !0)
        ], 6)) : m("", !0)
      ], 64)) : m("", !0)
    ], 44, _s),
    r.legendItems.length ? (u(), d("ul", {
      key: 0,
      class: "ui-chart-legend",
      "aria-label": r.legendLabel
    }, [
      (u(!0), d(S, null, I(r.legendItems, (a) => (u(), d("li", {
        key: a.key
      }, [
        f("button", {
          type: "button",
          class: k(["ui-chart-legend-item", a.hidden && "ui-chart-legend-item--off"]),
          "aria-pressed": a.hidden ? "false" : "true",
          onClick: (c) => r.toggleSeries(a.key)
        }, [
          (u(), d("svg", ea, [
            i.type === "line" ? (u(), d("line", {
              key: 0,
              x1: "0",
              x2: "12",
              y1: "6",
              y2: "6",
              stroke: a.color,
              "stroke-width": "2",
              "stroke-linecap": "round",
              "stroke-dasharray": a.dash || void 0
            }, null, 8, ta)) : (u(), d("rect", {
              key: 1,
              x: "1",
              y: "1",
              width: "10",
              height: "10",
              rx: "3",
              fill: a.color
            }, null, 8, ia))
          ])),
          f("span", ra, p(a.label), 1)
        ], 10, Js)
      ]))), 128))
    ], 8, Qs)) : m("", !0),
    !i.loading && !r.isEmpty ? (u(), d("table", na, [
      i.ariaLabel ? (u(), d("caption", sa, p(i.ariaLabel), 1)) : m("", !0),
      f("thead", null, [
        f("tr", null, [
          f("th", aa, p(r.resolvedCategoryLabel), 1),
          (u(!0), d(S, null, I(r.tableSeries, (a) => (u(), d("th", {
            key: a.key,
            scope: "col"
          }, p(a.label), 1))), 128))
        ])
      ]),
      f("tbody", null, [
        (u(!0), d(S, null, I(r.rows, (a, c) => (u(), d("tr", { key: c }, [
          f("th", la, p(r.categoryText(a)), 1),
          (u(!0), d(S, null, I(r.tableSeries, (h) => (u(), d("td", {
            key: h.key
          }, p(r.formatValue(r.cell(a, h.key), "table")), 1))), 128))
        ]))), 128))
      ])
    ])) : m("", !0),
    r.interactive ? (u(), d("span", {
      key: 2,
      id: s.hintId,
      class: "sr-only"
    }, p(r.keyboardHint), 9, oa)) : m("", !0),
    f("span", ua, p(r.liveText), 1)
  ], 16);
}
const ca = /* @__PURE__ */ x(vs, [["render", da]]), ha = U, fa = {
  name: "Checkbox",
  mixins: [de],
  inject: {
    uiCheckboxGroup: {
      default: null
    }
  },
  props: {
    /** Grup modunda seçenek kimliği. */
    value: {
      type: [String, Number, Boolean],
      default: void 0
    },
    /** Tekil mod: `v-model` boolean. */
    modelValue: {
      type: Boolean,
      default: void 0
    },
    label: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    /** `list` varyantında satırları eşit iç boşluklu kutu yapar; işaretli satır dolgu ile vurgulanır (kenarlık yok). */
    highlight: {
      type: Boolean,
      default: !1
    },
    /** Kutu ölçüsü: sm 16px · md 18px · lg 22px (dokunmatik satır) */
    size: {
      type: String,
      default: "md",
      validator: (e) => ha.includes(e)
    },
    /**
     * Yalnız durum göstergesi — etiket gövdesi yok, tıklama / odak dıştaki satır düğmesinde
     * (ör. sepet satırında seçim kutusu). Satır kendi `aria-pressed` / `aria-checked` bilgisini taşır.
     */
    presentational: {
      type: Boolean,
      default: !1
    },
    /**
     * Kısmi seçim — "Tümünü seç" alt öğelerin bir kısmı seçiliyken (WAI-ARIA Checkbox, tri-state).
     * Görünüm dolu + çizgi; `aria-checked="mixed"`. Tıklanınca `update:modelValue` normal akışla çalışır.
     */
    indeterminate: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue"],
  computed: {
    inGroup() {
      return this.uiCheckboxGroup != null;
    },
    isIndeterminate() {
      return this.indeterminate && !this.inGroup;
    },
    isChecked() {
      if (this.inGroup) {
        const e = this.uiCheckboxGroup.modelValue;
        return Array.isArray(e) ? e.some((t) => Object.is(t, this.value)) : !1;
      }
      return !!this.modelValue;
    },
    nativeType() {
      return "checkbox";
    },
    nativeName() {
      return this.inGroup ? this.uiCheckboxGroup.groupName : void 0;
    },
    groupValueString() {
      if (this.inGroup)
        return String(this.value);
    },
    checkboxClasses() {
      return [
        "ui-checkbox",
        `ui-checkbox--${this.inGroup && this.uiCheckboxGroup != null ? this.uiCheckboxGroup.normalizedVariant : "list"}`,
        this.size !== "md" ? `ui-checkbox--${this.size}` : "",
        {
          "ui-checkbox--checked": this.isChecked || this.isIndeterminate,
          "ui-checkbox--highlight": this.highlight,
          "ui-checkbox--presentational": this.presentational
        }
      ];
    }
  },
  methods: {
    onNativeChange(e) {
      if (this.inGroup) {
        const t = e.target.checked, i = this.uiCheckboxGroup.modelValue, n = Array.isArray(i) ? [...i] : [], s = n.findIndex((r) => Object.is(r, this.value));
        t && s === -1 ? n.push(this.value) : !t && s !== -1 && n.splice(s, 1), this.notifyFormDirty(), this.uiCheckboxGroup.$emit("update:modelValue", n);
      } else
        this.notifyFormDirty(), this.$emit("update:modelValue", e.target.checked);
    },
    toggle() {
      if (this.inGroup) {
        const e = this.uiCheckboxGroup.modelValue, t = Array.isArray(e) ? [...e] : [], i = t.findIndex((n) => Object.is(n, this.value));
        i === -1 ? t.push(this.value) : t.splice(i, 1), this.notifyFormDirty(), this.uiCheckboxGroup.$emit("update:modelValue", t);
      } else
        this.notifyFormDirty(), this.$emit("update:modelValue", !this.modelValue);
    }
  }
}, ma = ["type", "name", "value", "checked", "indeterminate", "aria-checked", "tabindex", "aria-hidden"], pa = {
  class: "ui-checkbox-box",
  "aria-hidden": "true"
}, ga = {
  key: 0,
  class: "ui-checkbox-body"
}, ba = {
  key: 0,
  class: "ui-checkbox-label"
}, ya = {
  key: 1,
  class: "ui-checkbox-description"
};
function va(e, t, i, n, s, r) {
  const o = y("ui-icon");
  return u(), d("label", {
    class: k(r.checkboxClasses),
    onKeydown: [
      t[1] || (t[1] = Ce(Z((...l) => r.toggle && r.toggle(...l), ["prevent"]), ["enter"])),
      t[2] || (t[2] = Ce(Z((...l) => r.toggle && r.toggle(...l), ["prevent"]), ["space"]))
    ]
  }, [
    f("input", {
      type: r.nativeType,
      name: r.nativeName,
      value: r.groupValueString,
      checked: r.isChecked,
      indeterminate: r.isIndeterminate,
      "aria-checked": r.isIndeterminate ? "mixed" : void 0,
      tabindex: i.presentational ? -1 : void 0,
      "aria-hidden": i.presentational ? "true" : void 0,
      class: "sr-only",
      onChange: t[0] || (t[0] = (...l) => r.onNativeChange && r.onNativeChange(...l))
    }, null, 40, ma),
    f("span", pa, [
      r.isIndeterminate ? (u(), v(o, {
        key: 0,
        name: "minus",
        size: "xs",
        class: "ui-checkbox-check-icon text-primary-foreground"
      })) : r.isChecked ? (u(), v(o, {
        key: 1,
        name: "check",
        size: "xs",
        class: "ui-checkbox-check-icon text-primary-foreground"
      })) : m("", !0)
    ]),
    i.presentational ? m("", !0) : (u(), d("span", ga, [
      e.$slots.label || i.label ? (u(), d("span", ba, [
        b(e.$slots, "label", {}, () => [
          E(p(i.label), 1)
        ])
      ])) : m("", !0),
      i.description ? (u(), d("span", ya, p(i.description), 1)) : m("", !0)
    ]))
  ], 34);
}
const _a = /* @__PURE__ */ x(fa, [["render", va]]), ka = ["list", "button"], xa = ["vertical", "horizontal"], wa = Y("ui-checkbox-group"), Sa = {
  name: "CheckboxGroup",
  props: {
    /** Seçili değerler dizisi (ilkel karşılaştırma). */
    modelValue: {
      type: Array,
      default: () => []
    },
    /** `list` — dikey liste; `button` — kart seçenekleri (RadioGroup `button` ile aynı yüzey). */
    variant: {
      type: String,
      default: "list",
      validator: (e) => ka.includes(e)
    },
    /**
     * `button`: varsayılan yatay; `vertical` alt alta (uzun açıklamalı seçim vb.).
     */
    orientation: {
      type: String,
      default: null,
      validator: (e) => e == null || e === "" || xa.includes(e)
    },
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  data() {
    return { groupName: wa() };
  },
  computed: {
    normalizedVariant() {
      return (this.variant || "list") === "button" ? "button" : "list";
    },
    effectiveOrientation() {
      return this.normalizedVariant === "button" ? this.orientation === "vertical" ? "vertical" : "horizontal" : "vertical";
    },
    rootClass() {
      return z(
        "ui-checkbox-group",
        `ui-checkbox-group--${this.normalizedVariant}`,
        this.normalizedVariant === "button" && this.effectiveOrientation === "vertical" ? "ui-checkbox-group--vertical" : ""
      );
    }
  },
  provide() {
    return {
      uiCheckboxGroup: this
    };
  }
}, Ca = ["aria-label"];
function Ta(e, t, i, n, s, r) {
  return u(), d("div", {
    class: k(r.rootClass),
    role: "group",
    "aria-label": i.ariaLabel || void 0
  }, [
    b(e.$slots, "default")
  ], 10, Ca);
}
const Ia = /* @__PURE__ */ x(Sa, [["render", Ta]]), La = U, za = {
  name: "ChipGroup",
  mixins: [de],
  inheritAttrs: !1,
  props: {
    /** Tek seçimde değer, `multiple` ile dizi */
    modelValue: {
      type: [String, Number, Boolean, Array],
      default: null
    },
    /** `{ value, label, icon?, disabled?, ariaLabel?, ariaCurrent? }[]` (`ariaCurrent`: ör. `'date'` bugünkü birim) */
    options: {
      type: Array,
      default: () => []
    },
    multiple: {
      type: Boolean,
      default: !1
    },
    /** Tek seçimde seçili çipe tekrar basınca seçimi kaldırır */
    clearable: {
      type: Boolean,
      default: !1
    },
    /**
     * Verilmezse temanın kontrol boyutu (`controlSize`, varsayılan md) — yanındaki seçici ve filtre
     * çipleriyle aynı yükseklik ve metin. Eskiden sabit `sm` idi. Yoğun yerlerde `size="sm"` verilir.
     */
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || La.includes(e)
    },
    /** Tek satırda yatay kaydırma (dar ekran); `false` iken alt satıra kayar */
    scrollable: {
      type: Boolean,
      default: !0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue", "change"],
  data() {
    return {
      focusIndex: 0
    };
  },
  computed: {
    rootClass() {
      return z(
        "ui-chip-group",
        this.scrollable ? "ui-chip-group--scrollable" : "ui-chip-group--wrap",
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    },
    normalizedOptions() {
      return (this.options || []).map(
        (e) => e && typeof e == "object" ? e : { value: e, label: String(e) }
      );
    },
    selectedValues() {
      return this.multiple ? Array.isArray(this.modelValue) ? this.modelValue : [] : this.modelValue == null ? [] : [this.modelValue];
    }
  },
  watch: {
    normalizedOptions: {
      immediate: !0,
      handler() {
        this.syncFocusIndex();
      }
    },
    modelValue() {
      this.syncFocusIndex();
    }
  },
  methods: {
    optionKey(e, t) {
      return e.value == null ? `__${t}` : String(e.value);
    },
    isSelected(e) {
      return this.selectedValues.some((t) => t === e.value);
    },
    syncFocusIndex() {
      const e = this.normalizedOptions.findIndex((i) => this.isSelected(i));
      if (e >= 0) {
        this.focusIndex = e;
        return;
      }
      const t = this.normalizedOptions.findIndex((i) => !i.disabled);
      this.focusIndex = t >= 0 ? t : 0;
    },
    emitValue(e) {
      this.notifyFormDirty(), this.$emit("update:modelValue", e), this.$emit("change", e);
    },
    toggle(e) {
      if (!(this.disabled || e.disabled)) {
        if (this.multiple) {
          const t = this.selectedValues, i = this.isSelected(e) ? t.filter((n) => n !== e.value) : [...t, e.value];
          this.emitValue(i);
          return;
        }
        if (this.isSelected(e)) {
          this.clearable && this.emitValue(null);
          return;
        }
        this.emitValue(e.value);
      }
    },
    chipElements() {
      var e;
      return Array.from(((e = this.$refs.root) == null ? void 0 : e.querySelectorAll("[data-ui-chip]")) || []);
    },
    onKeydown(e) {
      var a;
      if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
      const i = this.normalizedOptions, n = i.map((c, h) => c.disabled || this.disabled ? -1 : h).filter((c) => c >= 0);
      if (!n.length) return;
      e.preventDefault();
      const s = nt(e.key, this.$refs.root), r = Math.max(0, n.indexOf(this.focusIndex));
      let o = r;
      e.key === "Home" ? o = 0 : e.key === "End" ? o = n.length - 1 : s === "ArrowRight" || s === "ArrowDown" ? o = (r + 1) % n.length : o = (r - 1 + n.length) % n.length;
      const l = n[o];
      this.focusIndex = l, (a = this.chipElements()[l]) == null || a.focus(), this.multiple || this.toggle(i[l]);
    }
  }
}, Ma = ["role", "aria-label"];
function Aa(e, t, i, n, s, r) {
  const o = y("ui-button");
  return u(), d("div", P({
    ref: "root",
    class: r.rootClass,
    role: i.multiple ? "group" : "radiogroup",
    "aria-label": i.ariaLabel || void 0
  }, r.passthroughAttrs, {
    onKeydown: t[0] || (t[0] = (...l) => r.onKeydown && r.onKeydown(...l))
  }), [
    (u(!0), d(S, null, I(r.normalizedOptions, (l, a) => (u(), v(o, {
      key: r.optionKey(l, a),
      type: "button",
      size: i.size,
      rounded: "",
      variant: "solid",
      color: r.isSelected(l) ? "primary" : "secondary",
      "prefix-icon": l.icon || void 0,
      disabled: i.disabled || l.disabled,
      role: i.multiple ? void 0 : "radio",
      "aria-checked": i.multiple ? void 0 : r.isSelected(l) ? "true" : "false",
      "aria-pressed": i.multiple ? r.isSelected(l) ? "true" : "false" : void 0,
      "aria-label": l.ariaLabel || void 0,
      "aria-current": l.ariaCurrent || void 0,
      tabindex: a === s.focusIndex ? 0 : -1,
      "data-ui-chip": "",
      onClick: (c) => r.toggle(l),
      onFocus: (c) => s.focusIndex = a
    }, {
      default: _(() => [
        b(e.$slots, "option", {
          option: l,
          selected: r.isSelected(l)
        }, () => [
          E(p(l.label), 1)
        ])
      ]),
      _: 2
    }, 1032, ["size", "color", "prefix-icon", "disabled", "role", "aria-checked", "aria-pressed", "aria-label", "aria-current", "tabindex", "onClick", "onFocus"]))), 128))
  ], 16, Ma);
}
const Pa = /* @__PURE__ */ x(za, [["render", Aa]]), Ea = Y("ui-collapsible"), Oa = {
  name: "Collapsible",
  props: {
    /** `v-model:open` — verilmezse bileşen kendi iç durumunu yönetir. */
    open: {
      type: Boolean,
      default: void 0
    },
    /** Kontrolsüz kullanımda ilk durum. */
    defaultOpen: {
      type: Boolean,
      default: !1
    },
    /** Açma / kapama kilitlenir; mevcut durum korunur. */
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:open"],
  data() {
    return {
      contentId: Ea(),
      internalOpen: this.defaultOpen
    };
  },
  computed: {
    isOpen() {
      return this.open !== void 0 ? this.open : this.internalOpen;
    },
    /**
     * `#trigger` slot prop'u: tetikleyici düğmeye `v-bind="triggerAttrs"` ile verilir (Popover ile aynı fikir).
     * İçerik DOM'da kaldığı için `aria-controls` kapalıyken de yazılır.
     */
    triggerAttrs() {
      return {
        "aria-expanded": this.isOpen ? "true" : "false",
        "aria-controls": this.contentId,
        disabled: this.disabled || void 0
      };
    },
    rootClass() {
      return ["ui-collapsible", this.disabled ? "ui-collapsible--disabled" : ""];
    }
  },
  methods: {
    toggle() {
      this.setOpen(!this.isOpen);
    },
    setOpen(e) {
      this.disabled || e === this.isOpen || (this.internalOpen = e, this.$emit("update:open", e));
    }
  }
}, Da = ["data-state"], Ra = ["id"], Va = { class: "ui-collapse-inner" };
function Na(e, t, i, n, s, r) {
  return u(), d("div", {
    class: k(r.rootClass),
    "data-state": r.isOpen ? "open" : "closed"
  }, [
    b(e.$slots, "trigger", {
      open: r.isOpen,
      toggle: r.toggle,
      triggerAttrs: r.triggerAttrs
    }),
    f("div", {
      id: s.contentId,
      class: k(["ui-collapse", r.isOpen ? "ui-collapse--open" : ""])
    }, [
      f("div", Va, [
        b(e.$slots, "default", {
          open: r.isOpen,
          toggle: r.toggle
        })
      ])
    ], 10, Ra)
  ], 10, Da);
}
const Ba = /* @__PURE__ */ x(Oa, [["render", Na]]), Fa = [
  "#f87171",
  "#fb923c",
  "#fbbf24",
  "#facc15",
  "#a3e635",
  "#4ade80",
  "#34d399",
  "#2dd4bf",
  "#22d3ee",
  "#38bdf8",
  "#60a5fa",
  "#818cf8",
  "#a78bfa",
  "#c084fc",
  "#e879f9",
  "#f472b6",
  "#1B5CFF",
  "#fb7185",
  "#ef4444",
  "#f97316",
  "#eab308",
  "#84cc16",
  "#22c55e",
  "#10b981",
  "#14b8a6",
  "#06b6d4",
  "#0ea5e9",
  "#3b82f6",
  "#6366f1",
  "#8b5cf6",
  "#a855f7",
  "#d946ef",
  "#ec4899",
  "#f43f5e",
  "#b91c1c",
  "#c2410c",
  "#b45309",
  "#4d7c0f",
  "#15803d",
  "#047857",
  "#0f766e",
  "#0e7490",
  "#0369a1",
  "#1d4ed8",
  "#4338ca",
  "#6d28d9",
  "#7e22ce",
  "#a21caf",
  "#be185d",
  "#fafafa",
  "#e4e4e7",
  "#d4d4d8",
  "#a1a1aa",
  "#71717a",
  "#52525b",
  "#3f3f46",
  "#27272a"
], $a = {
  name: "ColorPicker",
  mixins: [de],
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
    modelValue: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    triggerPlaceholder: {
      type: String,
      default: ""
    },
    popoverTitle: {
      type: String,
      default: ""
    },
    clearLabel: {
      type: String,
      default: ""
    },
    customColorLabel: {
      type: String,
      default: ""
    },
    /**
     * Form satırı: tam genişlik. Rozet / satır içi tetikleyici için `false`.
     */
    block: {
      type: Boolean,
      default: !0
    },
    /**
     * Renk örnekleri — `'#hex'` veya `{ value, label?, color? }`. `color` verilirse örnek o renkle çizilir,
     * `value` anahtar olabilir (ör. `'zinc'`); tetikleyici seçili öğenin `label`'ını gösterir.
     * Verilmezse yerleşik palet.
     */
    options: {
      type: Array,
      default: null
    },
    /** Özel hex alanı — yalnız paletten seçilecekse `false`. */
    showCustom: {
      type: Boolean,
      default: !0
    },
    /** Paneldeki “Temizle” — değer boş bırakılamıyorsa `false`. */
    showClear: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["update:modelValue"],
  data() {
    return {
      popoverOpen: !1
    };
  },
  computed: {
    rootClass() {
      return z(
        "ui-color-picker min-w-0",
        this.block ? "ui-color-picker--block w-full" : "ui-color-picker--inline w-auto",
        this.disabled && "pointer-events-none opacity-50",
        this.$attrs.class
      );
    },
    localColor: {
      get() {
        return this.modelValue || "";
      },
      set(e) {
        this.notifyFormDirty(), this.$emit("update:modelValue", e || null);
      }
    },
    triggerLabel() {
      return this.triggerPlaceholder ? this.triggerPlaceholder : M(this, "ui.colorPicker.triggerPlaceholder", "Pick a color");
    },
    /** `{ value, label, color }` listesi — düz hex dizisi de aynı biçime çevrilir. */
    swatches() {
      return (this.options || Fa).map(
        (e) => typeof e == "string" ? { value: e, label: e, color: e } : { value: e.value, label: e.label ?? e.value, color: e.color ?? e.value }
      );
    },
    selectedSwatch() {
      return this.swatches.find((e) => e.value === this.localColor) || null;
    },
    /** Anahtar değerli örnekte (ör. `'zinc'`) tetikleyici rengi örnekten gelir. */
    triggerSwatch() {
      var e;
      return ((e = this.selectedSwatch) == null ? void 0 : e.color) || this.localColor || "";
    },
    displayValue() {
      var e;
      return ((e = this.selectedSwatch) == null ? void 0 : e.label) || this.localColor || this.triggerLabel;
    },
    popoverTitleLabel() {
      return this.popoverTitle ? this.popoverTitle : M(this, "ui.colorPicker.popoverTitle", "Color palette");
    },
    clearLabelText() {
      return this.clearLabel ? this.clearLabel : M(this, "ui.colorPicker.clear", "Clear");
    },
    customColorLabelText() {
      return this.customColorLabel ? this.customColorLabel : M(this, "ui.colorPicker.customHex", "Custom color (hex)");
    }
  },
  methods: {
    selectColor(e) {
      this.localColor = e;
    },
    clearColor() {
      this.localColor = "", this.notifyFormDirty(), this.$emit("update:modelValue", null), this.popoverOpen = !1;
    },
    normalizeHex() {
      const e = String(this.localColor || "").trim();
      if (!e) return;
      let t = e.startsWith("#") ? e : `#${e}`;
      /^#[0-9A-Fa-f]{3}$/.test(t) && (t = `#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`), /^#[0-9A-Fa-f]{6}$/.test(t) && (this.localColor = t.toUpperCase());
    }
  }
}, Ha = ["disabled", "aria-expanded", "onClick"], Ua = {
  class: "ui-select-prefix inline-flex shrink-0 items-center",
  "aria-hidden": "true"
}, Ka = { class: "ui-select-field-suffix" }, Ya = {
  class: "ui-select-chevron",
  "aria-hidden": "true"
}, Wa = { class: "ui-color-picker-panel" }, Ga = { class: "ui-color-picker-panel__header" }, Za = { class: "ui-color-picker-panel__title" }, qa = { class: "ui-color-picker-swatches" }, ja = ["title", "aria-label", "aria-pressed", "onClick"], Xa = {
  key: 0,
  class: "ui-color-picker-custom"
}, Qa = { class: "ui-color-picker-panel__title" }, Ja = { class: "ui-color-picker-custom__row" };
function el(e, t, i, n, s, r) {
  const o = y("ui-icon"), l = y("ui-button"), a = y("ui-input"), c = y("ui-popover");
  return u(), d("div", {
    class: k(r.rootClass)
  }, [
    w(c, {
      presentation: i.presentation,
      open: s.popoverOpen,
      "onUpdate:open": t[1] || (t[1] = (h) => s.popoverOpen = h),
      placement: "bottom-start",
      "match-trigger-width": !e.$slots.trigger,
      disabled: i.disabled
    }, {
      trigger: _(({ open: h, toggle: g, close: C }) => [
        b(e.$slots, "trigger", {
          open: h,
          toggle: g,
          close: C
        }, () => [
          f("button", {
            type: "button",
            class: "ui-select-field",
            disabled: i.disabled,
            "aria-expanded": h ? "true" : "false",
            "aria-haspopup": !0,
            onClick: g
          }, [
            f("span", Ua, [
              r.triggerSwatch ? (u(), d("span", {
                key: 0,
                class: "ui-color-picker-swatch ui-color-picker-swatch--trigger",
                style: B({ backgroundColor: r.triggerSwatch })
              }, null, 4)) : (u(), v(o, {
                key: 1,
                name: "palette",
                size: "xs",
                class: "text-muted-foreground"
              }))
            ]),
            f("span", {
              class: k(["ui-select-value", { "ui-select-value--placeholder": !r.localColor }])
            }, p(r.displayValue), 3),
            f("span", Ka, [
              f("span", Ya, [
                w(o, {
                  name: "chevron-down",
                  size: "xs"
                })
              ])
            ])
          ], 8, Ha)
        ])
      ]),
      content: _(() => [
        f("div", Wa, [
          f("div", Ga, [
            f("span", Za, p(r.popoverTitleLabel), 1),
            i.showClear && r.localColor ? (u(), v(l, {
              key: 0,
              type: "button",
              variant: "ghost",
              color: "secondary",
              size: "sm",
              "prefix-icon": "eraser",
              onClick: Z(r.clearColor, ["stop"])
            }, {
              default: _(() => [
                E(p(r.clearLabelText), 1)
              ]),
              _: 1
            }, 8, ["onClick"])) : m("", !0)
          ]),
          f("div", qa, [
            (u(!0), d(S, null, I(r.swatches, (h) => (u(), d("button", {
              key: h.value,
              type: "button",
              class: k(["ui-color-picker-swatch ui-color-picker-swatch--preset", { "ui-color-picker-swatch--selected": r.localColor === h.value }]),
              style: B({ backgroundColor: h.color }),
              title: h.label,
              "aria-label": h.label,
              "aria-pressed": r.localColor === h.value ? "true" : "false",
              onClick: (g) => r.selectColor(h.value)
            }, [
              r.localColor === h.value ? (u(), v(o, {
                key: 0,
                name: "check",
                type: "solid",
                size: "xs",
                class: "text-white mix-blend-difference"
              })) : m("", !0)
            ], 14, ja))), 128))
          ]),
          i.showCustom ? (u(), d("div", Xa, [
            f("span", Qa, p(r.customColorLabelText), 1),
            f("div", Ja, [
              w(a, {
                modelValue: r.localColor,
                "onUpdate:modelValue": t[0] || (t[0] = (h) => r.localColor = h),
                block: "",
                autocomplete: "off",
                placeholder: "#000000",
                onBlur: r.normalizeHex
              }, null, 8, ["modelValue", "onBlur"]),
              f("span", {
                class: "ui-color-picker-swatch ui-color-picker-swatch--preview",
                style: B({ backgroundColor: r.localColor || "transparent" }),
                "aria-hidden": "true"
              }, null, 4)
            ])
          ])) : m("", !0)
        ])
      ]),
      _: 3
    }, 8, ["presentation", "open", "match-trigger-width", "disabled"])
  ], 2);
}
const tl = /* @__PURE__ */ x($a, [["render", el]]), il = Y("ui-command"), _t = 8, kt = (e) => Ri(e, { diacritics: !0 });
function rl(e, t) {
  const i = kt(t).split(/\s+/).filter(Boolean);
  if (!i.length) return !0;
  const n = Array.isArray(e.keywords) ? e.keywords.join(" ") : e.keywords || "", s = kt(`${e.label || ""} ${n}`);
  return i.every((r) => s.includes(r));
}
function nl(e, t) {
  const i = String(e || "").toLowerCase().split("+").map((r) => r.trim()).filter(Boolean);
  if (!i.length) return null;
  const s = { key: i.pop(), ctrl: !1, meta: !1, shift: !1, alt: !1 };
  for (const r of i)
    r === "mod" ? s[t ? "meta" : "ctrl"] = !0 : r === "ctrl" || r === "control" ? s.ctrl = !0 : r === "meta" || r === "cmd" || r === "command" ? s.meta = !0 : r === "shift" ? s.shift = !0 : (r === "alt" || r === "option") && (s.alt = !0);
  return s;
}
const sl = {
  name: "Command",
  components: { "ui-command-dialog": Xt },
  inheritAttrs: !1,
  props: {
    /** `v-model:open` — palet (dialog) kullanımı. */
    open: {
      type: Boolean,
      default: !1
    },
    /** true: dialog olmadan, liste bulunduğu yerde çizilir. */
    inline: {
      type: Boolean,
      default: !1
    },
    /** `[{ id, label, description, icon, shortcut, keywords, group, disabled, to }]` */
    items: {
      type: Array,
      default: () => []
    },
    /** `[{ label, items }]` — verilirse `items` yerine kullanılır. */
    groups: {
      type: Array,
      default: () => []
    },
    /** `v-model:query` — verilmezse arama metni içeride tutulur. */
    query: {
      type: String,
      default: void 0
    },
    placeholder: {
      type: String,
      default: ""
    },
    emptyText: {
      type: String,
      default: ""
    },
    loading: {
      type: Boolean,
      default: !1
    },
    /**
     * Eşleşme fonksiyonu `(item, query) => boolean`. Varsayılan: etiket + `keywords` içinde
     * harf / aksan duyarsız arama. Sunucu taraflı aramada `() => true` verilip `update:query` dinlenir.
     */
    filter: {
      type: Function,
      default: null
    },
    /** Paleti açıp kapatan genel kısayol (örn. `mod+k`); `inline` iken arama alanına odaklar. */
    hotkey: {
      type: String,
      default: ""
    }
  },
  emits: ["update:open", "update:query", "select"],
  data() {
    return {
      uid: il(),
      internalQuery: "",
      /** Etkin seçeneğin `options` içindeki sırası. */
      activePosition: 0
    };
  },
  computed: {
    listId() {
      return `${this.uid}-list`;
    },
    shellAttrs() {
      return this.inline ? { class: this.$attrs.class } : {
        ...this.$attrs,
        open: this.open,
        showClose: !1,
        bodyPadding: "none",
        maxWidth: "lg",
        ariaLabel: this.resolvedListLabel
      };
    },
    currentQuery() {
      return this.query !== void 0 ? this.query : this.internalQuery;
    },
    resolvedPlaceholder() {
      return this.placeholder || M(this, "ui.command.placeholder", "Type a command or search…");
    },
    resolvedEmptyText() {
      return this.emptyText || M(this, "ui.command.empty", "No results found.");
    },
    resolvedLoadingText() {
      return M(this, "ui.command.loading", "Searching…");
    },
    resolvedListLabel() {
      return M(this, "ui.command.label", "Command palette");
    },
    /** Kaynak gruplar: `groups` ya da `items` içindeki `group` adına göre (ilk görülme sırası). */
    sourceGroups() {
      if (this.groups.length)
        return this.groups.map((t) => ({ label: (t == null ? void 0 : t.label) || "", items: (t == null ? void 0 : t.items) || [] }));
      const e = /* @__PURE__ */ new Map();
      for (const t of this.items) {
        if (!t) continue;
        const i = t.group || "";
        e.has(i) || e.set(i, []), e.get(i).push(t);
      }
      return [...e].map(([t, i]) => ({ label: t, items: i }));
    },
    /** Süzülmüş gruplar; her seçenek düz listedeki sırasını (`position`) taşır. */
    visibleGroups() {
      const e = this.filter || rl, t = this.currentQuery, i = [];
      let n = 0;
      return this.sourceGroups.forEach((s, r) => {
        const o = [];
        for (const l of s.items)
          !l || !e(l, t) || (o.push({ item: l, position: n, id: `${this.uid}-option-${n}` }), n += 1);
        o.length && i.push({
          key: `${r}-${s.label}`,
          label: s.label,
          labelId: `${this.uid}-group-${r}`,
          options: o
        });
      }), i;
    },
    options() {
      return this.visibleGroups.flatMap((e) => e.options);
    },
    hasIcons() {
      return this.sourceGroups.some((e) => e.items.some((t) => t == null ? void 0 : t.icon));
    },
    activeId() {
      const e = this.options[this.activePosition];
      return e && !e.item.disabled ? e.id : void 0;
    }
  },
  watch: {
    open(e) {
      e && !this.inline && this.setQuery(""), e && this.resetActive();
    },
    currentQuery() {
      this.resetActive();
    },
    options() {
      const e = this.options[this.activePosition];
      (!e || e.item.disabled) && this.resetActive();
    }
  },
  mounted() {
    var t;
    const e = ((t = navigator.userAgentData) == null ? void 0 : t.platform) || navigator.platform || navigator.userAgent || "";
    this.apple = /mac|iphone|ipad|ipod/i.test(e), document.addEventListener("keydown", this.onHotkey), this.resetActive();
  },
  beforeUnmount() {
    document.removeEventListener("keydown", this.onHotkey);
  },
  methods: {
    /** Arama alanına odaklan (dışarıdan `ref` ile çağrılabilir). */
    focus() {
      var e;
      (e = this.$refs.input) == null || e.focus();
    },
    setQuery(e) {
      e !== this.currentQuery && (this.internalQuery = e, this.$emit("update:query", e));
    },
    onInput(e) {
      this.setQuery(e.target.value);
    },
    resetActive() {
      this.activePosition = Math.max(0, this.options.findIndex((e) => !e.item.disabled)), this.$nextTick(() => {
        this.$refs.list && (this.$refs.list.scrollTop = 0);
      });
    },
    setActive(e) {
      var t;
      e !== this.activePosition && ((t = this.options[e]) != null && t.item.disabled || (this.activePosition = e));
    },
    /** Etkin seçeneği `step` kadar taşır; devre dışı seçenekler atlanır. `wrap` uçlarda döner. */
    moveActive(e, t) {
      const i = this.options.length;
      if (!i) return;
      const n = e < 0 ? -1 : 1, s = (l) => l >= 0 && l < i && !this.options[l].item.disabled;
      let r = this.activePosition + e;
      r = t ? (r % i + i) % i : Math.min(i - 1, Math.max(0, r));
      let o = -1;
      for (let l = 0; l < i && o < 0; l += 1) {
        const a = r + n * l, c = t ? (a % i + i) % i : a;
        s(c) && (o = c);
      }
      for (let l = 1; l < i && o < 0; l += 1)
        s(r - n * l) && (o = r - n * l);
      o < 0 || (this.activePosition = o, this.scrollActiveIntoView());
    },
    moveToEdge(e) {
      const t = this.options.filter((i) => !i.item.disabled);
      t.length && (this.activePosition = (e ? t[t.length - 1] : t[0]).position, this.scrollActiveIntoView());
    },
    scrollActiveIntoView() {
      this.$nextTick(() => {
        var i;
        const e = (i = this.options[this.activePosition]) == null ? void 0 : i.id, t = e ? document.getElementById(e) : null;
        t == null || t.scrollIntoView({ block: "nearest" });
      });
    },
    onKeydown(e) {
      if (e.isComposing) return;
      const t = {
        ArrowDown: () => this.moveActive(1, !0),
        ArrowUp: () => this.moveActive(-1, !0),
        PageDown: () => this.moveActive(_t, !1),
        PageUp: () => this.moveActive(-_t, !1),
        Home: () => this.moveToEdge(!1),
        End: () => this.moveToEdge(!0),
        Enter: () => {
          const i = this.options[this.activePosition];
          i && this.select(i.item);
        }
      };
      t[e.key] && (e.preventDefault(), t[e.key]());
    },
    /** Seçim: `select` olayı, `to` varsa yönlendirme, palet kullanımında kapanış. */
    select(e) {
      !e || e.disabled || (this.$emit("select", e), e.to != null && e.to !== "" && this.$router && this.$router.push(e.to), this.inline || this.$emit("update:open", !1));
    },
    onHotkey(e) {
      var s;
      if (!this.hotkey || e.repeat) return;
      const t = nl(this.hotkey, this.apple);
      if (!t || String(e.key).toLowerCase() !== t.key || e.ctrlKey !== t.ctrl || e.metaKey !== t.meta || e.shiftKey !== t.shift || e.altKey !== t.alt) return;
      const i = e.target, n = (s = i == null ? void 0 : i.closest) == null ? void 0 : s.call(i, 'input, textarea, select, [contenteditable="true"]');
      n && n !== this.$refs.input || (e.preventDefault(), this.inline ? this.focus() : this.$emit("update:open", !this.open));
    }
  }
}, al = { class: "ui-command-search" }, ll = {
  class: "ui-command-search-icon",
  "aria-hidden": "true"
}, ol = ["aria-controls", "aria-activedescendant", "aria-label", "placeholder", "value"], ul = ["id", "aria-label", "aria-busy"], dl = ["role", "aria-labelledby"], cl = ["id"], hl = ["id", "aria-selected", "aria-disabled", "onPointermove", "onClick"], fl = {
  key: 0,
  class: "ui-command-item-icon",
  "aria-hidden": "true"
}, ml = { class: "ui-command-item-copy" }, pl = { class: "ui-command-item-label" }, gl = {
  key: 0,
  class: "ui-command-item-description"
}, bl = {
  key: 1,
  class: "ui-kbd ui-kbd--md ui-command-item-shortcut"
}, yl = {
  class: "ui-command-empty",
  role: "status",
  "aria-live": "polite"
};
function vl(e, t, i, n, s, r) {
  const o = y("ui-icon");
  return u(), v(ne(i.inline ? "div" : "ui-command-dialog"), P(r.shellAttrs, {
    "onUpdate:open": t[3] || (t[3] = (l) => e.$emit("update:open", l))
  }), {
    default: _(() => [
      f("div", {
        ref: "root",
        class: k(["ui-command", i.inline ? "ui-command--inline" : ""]),
        onKeydown: t[2] || (t[2] = (...l) => r.onKeydown && r.onKeydown(...l))
      }, [
        f("div", al, [
          f("span", ll, [
            w(o, {
              name: i.loading ? "spinner" : "magnifying-glass",
              size: "sm",
              class: k(i.loading ? "fa-spin" : "")
            }, null, 8, ["name", "class"])
          ]),
          f("input", {
            ref: "input",
            class: "ui-command-input",
            type: "text",
            role: "combobox",
            "aria-autocomplete": "list",
            "aria-expanded": "true",
            "aria-controls": r.listId,
            "aria-activedescendant": r.activeId,
            "aria-label": r.resolvedPlaceholder,
            placeholder: r.resolvedPlaceholder,
            value: r.currentQuery,
            autocomplete: "off",
            autocapitalize: "off",
            spellcheck: "false",
            onInput: t[0] || (t[0] = (...l) => r.onInput && r.onInput(...l))
          }, null, 40, ol)
        ]),
        f("div", {
          id: r.listId,
          ref: "list",
          class: "ui-command-list",
          role: "listbox",
          "aria-label": r.resolvedListLabel,
          "aria-busy": i.loading ? "true" : void 0,
          onMousedown: t[1] || (t[1] = Z(() => {
          }, ["prevent"]))
        }, [
          (u(!0), d(S, null, I(r.visibleGroups, (l) => (u(), d("div", {
            key: l.key,
            class: "ui-command-group",
            role: l.label ? "group" : "presentation",
            "aria-labelledby": l.label ? l.labelId : void 0
          }, [
            l.label ? (u(), d("div", {
              key: 0,
              id: l.labelId,
              class: "ui-command-group-label",
              role: "presentation"
            }, p(l.label), 9, cl)) : m("", !0),
            (u(!0), d(S, null, I(l.options, (a) => (u(), d("div", {
              id: a.id,
              key: a.id,
              class: "ui-command-item",
              role: "option",
              "aria-selected": a.position === s.activePosition ? "true" : "false",
              "aria-disabled": a.item.disabled ? "true" : void 0,
              onPointermove: (c) => r.setActive(a.position),
              onClick: (c) => r.select(a.item)
            }, [
              b(e.$slots, "item", {
                item: a.item,
                active: a.position === s.activePosition
              }, () => [
                r.hasIcons ? (u(), d("span", fl, [
                  a.item.icon ? (u(), v(o, {
                    key: 0,
                    name: a.item.icon,
                    size: "sm"
                  }, null, 8, ["name"])) : m("", !0)
                ])) : m("", !0),
                f("span", ml, [
                  f("span", pl, p(a.item.label), 1),
                  a.item.description ? (u(), d("span", gl, p(a.item.description), 1)) : m("", !0)
                ]),
                a.item.shortcut ? (u(), d("kbd", bl, p(a.item.shortcut), 1)) : m("", !0)
              ])
            ], 40, hl))), 128))
          ], 8, dl))), 128))
        ], 40, ul),
        f("div", yl, [
          r.options.length ? m("", !0) : b(e.$slots, "empty", {
            key: 0,
            query: r.currentQuery
          }, () => [
            E(p(i.loading ? r.resolvedLoadingText : r.resolvedEmptyText), 1)
          ])
        ])
      ], 34)
    ]),
    _: 3
  }, 16);
}
const _l = /* @__PURE__ */ x(sl, [["render", vl]]), kl = 500, xl = 10, xt = 10, wl = {
  name: "ContextMenu",
  components: { MenuList: Qt, Popover: $e },
  props: {
    /** `v-model:open` — verilmezse bileşen kendi iç durumunu yönetir. */
    open: {
      type: Boolean,
      default: void 0
    },
    /** `ui-dropdown` ile aynı öğe şeması. */
    items: {
      type: Array,
      default: () => []
    },
    /** true: menü açılmaz, tarayıcının kendi bağlam menüsü çalışır. */
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:open", "select"],
  data() {
    return {
      internalOpen: !1,
      submenuOpen: !1,
      /** Görünüm koordinatında açılış noktası. */
      point: { x: 0, y: 0 }
    };
  },
  computed: {
    isOpen() {
      return this.open !== void 0 ? this.open : this.internalOpen;
    },
    /**
     * Sanal konum referansı. Popover referansın altına / üstüne sabit pay bırakır; kenarlar
     * o kadar kaydırılır ki menü işaretçiye bitişik açılsın (yukarı dönünce de).
     */
    anchor() {
      const { x: e, y: t } = this.point;
      return {
        getBoundingClientRect: () => ({
          left: e,
          right: e,
          top: t + xt,
          bottom: t - xt,
          x: e,
          y: t,
          width: 0,
          height: 0
        })
      };
    }
  },
  watch: {
    /** Açılınca odak ilk öğeye, kapanınca menüyü açan öğeye döner. */
    isOpen(e) {
      var t;
      if (e)
        this.returnFocusEl = Te(), this.focusFirst();
      else {
        const i = document.activeElement;
        (!i || i === document.body || ((t = this.$refs.menu) == null ? void 0 : t.containsFocus())) && Ie(this.returnFocusEl), this.returnFocusEl = null, this.submenuOpen = !1;
      }
    }
  },
  beforeUnmount() {
    this.clearLongPress();
  },
  methods: {
    setOpen(e) {
      this.open === void 0 && (this.internalOpen = e), this.$emit("update:open", e);
    },
    focusFirst() {
      this.$nextTick(() => requestAnimationFrame(() => {
        var e;
        return (e = this.$refs.menu) == null ? void 0 : e.focusItem(0);
      }));
    },
    openAt(e, t) {
      if (!this.disabled) {
        if (this.point = { x: e, y: t }, this.isOpen) {
          this.focusFirst();
          return;
        }
        this.setOpen(!0);
      }
    },
    onContextMenu(e) {
      if (!this.disabled && (e.preventDefault(), !this.longPressFired)) {
        if (e.clientX === 0 && e.clientY === 0) {
          this.openAtElement(e.target);
          return;
        }
        this.openAt(e.clientX, e.clientY);
      }
    },
    openAtElement(e) {
      const i = (e instanceof Element ? e : this.$el).getBoundingClientRect();
      this.openAt(Math.round(i.left), Math.round(i.bottom));
    },
    onKeydown(e) {
      this.disabled || this.isOpen || !(e.key === "ContextMenu" || e.key === "F10" && e.shiftKey) || (e.preventDefault(), this.openAtElement(document.activeElement));
    },
    onTouchStart(e) {
      if (this.clearLongPress(), this.longPressFired = !1, this.disabled || e.touches.length !== 1) return;
      const t = e.touches[0];
      this.touchOrigin = { x: t.clientX, y: t.clientY }, this.longPressTimer = setTimeout(() => {
        this.longPressTimer = null, this.longPressFired = !0, Vi("impact-medium"), this.openAt(this.touchOrigin.x, this.touchOrigin.y);
      }, kl);
    },
    onTouchMove(e) {
      if (!this.longPressTimer || !this.touchOrigin) return;
      const t = e.touches[0];
      Math.hypot(t.clientX - this.touchOrigin.x, t.clientY - this.touchOrigin.y) > xl && this.clearLongPress();
    },
    /** Uzun basış menüyü açtıysa parmak kalkınca alttaki öğeye tıklama gitmez. */
    onTouchEnd(e) {
      this.clearLongPress();
      const t = this.longPressFired;
      this.longPressFired = !1, t && e.cancelable && e.preventDefault();
    },
    clearLongPress() {
      this.longPressTimer && clearTimeout(this.longPressTimer), this.longPressTimer = null;
    },
    onSelect(e, t) {
      t ? this.$emit("select", e, t) : this.$emit("select", e);
    }
  }
};
function Sl(e, t, i, n, s, r) {
  const o = y("MenuList"), l = y("Popover");
  return u(), d("div", {
    class: "ui-context-menu",
    onContextmenu: t[1] || (t[1] = (...a) => r.onContextMenu && r.onContextMenu(...a)),
    onKeydown: t[2] || (t[2] = (...a) => r.onKeydown && r.onKeydown(...a)),
    onTouchstartPassive: t[3] || (t[3] = (...a) => r.onTouchStart && r.onTouchStart(...a)),
    onTouchmovePassive: t[4] || (t[4] = (...a) => r.onTouchMove && r.onTouchMove(...a)),
    onTouchend: t[5] || (t[5] = (...a) => r.onTouchEnd && r.onTouchEnd(...a)),
    onTouchcancel: t[6] || (t[6] = (...a) => r.clearLongPress && r.clearLongPress(...a))
  }, [
    b(e.$slots, "default"),
    w(l, {
      class: "hidden",
      open: r.isOpen,
      anchor: r.anchor,
      placement: "bottom-start",
      "mobile-centered": !1,
      "close-on-escape": !s.submenuOpen,
      "onUpdate:open": r.setOpen
    }, {
      content: _(({ close: a }) => [
        w(o, {
          ref: "menu",
          items: i.items,
          aligned: "",
          onSelect: r.onSelect,
          onClose: (c) => a(),
          onToggleSubmenu: t[0] || (t[0] = (c) => s.submenuOpen = c)
        }, ue({ _: 2 }, [
          e.$slots.menu ? {
            name: "menu",
            fn: _(() => [
              b(e.$slots, "menu", { close: a })
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["items", "onSelect", "onClose"])
      ]),
      _: 3
    }, 8, ["open", "anchor", "close-on-escape", "onUpdate:open"])
  ], 32);
}
const Cl = /* @__PURE__ */ x(wl, [["render", Sl]]), wt = {
  "₺": "TRY",
  $: "USD",
  "€": "EUR",
  TRY: "TRY",
  USD: "USD",
  EUR: "EUR"
}, ve = {
  TRY: "₺",
  USD: "$",
  EUR: "€"
};
function Ke(e, t = "TRY") {
  if (e == null || String(e).trim() === "")
    return t in ve ? t : "TRY";
  const i = String(e).trim();
  if (wt[i])
    return wt[i];
  const n = i.toUpperCase();
  return ve[n] ? n : t in ve ? t : "TRY";
}
function wi(e) {
  var i;
  const t = Ke(e);
  if (ve[t])
    return ve[t];
  try {
    const s = new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: t,
      currencyDisplay: "narrowSymbol"
    }).formatToParts(0).find((r) => r.type === "currency");
    return ((i = s == null ? void 0 : s.value) == null ? void 0 : i.trim()) || t;
  } catch {
    return t;
  }
}
function pg(e, t, i = "tr-TR") {
  const n = Number(e) || 0, s = Ke(t);
  try {
    return new Intl.NumberFormat(i, { style: "currency", currency: s }).format(n);
  } catch {
    return `${wi(s)}${n.toFixed(2)}`;
  }
}
function Si(e) {
  let t = String(e ?? "").replace(",", ".");
  t = t.replace(/[^\d.]/g, "");
  const i = t.indexOf(".");
  if (i !== -1) {
    const n = t.slice(0, i), s = t.slice(i + 1).replace(/\./g, "");
    t = `${n}.${s}`;
  }
  return t;
}
function Ci(e = "tr-TR") {
  var t, i;
  try {
    const n = new Intl.NumberFormat(e).formatToParts(12345.6);
    return {
      group: ((t = n.find((s) => s.type === "group")) == null ? void 0 : t.value) || ".",
      decimal: ((i = n.find((s) => s.type === "decimal")) == null ? void 0 : i.value) || ","
    };
  } catch {
    return { group: ".", decimal: "," };
  }
}
function Tl(e, t = "tr-TR") {
  const { group: i, decimal: n } = Ci(t);
  let s = String(e ?? "").trim();
  return s ? (s = s.split(i).join(""), s = s.split(n).join("."), Si(s)) : "";
}
function Il(e, t = "tr-TR") {
  const i = Si(e);
  if (!i) return "";
  const { group: n, decimal: s } = Ci(t), [r = "", o] = i.split("."), a = (r.replace(/^0+(?=\d)/, "") || "0").replace(/\B(?=(\d{3})+(?!\d))/g, n);
  return o === void 0 ? a : `${a}${s}${o}`;
}
const Ll = Y("ui-currency-input"), zl = U, Ml = {
  name: "CurrencyInput",
  inheritAttrs: !1,
  props: {
    modelValue: {
      type: [String, Number],
      default: ""
    },
    /** ISO veya sembol (TRY, ₺, …); verilmezse `TRY` (seeder varsayılanı). */
    currency: {
      type: String,
      default: "TRY"
    },
    /** Binlik ve ondalık ayırıcılarını belirleyen BCP 47 locale. */
    locale: {
      type: String,
      default: "tr-TR"
    },
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || zl.includes(e)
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
      default: "off"
    },
    ariaDescribedby: {
      type: String,
      default: void 0
    }
  },
  emits: ["update:modelValue", "input", "change", "focus", "blur"],
  data() {
    return { fallbackId: Ll() };
  },
  computed: {
    displaySymbol() {
      return wi(this.currency);
    },
    resolvedCurrencyCode() {
      return Ke(this.currency);
    },
    innerValue: {
      get() {
        return Il(this.modelValue, this.locale);
      },
      set(e) {
        const t = Tl(e, this.locale);
        this.$emit("update:modelValue", t);
      }
    },
    resolvedId() {
      return this.id != null && this.id !== "" ? this.id : this.fallbackId;
    },
    passthroughAttrs() {
      const e = /* @__PURE__ */ new Set([
        "class",
        "style",
        "value",
        "id",
        "disabled",
        "readonly",
        "placeholder",
        "name",
        "autocomplete",
        "currency",
        "locale",
        "size"
      ]), t = {};
      for (const [i, n] of Object.entries(this.$attrs))
        e.has(i) || (t[i] = n);
      return t;
    }
  },
  methods: {
    onBlur(e) {
      this.$emit("blur", e);
    }
  }
}, Al = {
  class: "ui-currency-symbol shrink-0 select-none font-medium tabular-nums text-muted-foreground",
  "aria-hidden": "true"
};
function Pl(e, t, i, n, s, r) {
  const o = y("ui-input");
  return u(), v(o, P({
    id: r.resolvedId,
    modelValue: r.innerValue,
    "onUpdate:modelValue": t[0] || (t[0] = (l) => r.innerValue = l),
    type: "text",
    inputmode: "decimal",
    size: i.size,
    disabled: i.disabled,
    readonly: i.readonly,
    placeholder: i.placeholder,
    name: i.name,
    autocomplete: i.autocomplete,
    "aria-describedby": i.ariaDescribedby
  }, r.passthroughAttrs, {
    onFocus: t[1] || (t[1] = (l) => e.$emit("focus", l)),
    onBlur: r.onBlur
  }), {
    prepend: _(() => [
      f("span", Al, p(r.displaySymbol), 1)
    ]),
    _: 1
  }, 16, ["id", "modelValue", "size", "disabled", "readonly", "placeholder", "name", "autocomplete", "aria-describedby", "onBlur"]);
}
const Ti = /* @__PURE__ */ x(Ml, [["render", Pl]]), El = Y("ui-daterangepicker"), Ol = ["bottom-start", "bottom-end", "bottom", "top-start", "top-end", "top"];
function _e(e) {
  return String(e).padStart(2, "0");
}
function H(e) {
  return `${e.getFullYear()}-${_e(e.getMonth() + 1)}-${_e(e.getDate())}`;
}
function oe(e) {
  if (e == null || e === "") return null;
  const t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(e).trim());
  if (!t) return null;
  const i = Number(t[1]), n = Number(t[2]) - 1, s = Number(t[3]), r = new Date(i, n, s);
  return r.getFullYear() !== i || r.getMonth() !== n || r.getDate() !== s ? null : r;
}
function ie(e, t) {
  return e === t ? 0 : e < t ? -1 : 1;
}
function ze(e, t, i) {
  return new Date(e, t, 1).toLocaleString(i, { month: "long", year: "numeric" });
}
function Dl(e, t, i) {
  const n = oe(e);
  if (!n) return null;
  const s = n.getDay(), r = s === 0 ? -6 : 1 - s, o = new Date(n.getFullYear(), n.getMonth(), n.getDate() + r), l = H(o), a = new Date(o.getFullYear(), o.getMonth(), o.getDate() + 6);
  let c = H(a);
  if (t && c > t && (c = t), i && l < i && c < i) return null;
  let h = l;
  return i && h < i && (h = i), ie(h, c) > 0 ? null : [h, c];
}
function Rl(e, t, i) {
  const n = oe(e);
  if (!n) return null;
  const s = n.getFullYear(), r = `${s}-01-01`;
  let o = `${s}-12-31`;
  if (t && o > t && (o = t), i && r < i && o < i) return null;
  let l = r;
  return i && l < i && (l = i), ie(l, o) > 0 ? null : [l, o];
}
function St(e, t, i, n) {
  const s = `${e}-${_e(t + 1)}-01`, r = new Date(e, t + 1, 0).getDate();
  let o = `${e}-${_e(t + 1)}-${_e(r)}`;
  if (i && o > i && (o = i), n && s < n && o < n) return null;
  let l = s;
  return n && l < n && (l = n), ie(l, o) > 0 ? null : [l, o];
}
const Vl = {
  name: "DateRangePicker",
  mixins: [K, de],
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
    /** `[startYmd, endYmd]` */
    modelValue: {
      type: Array,
      default: () => ["", ""]
    },
    /**
     * Masaüstü panelin tetikleyiciye göre yeri. Varsayılan sağa hizalı (`bottom-end`);
     * araç çubuğunun solundaki filtre çipinde `bottom-start` verilir, panel sola taşmaz.
     */
    placement: {
      type: String,
      default: "bottom-end",
      validator: (e) => Ol.includes(e)
    },
    placeholder: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    id: {
      type: String,
      default: void 0
    },
    min: {
      type: String,
      default: ""
    },
    max: {
      type: String,
      default: ""
    },
    /**
     * Hızlı aralık listesi. Verilmezse varsayılan set kullanılır.
     * @type {Array<{ key: string, label: string, range: [string, string] | null }>}
     */
    presets: {
      type: Array,
      default: void 0
    },
    /** Kontrollü aç/kapa (`undefined` = dahili state). */
    open: {
      type: Boolean,
      default: void 0
    },
    /**
     * `false`: tetikleyici çizilmez; panel `anchor` öğesine göre `v-model:open` ile açılır
     * (ör. bir seçim çipindeki “Özel aralık”).
     */
    showTrigger: {
      type: Boolean,
      default: !0
    },
    /** Konum referansı (HTMLElement, bileşen örneği veya CSS seçici) — `ui-popover` `anchor` */
    anchor: {
      type: [String, Object],
      default: null
    }
  },
  emits: ["update:modelValue", "change", "update:open"],
  data() {
    var i, n;
    const e = ((i = this.modelValue) == null ? void 0 : i[0]) || "", t = oe(e) || oe((n = this.modelValue) == null ? void 0 : n[1]) || /* @__PURE__ */ new Date();
    return {
      fallbackId: El(),
      menuOpen: !1,
      viewYear: t.getFullYear(),
      viewMonth: t.getMonth(),
      pickingStart: "",
      pickingEnd: "",
      hoverYmd: "",
      /** Klavye ile gezilen gün (roving tabindex). */
      focusYmd: "",
      /** Mobilde tek ay — çift ay dikey yığılınca panel sığmıyor. */
      narrowViewport: typeof window < "u" ? ei() : !1
    };
  },
  mounted() {
    typeof window > "u" || (this._viewportMq = window.matchMedia(Fi), this._onViewportMq = () => {
      this.narrowViewport = this._viewportMq.matches;
    }, this._onViewportMq(), typeof this._viewportMq.addEventListener == "function" ? this._viewportMq.addEventListener("change", this._onViewportMq) : typeof this._viewportMq.addListener == "function" && this._viewportMq.addListener(this._onViewportMq));
  },
  beforeUnmount() {
    !this._viewportMq || !this._onViewportMq || (typeof this._viewportMq.removeEventListener == "function" ? this._viewportMq.removeEventListener("change", this._onViewportMq) : typeof this._viewportMq.removeListener == "function" && this._viewportMq.removeListener(this._onViewportMq));
  },
  computed: {
    resolvedId() {
      return this.id != null && this.id !== "" ? this.id : this.fallbackId;
    },
    resolvedOpen: {
      get() {
        return this.open !== void 0 ? this.open : this.menuOpen;
      },
      set(e) {
        const t = !!e;
        this.open !== void 0 ? this.$emit("update:open", t) : this.menuOpen = t;
      }
    },
    popoverWidth() {
      return "min(calc(100vw - 2rem), 50rem)";
    },
    locale() {
      var e;
      return Bi((e = this.$i18n) == null ? void 0 : e.locale);
    },
    startYmd() {
      var e;
      return String(((e = this.modelValue) == null ? void 0 : e[0]) || "").trim();
    },
    endYmd() {
      var e;
      return String(((e = this.modelValue) == null ? void 0 : e[1]) || "").trim();
    },
    resolvedPlaceholder() {
      return this.placeholder ? this.placeholder : typeof this.$t == "function" ? this.$t("ui.dateRangePicker.placeholder") : "Select date range";
    },
    displayText() {
      return !this.startYmd && !this.endYmd ? this.resolvedPlaceholder : this.formatDisplay(this.startYmd, this.endYmd);
    },
    rightView() {
      const e = new Date(this.viewYear, this.viewMonth + 1, 1);
      return { year: e.getFullYear(), month: e.getMonth() };
    },
    minYmd() {
      return this.min ? String(this.min).trim() : "";
    },
    maxYmd() {
      return this.max ? String(this.max).trim() : "";
    },
    resolvedPrevMonthLabel() {
      return typeof this.$t == "function" ? this.$t("ui.dateRangePicker.prevMonth") : "Previous month";
    },
    resolvedNextMonthLabel() {
      return typeof this.$t == "function" ? this.$t("ui.dateRangePicker.nextMonth") : "Next month";
    },
    resolvedQuickAriaLabel() {
      return typeof this.$t == "function" ? this.$t("ui.dateRangePicker.quickAria") : "Quick range presets";
    },
    rangeHint() {
      return !this.pickingStart || this.pickingEnd ? "" : typeof this.$t == "function" ? this.$t("ui.dateRangePicker.selectEnd") : "Select end date";
    },
    previewStart() {
      return this.pickingStart || this.startYmd;
    },
    previewEnd() {
      if (this.pickingEnd) return this.pickingEnd;
      if (this.pickingStart && this.hoverYmd) {
        const e = this.pickingStart, t = this.hoverYmd;
        return ie(e, t) <= 0 ? t : e;
      }
      return this.pickingStart ? this.pickingStart : this.endYmd;
    },
    quickPresets() {
      if (Array.isArray(this.presets))
        return this.presets.map((T) => ({
          ...T,
          disabled: !T.range || this.isRangeDisabled(T.range[0], T.range[1])
        }));
      const e = /* @__PURE__ */ new Date(), t = H(e), i = new Date(e);
      i.setDate(i.getDate() - 1);
      const n = H(i), s = new Date(e);
      s.setDate(s.getDate() + 1);
      const r = H(s), o = e.getMonth(), l = e.getFullYear(), a = new Date(l, o - 1, 1), c = a.getFullYear(), h = a.getMonth(), g = (T, D) => typeof this.$t == "function" ? this.$t(T, D) : T;
      return [
        {
          key: "today",
          label: g("ui.dateRangePicker.today"),
          range: [t, t]
        },
        {
          key: "yesterday",
          label: g("ui.dateRangePicker.yesterday"),
          range: [n, n]
        },
        {
          key: "tomorrow",
          label: g("ui.datePicker.tomorrow"),
          range: [r, r]
        },
        {
          key: "thisWeek",
          label: g("ui.dateRangePicker.thisWeek"),
          range: Dl(t, this.maxYmd, this.minYmd)
        },
        {
          key: "thisMonth",
          label: g("ui.dateRangePicker.thisMonth", {
            month: ze(l, o, this.locale)
          }),
          range: St(l, o, this.maxYmd, this.minYmd)
        },
        {
          key: "lastMonth",
          label: g("ui.dateRangePicker.lastMonth", {
            month: ze(c, h, this.locale)
          }),
          range: St(c, h, this.maxYmd, this.minYmd)
        },
        {
          key: "thisYear",
          label: g("ui.dateRangePicker.thisYear", { year: l }),
          range: Rl(t, this.maxYmd, this.minYmd)
        }
      ].map((T) => ({
        ...T,
        disabled: !T.range || this.isRangeDisabled(T.range[0], T.range[1])
      }));
    },
    /** Hafta günü başlıkları dile göre; ızgara dilin hafta başından (`resolvedWeekStart`) başlar. */
    resolvedWeekStart() {
      return Ni(this.weekStart, this.locale);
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
    /** Tek Tab durağı: gezilen gün → bitiş / başlangıç → bugün → görünen ilk ay günü. */
    rovingYmd() {
      const e = this.calendarPanes.flatMap((n) => n.cells).filter((n) => n.inMonth && !n.disabled), t = (n) => n && e.some((s) => H(s.date) === n), i = H(/* @__PURE__ */ new Date());
      for (const n of [this.focusYmd, this.pickingEnd, this.pickingStart, this.endYmd, this.startYmd, i])
        if (t(n)) return n;
      return e[0] ? H(e[0].date) : "";
    },
    calendarPanes() {
      if (this.narrowViewport)
        return [
          {
            key: "single",
            year: this.viewYear,
            month: this.viewMonth,
            showPrev: !0,
            showNext: !0,
            title: ze(this.viewYear, this.viewMonth, this.locale),
            cells: this.buildCellsForMonth(this.viewYear, this.viewMonth)
          }
        ];
      const e = {
        key: "left",
        year: this.viewYear,
        month: this.viewMonth,
        showPrev: !0,
        showNext: !1
      }, t = {
        key: "right",
        year: this.rightView.year,
        month: this.rightView.month,
        showPrev: !1,
        showNext: !0
      };
      return [e, t].map((i) => ({
        ...i,
        title: ze(i.year, i.month, this.locale),
        cells: this.buildCellsForMonth(i.year, i.month)
      }));
    }
  },
  watch: {
    modelValue: {
      deep: !0,
      handler() {
        this.syncViewFromValue(), this.resolvedOpen || (this.pickingStart = "", this.pickingEnd = "", this.hoverYmd = "");
      }
    },
    resolvedOpen(e) {
      var t;
      if (e)
        this.returnFocusEl = Te(), this.pickingStart = this.startYmd, this.pickingEnd = this.endYmd, this.hoverYmd = "", this.focusYmd = "", this.syncViewFromValue(), this.$nextTick(() => requestAnimationFrame(() => this.focusRovingCell()));
      else {
        this.pickingStart = "", this.pickingEnd = "", this.hoverYmd = "", this.focusYmd = "";
        const i = document.activeElement;
        (!i || i === document.body || (t = this.$refs.monthRow) != null && t.contains(i)) && Ie(this.returnFocusEl), this.returnFocusEl = null;
      }
    }
  },
  methods: {
    syncViewFromValue() {
      const e = oe(this.startYmd) || oe(this.endYmd);
      e && (this.viewYear = e.getFullYear(), this.viewMonth = e.getMonth());
    },
    formatDisplay(e, t) {
      const i = Jt(this.uiDefaults, void 0, "dateRangeFormat"), n = (s) => s ? $i(s, this.locale, i) || s : "…";
      return !e && !t ? this.resolvedPlaceholder : e === t || !t ? n(e || t) : `${n(e)} – ${n(t)}`;
    },
    shiftMonth(e) {
      const t = new Date(this.viewYear, this.viewMonth + e, 1);
      this.viewYear = t.getFullYear(), this.viewMonth = t.getMonth();
    },
    isRangeDisabled(e, t) {
      return !!(!e || !t || this.minYmd && t < this.minYmd || this.maxYmd && e > this.maxYmd);
    },
    buildCellsForMonth(e, t) {
      const i = new Date(e, t, 1), n = new Date(e, t, 1 - (i.getDay() - this.resolvedWeekStart + 7) % 7), s = this.previewStart, r = this.previewEnd, o = s && r, l = [];
      for (let a = 0; a < 42; a += 1) {
        const c = new Date(n.getFullYear(), n.getMonth(), n.getDate() + a), h = c.getMonth() === t && c.getFullYear() === e, g = c.getDate(), C = H(c), T = `${c.getFullYear()}-${c.getMonth()}-${c.getDate()}-${t}`, D = H(/* @__PURE__ */ new Date()) === C, F = !!(this.minYmd && C < this.minYmd) || !!(this.maxYmd && C > this.maxYmd);
        let R = !1, O = !1;
        if (o) {
          const V = ie(s, r) <= 0 ? s : r, q = ie(s, r) <= 0 ? r : s;
          R = ie(C, V) >= 0 && ie(C, q) <= 0, O = C === V || C === q;
        }
        l.push({
          key: T,
          d: g,
          date: c,
          today: D,
          inMonth: h,
          disabled: F,
          inRange: R,
          endpoint: O
        });
      }
      return l;
    },
    ymdOf(e) {
      return H(e);
    },
    cellLabel(e) {
      return e.date.toLocaleDateString(this.locale, { day: "numeric", month: "long", year: "numeric", weekday: "long" });
    },
    focusRovingCell() {
      var e, t, i;
      (i = (t = (e = this.$refs.monthRow) == null ? void 0 : e.querySelector(`[data-ymd="${this.rovingYmd}"]`)) == null ? void 0 : t.focus) == null || i.call(t);
    },
    /** ← → ±1 gün, ↑ ↓ ±1 hafta, Home/End hafta başı/sonu, PageUp/PageDown ±1 ay; görünen aylar kayar. */
    onGridKeydown(e) {
      const t = oe(this.rovingYmd);
      if (!t) return;
      const i = new Date(t), n = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1, s = (i.getDay() - this.resolvedWeekStart + 7) % 7, r = {
        // Sağdan sola yazımda ← ileri, → geri gider (görsel sıra).
        ArrowRight: () => i.setDate(i.getDate() + n),
        ArrowLeft: () => i.setDate(i.getDate() - n),
        ArrowDown: () => i.setDate(i.getDate() + 7),
        ArrowUp: () => i.setDate(i.getDate() - 7),
        Home: () => i.setDate(i.getDate() - s),
        End: () => i.setDate(i.getDate() + (6 - s)),
        PageDown: () => i.setMonth(i.getMonth() + 1),
        PageUp: () => i.setMonth(i.getMonth() - 1)
      };
      if (!r[e.key]) return;
      e.preventDefault(), r[e.key]();
      const o = H(i);
      if (!this.calendarPanes.some((a) => a.year === i.getFullYear() && a.month === i.getMonth())) {
        const a = this.calendarPanes[0], h = i > new Date(a.year, a.month, 1) ? new Date(i.getFullYear(), i.getMonth() - (this.calendarPanes.length - 1), 1) : new Date(i.getFullYear(), i.getMonth(), 1);
        this.viewYear = h.getFullYear(), this.viewMonth = h.getMonth();
      }
      this.focusYmd = o, this.pickingStart && !this.pickingEnd && (this.hoverYmd = o), this.$nextTick(() => this.focusRovingCell());
    },
    onCellHover(e) {
      !e.date || e.disabled || this.pickingStart && !this.pickingEnd && (this.hoverYmd = H(e.date));
    },
    applyQuick(e, t) {
      if (e.disabled || !e.range) return;
      const [i, n] = e.range;
      this.pickingStart = i, this.pickingEnd = n, this.notifyFormDirty(), this.$emit("update:modelValue", [i, n]), this.$emit("change", [i, n]), t();
    },
    isPresetActive(e) {
      if (!(e != null && e.range) || this.pickingStart && !this.pickingEnd) return !1;
      const [t, i] = e.range;
      return this.startYmd === t && this.endYmd === i;
    },
    pick(e, t) {
      if (!e.date || e.disabled) return;
      const i = H(e.date);
      if (!this.pickingStart || this.pickingStart && this.pickingEnd) {
        this.pickingStart = i, this.pickingEnd = "", this.hoverYmd = "";
        return;
      }
      let n = this.pickingStart, s = i;
      if (ie(s, n) < 0) {
        const r = n;
        n = s, s = r;
      }
      this.pickingStart = n, this.pickingEnd = s, this.notifyFormDirty(), this.$emit("update:modelValue", [n, s]), this.$emit("change", [n, s]), t();
    },
    dayVariant(e) {
      return e.endpoint ? "solid" : "ghost";
    },
    dayColor(e) {
      return e.endpoint || e.today && !e.inRange ? "primary" : "secondary";
    }
  }
}, Nl = { class: "min-w-0 flex-1 truncate text-foreground" }, Bl = { class: "ui-datepicker-panel ui-daterangepicker-panel p-2" }, Fl = { class: "ui-daterangepicker-layout" }, $l = ["aria-label"], Hl = { class: "ui-daterangepicker-calendars" }, Ul = {
  key: 0,
  class: "mb-2 text-xs text-muted-foreground"
}, Kl = {
  ref: "monthRow",
  class: "ui-daterangepicker-month-row"
}, Yl = { class: "mb-2 flex items-center justify-between gap-2" }, Wl = {
  key: 1,
  class: "size-[var(--ui-control-h-md)] shrink-0",
  "aria-hidden": "true"
}, Gl = { class: "min-w-0 flex-1 text-center text-sm font-medium tabular-nums text-foreground" }, Zl = {
  key: 3,
  class: "size-[var(--ui-control-h-md)] shrink-0",
  "aria-hidden": "true"
}, ql = { class: "ui-datepicker-weekdays mb-1" }, jl = ["title"], Xl = ["aria-label"];
function Ql(e, t, i, n, s, r) {
  const o = y("ui-button"), l = y("ui-popover");
  return u(), d("div", {
    class: k(["ui-daterangepicker", i.showTrigger ? "" : "ui-daterangepicker--headless", i.disabled ? "pointer-events-none opacity-50" : "", e.$attrs.class])
  }, [
    w(l, {
      presentation: i.presentation,
      open: r.resolvedOpen,
      "onUpdate:open": t[3] || (t[3] = (a) => r.resolvedOpen = a),
      placement: i.placement,
      "match-trigger-width": !1,
      width: r.popoverWidth,
      disabled: i.disabled,
      anchor: i.anchor,
      "inherit-layout": !i.showTrigger
    }, {
      trigger: _(({ open: a, toggle: c, close: h }) => [
        i.showTrigger ? b(e.$slots, "trigger", {
          key: 0,
          open: a,
          toggle: c,
          close: h
        }, () => [
          w(o, {
            type: "button",
            id: r.resolvedId,
            variant: "solid",
            color: "input",
            block: "",
            "text-align": "left",
            "prefix-icon": "calendar",
            disabled: i.disabled,
            "aria-expanded": a ? "true" : "false",
            "aria-haspopup": !0,
            onClick: c
          }, {
            default: _(() => [
              f("span", Nl, p(r.displayText), 1)
            ]),
            _: 1
          }, 8, ["id", "disabled", "aria-expanded", "onClick"])
        ]) : m("", !0)
      ]),
      content: _(({ close: a }) => [
        f("div", Bl, [
          f("div", Fl, [
            r.quickPresets.length ? (u(), d("aside", {
              key: 0,
              class: "ui-daterangepicker-quick",
              "aria-label": r.resolvedQuickAriaLabel
            }, [
              (u(!0), d(S, null, I(r.quickPresets, (c) => (u(), v(o, {
                key: c.key,
                type: "button",
                variant: r.isPresetActive(c) ? "solid" : "outline",
                color: r.isPresetActive(c) ? "primary" : "secondary",
                size: "sm",
                rounded: "",
                disabled: c.disabled,
                "aria-pressed": r.isPresetActive(c) ? "true" : "false",
                "data-active": r.isPresetActive(c) ? "true" : void 0,
                onClick: (h) => r.applyQuick(c, a)
              }, {
                default: _(() => [
                  E(p(c.label), 1)
                ]),
                _: 2
              }, 1032, ["variant", "color", "disabled", "aria-pressed", "data-active", "onClick"]))), 128))
            ], 8, $l)) : m("", !0),
            f("div", Hl, [
              r.rangeHint ? (u(), d("p", Ul, p(r.rangeHint), 1)) : m("", !0),
              f("div", Kl, [
                (u(!0), d(S, null, I(r.calendarPanes, (c) => (u(), d("section", {
                  key: c.key,
                  class: "ui-daterangepicker-month"
                }, [
                  f("div", Yl, [
                    c.showPrev ? (u(), v(o, {
                      key: 0,
                      variant: "ghost",
                      color: "primary",
                      cubed: "",
                      "prefix-icon": "chevron-left",
                      class: "ui-icon--dir",
                      "aria-label": r.resolvedPrevMonthLabel,
                      onClick: t[0] || (t[0] = Z((h) => r.shiftMonth(-1), ["stop"]))
                    }, null, 8, ["aria-label"])) : (u(), d("span", Wl)),
                    f("span", Gl, p(c.title), 1),
                    c.showNext ? (u(), v(o, {
                      key: 2,
                      variant: "ghost",
                      color: "primary",
                      cubed: "",
                      "prefix-icon": "chevron-right",
                      class: "ui-icon--dir",
                      "aria-label": r.resolvedNextMonthLabel,
                      onClick: t[1] || (t[1] = Z((h) => r.shiftMonth(1), ["stop"]))
                    }, null, 8, ["aria-label"])) : (u(), d("span", Zl))
                  ]),
                  f("div", ql, [
                    (u(!0), d(S, null, I(r.weekdayLabels, (h) => (u(), d("span", {
                      key: h.key,
                      title: h.long
                    }, p(h.short), 9, jl))), 128))
                  ]),
                  f("div", {
                    class: "ui-datepicker-grid",
                    role: "group",
                    "aria-label": c.title,
                    onKeydown: t[2] || (t[2] = (...h) => r.onGridKeydown && r.onGridKeydown(...h))
                  }, [
                    (u(!0), d(S, null, I(c.cells, (h) => (u(), v(o, {
                      key: h.key,
                      variant: r.dayVariant(h),
                      color: r.dayColor(h),
                      size: "sm",
                      cubed: "",
                      disabled: h.disabled,
                      "data-ymd": h.inMonth ? r.ymdOf(h.date) : void 0,
                      tabindex: h.inMonth && r.ymdOf(h.date) === r.rovingYmd ? 0 : -1,
                      "aria-label": r.cellLabel(h),
                      "aria-pressed": h.endpoint ? "true" : "false",
                      "aria-current": h.today ? "date" : void 0,
                      "aria-disabled": h.disabled ? "true" : void 0,
                      "data-outside": h.inMonth ? void 0 : "true",
                      "data-today": h.today ? "true" : void 0,
                      "data-in-range": h.inRange && !h.endpoint ? "true" : void 0,
                      "data-range-endpoint": h.endpoint ? "true" : void 0,
                      onMouseenter: (g) => r.onCellHover(h),
                      onClick: (g) => r.pick(h, a)
                    }, {
                      default: _(() => [
                        E(p(h.d), 1)
                      ]),
                      _: 2
                    }, 1032, ["variant", "color", "disabled", "data-ymd", "tabindex", "aria-label", "aria-pressed", "aria-current", "aria-disabled", "data-outside", "data-today", "data-in-range", "data-range-endpoint", "onMouseenter", "onClick"]))), 128))
                  ], 40, Xl)
                ]))), 128))
              ], 512)
            ])
          ])
        ])
      ]),
      _: 3
    }, 8, ["presentation", "open", "placement", "width", "disabled", "anchor", "inherit-layout"])
  ], 2);
}
const Jl = /* @__PURE__ */ x(Vl, [["render", Ql]]), eo = ["sm", "md"], to = {
  name: "Field",
  mixins: [K],
  inheritAttrs: !1,
  props: {
    title: {
      type: String,
      default: ""
    },
    subtitle: {
      type: String,
      default: ""
    },
    /** true: yuvarlatılmış arka plan (kenarlık yok). */
    card: {
      type: Boolean,
      default: !1
    },
    /**
     * Değer boyutu. `md` (varsayılan): metrik ve ayar özeti — 16px medium. `sm`: salt okunur detay
     * listesi (kayıt detayı, özet) — 14px normal; etiket aynı kalır (12px büyük harf, soluk).
     */
    size: {
      type: String,
      default: "md",
      validator: (e) => eo.includes(e)
    },
    /** Grid / flex hücrede kart yüksekliğini eşitlemek için `h-full`. */
    fill: {
      type: Boolean,
      default: !1
    },
    icon: {
      type: String,
      default: ""
    },
    iconType: me,
    /**
     * Başlık ikonu rengi: ortak `color` kümesi (`primary` | `secondary` | `success` | `warning` | `danger` | `info`) veya `muted` | ''.
     * Boş / muted → varsayılan muted-foreground.
     */
    iconTone: {
      type: String,
      default: "",
      validator: (e) => !e || ["primary", "secondary", "success", "warning", "danger", "info", "muted"].includes(e)
    },
    /** Başlık ikonu `ui-icon-tile` (sm) içinde, `iconTone` zemininde gösterilir. */
    iconTile: {
      type: Boolean,
      default: !1
    }
  },
  computed: {
    ...Fe(),
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    },
    hasValue() {
      return !!this.$slots.default;
    },
    showIcon() {
      return !!this.icon;
    },
    iconTileColor() {
      return this.iconTone === "muted" ? "" : this.iconTone;
    },
    titleIconClass() {
      const e = this.iconTone || "muted";
      return z("ui-field__title-icon", `ui-field__title-icon--${e}`);
    },
    rootClass() {
      return z(
        "ui-field",
        this.size === "sm" && "ui-field--sm",
        this.card && "ui-field--card",
        this.fill && "h-full min-h-0 flex flex-col",
        this.$attrs.class
      );
    }
  }
}, io = {
  key: 2,
  class: "ui-field__title"
}, ro = {
  key: 1,
  class: "ui-field__value"
}, no = {
  key: 2,
  class: "ui-field__subtitle"
};
function so(e, t, i, n, s, r) {
  const o = y("ui-icon-tile"), l = y("ui-icon");
  return u(), d("div", P({ class: r.rootClass }, r.passthroughAttrs), [
    i.title || r.showIcon ? (u(), d("div", {
      key: 0,
      class: k(["ui-field__title-row", { "ui-field__title-row--tile": r.showIcon && i.iconTile }])
    }, [
      r.showIcon && i.iconTile ? (u(), v(o, {
        key: 0,
        icon: i.icon,
        "icon-type": e.resolvedIconType,
        color: r.iconTileColor,
        size: "sm"
      }, null, 8, ["icon", "icon-type", "color"])) : r.showIcon ? (u(), d("span", {
        key: 1,
        class: k(r.titleIconClass),
        "aria-hidden": "true"
      }, [
        w(l, {
          name: i.icon,
          type: e.resolvedIconType,
          size: "md"
        }, null, 8, ["name", "type"])
      ], 2)) : m("", !0),
      i.title ? (u(), d("span", io, p(i.title), 1)) : m("", !0)
    ], 2)) : m("", !0),
    r.hasValue ? (u(), d("div", ro, [
      b(e.$slots, "default")
    ])) : m("", !0),
    i.subtitle ? (u(), d("p", no, p(i.subtitle), 1)) : m("", !0)
  ], 16);
}
const ao = /* @__PURE__ */ x(to, [["render", so]]), lo = ["popover", "dialog"], oo = U, uo = [
  "bottom-start",
  "bottom-end",
  "bottom",
  "top-start",
  "top-end",
  "right-start",
  "right-end",
  "left-start",
  "left-end"
], co = {
  name: "FieldAction",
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
    /** `v-model:open` */
    open: {
      type: Boolean,
      default: void 0
    },
    title: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    /** Boş değerde tetikleyici metni (örn. “Tarih ekle”). */
    actionName: {
      type: String,
      default: ""
    },
    /** `popover` | `dialog` */
    mode: {
      type: String,
      default: "popover",
      validator: (e) => lo.includes(e)
    },
    /** Seçili değerin görünen metni; doluysa tetikleyicide `actionName` yerine gösterilir. */
    value: {
      type: [String, Number],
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
    /** Yalnız ikon tetikleyici (kübik düğme). */
    iconOnly: {
      type: Boolean,
      default: !1
    },
    clearable: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    /**
     * Tetikleyici boyutu. Verilmezse `ui-filter-chip` gibi temanın kontrol boyutu — yan yana
     * duran filtre çipleriyle aynı yükseklik (eskiden sabit `sm` idi, bir kademe küçük kalıyordu).
     */
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || oo.includes(e)
    },
    placement: {
      type: String,
      default: "bottom-start",
      validator: (e) => uo.includes(e)
    },
    popoverWidth: {
      type: [String, Number],
      default: void 0
    },
    mobileCentered: {
      type: Boolean,
      default: !0
    },
    maxWidth: {
      type: String,
      default: "sm"
    },
    dialogIcon: {
      type: String,
      default: null
    },
    closeOnBackdrop: {
      type: Boolean,
      default: !0
    },
    closeOnEscape: {
      type: Boolean,
      default: !0
    },
    clearLabel: {
      type: String,
      default: null
    },
    doneLabel: {
      type: String,
      default: null
    },
    /** Dialog modunda alt çubuğu göster (varsayılan: true). */
    showFooter: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["update:open", "clear"],
  data() {
    return {
      uncontrolledOpen: !1
    };
  },
  computed: {
    isPopover() {
      return this.mode === "popover";
    },
    isControlled() {
      return this.open !== void 0;
    },
    resolvedOpen: {
      get() {
        return this.isControlled ? !!this.open : this.uncontrolledOpen;
      },
      set(e) {
        const t = !!e;
        this.isControlled || (this.uncontrolledOpen = t), this.$emit("update:open", t);
      }
    },
    hasValue() {
      return this.value == null ? !1 : String(this.value).trim() !== "";
    },
    triggerLabel() {
      return this.hasValue ? String(this.value) : this.actionName || this.title || "";
    },
    emptyTriggerLabel() {
      return this.actionName || this.title || "";
    },
    triggerAriaLabel() {
      return this.title ? this.title : this.triggerLabel || this.actionName || "Field action";
    },
    triggerVariant() {
      return "solid";
    },
    triggerColor() {
      return this.hasValue || this.resolvedOpen ? "primary" : "secondary";
    },
    showPopoverHeader() {
      return !!(this.$slots.header || this.title || this.description || this.iconOnly && this.clearable && this.hasValue);
    },
    showDialogFooter() {
      return this.showFooter || !!this.$slots.footer;
    },
    resolvedClearLabel() {
      return this.clearLabel != null && this.clearLabel !== "" ? this.clearLabel : M(this, "ui.fieldAction.clear", "Clear");
    },
    resolvedDoneLabel() {
      return this.doneLabel != null && this.doneLabel !== "" ? this.doneLabel : M(this, "ui.fieldAction.done", "Done");
    }
  },
  methods: {
    toggle() {
      this.disabled || (this.resolvedOpen = !this.resolvedOpen);
    },
    close() {
      this.resolvedOpen = !1;
    },
    onTriggerClick(e, t) {
      typeof t == "function" ? t() : this.toggle();
    },
    onClear(e) {
      this.$emit("clear"), typeof e == "function" && e();
    }
  }
}, ho = { class: "ui-field-action-header" }, fo = { class: "ui-field-action-header__text" }, mo = {
  key: 0,
  class: "ui-field-action-header__title"
}, po = {
  key: 1,
  class: "ui-field-action-header__description"
}, go = { class: "ui-field-action-body" }, bo = { class: "ui-field-action-body" }, yo = { class: "ui-field-action-footer" };
function vo(e, t, i, n, s, r) {
  const o = y("ui-button"), l = y("ui-filter-chip"), a = y("ui-popover"), c = y("ui-dialog");
  return u(), d("div", {
    class: k([
      "ui-field-action",
      r.hasValue ? "ui-field-action--filled" : "",
      i.iconOnly ? "ui-field-action--icon" : "",
      e.$attrs.class
    ])
  }, [
    r.isPopover ? (u(), v(a, {
      key: 0,
      presentation: i.presentation,
      open: r.resolvedOpen,
      "onUpdate:open": t[1] || (t[1] = (h) => r.resolvedOpen = h),
      placement: i.placement,
      width: i.popoverWidth,
      disabled: i.disabled,
      "mobile-centered": i.mobileCentered,
      title: i.title || i.actionName || "",
      description: i.description || ""
    }, ue({
      trigger: _(({ open: h, toggle: g }) => [
        b(e.$slots, "trigger", {
          open: h,
          toggle: g,
          close: r.close,
          label: r.triggerLabel,
          hasValue: r.hasValue,
          clear: () => r.onClear(r.close)
        }, () => [
          i.iconOnly ? (u(), v(o, {
            key: 0,
            type: "button",
            class: "ui-filter-chip",
            variant: r.triggerVariant,
            color: r.triggerColor,
            size: i.size,
            rounded: "",
            cubed: "",
            "prefix-icon": i.prefixIcon,
            disabled: i.disabled,
            "aria-expanded": h ? "true" : "false",
            "aria-haspopup": !0,
            "aria-label": r.triggerAriaLabel,
            onClick: (C) => r.onTriggerClick(C, g)
          }, null, 8, ["variant", "color", "size", "prefix-icon", "disabled", "aria-expanded", "aria-label", "onClick"])) : (u(), v(l, {
            key: 1,
            icon: i.prefixIcon || "",
            "suffix-icon": i.suffixIcon || "",
            empty: !r.hasValue,
            "empty-label": r.emptyTriggerLabel,
            "value-label": r.hasValue ? String(i.value) : "",
            active: h,
            clearable: i.clearable,
            disabled: i.disabled,
            size: i.size,
            "aria-expanded": h ? "true" : "false",
            "aria-haspopup": "true",
            "aria-label": r.triggerAriaLabel,
            onClick: (C) => r.onTriggerClick(C, g),
            onClear: t[0] || (t[0] = (C) => r.onClear(r.close))
          }, null, 8, ["icon", "suffix-icon", "empty", "empty-label", "value-label", "active", "clearable", "disabled", "size", "aria-expanded", "aria-label", "onClick"]))
        ])
      ]),
      content: _(({ close: h }) => [
        f("div", go, [
          b(e.$slots, "default", {
            close: h,
            open: r.resolvedOpen
          })
        ])
      ]),
      _: 2
    }, [
      r.showPopoverHeader ? {
        name: "header",
        fn: _(({ close: h }) => [
          b(e.$slots, "header", { close: h }, () => [
            f("div", ho, [
              f("div", fo, [
                i.title ? (u(), d("p", mo, p(i.title), 1)) : m("", !0),
                i.description ? (u(), d("p", po, p(i.description), 1)) : m("", !0)
              ]),
              i.iconOnly && i.clearable && r.hasValue ? (u(), v(o, {
                key: 0,
                type: "button",
                variant: "ghost",
                color: "secondary",
                size: "sm",
                cubed: "",
                "prefix-icon": "eraser",
                "aria-label": r.resolvedClearLabel,
                onClick: (g) => r.onClear(h)
              }, null, 8, ["aria-label", "onClick"])) : m("", !0)
            ])
          ])
        ]),
        key: "0"
      } : void 0,
      e.$slots.footer ? {
        name: "footer",
        fn: _(({ close: h }) => [
          b(e.$slots, "footer", { close: h })
        ]),
        key: "1"
      } : void 0
    ]), 1032, ["presentation", "open", "placement", "width", "disabled", "mobile-centered", "title", "description"])) : (u(), d(S, { key: 1 }, [
      b(e.$slots, "trigger", {
        open: r.resolvedOpen,
        toggle: r.toggle,
        close: r.close,
        label: r.triggerLabel,
        hasValue: r.hasValue,
        clear: () => r.onClear(r.close)
      }, () => [
        i.iconOnly ? (u(), v(o, {
          key: 0,
          type: "button",
          variant: r.triggerVariant,
          color: r.triggerColor,
          size: i.size,
          rounded: "",
          cubed: "",
          "prefix-icon": i.prefixIcon,
          disabled: i.disabled,
          "aria-expanded": r.resolvedOpen ? "true" : "false",
          "aria-haspopup": !0,
          "aria-label": r.triggerAriaLabel,
          onClick: t[2] || (t[2] = (h) => r.onTriggerClick(h, r.toggle))
        }, null, 8, ["variant", "color", "size", "prefix-icon", "disabled", "aria-expanded", "aria-label"])) : (u(), v(l, {
          key: 1,
          icon: i.prefixIcon || "",
          "suffix-icon": i.suffixIcon || "",
          empty: !r.hasValue,
          "empty-label": r.emptyTriggerLabel,
          "value-label": r.hasValue ? String(i.value) : "",
          active: r.resolvedOpen,
          clearable: i.clearable,
          disabled: i.disabled,
          size: i.size,
          "aria-expanded": r.resolvedOpen ? "true" : "false",
          "aria-haspopup": "dialog",
          "aria-label": r.triggerAriaLabel,
          onClick: t[3] || (t[3] = (h) => r.onTriggerClick(h, r.toggle)),
          onClear: t[4] || (t[4] = (h) => r.onClear(r.close))
        }, null, 8, ["icon", "suffix-icon", "empty", "empty-label", "value-label", "active", "clearable", "disabled", "size", "aria-expanded", "aria-label"]))
      ]),
      w(c, {
        open: r.resolvedOpen,
        "onUpdate:open": t[5] || (t[5] = (h) => r.resolvedOpen = h),
        title: i.title,
        description: i.description,
        icon: i.dialogIcon,
        "max-width": i.maxWidth,
        "close-on-backdrop": i.closeOnBackdrop,
        "close-on-escape": i.closeOnEscape
      }, ue({
        default: _(() => [
          f("div", bo, [
            b(e.$slots, "default", {
              close: r.close,
              open: r.resolvedOpen
            })
          ])
        ]),
        _: 2
      }, [
        r.showDialogFooter ? {
          name: "footer",
          fn: _(() => [
            b(e.$slots, "footer", { close: r.close }, () => [
              f("div", yo, [
                w(o, {
                  type: "button",
                  variant: "solid",
                  color: "primary",
                  onClick: r.close
                }, {
                  default: _(() => [
                    E(p(r.resolvedDoneLabel), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ])
            ])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["open", "title", "description", "icon", "max-width", "close-on-backdrop", "close-on-escape"])
    ], 64))
  ], 2);
}
const _o = /* @__PURE__ */ x(co, [["render", vo]]), ko = ["auto", "file", "folder"], xo = U, wo = { icon: "folder", color: "text-sky-500" }, So = { icon: "file-lines", color: "text-muted-foreground" }, Co = {
  pdf: { icon: "file-pdf", color: "text-red-500" },
  doc: { icon: "file-word", color: "text-blue-600" },
  docx: { icon: "file-word", color: "text-blue-600" },
  xls: { icon: "file-excel", color: "text-green-600" },
  xlsx: { icon: "file-excel", color: "text-green-600" },
  csv: { icon: "file-lines", color: "text-emerald-600" },
  ppt: { icon: "file-powerpoint", color: "text-orange-600" },
  pptx: { icon: "file-powerpoint", color: "text-orange-600" },
  png: { icon: "file-image", color: "text-violet-500" },
  jpg: { icon: "file-image", color: "text-violet-500" },
  jpeg: { icon: "file-image", color: "text-violet-500" },
  gif: { icon: "file-image", color: "text-violet-500" },
  webp: { icon: "file-image", color: "text-violet-500" },
  svg: { icon: "file-image", color: "text-orange-500" },
  ico: { icon: "file-image", color: "text-amber-600" },
  mp4: { icon: "file-video", color: "text-purple-600" },
  mov: { icon: "file-video", color: "text-purple-600" },
  webm: { icon: "file-video", color: "text-purple-600" },
  mkv: { icon: "file-video", color: "text-purple-600" },
  mp3: { icon: "file-audio", color: "text-pink-500" },
  wav: { icon: "file-audio", color: "text-pink-500" },
  flac: { icon: "file-audio", color: "text-pink-500" },
  zip: { icon: "file-zipper", color: "text-amber-600" },
  rar: { icon: "file-zipper", color: "text-amber-600" },
  "7z": { icon: "file-zipper", color: "text-amber-600" },
  gz: { icon: "file-zipper", color: "text-amber-600" },
  tar: { icon: "file-zipper", color: "text-amber-600" },
  js: { icon: "file-code", color: "text-yellow-500" },
  mjs: { icon: "file-code", color: "text-yellow-500" },
  ts: { icon: "file-code", color: "text-blue-500" },
  vue: { icon: "file-code", color: "text-green-500" },
  jsx: { icon: "file-code", color: "text-cyan-500" },
  tsx: { icon: "file-code", color: "text-sky-400" },
  json: { icon: "file-code", color: "text-slate-500" },
  yaml: { icon: "file-code", color: "text-slate-500" },
  yml: { icon: "file-code", color: "text-slate-500" },
  html: { icon: "file-code", color: "text-orange-600" },
  htm: { icon: "file-code", color: "text-orange-600" },
  css: { icon: "file-code", color: "text-blue-500" },
  scss: { icon: "file-code", color: "text-pink-600" },
  md: { icon: "file-lines", color: "text-foreground" },
  txt: { icon: "file-lines", color: "text-muted-foreground" },
  rtf: { icon: "file-lines", color: "text-muted-foreground" },
  log: { icon: "file-lines", color: "text-muted-foreground" }
}, Ct = {
  sm: {
    shell: "min-h-[3.25rem] min-w-[3.25rem] rounded-xl px-2.5 py-2.5",
    icon: "md",
    iconBoost: "",
    label: "ui-text-2xs leading-4",
    root: "max-w-[7rem]"
  },
  md: {
    shell: "min-h-[4.25rem] min-w-[4.25rem] rounded-2xl px-3.5 py-3.5",
    icon: "lg",
    iconBoost: "",
    label: "text-xs leading-4",
    root: "max-w-[10rem]"
  },
  lg: {
    shell: "min-h-[5.75rem] min-w-[5.75rem] rounded-[1.25rem] px-5 py-5",
    icon: "lg",
    iconBoost: "scale-[1.4]",
    label: "text-sm leading-5",
    root: "max-w-[12rem]"
  }
};
function Ve(e) {
  return String(e ?? "").trim();
}
function To(e) {
  const t = Ve(e);
  return /[/\\]\s*$/.test(t);
}
function Ii(e) {
  const t = Ve(e).replace(/[/\\]+$/, "");
  if (!t) return "";
  const i = t.split(/[/\\]/);
  return i[i.length - 1] || t;
}
function Io(e) {
  const t = Ii(e), i = t.lastIndexOf(".");
  return i <= 0 || i === t.length - 1 ? "" : t.slice(i + 1).toLowerCase();
}
const Tt = {
  default: "",
  foreground: "text-foreground",
  muted: "text-muted-foreground",
  primary: "text-primary",
  secondary: "text-secondary-foreground",
  sky: "text-sky-500",
  blue: "text-blue-500",
  red: "text-red-500",
  green: "text-green-600",
  amber: "text-amber-600",
  violet: "text-violet-500",
  purple: "text-purple-600",
  orange: "text-orange-600",
  pink: "text-pink-500",
  yellow: "text-yellow-500",
  cyan: "text-cyan-500",
  emerald: "text-emerald-600"
}, Lo = {
  name: "File",
  mixins: [K],
  props: {
    /** Dosya veya klasör adı (veya yol — `basename-only` ile yalnız son parça gösterilir) */
    name: {
      type: String,
      required: !0
    },
    /** `auto`: sonda `/` veya `\\` → klasör; aksi dosya */
    kind: {
      type: String,
      default: "auto",
      validator: (e) => ko.includes(e)
    },
    /** Finder tarzı düzen ölçeği */
    size: {
      type: String,
      default: "md",
      validator: (e) => xo.includes(e)
    },
    /** Font Awesome `name` (önek yok); verilirse uzantı eşlemesi yok sayılır */
    icon: {
      type: String,
      default: ""
    },
    /** FA ağırlığı — çoğu ikon `solid`; gerekirse `brands` vb. */
    iconType: me,
    /** İkon rengi: `NAMED_ICON_COLORS` anahtarı veya doğrudan Tailwind sınıfı (`text-red-500`) */
    color: {
      type: String,
      default: ""
    },
    /** true: etikette yalnızca yolun son segmenti */
    basenameOnly: {
      type: Boolean,
      default: !0
    },
    /** true: yalnızca ikon kabuğu (dışarıda etiket gösteren grid’ler için) */
    hideLabel: {
      type: Boolean,
      default: !1
    },
    /** Adın altında ikincil satır (ör. boyut "270 KB") */
    description: {
      type: String,
      default: ""
    },
    /** Küçük resim URL'i: verilirse ikon yerine kabukta görsel çizilir (yüklenemezse ikon) */
    src: {
      type: String,
      default: ""
    },
    /** true: karo düğme olur ve `click` yayar (önizleme / açma) */
    interactive: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["click"],
  data() {
    return { thumbFailed: !1 };
  },
  watch: {
    src() {
      this.thumbFailed = !1;
    }
  },
  methods: {
    onClick(e) {
      this.interactive && this.$emit("click", e);
    }
  },
  computed: {
    preset() {
      return Ct[this.size] || Ct.md;
    },
    ariaLabel() {
      const e = this.resolvedKind === "folder" ? "Folder" : "File";
      return [this.fullLabel || this.displayLabel, this.description, e].filter(Boolean).join(", ");
    },
    showThumb() {
      return !!this.src && !this.thumbFailed && this.resolvedKind !== "folder";
    },
    resolvedKind() {
      return this.kind === "folder" ? "folder" : this.kind === "file" ? "file" : To(this.name) ? "folder" : "file";
    },
    displayLabel() {
      const e = Ve(this.name);
      return e ? this.basenameOnly ? Ii(e) : e.replace(/[/\\]+$/, "") : "";
    },
    fullLabel() {
      return Ve(this.name) || this.displayLabel;
    },
    inferredMeta() {
      if (this.resolvedKind === "folder") return wo;
      const e = Io(this.name);
      return Co[e] || So;
    },
    resolvedIcon() {
      return this.icon ? this.icon : this.inferredMeta.icon;
    },
    resolvedIconType() {
      return this.icon ? we(this.uiDefaults, this.iconType) : this.inferredMeta.type || we(this.uiDefaults, void 0);
    },
    resolvedColorClass() {
      return this.color ? Tt[this.color] !== void 0 ? Tt[this.color] || "" : this.color : this.inferredMeta.color || "text-foreground";
    },
    iconClasses() {
      const e = this.preset.iconBoost;
      return [this.resolvedColorClass, e].filter(Boolean);
    },
    iconSizeToken() {
      return this.preset.icon;
    },
    shellClasses() {
      return this.preset.shell;
    },
    folderShellClass() {
      return this.resolvedKind === "folder" ? "ui-file-icon-shell--folder" : "";
    },
    labelClass() {
      return this.preset.label;
    },
    rootSizeClass() {
      return this.hideLabel ? "" : this.preset.root;
    }
  }
}, zo = ["src"], Mo = {
  key: 0,
  class: "flex w-full min-w-0 flex-col items-center gap-0.5",
  "aria-hidden": "true"
}, Ao = ["title"], Po = {
  key: 0,
  class: "ui-file-description ui-text-2xs w-full truncate text-center text-muted-foreground"
};
function Eo(e, t, i, n, s, r) {
  const o = y("ui-icon");
  return u(), v(ne(i.interactive ? "button" : "div"), {
    type: i.interactive ? "button" : void 0,
    class: k(["ui-file group inline-flex max-w-full flex-col items-center gap-2 text-center select-none", [r.rootSizeClass, i.interactive ? "ui-file--interactive" : ""]]),
    role: i.interactive ? void 0 : "img",
    "aria-label": r.ariaLabel,
    onClick: r.onClick
  }, {
    default: _(() => [
      f("div", {
        class: k(["ui-file-icon-shell flex items-center justify-center transition-transform duration-200 ease-out will-change-transform group-hover:-translate-y-0.5", [r.shellClasses, r.folderShellClass, r.showThumb ? "ui-file-icon-shell--thumb" : ""]])
      }, [
        r.showThumb ? (u(), d("img", {
          key: 0,
          src: i.src,
          alt: "",
          class: "ui-file-thumb",
          loading: "lazy",
          decoding: "async",
          onError: t[0] || (t[0] = (l) => s.thumbFailed = !0)
        }, null, 40, zo)) : (u(), v(o, {
          key: 1,
          name: r.resolvedIcon,
          type: r.resolvedIconType,
          size: r.iconSizeToken,
          class: k(r.iconClasses)
        }, null, 8, ["name", "type", "size", "class"]))
      ], 2),
      i.hideLabel ? m("", !0) : (u(), d("span", Mo, [
        f("span", {
          class: k(["ui-file-name w-full truncate px-0.5 text-center font-medium leading-snug tracking-tight text-foreground", r.labelClass]),
          title: r.fullLabel
        }, p(r.displayLabel), 11, Ao),
        i.description ? (u(), d("span", Po, p(i.description), 1)) : m("", !0)
      ]))
    ]),
    _: 1
  }, 8, ["type", "class", "role", "aria-label", "onClick"]);
}
const Oo = /* @__PURE__ */ x(Lo, [["render", Eo]]), Do = U, Ro = ["primary", "secondary", "success", "warning", "danger"], Vo = {
  name: "FilterChip",
  props: {
    icon: {
      type: String,
      default: ""
    },
    /** Değer yokken etiket (ör. “Masa seç”) */
    emptyLabel: {
      type: String,
      required: !0
    },
    /** Değer varken etiket */
    valueLabel: {
      type: String,
      default: ""
    },
    empty: {
      type: Boolean,
      default: !1
    },
    /** Bağlı seçici açıkken değer yokken de vurgulu görünür */
    active: {
      type: Boolean,
      default: !1
    },
    clearable: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    ariaLabel: {
      type: String,
      default: ""
    },
    ariaExpanded: {
      type: [Boolean, String],
      default: void 0
    },
    /** Açtığı katman türü (`true` / `dialog` / `listbox` …) — `aria-haspopup`. */
    ariaHaspopup: {
      type: [Boolean, String],
      default: void 0
    },
    /** Değer boşken (veya temizlenemezken) sağdaki ikon; doluyken × önceliklidir. */
    suffixIcon: {
      type: String,
      default: ""
    },
    /**
     * Verilmezse temanın kontrol boyutu (`controlSize`, varsayılan md = 32px) — yanındaki arama
     * kutusu ve butonlarla aynı yükseklik. Eskiden sabit `sm` idi: tablo araç çubuğundaki çipler
     * panelin geri kalanından bir kademe küçük kalıyordu. Yoğun yerlerde `size="sm"` verilir.
     */
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || Do.includes(e)
    },
    /** Verilirse boş / dolu durum rengi yerine sabit ton kullanılır */
    color: {
      type: String,
      default: "",
      validator: (e) => !e || Ro.includes(e)
    }
  },
  emits: ["click", "clear"],
  computed: {
    triggerLabel() {
      return this.empty ? this.emptyLabel : this.valueLabel;
    },
    showClear() {
      return this.clearable && !this.empty;
    },
    buttonColor() {
      return this.color ? this.color : !this.empty || this.active ? "primary" : "secondary";
    },
    buttonVariant() {
      return this.buttonColor === "secondary" || this.buttonColor === "primary" ? "solid" : "muted";
    },
    expandedAttr() {
      if (!(this.ariaExpanded === void 0 || this.ariaExpanded === null))
        return this.ariaExpanded === !0 || this.ariaExpanded === "true" ? "true" : this.ariaExpanded === !1 || this.ariaExpanded === "false" ? "false" : String(this.ariaExpanded);
    }
  },
  methods: {
    onClick(e) {
      var t, i;
      if (this.showClear && ((i = (t = e == null ? void 0 : e.target) == null ? void 0 : t.closest) != null && i.call(t, '.ui-button-suffix, [data-icon="xmark"], .fa-xmark'))) {
        e.preventDefault(), e.stopPropagation(), this.$emit("clear", e);
        return;
      }
      this.$emit("click", e);
    },
    onKeydown(e) {
      !this.showClear || this.disabled || (e.key === "Backspace" || e.key === "Delete") && (e.preventDefault(), this.$emit("clear", e));
    }
  }
};
function No(e, t, i, n, s, r) {
  const o = y("ui-button");
  return u(), v(o, {
    type: "button",
    class: "ui-filter-chip",
    variant: r.buttonVariant,
    color: r.buttonColor,
    size: i.size,
    rounded: "",
    "prefix-icon": i.icon || void 0,
    "suffix-icon": r.showClear ? "xmark" : i.suffixIcon || void 0,
    disabled: i.disabled,
    "aria-label": i.ariaLabel || r.triggerLabel,
    "aria-expanded": r.expandedAttr,
    "aria-haspopup": i.ariaHaspopup || void 0,
    "aria-keyshortcuts": r.showClear ? "Backspace Delete" : void 0,
    onClick: r.onClick,
    onKeydown: r.onKeydown
  }, {
    default: _(() => [
      E(p(r.triggerLabel), 1)
    ]),
    _: 1
  }, 8, ["variant", "color", "size", "prefix-icon", "suffix-icon", "disabled", "aria-label", "aria-expanded", "aria-haspopup", "aria-keyshortcuts", "onClick", "onKeydown"]);
}
const Bo = /* @__PURE__ */ x(Vo, [["render", No]]);
function Fo(e) {
  const t = e.filter((o) => o && (o.width > 0 || o.height > 0));
  if (!t.length) return null;
  const i = Math.min(...t.map((o) => o.top)), n = Math.min(...t.map((o) => o.left)), s = Math.max(...t.map((o) => o.right)), r = Math.max(...t.map((o) => o.bottom));
  return {
    top: i,
    left: n,
    right: s,
    bottom: r,
    width: s - n,
    height: r - i,
    x: n,
    y: i,
    toJSON: () => ({})
  };
}
function et(e) {
  if (!e || !(e instanceof HTMLElement)) return null;
  if (e.classList.contains("ui-form-row")) return e;
  const t = e.closest(".ui-form-row");
  return t instanceof HTMLElement ? t : e;
}
function It(e) {
  const t = et(e);
  if (!t) return null;
  if (t.classList.contains("ui-form-row")) {
    const i = [
      t.querySelector(".ui-form-row-text"),
      t.querySelector(".ui-form-row-control")
    ].filter((s) => s instanceof HTMLElement), n = Fo(i.map((s) => s.getBoundingClientRect()));
    if (n) return n;
  }
  return t.getBoundingClientRect();
}
function $o(e) {
  var i;
  if (!((i = e == null ? void 0 : e.classList) != null && i.contains("ui-form-row")))
    return [e];
  const t = [e];
  for (const n of e.querySelectorAll(".ui-form-row-text, .ui-form-row-control"))
    n instanceof HTMLElement && t.push(n);
  return t;
}
const Ho = ["dialog", "popover", "card", "tour"], Uo = [
  "bottom-start",
  "bottom-end",
  "bottom",
  "top-start",
  "top-end",
  "top",
  "right-start",
  "right-end",
  "left-start",
  "left-end"
], Ko = ["sm", "md", "lg", "xl", "2xl", "full"], ee = 12, Yo = 8, Wo = {
  name: "Guidance",
  mixins: [K],
  props: {
    /** `dialog` | `popover` | `card` | `tour` */
    mode: {
      type: String,
      default: "dialog",
      validator: (e) => Ho.includes(e)
    },
    /** v-model:open — dialog, popover, tour */
    open: {
      type: Boolean,
      default: !1
    },
    icon: {
      type: String,
      default: null
    },
    iconType: me,
    title: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    goLabel: {
      type: String,
      default: ""
    },
    closeLabel: {
      type: String,
      default: ""
    },
    showGo: {
      type: Boolean,
      default: !0
    },
    /** Üst köşe X (dialog/tour) */
    showClose: {
      type: Boolean,
      default: !0
    },
    /** Alt ikincil düğme (card/popover/tour) */
    showFooterClose: {
      type: Boolean,
      default: !1
    },
    placement: {
      type: String,
      default: "bottom-start",
      validator: (e) => Uo.includes(e)
    },
    /** Tour: CSS seçici veya HTMLElement */
    target: {
      type: [String, Object],
      default: ""
    },
    /** Tour: hedef etrafındaki vurgu boşluğu (px) */
    targetPadding: {
      type: Number,
      default: Yo
    },
    maxWidth: {
      type: String,
      default: "sm",
      validator: (e) => Ko.includes(e)
    },
    popoverWidth: {
      type: String,
      default: "18rem"
    },
    closeOnBackdrop: {
      type: Boolean,
      default: !0
    },
    closeOnEscape: {
      type: Boolean,
      default: !0
    },
    /**
     * `false` iken `seen` true olduğunda bileşen render edilmez.
     * Kalıcılık üst katmanda `persistKey` ile yönetilir.
     */
    repeatable: {
      type: Boolean,
      default: !1
    },
    /** Kullanıcı bu bilgilendirmeyi gördü mü (üst katman tercihlerinden) */
    seen: {
      type: Boolean,
      default: !1
    },
    /** Üst katman tercih anahtarı (dokümantasyon / erişilebilirlik) */
    persistKey: {
      type: String,
      default: ""
    }
  },
  emits: ["update:open", "go", "close", "after-leave"],
  data() {
    return {
      tourHighlightStyle: null,
      tourPanelStyle: null,
      tourResizeObserver: null,
      tourTargetRetries: 0
    };
  },
  computed: {
    ...Fe(),
    shouldRender() {
      return this.repeatable || !this.seen;
    },
    rootShellClass() {
      return this.mode === "card" ? "ui-guidance ui-guidance--card" : this.mode === "popover" ? "ui-guidance ui-guidance--popover" : "ui-guidance";
    },
    syncOpen: {
      get() {
        return this.open;
      },
      set(e) {
        this.$emit("update:open", e);
      }
    },
    hasFooterActions() {
      return this.showGo || this.showFooterClose || !!this.$slots.footer;
    },
    resolvedGoLabel() {
      return this.goLabel ? this.goLabel : M(this, "ui.guidance.go", "Continue");
    },
    resolvedCloseLabel() {
      return this.closeLabel ? this.closeLabel : M(this, "ui.guidance.close", "Close");
    }
  },
  watch: {
    open: {
      immediate: !0,
      handler(e) {
        this.mode === "tour" && (e ? this.$nextTick(() => {
          this.updateTourLayout(), this.bindTourListeners();
        }) : this.unbindTourListeners());
      }
    },
    target() {
      this.mode === "tour" && this.open && this.$nextTick(() => {
        this.updateTourLayout(), this.bindTourListeners();
      });
    },
    targetPadding() {
      this.mode === "tour" && this.open && this.$nextTick(() => this.updateTourLayout());
    }
  },
  beforeUnmount() {
    this.unbindTourListeners();
  },
  methods: {
    onGo() {
      this.$emit("go");
    },
    onClose() {
      this.$emit("close"), this.$emit("update:open", !1);
    },
    onBackdrop() {
      this.closeOnBackdrop && this.onClose();
    },
    onEscape() {
      this.closeOnEscape && this.onClose();
    },
    resolveTourTarget() {
      const e = this.target;
      return e ? typeof e == "object" && e instanceof HTMLElement ? et(e) : typeof e == "string" && e.trim() ? et(document.querySelector(e.trim())) : null : null;
    },
    measureTourLayout(e = !1) {
      const t = this.resolveTourTarget(), i = this.$refs.tourPanelRef;
      if (!i) return;
      const n = window.innerWidth, s = window.innerHeight, r = i.getBoundingClientRect(), o = r.width || 320, l = r.height || 180;
      if (!t) {
        this.tourHighlightStyle = null, this.tourPanelStyle = {
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(24rem, calc(100vw - 2rem))",
          zIndex: 420
        };
        return;
      }
      const a = It(t);
      if (!a) return;
      const c = Math.max(0, Number(this.targetPadding) || 0), h = Math.max(0, a.top - c), g = Math.max(0, a.left - c), C = Math.min(s, a.bottom + c), T = Math.min(n, a.right + c);
      this.tourHighlightStyle = {
        top: `${h}px`,
        left: `${g}px`,
        width: `${Math.max(0, T - g)}px`,
        height: `${Math.max(0, C - h)}px`
      };
      let D = C + ee;
      const F = ti(t);
      let R = F ? T - o : g;
      this.placement.startsWith("top") ? D = h - l - ee : this.placement.startsWith("right") ? (D = h, R = T + ee) : this.placement.startsWith("left") ? (D = h, R = g - o - ee) : this.placement.includes("end") && (R = F ? g : T - o), e && !this.placement.startsWith("top") && !this.placement.startsWith("left") && !this.placement.startsWith("right") && D + l > s - ee && (D = h - l - ee), D = Math.max(ee, Math.min(D, s - l - ee)), R = Math.max(ee, Math.min(R, n - o - ee)), this.tourPanelStyle = {
        position: "fixed",
        top: `${D}px`,
        left: `${R}px`,
        width: "min(24rem, calc(100vw - 2rem))",
        zIndex: 420,
        transform: "none"
      };
    },
    updateTourLayout() {
      this.measureTourLayout(!1), this._tourLayoutRaf && cancelAnimationFrame(this._tourLayoutRaf), this._tourLayoutRaf = requestAnimationFrame(() => {
        this.measureTourLayout(!0), this._tourLayoutRaf = null, this.scheduleTourTargetRetry();
      });
    },
    scheduleTourTargetRetry() {
      if (!this.open || this.mode !== "tour") return;
      this._tourTargetRetryRaf && (cancelAnimationFrame(this._tourTargetRetryRaf), this._tourTargetRetryRaf = null);
      const e = this.resolveTourTarget();
      if ((e == null ? void 0 : e.getBoundingClientRect().width) > 0) {
        const t = It(e);
        if (t && t.height > 0) {
          this.tourTargetRetries = 0;
          return;
        }
      }
      this.tourTargetRetries >= 24 || (this.tourTargetRetries += 1, this._tourTargetRetryRaf = requestAnimationFrame(() => {
        this._tourTargetRetryRaf = null, this.updateTourLayout();
      }));
    },
    bindTourListeners() {
      if (this.unbindTourListeners(), this._tourOnResize = () => this.updateTourLayout(), window.addEventListener("resize", this._tourOnResize), window.addEventListener("scroll", this._tourOnResize, !0), typeof ResizeObserver < "u") {
        this.tourResizeObserver = new ResizeObserver(() => this.updateTourLayout());
        const e = this.$refs.tourPanelRef;
        e && this.tourResizeObserver.observe(e);
        const t = this.resolveTourTarget();
        if (t)
          for (const i of $o(t))
            this.tourResizeObserver.observe(i);
      }
    },
    unbindTourListeners() {
      this.tourTargetRetries = 0, this._tourTargetRetryRaf && (cancelAnimationFrame(this._tourTargetRetryRaf), this._tourTargetRetryRaf = null), this._tourLayoutRaf && (cancelAnimationFrame(this._tourLayoutRaf), this._tourLayoutRaf = null), this._tourOnResize && (window.removeEventListener("resize", this._tourOnResize), window.removeEventListener("scroll", this._tourOnResize, !0), this._tourOnResize = null), this.tourResizeObserver && (this.tourResizeObserver.disconnect(), this.tourResizeObserver = null);
    }
  }
}, Go = { class: "ui-guidance-footer" }, Zo = { class: "ui-guidance-popover" }, qo = {
  key: 0,
  class: "ui-guidance-popover__lead"
}, jo = {
  key: 0,
  class: "ui-guidance-popover__icon"
}, Xo = { class: "ui-guidance-popover__text" }, Qo = {
  key: 0,
  class: "ui-guidance-popover__title"
}, Jo = {
  key: 1,
  class: "ui-guidance-popover__description ui-text-default"
}, eu = {
  key: 1,
  class: "ui-guidance-footer ui-guidance-footer--popover"
}, tu = ["aria-label"], iu = { class: "ui-guidance-tour__content" }, ru = { class: "ui-header-lead" }, nu = { class: "ui-header-lead__main" }, su = {
  key: 0,
  class: "ui-header-lead__icon"
}, au = { class: "ui-header-lead__text" }, lu = {
  key: 0,
  class: "ui-guidance-tour__title"
}, ou = {
  key: 1,
  class: "ui-guidance-tour__description ui-text-default"
}, uu = {
  key: 0,
  class: "ui-header-lead__actions"
}, du = {
  key: 0,
  class: "ui-guidance-tour__body"
}, cu = {
  key: 1,
  class: "ui-guidance-footer ui-guidance-footer--tour"
};
function hu(e, t, i, n, s, r) {
  const o = y("ui-button"), l = y("ui-card"), a = y("ui-dialog"), c = y("ui-icon"), h = y("ui-popover");
  return r.shouldRender ? (u(), d("div", {
    key: 0,
    class: k(r.rootShellClass)
  }, [
    i.mode === "card" ? (u(), v(l, {
      key: 0,
      icon: i.icon,
      "icon-type": e.resolvedIconType,
      title: i.title,
      description: i.description,
      border: ""
    }, ue({
      default: _(() => [
        b(e.$slots, "default")
      ]),
      _: 2
    }, [
      e.$slots.actions ? {
        name: "actions",
        fn: _(() => [
          b(e.$slots, "actions")
        ]),
        key: "0"
      } : void 0,
      r.hasFooterActions ? {
        name: "footer",
        fn: _(() => [
          b(e.$slots, "footer", {}, () => [
            f("div", Go, [
              i.showFooterClose ? (u(), v(o, {
                key: 0,
                type: "button",
                variant: "outline",
                color: "secondary",
                rounded: "",
                onClick: r.onClose
              }, {
                default: _(() => [
                  E(p(r.resolvedCloseLabel), 1)
                ]),
                _: 1
              }, 8, ["onClick"])) : m("", !0),
              i.showGo ? (u(), v(o, {
                key: 1,
                type: "button",
                color: "primary",
                rounded: "",
                onClick: r.onGo
              }, {
                default: _(() => [
                  E(p(r.resolvedGoLabel), 1)
                ]),
                _: 1
              }, 8, ["onClick"])) : m("", !0)
            ])
          ])
        ]),
        key: "1"
      } : void 0
    ]), 1032, ["icon", "icon-type", "title", "description"])) : i.mode === "dialog" ? (u(), v(a, {
      key: 1,
      open: r.syncOpen,
      "onUpdate:open": t[0] || (t[0] = (g) => r.syncOpen = g),
      icon: i.icon,
      "icon-type": e.resolvedIconType,
      title: i.title,
      description: i.description,
      "max-width": i.maxWidth,
      "close-on-backdrop": i.closeOnBackdrop,
      "close-on-escape": i.closeOnEscape,
      "show-close": i.showClose,
      onAfterLeave: t[1] || (t[1] = (g) => e.$emit("after-leave"))
    }, ue({
      default: _(() => [
        b(e.$slots, "default")
      ]),
      _: 2
    }, [
      i.showGo && !e.$slots.footer ? {
        name: "footer",
        fn: _(() => [
          w(o, {
            type: "button",
            color: "primary",
            rounded: "",
            onClick: r.onGo
          }, {
            default: _(() => [
              E(p(r.resolvedGoLabel), 1)
            ]),
            _: 1
          }, 8, ["onClick"])
        ]),
        key: "0"
      } : e.$slots.footer ? {
        name: "footer",
        fn: _(() => [
          b(e.$slots, "footer")
        ]),
        key: "1"
      } : void 0
    ]), 1032, ["open", "icon", "icon-type", "title", "description", "max-width", "close-on-backdrop", "close-on-escape", "show-close"])) : i.mode === "popover" ? (u(), v(h, {
      key: 2,
      open: r.syncOpen,
      "onUpdate:open": t[2] || (t[2] = (g) => r.syncOpen = g),
      placement: i.placement,
      width: i.popoverWidth,
      "close-on-outside-click": i.closeOnBackdrop,
      "close-on-escape": i.closeOnEscape
    }, {
      trigger: _((g) => [
        b(e.$slots, "trigger", Kr(Yr(g)))
      ]),
      content: _(() => [
        f("div", Zo, [
          i.icon || i.title || i.description ? (u(), d("div", qo, [
            i.icon ? (u(), d("span", jo, [
              w(c, {
                name: i.icon,
                type: e.resolvedIconType,
                size: "sm"
              }, null, 8, ["name", "type"])
            ])) : m("", !0),
            f("div", Xo, [
              i.title ? (u(), d("p", Qo, p(i.title), 1)) : m("", !0),
              i.description ? (u(), d("p", Jo, p(i.description), 1)) : m("", !0)
            ])
          ])) : m("", !0),
          b(e.$slots, "default"),
          r.hasFooterActions && !e.$slots.footer ? (u(), d("div", eu, [
            i.showFooterClose ? (u(), v(o, {
              key: 0,
              type: "button",
              variant: "outline",
              color: "secondary",
              size: "sm",
              rounded: "",
              onClick: r.onClose
            }, {
              default: _(() => [
                E(p(r.resolvedCloseLabel), 1)
              ]),
              _: 1
            }, 8, ["onClick"])) : m("", !0),
            i.showGo ? (u(), v(o, {
              key: 1,
              type: "button",
              color: "primary",
              size: "sm",
              rounded: "",
              onClick: r.onGo
            }, {
              default: _(() => [
                E(p(r.resolvedGoLabel), 1)
              ]),
              _: 1
            }, 8, ["onClick"])) : m("", !0)
          ])) : b(e.$slots, "footer", { key: 2 })
        ])
      ]),
      _: 3
    }, 8, ["open", "placement", "width", "close-on-outside-click", "close-on-escape"])) : i.mode === "tour" ? (u(), v(He, {
      key: 3,
      to: "body"
    }, [
      w(Ue, {
        name: "ui-overlay-dialog",
        appear: "",
        onAfterLeave: t[5] || (t[5] = (g) => e.$emit("after-leave"))
      }, {
        default: _(() => [
          r.syncOpen ? (u(), d("div", {
            key: 0,
            class: k(["ui-guidance-tour", { "ui-guidance-tour--has-target": s.tourHighlightStyle }]),
            role: "presentation",
            onKeydown: t[4] || (t[4] = Ce((...g) => r.onEscape && r.onEscape(...g), ["esc"]))
          }, [
            i.closeOnBackdrop ? (u(), d("div", {
              key: 0,
              class: "ui-guidance-tour__backdrop",
              "aria-hidden": "true",
              onClick: t[3] || (t[3] = (...g) => r.onBackdrop && r.onBackdrop(...g))
            })) : m("", !0),
            s.tourHighlightStyle ? (u(), d("div", {
              key: 1,
              class: "ui-guidance-tour__highlight",
              style: B(s.tourHighlightStyle),
              "aria-hidden": "true"
            }, null, 4)) : m("", !0),
            f("div", {
              ref: "tourPanelRef",
              class: "ui-guidance-tour__panel ui-surface ui-card ui-card--no-padding",
              style: B(s.tourPanelStyle),
              role: "dialog",
              "aria-modal": "true",
              "aria-label": i.title || r.resolvedGoLabel
            }, [
              f("div", iu, [
                f("div", ru, [
                  f("div", nu, [
                    i.icon ? (u(), d("span", su, [
                      w(c, {
                        name: i.icon,
                        type: e.resolvedIconType,
                        size: "sm"
                      }, null, 8, ["name", "type"])
                    ])) : m("", !0),
                    f("div", au, [
                      i.title ? (u(), d("p", lu, p(i.title), 1)) : m("", !0),
                      i.description ? (u(), d("p", ou, p(i.description), 1)) : m("", !0)
                    ])
                  ]),
                  i.showClose ? (u(), d("div", uu, [
                    w(o, {
                      type: "button",
                      variant: "solid",
                      color: "secondary",
                      size: "sm",
                      cubed: "",
                      "prefix-icon": "xmark",
                      "aria-label": r.resolvedCloseLabel,
                      onClick: r.onClose
                    }, null, 8, ["aria-label", "onClick"])
                  ])) : m("", !0)
                ]),
                e.$slots.default ? (u(), d("div", du, [
                  b(e.$slots, "default")
                ])) : m("", !0),
                r.hasFooterActions && !e.$slots.footer ? (u(), d("div", cu, [
                  i.showFooterClose ? (u(), v(o, {
                    key: 0,
                    type: "button",
                    variant: "outline",
                    color: "secondary",
                    size: "sm",
                    rounded: "",
                    onClick: r.onClose
                  }, {
                    default: _(() => [
                      E(p(r.resolvedCloseLabel), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"])) : m("", !0),
                  i.showGo ? (u(), v(o, {
                    key: 1,
                    type: "button",
                    color: "primary",
                    size: "sm",
                    rounded: "",
                    onClick: r.onGo
                  }, {
                    default: _(() => [
                      E(p(r.resolvedGoLabel), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"])) : m("", !0)
                ])) : b(e.$slots, "footer", { key: 2 })
              ])
            ], 12, tu)
          ], 34)) : m("", !0)
        ]),
        _: 3
      })
    ])) : m("", !0)
  ], 2)) : m("", !0);
}
const fu = /* @__PURE__ */ x(Wo, [["render", hu]]), mu = [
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
], pu = {
  name: "HoverCard",
  components: { Popover: $e },
  props: {
    /** `v-model:open` — verilmezse bileşen kendi iç durumunu yönetir. */
    open: {
      type: Boolean,
      default: void 0
    },
    /** Açılış gecikmesi (ms). */
    openDelay: {
      type: Number,
      default: 500
    },
    /** Kapanış gecikmesi (ms) — işaretçinin karta geçmesine izin verir. */
    closeDelay: {
      type: Number,
      default: 200
    },
    placement: {
      type: String,
      default: "bottom",
      validator: (e) => mu.includes(e)
    },
    /** Kart genişliği (örn. `20rem`); verilmezse içerik + tema üst sınırı. */
    width: {
      type: [String, Number],
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    /** Kart panelinin erişilebilir adı; metin i18n'den gelir. */
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["update:open"],
  data() {
    return {
      internalOpen: !1
    };
  },
  computed: {
    isOpen() {
      return this.open !== void 0 ? this.open : this.internalOpen;
    }
  },
  watch: {
    disabled(e) {
      e && (this.clearTimers(), this.setOpen(!1));
    }
  },
  beforeUnmount() {
    this.clearTimers();
  },
  methods: {
    setOpen(e) {
      e !== this.isOpen && (this.open === void 0 && (this.internalOpen = e), this.$emit("update:open", e));
    },
    clearTimers() {
      this.openTimer && clearTimeout(this.openTimer), this.closeTimer && clearTimeout(this.closeTimer), this.openTimer = null, this.closeTimer = null;
    },
    scheduleOpen() {
      this.disabled || (this.clearTimers(), !this.isOpen && (this.openTimer = setTimeout(() => {
        this.openTimer = null, this.setOpen(!0);
      }, Math.max(0, this.openDelay))));
    },
    scheduleClose() {
      this.clearTimers(), this.isOpen && (this.closeTimer = setTimeout(() => {
        this.closeTimer = null, this.setOpen(!1);
      }, Math.max(0, this.closeDelay)));
    },
    /** Dokunmatik: kart açılmaz; dokunuşun ardından gelen odak da açmaz. */
    onPointerDown(e) {
      this.touched = e.pointerType === "touch";
    },
    onTriggerEnter(e) {
      e.pointerType !== "touch" && (this.touched = !1, this.scheduleOpen());
    },
    onCardEnter() {
      this.clearTimers();
    },
    onLeave(e) {
      e.pointerType !== "touch" && this.scheduleClose();
    },
    onFocusIn() {
      this.touched || this.scheduleOpen();
    },
    /** Odak tetikleyici ile kart arasında gezerken kapanmaz. */
    onFocusOut(e) {
      var i, n;
      const t = e.relatedTarget;
      t && ((i = this.$refs.trigger) != null && i.contains(t) || (n = this.$refs.card) != null && n.contains(t)) || this.scheduleClose();
    },
    /** Popover yalnız kapanışı bildirir (Escape, dış tıklama). */
    onPopoverOpenChange(e) {
      e || (this.clearTimers(), this.setOpen(!1));
    }
  }
};
function gu(e, t, i, n, s, r) {
  const o = y("Popover");
  return u(), v(o, {
    open: r.isOpen,
    placement: i.placement,
    width: i.width,
    "mobile-centered": !1,
    "aria-label": i.ariaLabel,
    "onUpdate:open": r.onPopoverOpenChange
  }, {
    trigger: _(() => [
      f("span", {
        ref: "trigger",
        class: "ui-hover-card-trigger",
        onPointerdown: t[0] || (t[0] = (...l) => r.onPointerDown && r.onPointerDown(...l)),
        onPointerenter: t[1] || (t[1] = (...l) => r.onTriggerEnter && r.onTriggerEnter(...l)),
        onPointerleave: t[2] || (t[2] = (...l) => r.onLeave && r.onLeave(...l)),
        onFocusin: t[3] || (t[3] = (...l) => r.onFocusIn && r.onFocusIn(...l)),
        onFocusout: t[4] || (t[4] = (...l) => r.onFocusOut && r.onFocusOut(...l))
      }, [
        b(e.$slots, "trigger", { open: r.isOpen })
      ], 544)
    ]),
    content: _(() => [
      f("div", {
        ref: "card",
        class: k(["ui-hover-card", i.width != null && i.width !== "" ? "ui-hover-card--sized" : ""]),
        onPointerenter: t[5] || (t[5] = (...l) => r.onCardEnter && r.onCardEnter(...l)),
        onPointerleave: t[6] || (t[6] = (...l) => r.onLeave && r.onLeave(...l)),
        onFocusout: t[7] || (t[7] = (...l) => r.onFocusOut && r.onFocusOut(...l))
      }, [
        b(e.$slots, "default")
      ], 34)
    ]),
    _: 3
  }, 8, ["open", "placement", "width", "aria-label", "onUpdate:open"]);
}
const bu = /* @__PURE__ */ x(pu, [["render", gu]]), yu = {
  name: "IconPicker",
  mixins: [K, de],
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
    modelValue: {
      type: String,
      default: ""
    },
    icons: {
      type: Array,
      default: () => []
    },
    iconType: me,
    disabled: {
      type: Boolean,
      default: !1
    },
    triggerPlaceholder: {
      type: String,
      default: ""
    },
    popoverTitle: {
      type: String,
      default: ""
    },
    clearLabel: {
      type: String,
      default: ""
    },
    searchPlaceholder: {
      type: String,
      default: ""
    },
    noResultsLabel: {
      type: String,
      default: ""
    },
    /** 0 veya negatif = limit yok (tüm ikonlar). */
    maxResults: {
      type: Number,
      default: 0
    },
    panelWidth: {
      type: String,
      default: "22rem"
    },
    /**
     * Form satırı: tam genişlik. Rozet / satır içi tetikleyici için `false`.
     */
    block: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["update:modelValue"],
  data() {
    return {
      popoverOpen: !1,
      searchQuery: ""
    };
  },
  computed: {
    ...Fe(),
    rootClass() {
      return z(
        "ui-icon-picker min-w-0",
        this.block ? "ui-icon-picker--block w-full" : "ui-icon-picker--inline w-auto",
        this.disabled && "pointer-events-none opacity-50",
        this.$attrs.class
      );
    },
    localIcon: {
      get() {
        return this.modelValue || "";
      },
      set(e) {
        this.notifyFormDirty(), this.$emit("update:modelValue", e || null);
      }
    },
    triggerLabel() {
      return this.triggerPlaceholder || this.$t("ui.iconPicker.triggerPlaceholder");
    },
    popoverTitleLabel() {
      return this.popoverTitle || this.$t("ui.iconPicker.popoverTitle");
    },
    clearLabelText() {
      return this.clearLabel || this.$t("ui.iconPicker.clear");
    },
    searchPlaceholderLabel() {
      return this.searchPlaceholder || this.$t("ui.iconPicker.searchPlaceholder");
    },
    resolvedNoResultsLabel() {
      return this.noResultsLabel || this.$t("ui.iconPicker.noResults");
    },
    filteredIcons() {
      const e = String(this.searchQuery || "").trim().toLowerCase(), t = Array.isArray(this.icons) ? this.icons : [];
      let i = t;
      e && (i = t.filter((s) => String(s).toLowerCase().includes(e)));
      const n = Number(this.maxResults);
      return Number.isFinite(n) && n > 0 ? i.slice(0, n) : i;
    }
  },
  watch: {
    popoverOpen(e) {
      e || (this.searchQuery = "");
    }
  },
  methods: {
    selectIcon(e) {
      this.localIcon = e, this.popoverOpen = !1;
    },
    clearIcon() {
      this.localIcon = "", this.notifyFormDirty(), this.$emit("update:modelValue", null), this.popoverOpen = !1;
    }
  }
}, vu = ["disabled", "aria-expanded", "onClick"], _u = {
  class: "ui-select-prefix inline-flex shrink-0 items-center text-muted-foreground",
  "aria-hidden": "true"
}, ku = { class: "ui-select-field-suffix" }, xu = {
  class: "ui-select-chevron",
  "aria-hidden": "true"
}, wu = { class: "ui-icon-picker-panel" }, Su = { class: "ui-icon-picker-panel__header" }, Cu = { class: "ui-icon-picker-panel__title" }, Tu = { class: "ui-icon-picker-panel__search" }, Iu = {
  key: 0,
  class: "ui-icon-picker-panel__empty"
}, Lu = {
  key: 1,
  class: "ui-icon-picker-grid"
}, zu = ["title", "onClick"];
function Mu(e, t, i, n, s, r) {
  const o = y("ui-icon"), l = y("ui-button"), a = y("ui-input"), c = y("ui-popover");
  return u(), d("div", {
    class: k(r.rootClass)
  }, [
    w(c, {
      presentation: i.presentation,
      open: s.popoverOpen,
      "onUpdate:open": t[1] || (t[1] = (h) => s.popoverOpen = h),
      placement: "bottom-start",
      width: i.panelWidth,
      disabled: i.disabled
    }, {
      trigger: _(({ open: h, toggle: g, close: C }) => [
        b(e.$slots, "trigger", {
          open: h,
          toggle: g,
          close: C
        }, () => [
          f("button", {
            type: "button",
            class: "ui-select-field",
            disabled: i.disabled,
            "aria-expanded": h ? "true" : "false",
            "aria-haspopup": !0,
            onClick: g
          }, [
            f("span", _u, [
              w(o, {
                name: r.localIcon || "grid",
                type: e.resolvedIconType,
                size: "xs"
              }, null, 8, ["name", "type"])
            ]),
            f("span", {
              class: k(["ui-select-value", { "ui-select-value--placeholder": !r.localIcon }])
            }, p(r.localIcon || r.triggerLabel), 3),
            f("span", ku, [
              f("span", xu, [
                w(o, {
                  name: "chevron-down",
                  size: "xs"
                })
              ])
            ])
          ], 8, vu)
        ])
      ]),
      content: _(() => [
        f("div", wu, [
          f("div", Su, [
            f("span", Cu, p(r.popoverTitleLabel), 1),
            r.localIcon ? (u(), v(l, {
              key: 0,
              type: "button",
              variant: "ghost",
              color: "secondary",
              size: "sm",
              "prefix-icon": "eraser",
              onClick: Z(r.clearIcon, ["stop"])
            }, {
              default: _(() => [
                E(p(r.clearLabelText), 1)
              ]),
              _: 1
            }, 8, ["onClick"])) : m("", !0)
          ]),
          f("div", Tu, [
            w(a, {
              modelValue: s.searchQuery,
              "onUpdate:modelValue": t[0] || (t[0] = (h) => s.searchQuery = h),
              "data-form-untracked": "",
              block: "",
              "prefix-icon": "magnifying-glass",
              placeholder: r.searchPlaceholderLabel,
              autocomplete: "off"
            }, null, 8, ["modelValue", "placeholder"])
          ]),
          r.filteredIcons.length ? (u(), d("div", Lu, [
            (u(!0), d(S, null, I(r.filteredIcons, (h) => (u(), d("button", {
              key: h,
              type: "button",
              class: k(["ui-icon-picker-cell", { "ui-icon-picker-cell--selected": r.localIcon === h }]),
              title: h,
              onClick: (g) => r.selectIcon(h)
            }, [
              w(o, {
                name: h,
                type: e.resolvedIconType,
                size: "sm"
              }, null, 8, ["name", "type"])
            ], 10, zu))), 128))
          ])) : (u(), d("div", Iu, p(r.resolvedNoResultsLabel), 1))
        ])
      ]),
      _: 3
    }, 8, ["presentation", "open", "width", "disabled"])
  ], 2);
}
const Au = /* @__PURE__ */ x(yu, [["render", Mu]]), Pu = 56, Eu = 1.15, Ou = 0.28, Du = {
  name: "Intro",
  mixins: [K],
  inheritAttrs: !1,
  props: {
    /** Overlay iken görünürlük; `overlay` kapalıysa yok sayılır. */
    open: {
      type: Boolean,
      default: !0
    },
    /** Aktif slayt (0 tabanlı). */
    modelValue: {
      type: Number,
      default: 0
    },
    /**
     * `{ key, icon, iconType, title, description, ariaLabel }`
     */
    steps: {
      type: Array,
      default: () => []
    },
    /** Tam ekran katman (`Teleport` + `role=dialog`). */
    overlay: {
      type: Boolean,
      default: !0
    },
    showSkip: {
      type: Boolean,
      default: !0
    },
    skipLabel: {
      type: String,
      default: ""
    },
    nextLabel: {
      type: String,
      default: ""
    },
    finishLabel: {
      type: String,
      default: ""
    },
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["update:open", "update:modelValue", "skip", "finish", "next"],
  data() {
    return {
      dragging: !1,
      dragOffset: 0,
      pointerId: null,
      startX: 0,
      startY: 0,
      startAt: 0,
      lockedAxis: null,
      /** Kökün yazı yönü — ray kaydırma işareti buna bağlı; görünür olunca ve etkileşimde tazelenir. */
      rtl: !1
    };
  },
  computed: {
    isVisible() {
      return this.overlay ? this.open : !0;
    },
    normalizedSteps() {
      return (Array.isArray(this.steps) ? this.steps : []).map((t, i) => ({
        key: (t == null ? void 0 : t.key) ?? `intro-${i}`,
        icon: (t == null ? void 0 : t.icon) ?? "",
        iconType: (t == null ? void 0 : t.iconType) ?? we(this.uiDefaults, void 0),
        title: (t == null ? void 0 : t.title) ?? "",
        description: (t == null ? void 0 : t.description) ?? "",
        ariaLabel: (t == null ? void 0 : t.ariaLabel) ?? ""
      }));
    },
    lastIndex() {
      return Math.max(0, this.normalizedSteps.length - 1);
    },
    activeIndex() {
      return this.normalizedSteps.length ? Math.min(this.lastIndex, Math.max(0, Number(this.modelValue) || 0)) : 0;
    },
    isLastStep() {
      return this.activeIndex >= this.lastIndex;
    },
    resolvedSkipLabel() {
      return this.skipLabel || M(this, "ui.intro.skip", "Skip");
    },
    resolvedNextLabel() {
      return this.nextLabel || M(this, "ui.intro.next", "Next");
    },
    resolvedFinishLabel() {
      return this.finishLabel || M(this, "ui.intro.finish", "Get started");
    },
    resolvedAriaLabel() {
      return this.ariaLabel || M(this, "ui.intro.stepsAria", "Introduction");
    },
    resolvedCarouselRole() {
      return M(this, "ui.intro.carouselRole", "carousel");
    },
    primaryLabel() {
      return this.isLastStep ? this.resolvedFinishLabel : this.resolvedNextLabel;
    },
    trackStyle() {
      return { transform: `translate3d(${`calc(${(this.rtl ? 1 : -1) * this.activeIndex * 100}% + ${this.dragOffset}px)`}, 0, 0)` };
    },
    rootClass() {
      return z("ui-intro", this.overlay && "ui-intro--overlay", this.$attrs.class);
    },
    passthroughAttrs() {
      return ii(this.$attrs);
    }
  },
  watch: {
    isVisible(e) {
      e && (this.resetDrag(), this.$nextTick(() => {
        var t, i;
        this.isRtl(), (i = (t = this.$refs.root) == null ? void 0 : t.focus) == null || i.call(t, { preventScroll: !0 });
      }));
    }
  },
  mounted() {
    this.isRtl();
  },
  beforeUnmount() {
    this.releasePointer();
  },
  methods: {
    /** Yönü ölçer ve `rtl` durumuna yazar (ray dönüşümü tepkisel kalsın). */
    isRtl() {
      return this.rtl = ti(this.$refs.root), this.rtl;
    },
    setIndex(e) {
      const t = Math.min(this.lastIndex, Math.max(0, e));
      t !== this.activeIndex && this.$emit("update:modelValue", t);
    },
    goTo(e) {
      this.setIndex(e);
    },
    goPrev() {
      this.setIndex(this.activeIndex - 1);
    },
    goNext() {
      if (this.isLastStep) {
        this.onFinish();
        return;
      }
      this.setIndex(this.activeIndex + 1), this.$emit("next", this.activeIndex + 1);
    },
    onSkip() {
      this.$emit("skip"), this.overlay && this.$emit("update:open", !1);
    },
    onFinish() {
      this.$emit("finish"), this.overlay && this.$emit("update:open", !1);
    },
    onRootKeydown(e) {
      if (e.key === "ArrowRight") {
        e.preventDefault(), this.isRtl() ? this.goPrev() : this.goNext();
        return;
      }
      e.key === "ArrowLeft" && (e.preventDefault(), this.isRtl() ? this.goNext() : this.goPrev());
    },
    isInteractiveTarget(e) {
      return e instanceof Element ? !!e.closest('button, a, input, textarea, select, [role="tab"]') : !1;
    },
    resetDrag() {
      this.dragging = !1, this.dragOffset = 0, this.pointerId = null, this.lockedAxis = null;
    },
    releasePointer() {
      var t;
      const e = this.$refs.viewport;
      e && this.pointerId != null && ((t = e.hasPointerCapture) != null && t.call(e, this.pointerId)) && e.releasePointerCapture(this.pointerId);
    },
    onPointerDown(e) {
      var t, i;
      if (!(e.pointerType === "mouse" && e.button !== 0) && !this.isInteractiveTarget(e.target) && !(this.normalizedSteps.length < 2)) {
        this.isRtl(), this.dragging = !0, this.dragOffset = 0, this.pointerId = e.pointerId, this.startX = e.clientX, this.startY = e.clientY, this.startAt = e.timeStamp, this.lockedAxis = null;
        try {
          (i = (t = e.currentTarget) == null ? void 0 : t.setPointerCapture) == null || i.call(t, e.pointerId);
        } catch {
        }
      }
    },
    onPointerMove(e) {
      !this.dragging || e.pointerId !== this.pointerId || this.applyDrag(e.clientX, e.clientY, e);
    },
    onPointerUp(e) {
      !this.dragging || this.pointerId != null && e.pointerId !== this.pointerId || this.commitDrag(e.clientX, e.timeStamp);
    },
    onTouchStart(e) {
      var i;
      if (typeof window < "u" && window.PointerEvent || this.isInteractiveTarget(e.target) || this.normalizedSteps.length < 2) return;
      const t = (i = e.changedTouches) == null ? void 0 : i[0];
      t && (this.isRtl(), this.dragging = !0, this.dragOffset = 0, this.pointerId = "touch", this.startX = t.clientX, this.startY = t.clientY, this.startAt = e.timeStamp, this.lockedAxis = null);
    },
    onTouchMove(e) {
      var i;
      if (!this.dragging || this.pointerId !== "touch") return;
      const t = (i = e.changedTouches) == null ? void 0 : i[0];
      t && this.applyDrag(t.clientX, t.clientY, e);
    },
    onTouchEnd(e) {
      var i;
      if (!this.dragging || this.pointerId !== "touch") return;
      const t = (i = e.changedTouches) == null ? void 0 : i[0];
      this.commitDrag((t == null ? void 0 : t.clientX) ?? this.startX + this.dragOffset, e.timeStamp);
    },
    applyDrag(e, t, i) {
      var c;
      const n = e - this.startX, s = t - this.startY;
      if (!this.lockedAxis) {
        if (Math.abs(n) < 8 && Math.abs(s) < 8) return;
        if (this.lockedAxis = Math.abs(n) > Math.abs(s) * Eu ? "x" : "y", this.lockedAxis === "y") {
          this.resetDrag();
          return;
        }
      }
      if (this.lockedAxis !== "x") return;
      (c = i == null ? void 0 : i.preventDefault) == null || c.call(i);
      const r = this.activeIndex === 0, o = this.activeIndex === this.lastIndex;
      let l = n;
      const a = this.rtl ? l < 0 : l > 0;
      (r && a || o && !a && l !== 0) && (l *= Ou), this.dragOffset = l;
    },
    commitDrag(e, t) {
      var c;
      const i = e - this.startX, n = Math.max(1, t - this.startAt), s = i / n, r = ((c = this.$refs.viewport) == null ? void 0 : c.clientWidth) || 0, o = Math.max(Pu, r * 0.18), l = this.lockedAxis === "x" && (Math.abs(i) >= o || Math.abs(s) > 0.45);
      if (this.releasePointer(), this.resetDrag(), !l) return;
      if (this.isRtl() ? i > 0 : i < 0) {
        this.isLastStep || this.goNext();
        return;
      }
      this.goPrev();
    }
  }
}, Ru = ["aria-modal", "aria-label", "aria-roledescription"], Vu = { class: "ui-intro__header" }, Nu = ["aria-hidden"], Bu = {
  key: 0,
  class: "ui-intro__icon"
}, Fu = {
  key: 1,
  class: "ui-intro__title"
}, $u = {
  key: 2,
  class: "ui-intro__description"
}, Hu = { class: "ui-intro__footer" }, Uu = ["aria-label"], Ku = ["aria-selected", "aria-label", "onClick"];
function Yu(e, t, i, n, s, r) {
  const o = y("ui-button"), l = y("ui-icon");
  return u(), v(He, {
    to: "body",
    disabled: !i.overlay
  }, [
    w(Ue, { name: "ui-intro-shell" }, {
      default: _(() => [
        r.isVisible ? (u(), d("div", P({
          key: 0,
          ref: "root",
          class: r.rootClass,
          role: "dialog",
          "aria-modal": i.overlay ? "true" : void 0,
          "aria-label": r.resolvedAriaLabel,
          "aria-roledescription": r.resolvedCarouselRole,
          tabindex: "-1"
        }, r.passthroughAttrs, {
          onKeydown: t[8] || (t[8] = (...a) => r.onRootKeydown && r.onRootKeydown(...a))
        }), [
          f("div", Vu, [
            b(e.$slots, "header", {}, () => [
              i.showSkip ? (u(), v(o, {
                key: 0,
                type: "button",
                variant: "link",
                color: "secondary",
                onClick: r.onSkip
              }, {
                default: _(() => [
                  E(p(r.resolvedSkipLabel), 1)
                ]),
                _: 1
              }, 8, ["onClick"])) : m("", !0)
            ])
          ]),
          f("div", {
            ref: "viewport",
            class: "ui-intro__viewport",
            onPointerdown: t[0] || (t[0] = (...a) => r.onPointerDown && r.onPointerDown(...a)),
            onPointermove: t[1] || (t[1] = (...a) => r.onPointerMove && r.onPointerMove(...a)),
            onPointerup: t[2] || (t[2] = (...a) => r.onPointerUp && r.onPointerUp(...a)),
            onPointercancel: t[3] || (t[3] = (...a) => r.onPointerUp && r.onPointerUp(...a)),
            onTouchstartPassive: t[4] || (t[4] = (...a) => r.onTouchStart && r.onTouchStart(...a)),
            onTouchmove: t[5] || (t[5] = (...a) => r.onTouchMove && r.onTouchMove(...a)),
            onTouchend: t[6] || (t[6] = (...a) => r.onTouchEnd && r.onTouchEnd(...a)),
            onTouchcancel: t[7] || (t[7] = (...a) => r.onTouchEnd && r.onTouchEnd(...a))
          }, [
            f("div", {
              class: k(["ui-intro__track", { "ui-intro__track--dragging": s.dragging }]),
              style: B(r.trackStyle)
            }, [
              (u(!0), d(S, null, I(r.normalizedSteps, (a, c) => (u(), d("div", {
                key: a.key,
                class: "ui-intro__slide",
                "aria-hidden": c === r.activeIndex ? void 0 : "true"
              }, [
                b(e.$slots, "default", {
                  step: a,
                  index: c,
                  active: c === r.activeIndex
                }, () => [
                  a.icon ? (u(), d("span", Bu, [
                    w(l, {
                      name: a.icon,
                      type: a.iconType,
                      size: "xl"
                    }, null, 8, ["name", "type"])
                  ])) : m("", !0),
                  a.title ? (u(), d("h2", Fu, p(a.title), 1)) : m("", !0),
                  a.description ? (u(), d("p", $u, p(a.description), 1)) : m("", !0)
                ])
              ], 8, Nu))), 128))
            ], 6)
          ], 544),
          f("div", Hu, [
            b(e.$slots, "footer", {
              index: r.activeIndex,
              isLast: r.isLastStep,
              goNext: r.goNext,
              goPrev: r.goPrev,
              goTo: r.goTo
            }, () => [
              r.normalizedSteps.length > 1 ? (u(), d("div", {
                key: 0,
                class: "ui-intro__dots",
                role: "tablist",
                "aria-label": r.resolvedAriaLabel
              }, [
                (u(!0), d(S, null, I(r.normalizedSteps, (a, c) => (u(), d("button", {
                  key: a.key,
                  type: "button",
                  class: k(["ui-intro__dot", { "ui-intro__dot--active": c === r.activeIndex }]),
                  role: "tab",
                  "aria-selected": c === r.activeIndex,
                  "aria-label": a.ariaLabel || a.title || String(c + 1),
                  onClick: (h) => r.goTo(c)
                }, null, 10, Ku))), 128))
              ], 8, Uu)) : m("", !0),
              w(o, {
                type: "button",
                color: "primary",
                rounded: "",
                block: "",
                onClick: r.goNext
              }, {
                default: _(() => [
                  E(p(r.primaryLabel), 1)
                ]),
                _: 1
              }, 8, ["onClick"])
            ])
          ])
        ], 16, Ru)) : m("", !0)
      ]),
      _: 3
    })
  ], 8, ["disabled"]);
}
const Wu = /* @__PURE__ */ x(Du, [["render", Yu]]), Gu = ["sm", "md"], Lt = {
  mod: ["⌘", "Ctrl"],
  cmd: ["⌘", "Ctrl"],
  meta: ["⌘", "Win"],
  ctrl: ["⌃", "Ctrl"],
  control: ["⌃", "Ctrl"],
  alt: ["⌥", "Alt"],
  option: ["⌥", "Alt"],
  shift: ["⇧", "Shift"]
}, zt = {
  enter: "↵",
  return: "↵",
  backspace: "⌫",
  tab: "Tab",
  esc: "Esc",
  escape: "Esc",
  space: "Space",
  delete: "Del",
  up: "↑",
  down: "↓",
  left: "←",
  right: "→",
  arrowup: "↑",
  arrowdown: "↓",
  arrowleft: "←",
  arrowright: "→"
}, Zu = {
  name: "Kbd",
  props: {
    /**
     * Tuş(lar): dizi (`['mod', 'k']`) ya da `+` ile ayrılmış metin (`"mod+shift+p"`).
     * `mod` Apple platformlarında ⌘, diğerlerinde Ctrl olarak yazılır.
     */
    keys: {
      type: [Array, String],
      default: () => []
    },
    size: {
      type: String,
      default: "md",
      validator: (e) => Gu.includes(e)
    }
  },
  data() {
    return {
      /** Platform mount sonrası okunur: sunucu çıktısı ile ilk istemci çizimi aynı kalır. */
      isApple: !1
    };
  },
  computed: {
    keyList() {
      return Array.isArray(this.keys) ? this.keys.map((e) => String(e)) : String(this.keys || "").split(/\+(?=.)/).map((e) => e.trim()).filter(Boolean);
    },
    resolvedKeys() {
      return this.keyList.map((e) => {
        const t = e.toLowerCase();
        return Lt[t] ? Lt[t][this.isApple ? 0 : 1] : zt[t] ? zt[t] : e.length === 1 ? e.toUpperCase() : e;
      });
    },
    keyClass() {
      return ["ui-kbd", `ui-kbd--${this.size}`, this.size === "sm" ? "ui-text-2xs" : ""];
    }
  },
  mounted() {
    var t;
    const e = ((t = navigator.userAgentData) == null ? void 0 : t.platform) || navigator.platform || navigator.userAgent || "";
    this.isApple = /mac|iphone|ipad|ipod/i.test(e);
  }
}, qu = {
  key: 1,
  class: "ui-kbd-group"
};
function ju(e, t, i, n, s, r) {
  return e.$slots.default || r.resolvedKeys.length <= 1 ? (u(), d("kbd", {
    key: 0,
    class: k(r.keyClass)
  }, [
    b(e.$slots, "default", {}, () => [
      E(p(r.resolvedKeys[0]), 1)
    ])
  ], 2)) : (u(), d("kbd", qu, [
    (u(!0), d(S, null, I(r.resolvedKeys, (o, l) => (u(), d("kbd", {
      key: l,
      class: k(r.keyClass)
    }, p(o), 3))), 128))
  ]));
}
const Xu = /* @__PURE__ */ x(Zu, [["render", ju]]), Qu = {
  name: "NumberStepper",
  props: {
    modelValue: {
      type: Number,
      default: null
    },
    min: {
      type: Number,
      default: 0
    },
    max: {
      type: Number,
      default: 1 / 0
    },
    step: {
      type: Number,
      default: 1
    },
    size: {
      type: String,
      default: "sm",
      validator: (e) => U.includes(e)
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    /** Grubun erişilebilir adı (ör. "Kişi sayısı") */
    ariaLabel: {
      type: String,
      default: ""
    },
    decreaseLabel: {
      type: String,
      default: ""
    },
    increaseLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  computed: {
    current() {
      const e = Number(this.modelValue);
      return Number.isFinite(e) ? e : null;
    },
    displayValue() {
      return this.current == null ? "—" : String(this.current);
    },
    atMin() {
      return this.current != null && this.current - this.step < this.min;
    },
    atMax() {
      return this.current != null && this.current + this.step > this.max;
    },
    resolvedDecreaseLabel() {
      return this.decreaseLabel || M(this, "ui.numberStepper.decrease", "Decrease");
    },
    resolvedIncreaseLabel() {
      return this.increaseLabel || M(this, "ui.numberStepper.increase", "Increase");
    }
  },
  methods: {
    bump(e) {
      const t = this.current == null ? this.min : this.current, i = this.current == null ? t : t + e * this.step;
      this.$emit("update:modelValue", Math.min(this.max, Math.max(this.min, i)));
    }
  }
}, Ju = ["aria-label"], ed = {
  class: "ui-number-stepper-value",
  "aria-live": "polite"
};
function td(e, t, i, n, s, r) {
  const o = y("ui-button");
  return u(), d("div", {
    role: "group",
    "aria-label": i.ariaLabel || void 0,
    class: k(["ui-number-stepper", `ui-number-stepper--${i.size}`, i.disabled ? "ui-number-stepper--disabled" : ""])
  }, [
    w(o, {
      type: "button",
      variant: "solid",
      color: "secondary",
      size: i.size,
      cubed: "",
      "prefix-icon": "minus",
      disabled: i.disabled || r.atMin,
      "aria-label": r.resolvedDecreaseLabel,
      onClick: t[0] || (t[0] = (l) => r.bump(-1))
    }, null, 8, ["size", "disabled", "aria-label"]),
    f("output", ed, p(r.displayValue), 1),
    w(o, {
      type: "button",
      variant: "solid",
      color: "secondary",
      size: i.size,
      cubed: "",
      "prefix-icon": "plus",
      disabled: i.disabled || r.atMax,
      "aria-label": r.resolvedIncreaseLabel,
      onClick: t[1] || (t[1] = (l) => r.bump(1))
    }, null, 8, ["size", "disabled", "aria-label"])
  ], 10, Ju);
}
const id = /* @__PURE__ */ x(Qu, [["render", td]]), rd = ["primary", "secondary", "success", "warning", "info", "danger"], nd = {
  name: "TitleMenu",
  props: {
    title: {
      type: String,
      default: ""
    },
    /** `ui-dropdown` öğeleri */
    items: {
      type: Array,
      default: () => []
    },
    /** Başlıktan sonra durum ikonu (ör. `star`); boşsa çizilmez */
    suffixIcon: {
      type: String,
      default: ""
    },
    suffixIconColor: {
      type: String,
      default: "",
      validator: (e) => !e || rd.includes(e)
    },
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["select"]
}, sd = { class: "ui-title-menu" }, ad = ["aria-expanded", "aria-label", "onClick"], ld = { class: "ui-title-menu-text" };
function od(e, t, i, n, s, r) {
  const o = y("ui-icon"), l = y("ui-dropdown");
  return u(), d("span", sd, [
    w(l, {
      items: i.items,
      placement: "bottom-start",
      onSelect: t[0] || (t[0] = (a) => e.$emit("select", a))
    }, {
      trigger: _(({ toggle: a, open: c, triggerAttrs: h }) => [
        f("button", P({
          type: "button",
          class: "ui-title-menu-trigger"
        }, h, {
          "aria-expanded": c ? "true" : "false",
          "aria-label": i.ariaLabel || void 0,
          onClick: a
        }), [
          f("span", ld, [
            b(e.$slots, "default", {}, () => [
              E(p(i.title), 1)
            ])
          ]),
          i.suffixIcon ? (u(), v(o, {
            key: 0,
            name: i.suffixIcon,
            type: "solid",
            size: "sm",
            class: k(["ui-title-menu-suffix", i.suffixIconColor ? `ui-title-menu-suffix--${i.suffixIconColor}` : ""]),
            "aria-hidden": "true"
          }, null, 8, ["name", "class"])) : m("", !0),
          w(o, {
            name: "chevron-down",
            size: "xs",
            class: "ui-title-menu-chevron",
            "aria-hidden": "true"
          })
        ], 16, ad)
      ]),
      _: 3
    }, 8, ["items"])
  ]);
}
const ud = /* @__PURE__ */ x(nd, [["render", od]]), dd = ["sm", "md", "lg", "full"], Mt = {
  sm: "w-52 max-w-full",
  md: "w-56 max-w-full",
  lg: "w-64 max-w-full",
  full: "w-full max-w-full"
}, cd = {
  name: "Menu",
  inheritAttrs: !1,
  provide() {
    return { uiMenu: this };
  },
  props: {
    /**
     * `full` (varsayılan): kapsayıcıyı (kart, sidebar) doldurur.
     * `sm` / `md` / `lg`: sabit genişlik — yüzen panel vb.
     */
    width: {
      type: String,
      default: "full",
      validator: (e) => dd.includes(e)
    },
    /**
     * İkon rayı: etiketler ve grup başlıkları gizlenir (ekran okuyucuda kalır), öğeler kare ikon
     * düğmesi olur ve etiket ipucu olarak gösterilir. Genişlik içeriğe iner (`width` yok sayılır).
     */
    collapsed: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:collapsed"],
  computed: {
    rootClass() {
      return z(
        "ui-menu",
        this.collapsed ? "ui-menu--collapsed" : Mt[this.width] || Mt.full,
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  },
  methods: {
    /** `header` / `footer` slot'undaki aç-kapa düğmesi için: `v-model:collapsed` ile çalışır. */
    toggleCollapsed() {
      this.$emit("update:collapsed", !this.collapsed);
    }
  }
}, hd = ["data-collapsed"], fd = {
  key: 0,
  class: "ui-menu-header"
}, md = { class: "ui-menu-body" }, pd = {
  key: 1,
  class: "ui-menu-footer"
};
function gd(e, t, i, n, s, r) {
  return u(), d("nav", P({
    class: r.rootClass,
    "data-collapsed": i.collapsed ? "true" : void 0
  }, r.passthroughAttrs), [
    e.$slots.header ? (u(), d("div", fd, [
      b(e.$slots, "header", {
        collapsed: i.collapsed,
        toggle: r.toggleCollapsed
      })
    ])) : m("", !0),
    f("div", md, [
      b(e.$slots, "default")
    ]),
    e.$slots.footer ? (u(), d("div", pd, [
      b(e.$slots, "footer", {
        collapsed: i.collapsed,
        toggle: r.toggleCollapsed
      })
    ])) : m("", !0)
  ], 16, hd);
}
const bd = /* @__PURE__ */ x(cd, [["render", gd]]), yd = Y("ui-menubar"), vd = {
  name: "Menubar",
  components: { MenuList: Qt, Popover: $e },
  props: {
    /** `[{ label, items, disabled }]` — `items` `ui-dropdown` ile aynı şemadadır. */
    menus: {
      type: Array,
      default: () => []
    },
    size: {
      type: String,
      default: "sm",
      validator: (e) => U.includes(e)
    },
    /** `role="menubar"` için erişilebilir ad; metin i18n'den gelir. */
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["select"],
  data() {
    return {
      uid: yd(),
      /** Açık menünün dizini; -1 = hepsi kapalı. */
      openIndex: -1,
      /** Son odaklanan başlık — Tab ile çubuğa dönünce buradan devam edilir. */
      focusedIndex: 0,
      submenuOpen: !1
    };
  },
  computed: {
    rovingIndex() {
      const e = (t) => this.menus[t] && !this.menus[t].disabled;
      return e(this.openIndex) ? this.openIndex : e(this.focusedIndex) ? this.focusedIndex : this.menus.findIndex((t) => t && !t.disabled);
    }
  },
  methods: {
    triggerId(e) {
      return `${this.uid}-trigger-${e}`;
    },
    menuId(e) {
      return `${this.uid}-menu-${e}`;
    },
    triggerEl(e) {
      var t, i;
      return ((i = (t = this.$el) == null ? void 0 : t.querySelector) == null ? void 0 : i.call(t, `[data-menubar-index="${e}"]`)) || null;
    },
    /** `from` dizininden `step` yönünde ilk kullanılabilir başlık (döngülü). */
    stepIndex(e, t) {
      const i = this.menus.length;
      for (let n = 1; n <= i; n += 1) {
        const s = ((e + t * n) % i + i) % i;
        if (this.menus[s] && !this.menus[s].disabled) return s;
      }
      return -1;
    },
    /** @param {'first' | 'last' | null} focus Açılınca odaklanacak öğe; `null` odak başlıkta kalır. */
    openMenu(e, t = "first") {
      var i;
      e < 0 || (i = this.menus[e]) != null && i.disabled || (this.submenuOpen = !1, this.openIndex = e, this.focusedIndex = e, t && this.$nextTick(() => requestAnimationFrame(() => {
        const n = this.activeList();
        n && n.focusItem(t === "last" ? -1 : 0);
      })));
    },
    activeList() {
      const e = this.$refs.lists;
      return (e ? Array.isArray(e) ? e : [e] : []).find((i) => i.menuId === this.menuId(this.openIndex)) || null;
    },
    closeMenu(e) {
      var s, r;
      const t = this.openIndex;
      if (t < 0) return;
      const i = document.activeElement, n = !i || i === document.body || ((s = this.activeList()) == null ? void 0 : s.containsFocus());
      this.openIndex = -1, this.submenuOpen = !1, (e || n) && ((r = this.triggerEl(t)) == null || r.focus({ preventScroll: !0 }));
    },
    toggle(e) {
      this.openIndex === e ? this.closeMenu(!0) : this.openMenu(e);
    },
    onOpenChange(e, t) {
      !t && this.openIndex === e && this.closeMenu(!1);
    },
    onTriggerEnter(e, t) {
      t.pointerType !== "touch" && this.openIndex >= 0 && this.openIndex !== e && this.openMenu(e);
    },
    /** Açık menü içinden yatay ok: komşu menü açılır. */
    onNavigate(e, t) {
      if (this.openIndex !== e) return;
      const i = this.stepIndex(e, t === "next" ? 1 : -1);
      i >= 0 && i !== e && this.openMenu(i);
    },
    onBarKeydown(e) {
      var r, o;
      const t = Number(((o = (r = e.target) == null ? void 0 : r.dataset) == null ? void 0 : o.menubarIndex) ?? -1);
      if (t < 0) return;
      const i = nt(e.key, this.$el), n = (l) => {
        var a;
        l < 0 || (this.openIndex >= 0 ? this.openMenu(l) : (a = this.triggerEl(l)) == null || a.focus());
      }, s = {
        ArrowRight: () => n(this.stepIndex(t, 1)),
        ArrowLeft: () => n(this.stepIndex(t, -1)),
        Home: () => n(this.stepIndex(-1, 1)),
        End: () => n(this.stepIndex(this.menus.length, -1)),
        ArrowDown: () => this.openMenu(t, "first"),
        ArrowUp: () => this.openMenu(t, "last")
      };
      if (s[i]) {
        e.preventDefault(), s[i]();
        return;
      }
      if (Hi(e)) {
        this.typeahead || (this.typeahead = Ui());
        const l = this.menus.map((c, h) => h).filter((c) => {
          var h;
          return !((h = this.menus[c]) != null && h.disabled);
        }), a = this.typeahead(e.key, l.map((c) => this.menus[c].label || ""), l.indexOf(t));
        a >= 0 && (e.preventDefault(), n(l[a]));
      }
    },
    onSelect(e, t) {
      t ? this.$emit("select", e, t) : this.$emit("select", e);
    }
  }
}, _d = ["aria-label"];
function kd(e, t, i, n, s, r) {
  const o = y("ui-button"), l = y("MenuList"), a = y("Popover");
  return u(), d("div", {
    class: "ui-menubar",
    role: "menubar",
    "aria-label": i.ariaLabel || void 0,
    onKeydown: t[1] || (t[1] = (...c) => r.onBarKeydown && r.onBarKeydown(...c))
  }, [
    (u(!0), d(S, null, I(i.menus, (c, h) => (u(), v(a, {
      key: h,
      open: s.openIndex === h,
      placement: "bottom-start",
      "mobile-centered": !1,
      "close-on-escape": !s.submenuOpen,
      "onUpdate:open": (g) => r.onOpenChange(h, g)
    }, {
      trigger: _(() => [
        w(o, {
          id: r.triggerId(h),
          class: "ui-menubar-trigger",
          variant: "ghost",
          color: "secondary",
          size: i.size,
          role: "menuitem",
          "aria-haspopup": "menu",
          "aria-expanded": s.openIndex === h ? "true" : "false",
          "aria-controls": s.openIndex === h ? r.menuId(h) : void 0,
          tabindex: h === r.rovingIndex ? 0 : -1,
          "data-menubar-index": h,
          disabled: c.disabled,
          onClick: (g) => r.toggle(h),
          onPointerenter: (g) => r.onTriggerEnter(h, g),
          onFocus: (g) => s.focusedIndex = h
        }, {
          default: _(() => [
            E(p(c.label), 1)
          ]),
          _: 2
        }, 1032, ["id", "size", "aria-expanded", "aria-controls", "tabindex", "data-menubar-index", "disabled", "onClick", "onPointerenter", "onFocus"])
      ]),
      content: _(({ close: g }) => [
        w(l, {
          ref_for: !0,
          ref: "lists",
          items: c.items || [],
          "menu-id": r.menuId(h),
          "aria-labelledby": r.triggerId(h),
          aligned: "",
          onSelect: r.onSelect,
          onClose: (C) => g(),
          onNavigate: (C) => r.onNavigate(h, C),
          onToggleSubmenu: t[0] || (t[0] = (C) => s.submenuOpen = C)
        }, ue({ _: 2 }, [
          e.$slots.menu ? {
            name: "menu",
            fn: _(() => [
              b(e.$slots, "menu", {
                menu: c,
                index: h,
                close: g
              })
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["items", "menu-id", "aria-labelledby", "onSelect", "onClose", "onNavigate"])
      ]),
      _: 2
    }, 1032, ["open", "close-on-escape", "onUpdate:open"]))), 128))
  ], 40, _d);
}
const xd = /* @__PURE__ */ x(vd, [["render", kd]]), wd = {
  name: "MenuGroup",
  inheritAttrs: !1,
  props: {
    label: {
      type: String,
      default: ""
    }
  },
  computed: {
    groupClass() {
      return z("ui-menu-group", this.$attrs.class);
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  }
}, Sd = {
  key: 0,
  class: "ui-menu-group-label"
}, Cd = { class: "ui-menu-group-items" };
function Td(e, t, i, n, s, r) {
  return u(), d("div", P({ class: r.groupClass }, r.passthroughAttrs), [
    i.label ? (u(), d("p", Sd, p(i.label), 1)) : m("", !0),
    f("div", Cd, [
      b(e.$slots, "default")
    ])
  ], 16);
}
const Id = /* @__PURE__ */ x(wd, [["render", Td]]), Ld = "circle";
function Li(e) {
  return Array.isArray(e) ? e.map((t) => t == null || typeof t != "object" || t.type === mi ? "" : t.type === pi ? String(t.children ?? "") : t.type === S || typeof t.type == "string" ? Li(t.children) : "").join("") : typeof e == "string" ? e : "";
}
const zd = {
  name: "MenuItem",
  components: { "ui-menu-item-tooltip": ri },
  inheritAttrs: !1,
  inject: {
    uiMenu: { default: null }
  },
  props: {
    /** `vue-router` hedefi; verildiğinde menü öğesi bağlantı olarak davranır. */
    to: {
      type: [String, Object],
      default: null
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
    loading: {
      type: Boolean,
      default: !1
    },
    active: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["click"],
  data() {
    return {
      /** Ray ipucu satır sonu tarafında açılır; yön mount sonrası okunur. */
      rtl: !1
    };
  },
  computed: {
    /**
     * Üst `ui-menu` ikon rayı modunda mı (`collapsed`). Menü dışında her zaman `false`.
     * Rayda etiket görsel olarak gizlenir ve `ui-tooltip` ile satır sonu tarafında gösterilir.
     */
    rail() {
      var e;
      return !!((e = this.uiMenu) != null && e.collapsed);
    },
    railFallbackIcon() {
      return Ld;
    },
    railPlacement() {
      return this.rtl ? "left" : "right";
    },
    itemClass() {
      return z(
        "ui-menu-item",
        this.active && "ui-menu-item--active",
        this.$attrs.class
      );
    },
    forwardedAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  },
  watch: {
    rail(e) {
      e && this.$nextTick(() => this.readDirection());
    }
  },
  mounted() {
    this.rail && this.readDirection();
  },
  methods: {
    /**
     * Ray etiketi (ipucu + `aria-label`): tüketici `aria-label` verdiyse o, yoksa slot metni.
     * Boşsa ipucu slot içeriğini gösterir. Slot reaktif izlenmediği için computed değil, her çizimde okunur.
     */
    railLabel() {
      const e = this.$attrs["aria-label"];
      if (e) return String(e);
      const t = this.$slots.default;
      return t ? Li(t()).replace(/\s+/g, " ").trim() : "";
    },
    readDirection() {
      const e = this.$el;
      e && e.nodeType === 1 && (this.rtl = getComputedStyle(e).direction === "rtl");
    },
    onClick(e) {
      this.disabled || this.loading || this.$emit("click", e);
    }
  }
};
function Md(e, t, i, n, s, r) {
  const o = y("ui-button"), l = y("ui-menu-item-tooltip");
  return r.rail ? (u(), v(l, {
    key: 0,
    label: r.railLabel(),
    placement: r.railPlacement
  }, ue({
    default: _(() => [
      w(o, P({
        type: "button",
        variant: "ghost",
        color: "secondary",
        to: i.to,
        "prefix-icon": i.prefixIcon || r.railFallbackIcon,
        disabled: i.disabled,
        loading: i.loading,
        class: r.itemClass,
        "aria-current": i.active ? "page" : void 0,
        "aria-label": r.railLabel() || void 0
      }, r.forwardedAttrs, { onClick: r.onClick }), {
        default: _(() => [
          b(e.$slots, "default")
        ]),
        _: 3
      }, 16, ["to", "prefix-icon", "disabled", "loading", "class", "aria-current", "aria-label", "onClick"])
    ]),
    _: 2
  }, [
    r.railLabel() ? void 0 : {
      name: "content",
      fn: _(() => [
        b(e.$slots, "default")
      ]),
      key: "0"
    }
  ]), 1032, ["label", "placement"])) : (u(), v(o, P({
    key: 1,
    type: "button",
    variant: "ghost",
    color: "secondary",
    block: "",
    "text-align": "left",
    to: i.to,
    "prefix-icon": i.prefixIcon,
    "suffix-icon": i.suffixIcon,
    disabled: i.disabled,
    loading: i.loading,
    class: r.itemClass,
    "aria-current": i.active ? "page" : void 0
  }, r.forwardedAttrs, { onClick: r.onClick }), {
    default: _(() => [
      b(e.$slots, "default")
    ]),
    _: 3
  }, 16, ["to", "prefix-icon", "suffix-icon", "disabled", "loading", "class", "aria-current", "onClick"]));
}
const Ad = /* @__PURE__ */ x(zd, [["render", Md]]), Pd = {
  name: "MenuNav",
  inheritAttrs: !1,
  props: {
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  computed: {
    navClass() {
      return z("ui-menu-nav", this.$attrs.class);
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  }
}, Ed = ["aria-label"];
function Od(e, t, i, n, s, r) {
  return u(), d("div", P({
    class: r.navClass,
    role: "navigation",
    "aria-label": i.ariaLabel || void 0
  }, r.passthroughAttrs), [
    b(e.$slots, "default")
  ], 16, Ed);
}
const Dd = /* @__PURE__ */ x(Pd, [["render", Od]]), Rd = [...U];
function ye(e, t) {
  const i = [];
  for (let n = e; n <= t; n += 1) i.push(n);
  return i;
}
const Vd = {
  name: "Pagination",
  components: { Button: ni },
  props: {
    /** Bulunulan sayfa (1 tabanlı). */
    modelValue: {
      type: Number,
      default: 1
    },
    /** Toplam kayıt sayısı; `pageSize` ile sayfa sayısına çevrilir. */
    total: {
      type: Number,
      default: 0
    },
    pageSize: {
      type: Number,
      default: 10
    },
    /** Sayfa sayısı doğrudan verilir; `total` / `pageSize` yerine geçer. */
    pageCount: {
      type: Number,
      default: null
    },
    /** Bulunulan sayfanın her iki yanında gösterilen sayfa sayısı. */
    siblingCount: {
      type: Number,
      default: 1
    },
    /** İlk ve son sayfa düğmeleri (aradaki boşluk `…`). */
    showEdges: {
      type: Boolean,
      default: !0
    },
    /** Verilmezse tema kontrol boyutu (düğmeler `ui-button` ile aynı yükseklikte). */
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || Rd.includes(e)
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    /** Verilmezse `ui.pagination.ariaLabel`. */
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue", "change"],
  computed: {
    totalPages() {
      if (this.pageCount != null) return Math.max(1, Math.floor(this.pageCount) || 1);
      const e = Math.max(1, Math.floor(this.pageSize) || 1);
      return Math.max(1, Math.ceil(Math.max(0, this.total) / e));
    },
    currentPage() {
      return Math.min(Math.max(1, Math.floor(this.modelValue) || 1), this.totalPages);
    },
    /**
     * Öğe sayısı sayfa değişirken sabit kalır (düğmeler imlecin altından kaymaz):
     * uçlara yakınken pencere diğer yana doğru genişler.
     */
    entries() {
      const e = this.totalPages, t = this.currentPage, i = Math.max(0, Math.floor(this.siblingCount) || 0), n = (g) => ({ key: `page-${g}`, page: g }), s = (g) => ({ key: `ellipsis-${g}`, ellipsis: !0 });
      if (!this.showEdges) {
        const g = Math.min(e, i * 2 + 1), C = Math.min(Math.max(1, t - i), e - g + 1);
        return ye(C, C + g - 1).map(n);
      }
      const r = i * 2 + 5;
      if (e <= r) return ye(1, e).map(n);
      const o = Math.max(t - i, 1), l = Math.min(t + i, e), a = o > 2, c = l < e - 1, h = i * 2 + 3;
      return !a && c ? [...ye(1, h).map(n), s("end"), n(e)] : a && !c ? [n(1), s("start"), ...ye(e - h + 1, e).map(n)] : [n(1), s("start"), ...ye(o, l).map(n), s("end"), n(e)];
    },
    resolvedAriaLabel() {
      return this.ariaLabel || M(this, "ui.pagination.ariaLabel", "Pagination");
    },
    prevLabel() {
      return M(this, "ui.pagination.prev", "Previous page");
    },
    nextLabel() {
      return M(this, "ui.pagination.next", "Next page");
    },
    rootClass() {
      return ["ui-pagination", this.disabled ? "ui-pagination--disabled" : ""];
    }
  },
  methods: {
    /** `ui.pagination.page` = "Sayfa {page}"; `resolveUiText` parametre taşımadığı için burada çözülür. */
    pageLabel(e) {
      if (typeof this.$t == "function") {
        const t = this.$t("ui.pagination.page", { page: e });
        if (t != null && t !== "" && t !== "ui.pagination.page") return t;
      }
      return `Page ${e}`;
    },
    goTo(e) {
      if (this.disabled) return;
      const t = Math.min(Math.max(1, e), this.totalPages);
      if (t === this.currentPage) return;
      const i = this.$el.contains(document.activeElement);
      this.$emit("update:modelValue", t), this.$emit("change", t), i && this.$nextTick(() => {
        var s;
        const n = document.activeElement;
        this.$el.contains(n) && !n.disabled || (s = this.$el.querySelector('[aria-current="page"]')) == null || s.focus();
      });
    }
  }
}, Nd = ["aria-label"], Bd = { class: "ui-pagination-list" }, Fd = { class: "ui-pagination-item" }, $d = ["aria-hidden"], Hd = {
  key: 0,
  class: "ui-pagination-ellipsis"
}, Ud = { class: "ui-pagination-item" };
function Kd(e, t, i, n, s, r) {
  const o = y("Button"), l = y("ui-icon");
  return u(), d("nav", {
    class: k(r.rootClass),
    "aria-label": r.resolvedAriaLabel
  }, [
    f("ul", Bd, [
      f("li", Fd, [
        w(o, {
          class: "ui-pagination-nav ui-icon--dir",
          variant: "ghost",
          color: "secondary",
          cubed: "",
          "prefix-icon": "chevron-left",
          size: i.size,
          disabled: i.disabled || r.currentPage <= 1,
          "aria-label": r.prevLabel,
          onClick: t[0] || (t[0] = (a) => r.goTo(r.currentPage - 1))
        }, null, 8, ["size", "disabled", "aria-label"])
      ]),
      (u(!0), d(S, null, I(r.entries, (a) => (u(), d("li", {
        key: a.key,
        class: "ui-pagination-item",
        "aria-hidden": a.ellipsis ? "true" : void 0
      }, [
        a.ellipsis ? (u(), d("span", Hd, [
          w(l, {
            name: "ellipsis",
            size: "xs"
          })
        ])) : (u(), v(o, {
          key: 1,
          class: "ui-pagination-page",
          variant: a.page === r.currentPage ? "muted" : "ghost",
          color: "secondary",
          size: i.size,
          disabled: i.disabled,
          "aria-label": r.pageLabel(a.page),
          "aria-current": a.page === r.currentPage ? "page" : void 0,
          onClick: (c) => r.goTo(a.page)
        }, {
          default: _(() => [
            E(p(a.page), 1)
          ]),
          _: 2
        }, 1032, ["variant", "size", "disabled", "aria-label", "aria-current", "onClick"]))
      ], 8, $d))), 128)),
      f("li", Ud, [
        w(o, {
          class: "ui-pagination-nav ui-icon--dir",
          variant: "ghost",
          color: "secondary",
          cubed: "",
          "prefix-icon": "chevron-right",
          size: i.size,
          disabled: i.disabled || r.currentPage >= r.totalPages,
          "aria-label": r.nextLabel,
          onClick: t[1] || (t[1] = (a) => r.goTo(r.currentPage + 1))
        }, null, 8, ["size", "disabled", "aria-label"])
      ])
    ])
  ], 10, Nd);
}
const Yd = /* @__PURE__ */ x(Vd, [["render", Kd]]);
function Wd(e) {
  const t = String(e ?? "");
  if (!t)
    return { score: 0, percent: 0, label: "empty" };
  let i = 0;
  t.length >= 8 && (i += 1), t.length >= 12 && (i += 1), /[a-z]/.test(t) && /[A-Z]/.test(t) ? i += 1 : /[a-zA-Z]/.test(t) && (i += 0.5), /\d/.test(t) && (i += 1), /[^a-zA-Z0-9]/.test(t) && (i += 1);
  const n = Math.min(4, Math.round(i)), s = ["weak", "fair", "good", "strong"], r = n <= 0 ? "weak" : s[Math.min(n - 1, 3)];
  return {
    score: n,
    percent: n / 4 * 100,
    label: r
  };
}
const Gd = Y("ui-password"), Zd = U, qd = {
  name: "Password",
  inheritAttrs: !1,
  props: {
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || Zd.includes(e)
    },
    modelValue: {
      type: String,
      default: ""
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
      default: "new-password"
    },
    maxlength: {
      type: [Number, String],
      default: void 0
    },
    /** Güç çubuğu ve etiket */
    showStrength: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["update:modelValue", "focus", "blur"],
  data() {
    const e = Gd(), t = e.slice(12);
    return {
      fallbackId: e,
      fallbackStrengthId: `ui-password-strength-${t}`,
      visible: !1
    };
  },
  computed: {
    innerValue: {
      get() {
        return this.modelValue;
      },
      set(e) {
        this.$emit("update:modelValue", e);
      }
    },
    resolvedId() {
      return this.id != null && this.id !== "" ? this.id : this.fallbackId;
    },
    strength() {
      return Wd(this.modelValue);
    },
    strengthVariant() {
      const e = this.strength.label;
      return e === "empty" ? "default" : e;
    },
    hasPasswordValue() {
      return String(this.modelValue ?? "").length > 0;
    },
    showStrengthMeter() {
      return this.showStrength && this.hasPasswordValue;
    },
    strengthDescribedby() {
      if (!this.showStrengthMeter)
        return this.$attrs["aria-describedby"] || void 0;
      const e = this.$attrs["aria-describedby"];
      return e ? `${e} ${this.fallbackStrengthId}` : this.fallbackStrengthId;
    },
    strengthText() {
      const e = this.strength.label;
      return typeof this.$t == "function" ? this.$t(`ui.password.strength.${e}`) : { weak: "Weak", fair: "Fair", good: "Good", strong: "Strong" }[e] || e;
    },
    toggleAriaLabel() {
      return typeof this.$t == "function" ? this.visible ? this.$t("ui.password.hide") : this.$t("ui.password.show") : this.visible ? "Hide password" : "Show password";
    },
    passthroughAttrs() {
      const e = /* @__PURE__ */ new Set(["class", "style", "id", "aria-describedby"]), t = {};
      for (const [i, n] of Object.entries(this.$attrs))
        e.has(i) || (t[i] = n);
      return t;
    }
  }
}, jd = ["aria-label", "aria-pressed", "disabled"], Xd = ["id", "aria-live"];
function Qd(e, t, i, n, s, r) {
  const o = y("ui-icon"), l = y("ui-input"), a = y("ui-progress");
  return u(), d("div", {
    class: k(["ui-password", [e.$attrs.class]])
  }, [
    w(l, P({
      id: r.resolvedId,
      modelValue: r.innerValue,
      "onUpdate:modelValue": t[1] || (t[1] = (c) => r.innerValue = c),
      type: s.visible ? "text" : "password",
      size: i.size,
      disabled: i.disabled,
      readonly: i.readonly,
      placeholder: i.placeholder,
      name: i.name,
      autocomplete: i.autocomplete,
      maxlength: i.maxlength,
      "aria-describedby": r.strengthDescribedby
    }, r.passthroughAttrs, {
      onFocus: t[2] || (t[2] = (c) => e.$emit("focus", c)),
      onBlur: t[3] || (t[3] = (c) => e.$emit("blur", c))
    }), {
      append: _(() => [
        f("button", {
          type: "button",
          class: "ui-password-toggle",
          "aria-label": r.toggleAriaLabel,
          "aria-pressed": s.visible ? "true" : "false",
          disabled: i.disabled,
          onClick: t[0] || (t[0] = (c) => s.visible = !s.visible)
        }, [
          w(o, {
            name: s.visible ? "eye-slash" : "eye",
            size: "xs"
          }, null, 8, ["name"])
        ], 8, jd)
      ]),
      _: 1
    }, 16, ["id", "modelValue", "type", "size", "disabled", "readonly", "placeholder", "name", "autocomplete", "maxlength", "aria-describedby"]),
    r.showStrengthMeter ? (u(), d("div", {
      key: 0,
      id: s.fallbackStrengthId,
      class: "ui-password-strength",
      role: "status",
      "aria-live": r.innerValue ? "polite" : "off"
    }, [
      w(a, {
        type: "bar",
        size: "md",
        value: r.strength.percent,
        variant: r.strengthVariant,
        "aria-valuetext": r.strengthText
      }, null, 8, ["value", "variant", "aria-valuetext"]),
      r.strength.label !== "empty" ? (u(), d("span", {
        key: 0,
        class: k(["ui-password-strength-label", `ui-password-strength-label--${r.strength.label}`])
      }, p(r.strengthText), 3)) : m("", !0)
    ], 8, Xd)) : m("", !0)
  ], 2);
}
const Jd = /* @__PURE__ */ x(qd, [["render", Qd]]), ec = ["image", "video", "audio", "pdf", "file"], tc = {
  image: ["jpg", "jpeg", "png", "gif", "webp", "avif", "svg", "bmp", "heic", "heif"],
  video: ["mp4", "webm", "mov", "m4v", "ogv"],
  audio: ["mp3", "wav", "ogg", "oga", "m4a", "aac", "flac"],
  pdf: ["pdf"]
};
function At(e) {
  const t = String(e || "").split(/[?#]/)[0], i = t.lastIndexOf("."), n = t.lastIndexOf("/");
  return i > n ? t.slice(i + 1).toLowerCase() : "";
}
function zi(e, t = "") {
  var l, a;
  const i = String((e == null ? void 0 : e.type) || "").toLowerCase();
  if (ec.includes(i)) return i;
  const n = String((e == null ? void 0 : e.mimeType) ?? (e == null ? void 0 : e.mime_type) ?? "").toLowerCase();
  if (n.startsWith("image/")) return "image";
  if (n.startsWith("video/")) return "video";
  if (n.startsWith("audio/")) return "audio";
  if (n === "application/pdf") return "pdf";
  if (n) return "file";
  const s = String(t || (e == null ? void 0 : e.src) || (e == null ? void 0 : e.url) || ""), r = (a = (l = s.match(/^data:([^;,]+)/)) == null ? void 0 : l[1]) == null ? void 0 : a.toLowerCase();
  if (r) return zi({ mimeType: r });
  const o = At(e == null ? void 0 : e.name) || At(s);
  for (const [c, h] of Object.entries(tc))
    if (h.includes(o)) return c;
  return o ? "file" : "image";
}
const Pt = {
  image: "image",
  video: "film",
  audio: "waveform-lines",
  pdf: "file-pdf",
  file: "file"
}, Et = 0.18, Ot = 0.45, ic = 110, rc = 0.6, nc = 6, Dt = 280, sc = 32, Rt = 2.5, ac = 16;
function re(e, t, i) {
  return Math.min(i, Math.max(t, e));
}
const lc = {
  name: "MediaViewer",
  mixins: [si],
  props: {
    /** Görünürlük (`v-model:open`). */
    open: {
      type: Boolean,
      default: !1
    },
    /** Gösterilecek öğeler; sıra gezinme sırasıdır. */
    items: {
      type: Array,
      default: () => []
    },
    /** Açık öğenin sırası (`v-model:index`). */
    index: {
      type: Number,
      default: 0
    },
    /** Birden fazla öğede alt küçük resim şeridi. */
    showThumbnails: {
      type: Boolean,
      default: !0
    },
    /** Görsel yakınlaştırma üst sınırı (1 = kapalı). */
    maxZoom: {
      type: Number,
      default: 4,
      validator: (e) => e >= 1
    },
    /** Erişilebilir ad; boşsa "Medya görüntüleyici". */
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["update:open", "update:index", "after-leave"],
  data() {
    return {
      currentIndex: 0,
      chromeVisible: !0,
      scale: 1,
      tx: 0,
      ty: 0,
      dragX: 0,
      dragY: 0,
      dragging: !1,
      animatingZoom: !1,
      failed: {},
      zIndex: null,
      darkVars: {}
    };
  },
  computed: {
    normalizedItems() {
      return (this.items || []).map((e, t) => {
        const i = String((e == null ? void 0 : e.src) ?? (e == null ? void 0 : e.url) ?? "").trim();
        if (!i) return null;
        const n = zi(e, i), s = String((e == null ? void 0 : e.name) ?? (e == null ? void 0 : e.title) ?? "");
        return {
          raw: e,
          key: String((e == null ? void 0 : e.key) ?? (e == null ? void 0 : e.id) ?? `${t}:${i}`),
          src: i,
          kind: n,
          name: s,
          alt: String((e == null ? void 0 : e.alt) || s || this.$t("ui.photo.fallbackAlt")),
          description: String((e == null ? void 0 : e.description) ?? ""),
          thumbnail: String((e == null ? void 0 : e.thumbnail) ?? (e == null ? void 0 : e.thumb) ?? (n === "image" ? i : "")),
          poster: String((e == null ? void 0 : e.poster) ?? "")
        };
      }).filter(Boolean);
    },
    activeItem() {
      return this.normalizedItems[this.currentIndex] || this.normalizedItems[0] || {};
    },
    /** Yalnız açık öğe ve iki komşusu çizilir (büyük galeride bellek / ağ). */
    renderedSlides() {
      const e = [];
      for (let t = this.currentIndex - 1; t <= this.currentIndex + 1; t += 1) {
        const i = this.normalizedItems[t];
        i && e.push({ index: t, item: i });
      }
      return e;
    },
    hasPrev() {
      return this.currentIndex > 0;
    },
    hasNext() {
      return this.currentIndex < this.normalizedItems.length - 1;
    },
    isZoomed() {
      return this.scale > 1.01;
    },
    canZoom() {
      return this.maxZoom > 1 && this.activeItem.kind === "image" && !this.failed[this.activeItem.key];
    },
    subtitle() {
      const e = [];
      return this.normalizedItems.length > 1 && e.push(this.counterText(this.currentIndex)), this.activeItem.description && e.push(this.activeItem.description), e.join(" · ");
    },
    zoomStyle() {
      return {
        transform: `translate3d(${this.tx}px, ${this.ty}px, 0) scale(${this.scale})`,
        transition: this.animatingZoom ? void 0 : "none"
      };
    },
    rootStyle() {
      const e = re(Math.abs(this.dragY) / 400, 0, 0.7);
      return {
        ...this.darkVars,
        zIndex: this.zIndex == null ? void 0 : String(this.zIndex),
        "--ui-media-viewer-backdrop-opacity": String(1 - e)
      };
    },
    ariaLabelText() {
      return this.ariaLabel || this.$t("ui.mediaViewer.aria");
    },
    closeLabel() {
      return this.$t("ui.dialog.close");
    },
    prevLabel() {
      return this.$t("ui.mediaViewer.prev");
    },
    nextLabel() {
      return this.$t("ui.mediaViewer.next");
    },
    zoomInLabel() {
      return this.$t("ui.mediaViewer.zoomIn");
    },
    zoomOutLabel() {
      return this.$t("ui.mediaViewer.zoomOut");
    },
    thumbnailsLabel() {
      return this.$t("ui.mediaViewer.thumbnails");
    },
    noPreviewLabel() {
      return this.$t("ui.mediaViewer.noPreview");
    }
  },
  watch: {
    open: {
      immediate: !0,
      handler(e) {
        e ? this.onOpen() : this.onClose();
      }
    },
    index(e) {
      this.open && e !== this.currentIndex && this.goTo(e, { emit: !1 });
    },
    normalizedItems(e) {
      if (!e.length) {
        this.open && this.close();
        return;
      }
      this.currentIndex > e.length - 1 && this.goTo(e.length - 1);
    },
    currentIndex() {
      this.$nextTick(() => this.scrollThumbIntoView());
    }
  },
  created() {
    this.pointers = /* @__PURE__ */ new Map(), this.imageRefs = /* @__PURE__ */ new Map(), this.gesture = null, this.lastTap = null, this.singleTapTimer = null, this.returnFocus = null, this.previousOverflow = null;
  },
  beforeUnmount() {
    this.onClose();
  },
  methods: {
    counterText(e) {
      return this.$t("ui.mediaViewer.counter", { current: e + 1, total: this.normalizedItems.length });
    },
    kindIcon(e) {
      return Pt[e] || Pt.file;
    },
    setImageRef(e, t) {
      t ? this.imageRefs.set(e, t) : this.imageRefs.delete(e);
    },
    markFailed(e) {
      this.failed = { ...this.failed, [e]: !0 };
    },
    onOpen() {
      typeof document > "u" || this.zIndex != null || (this.currentIndex = re(this.index, 0, Math.max(0, this.normalizedItems.length - 1)), this.chromeVisible = !0, this.failed = {}, this.resetZoom(!1), this.dragX = 0, this.dragY = 0, this.darkVars = this.resolveDarkVars(), this.returnFocus = Te(), this.zIndex = oi(this, "modal", () => this.close()), this.previousOverflow = document.body.style.overflow, document.body.style.overflow = "hidden", this.$nextTick(() => {
        var e, t;
        (t = (e = this.$refs.root) == null ? void 0 : e.focus) == null || t.call(e, { preventScroll: !0 }), this.scrollThumbIntoView();
      }));
    },
    onClose() {
      var t;
      if (clearTimeout(this.singleTapTimer), (t = this.pointers) == null || t.clear(), this.zIndex == null) return;
      li(this), this.zIndex = null, typeof document < "u" && (document.body.style.overflow = this.previousOverflow || "");
      const e = this.returnFocus;
      this.returnFocus = null, this.$nextTick(() => Ie(e));
    },
    close() {
      this.$emit("update:open", !1);
    },
    /**
     * Görüntüleyici her temada koyudur. `.dark` sınıfı tek başına yetmez: `:root`'ta çözülen türetilmiş
     * token'lar (`--control-bg` …) açık sayfadan açık değerle miras gelir. Etkin temanın (önizleme
     * sağlayıcısı → kök tema → varsayılan) koyu token'ları köke inline yazılır.
     */
    resolveDarkVars() {
      var e, t;
      try {
        const i = typeof this.portalTarget == "string" ? document.querySelector(this.portalTarget) : this.portalTarget, n = (t = (e = i == null ? void 0 : i.closest) == null ? void 0 : e.call(i, "[data-ui-theme]")) == null ? void 0 : t.getAttribute("data-ui-theme"), s = n && Se(n) || Ki() || Se(Yi);
        return s ? Re(s, "dark") : {};
      } catch {
        return {};
      }
    },
    goTo(e, { emit: t = !0 } = {}) {
      const i = re(e, 0, Math.max(0, this.normalizedItems.length - 1));
      i !== this.currentIndex && (this.currentIndex = i, this.resetZoom(!1), t && this.$emit("update:index", i));
    },
    goPrev() {
      this.hasPrev && this.goTo(this.currentIndex - 1);
    },
    goNext() {
      this.hasNext && this.goTo(this.currentIndex + 1);
    },
    scrollThumbIntoView() {
      var i;
      const e = this.$refs.thumbs, t = (i = e == null ? void 0 : e.querySelector) == null ? void 0 : i.call(e, `[data-index="${this.currentIndex}"]`);
      !t || typeof t.scrollIntoView != "function" || t.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    },
    slideStyle(e) {
      const t = e - this.currentIndex, i = t === 0 ? this.dragY : 0, n = t === 0 && this.dragY ? 1 - re(Math.abs(this.dragY) / 1600, 0, 0.15) : 1;
      return {
        transform: `translate3d(calc(${t * 100}% + ${t * ac + this.dragX}px), ${i}px, 0) scale(${n})`
      };
    },
    /* ---------- Yakınlaştırma ---------- */
    stageRect() {
      var e, t;
      return ((t = (e = this.$refs.stage) == null ? void 0 : e.getBoundingClientRect) == null ? void 0 : t.call(e)) || { left: 0, top: 0, width: 0, height: 0 };
    },
    /** İstemci koordinatı → sahne merkezine göre nokta. */
    toStagePoint(e, t) {
      const i = this.stageRect();
      return { x: e - i.left - i.width / 2, y: t - i.top - i.height / 2 };
    },
    /** Yakınken görselin sahne dışına taşabileceği en fazla kayma. */
    panBounds(e = this.scale) {
      const t = this.imageRefs.get(this.currentIndex), i = this.stageRect(), n = (t == null ? void 0 : t.offsetWidth) || i.width, s = (t == null ? void 0 : t.offsetHeight) || i.height;
      return {
        x: Math.max(0, (n * e - i.width) / 2),
        y: Math.max(0, (s * e - i.height) / 2)
      };
    },
    clampPan() {
      const e = this.panBounds();
      this.tx = re(this.tx, -e.x, e.x), this.ty = re(this.ty, -e.y, e.y);
    },
    /** `point` (sahne merkezine göre) yerinde kalacak biçimde ölçeği değiştirir. */
    zoomAround(e, t, i = !1) {
      const n = re(t, 1, this.maxZoom), s = (e.x - this.tx) / this.scale, r = (e.y - this.ty) / this.scale;
      this.animatingZoom = i, this.scale = n, this.tx = e.x - n * s, this.ty = e.y - n * r, n <= 1 && (this.tx = 0, this.ty = 0), this.clampPan();
    },
    resetZoom(e = !0) {
      this.animatingZoom = e, this.scale = 1, this.tx = 0, this.ty = 0;
    },
    toggleZoom() {
      this.canZoom && (this.isZoomed ? this.resetZoom() : this.zoomAround({ x: 0, y: 0 }, Math.min(Rt, this.maxZoom), !0));
    },
    zoomBy(e) {
      this.canZoom && this.zoomAround({ x: 0, y: 0 }, this.scale * e, !0);
    },
    onWheel(e) {
      if (!this.canZoom) return;
      e.preventDefault();
      const t = e.ctrlKey ? 0.01 : 15e-4, i = this.toStagePoint(e.clientX, e.clientY);
      this.zoomAround(i, this.scale * Math.exp(-e.deltaY * t));
    },
    /* ---------- İşaretçi hareketleri ---------- */
    isNativeControl(e) {
      var t;
      return !!((t = e == null ? void 0 : e.closest) != null && t.call(e, "video, audio, iframe, button, a"));
    },
    onPointerDown(e) {
      var t, i;
      if (!(e.pointerType === "mouse" && e.button !== 0) && !this.isNativeControl(e.target)) {
        if ((i = (t = this.$refs.stage) == null ? void 0 : t.setPointerCapture) == null || i.call(t, e.pointerId), this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }), this.pointers.size === 1)
          this.start = {
            x: e.clientX,
            y: e.clientY,
            t: performance.now(),
            tx: this.tx,
            ty: this.ty,
            type: e.pointerType,
            target: e.target
          }, this.moved = !1, this.gesture = null;
        else if (this.pointers.size === 2 && this.canZoom) {
          const [n, s] = [...this.pointers.values()];
          this.pinch = {
            distance: Math.hypot(n.x - s.x, n.y - s.y) || 1,
            mid: this.toStagePoint((n.x + s.x) / 2, (n.y + s.y) / 2),
            scale: this.scale,
            tx: this.tx,
            ty: this.ty
          }, this.gesture = "pinch", this.moved = !0, this.dragX = 0, this.dragY = 0, this.dragging = !0, this.animatingZoom = !1;
        }
      }
    },
    onPointerMove(e) {
      if (!this.pointers.has(e.pointerId)) return;
      if (this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }), this.gesture === "pinch") {
        if (this.pointers.size < 2) return;
        const [n, s] = [...this.pointers.values()], r = Math.hypot(n.x - s.x, n.y - s.y) || 1, o = this.toStagePoint((n.x + s.x) / 2, (n.y + s.y) / 2), l = this.pinch, a = re(l.scale * r / l.distance, 0.7, this.maxZoom * 1.15), c = (l.mid.x - l.tx) / l.scale, h = (l.mid.y - l.ty) / l.scale;
        this.scale = a, this.tx = o.x - a * c, this.ty = o.y - a * h;
        return;
      }
      if (this.pointers.size !== 1 || !this.start || this.gesture === "settle") return;
      const t = e.clientX - this.start.x, i = e.clientY - this.start.y;
      if (!(!this.moved && Math.hypot(t, i) < nc)) {
        if (this.moved = !0, this.dragging = !0, this.isZoomed) {
          this.gesture = "pan", this.animatingZoom = !1;
          const n = this.panBounds();
          this.tx = this.rubber(this.start.tx + t, n.x), this.ty = this.rubber(this.start.ty + i, n.y);
          return;
        }
        if (this.gesture || (this.gesture = Math.abs(t) >= Math.abs(i) || this.start.type === "mouse" ? "swipe" : "dismiss"), this.gesture === "swipe") {
          const n = t > 0 && !this.hasPrev || t < 0 && !this.hasNext;
          this.dragX = n ? t * 0.3 : t;
        } else this.gesture === "dismiss" && (this.dragY = i);
      }
    },
    /** Sınır dışına sürüklemede direnç (iOS esnemesi). */
    rubber(e, t) {
      return e > t ? t + (e - t) * 0.3 : e < -t ? -t + (e + t) * 0.3 : e;
    },
    onPointerUp(e) {
      var n, s;
      if (!this.pointers.has(e.pointerId)) return;
      if (this.pointers.delete(e.pointerId), (s = (n = this.$refs.stage) == null ? void 0 : n.releasePointerCapture) == null || s.call(n, e.pointerId), this.gesture === "pinch") {
        if (this.pointers.size > 0) {
          this.gesture = "settle";
          return;
        }
        this.finishZoomGesture();
        return;
      }
      if (this.pointers.size > 0) return;
      const t = this.start;
      if (this.start = null, this.dragging = !1, !t) return;
      const i = Math.max(1, performance.now() - t.t);
      if (this.gesture === "settle" || this.gesture === "pan") {
        this.finishZoomGesture();
        return;
      }
      if (this.gesture === "swipe") {
        const r = this.stageRect().width || 1, o = this.dragX, l = (e.clientX - t.x) / i;
        this.dragX = 0, (o < -r * Et || l < -Ot) && this.hasNext ? this.goNext() : (o > r * Et || l > Ot) && this.hasPrev && this.goPrev(), this.gesture = null;
        return;
      }
      if (this.gesture === "dismiss") {
        const r = this.dragY, o = (e.clientY - t.y) / i;
        if (this.gesture = null, Math.abs(r) > ic || Math.abs(o) > rc) {
          this.close();
          return;
        }
        this.dragY = 0;
        return;
      }
      this.moved || this.onTap(e, t);
    },
    finishZoomGesture() {
      if (this.gesture = null, this.dragging = !1, this.animatingZoom = !0, this.scale <= 1.01) {
        this.resetZoom();
        return;
      }
      this.scale > this.maxZoom && this.zoomAround({ x: 0, y: 0 }, this.maxZoom, !0), this.clampPan();
    },
    onTap(e, t) {
      var r, o;
      const i = performance.now(), n = this.lastTap;
      if (n && i - n.t < Dt && Math.hypot(e.clientX - n.x, e.clientY - n.y) < sc) {
        if (clearTimeout(this.singleTapTimer), this.lastTap = null, !this.canZoom) return;
        this.isZoomed ? this.resetZoom() : this.zoomAround(this.toStagePoint(e.clientX, e.clientY), Math.min(Rt, this.maxZoom), !0);
        return;
      }
      this.lastTap = { t: i, x: e.clientX, y: e.clientY }, clearTimeout(this.singleTapTimer);
      const s = !!((o = (r = t.target) == null ? void 0 : r.closest) != null && o.call(r, ".ui-media-viewer__img"));
      this.singleTapTimer = setTimeout(() => {
        if (this.lastTap = null, t.type === "mouse") {
          !s && !this.isZoomed && this.close();
          return;
        }
        this.chromeVisible = !this.chromeVisible;
      }, Dt);
    },
    /* ---------- Klavye ---------- */
    onKeydown(e) {
      var n;
      if (e.key === "Escape") {
        e.preventDefault(), e.stopPropagation(), this.isZoomed ? this.resetZoom() : this.close();
        return;
      }
      if (ai(e, this.$refs.root)) return;
      const t = String(((n = e.target) == null ? void 0 : n.tagName) || "").toLowerCase();
      if (t === "video" || t === "audio") return;
      const i = nt(e.key, e.currentTarget);
      i === "ArrowLeft" && !this.isZoomed ? (e.preventDefault(), this.goPrev()) : i === "ArrowRight" && !this.isZoomed ? (e.preventDefault(), this.goNext()) : e.key === "+" || e.key === "=" ? (e.preventDefault(), this.zoomBy(1.5)) : e.key === "-" ? (e.preventDefault(), this.zoomBy(1 / 1.5)) : e.key === "0" ? (e.preventDefault(), this.resetZoom()) : e.key === "Home" ? (e.preventDefault(), this.goTo(0)) : e.key === "End" && (e.preventDefault(), this.goTo(this.normalizedItems.length - 1));
    }
  }
}, oc = ["aria-label"], uc = ["aria-hidden"], dc = ["src", "alt", "onError"], cc = ["src", "poster"], hc = ["src", "title"], fc = {
  key: 3,
  class: "ui-media-viewer__file"
}, mc = { class: "ui-media-viewer__file-icon" }, pc = {
  key: 0,
  class: "ui-media-viewer__file-name"
}, gc = ["src"], bc = {
  key: 2,
  class: "ui-media-viewer__file-hint"
}, yc = { class: "ui-media-viewer__bar ui-media-viewer__bar--top" }, vc = { class: "ui-media-viewer__heading" }, _c = {
  key: 0,
  class: "ui-media-viewer__title"
}, kc = {
  key: 1,
  class: "ui-media-viewer__subtitle",
  "aria-live": "polite"
}, xc = { class: "ui-media-viewer__actions" }, wc = ["aria-label"], Sc = ["aria-selected", "aria-label", "data-index", "onClick"], Cc = ["src"];
function Tc(e, t, i, n, s, r) {
  const o = y("ui-icon"), l = y("ui-button");
  return u(), v(He, { to: e.portalTarget }, [
    w(Ue, {
      name: "ui-media-viewer",
      appear: "",
      onAfterLeave: t[6] || (t[6] = (a) => e.$emit("after-leave"))
    }, {
      default: _(() => [
        i.open && r.normalizedItems.length ? (u(), d("div", {
          key: 0,
          ref: "root",
          class: k(["ui-media-viewer dark", {
            "ui-media-viewer--chrome-hidden": !s.chromeVisible,
            "ui-media-viewer--zoomed": r.isZoomed,
            "ui-media-viewer--dragging": s.dragging
          }]),
          style: B(r.rootStyle),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": r.ariaLabelText,
          tabindex: "-1",
          onKeydown: t[5] || (t[5] = (...a) => r.onKeydown && r.onKeydown(...a))
        }, [
          t[7] || (t[7] = f("div", {
            class: "ui-media-viewer__backdrop",
            "aria-hidden": "true"
          }, null, -1)),
          f("div", {
            ref: "stage",
            class: "ui-media-viewer__stage",
            onPointerdown: t[0] || (t[0] = (...a) => r.onPointerDown && r.onPointerDown(...a)),
            onPointermove: t[1] || (t[1] = (...a) => r.onPointerMove && r.onPointerMove(...a)),
            onPointerup: t[2] || (t[2] = (...a) => r.onPointerUp && r.onPointerUp(...a)),
            onPointercancel: t[3] || (t[3] = (...a) => r.onPointerUp && r.onPointerUp(...a)),
            onWheel: t[4] || (t[4] = (...a) => r.onWheel && r.onWheel(...a))
          }, [
            (u(!0), d(S, null, I(r.renderedSlides, (a) => (u(), d("div", {
              key: a.item.key,
              class: "ui-media-viewer__slide",
              style: B(r.slideStyle(a.index)),
              "aria-hidden": a.index === s.currentIndex ? void 0 : "true"
            }, [
              a.item.kind === "image" && !s.failed[a.item.key] ? (u(), d("div", {
                key: 0,
                class: "ui-media-viewer__zoom",
                style: B(a.index === s.currentIndex ? r.zoomStyle : void 0)
              }, [
                f("img", {
                  ref_for: !0,
                  ref: (c) => r.setImageRef(a.index, c),
                  src: a.item.src,
                  alt: a.item.alt,
                  class: "ui-media-viewer__img",
                  draggable: "false",
                  decoding: "async",
                  onError: (c) => r.markFailed(a.item.key)
                }, null, 40, dc)
              ], 4)) : a.item.kind === "video" ? (u(), d("video", {
                key: 1,
                src: a.item.src,
                poster: a.item.poster || void 0,
                class: "ui-media-viewer__video",
                controls: "",
                playsinline: "",
                preload: "metadata"
              }, null, 8, cc)) : a.item.kind === "pdf" ? (u(), d("iframe", {
                key: 2,
                src: a.index === s.currentIndex ? a.item.src : void 0,
                title: a.item.name || a.item.alt,
                class: "ui-media-viewer__frame"
              }, null, 8, hc)) : (u(), d("div", fc, [
                b(e.$slots, "fallback", {
                  item: a.item.raw,
                  index: a.index
                }, () => [
                  f("span", mc, [
                    w(o, {
                      name: a.item.kind === "audio" ? "waveform-lines" : "file",
                      type: "light"
                    }, null, 8, ["name"])
                  ]),
                  a.item.name ? (u(), d("p", pc, p(a.item.name), 1)) : m("", !0),
                  a.item.kind === "audio" ? (u(), d("audio", {
                    key: 1,
                    src: a.item.src,
                    controls: "",
                    preload: "metadata",
                    class: "ui-media-viewer__audio"
                  }, null, 8, gc)) : (u(), d("p", bc, p(r.noPreviewLabel), 1))
                ])
              ]))
            ], 12, uc))), 128)),
            r.hasPrev ? (u(), v(l, {
              key: 0,
              type: "button",
              variant: "solid",
              color: "secondary",
              cubed: "",
              "prefix-icon": "chevron-left",
              class: "ui-media-viewer__nav ui-media-viewer__nav--prev ui-icon--dir",
              "aria-label": r.prevLabel,
              onClick: Z(r.goPrev, ["stop"])
            }, null, 8, ["aria-label", "onClick"])) : m("", !0),
            r.hasNext ? (u(), v(l, {
              key: 1,
              type: "button",
              variant: "solid",
              color: "secondary",
              cubed: "",
              "prefix-icon": "chevron-right",
              class: "ui-media-viewer__nav ui-media-viewer__nav--next ui-icon--dir",
              "aria-label": r.nextLabel,
              onClick: Z(r.goNext, ["stop"])
            }, null, 8, ["aria-label", "onClick"])) : m("", !0)
          ], 544),
          f("div", yc, [
            w(l, {
              ref: "closeButton",
              type: "button",
              variant: "solid",
              color: "secondary",
              cubed: "",
              "prefix-icon": "xmark",
              "aria-label": r.closeLabel,
              onClick: r.close
            }, null, 8, ["aria-label", "onClick"]),
            f("div", vc, [
              r.activeItem.name ? (u(), d("p", _c, p(r.activeItem.name), 1)) : m("", !0),
              r.subtitle ? (u(), d("p", kc, p(r.subtitle), 1)) : m("", !0)
            ]),
            f("div", xc, [
              r.canZoom ? (u(), v(l, {
                key: 0,
                type: "button",
                variant: "solid",
                color: "secondary",
                cubed: "",
                class: "ui-media-viewer__zoom-toggle",
                "prefix-icon": r.isZoomed ? "magnifying-glass-minus" : "magnifying-glass-plus",
                "aria-label": r.isZoomed ? r.zoomOutLabel : r.zoomInLabel,
                onClick: r.toggleZoom
              }, null, 8, ["prefix-icon", "aria-label", "onClick"])) : m("", !0),
              b(e.$slots, "actions", {
                item: r.activeItem.raw,
                index: s.currentIndex
              })
            ])
          ]),
          i.showThumbnails && r.normalizedItems.length > 1 ? (u(), d("div", {
            key: 0,
            ref: "thumbs",
            class: "ui-media-viewer__bar ui-media-viewer__bar--bottom",
            role: "tablist",
            "aria-label": r.thumbnailsLabel
          }, [
            (u(!0), d(S, null, I(r.normalizedItems, (a, c) => (u(), d("button", {
              key: a.key,
              type: "button",
              role: "tab",
              class: k(["ui-media-viewer__thumb", { "ui-media-viewer__thumb--active": c === s.currentIndex }]),
              "aria-selected": c === s.currentIndex ? "true" : "false",
              "aria-label": a.name || r.counterText(c),
              "data-index": c,
              onClick: (h) => r.goTo(c)
            }, [
              a.thumbnail && !s.failed[a.key] ? (u(), d("img", {
                key: 0,
                src: a.thumbnail,
                alt: "",
                loading: "lazy",
                draggable: "false"
              }, null, 8, Cc)) : (u(), v(o, {
                key: 1,
                name: r.kindIcon(a.kind),
                type: "light"
              }, null, 8, ["name"]))
            ], 10, Sc))), 128))
          ], 8, wc)) : m("", !0)
        ], 46, oc)) : m("", !0)
      ]),
      _: 3
    })
  ], 8, ["to"]);
}
const at = /* @__PURE__ */ x(lc, [["render", Tc]]), Ic = ["square", "video", "auto"], Lc = ["fill", "sm", "md", "lg"], Vt = {
  fill: "ui-photo--size-fill",
  sm: "ui-photo--size-sm",
  md: "ui-photo--size-md",
  lg: "ui-photo--size-lg"
}, zc = {
  name: "Photo",
  components: { MediaViewer: at },
  inheritAttrs: !1,
  props: {
    src: {
      type: String,
      default: ""
    },
    alt: {
      type: String,
      default: ""
    },
    favorite: {
      type: Boolean,
      default: !1
    },
    aspect: {
      type: String,
      default: "square",
      validator: (e) => Ic.includes(e)
    },
    size: {
      type: String,
      default: "fill",
      validator: (e) => Lc.includes(e)
    },
    interactive: {
      type: Boolean,
      default: !0
    },
    preview: {
      type: Boolean,
      default: !0
    },
    overflowLabel: {
      type: String,
      default: ""
    },
    galleryIndex: {
      type: Number,
      default: -1
    }
  },
  emits: ["click", "open-preview"],
  data() {
    return {
      imageFailed: !1,
      previewOpen: !1
    };
  },
  computed: {
    rootTag() {
      return this.interactive ? "button" : "div";
    },
    rootClass() {
      return z(
        "ui-photo",
        `ui-photo--aspect-${this.aspect}`,
        Vt[this.size] || Vt.fill,
        this.interactive && this.preview && this.src ? "ui-photo--interactive" : "",
        this.overflowLabel ? "ui-photo--overflow" : "",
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
      if (!this.interactive) return this.passthroughAttrs;
      const e = this.passthroughAttrs["aria-label"] != null && this.passthroughAttrs["aria-label"] !== "" ? this.passthroughAttrs["aria-label"] : this.resolvedAlt;
      return {
        ...this.passthroughAttrs,
        "aria-label": e
      };
    },
    resolvedAlt() {
      return this.alt ? this.alt : this.$t("ui.photo.fallbackAlt");
    },
    galleryList() {
      return this.src ? [{ src: this.src, alt: this.resolvedAlt, type: "image" }] : [];
    },
    previewAriaLabel() {
      return this.$t("ui.photo.previewAria");
    }
  },
  watch: {
    src() {
      this.imageFailed = !1;
    }
  },
  methods: {
    onClick(e) {
      if (this.$emit("click", e), !(!this.interactive || !this.preview || !this.src)) {
        if (this.galleryIndex >= 0) {
          this.$emit("open-preview", this.galleryIndex);
          return;
        }
        this.previewOpen = !0;
      }
    },
    closePreview() {
      this.previewOpen = !1;
    }
  }
}, Mc = ["src", "alt"], Ac = ["aria-hidden"], Pc = {
  key: 2,
  class: "ui-photo__favorite",
  "aria-hidden": "true"
}, Ec = {
  key: 3,
  class: "ui-photo__overflow"
};
function Oc(e, t, i, n, s, r) {
  const o = y("ui-icon"), l = y("MediaViewer");
  return u(), d(S, null, [
    (u(), v(ne(r.rootTag), P({
      type: i.interactive ? "button" : void 0,
      class: r.rootClass
    }, r.rootBind, { onClick: r.onClick }), {
      default: _(() => [
        i.src && !s.imageFailed ? (u(), d("img", {
          key: 0,
          src: i.src,
          alt: r.resolvedAlt,
          class: "ui-photo__img",
          loading: "lazy",
          decoding: "async",
          onError: t[0] || (t[0] = (a) => s.imageFailed = !0)
        }, null, 40, Mc)) : (u(), d("span", {
          key: 1,
          class: "ui-photo__empty",
          "aria-hidden": i.interactive ? "true" : void 0
        }, [
          w(o, {
            name: "image",
            type: "light",
            class: "ui-photo__empty-icon"
          })
        ], 8, Ac)),
        i.favorite ? (u(), d("span", Pc, [
          w(o, {
            name: "star",
            type: "light",
            size: "xs"
          })
        ])) : m("", !0),
        i.overflowLabel ? (u(), d("span", Ec, p(i.overflowLabel), 1)) : m("", !0)
      ]),
      _: 1
    }, 16, ["type", "class", "onClick"])),
    i.preview && i.src ? (u(), v(l, {
      key: 0,
      open: s.previewOpen,
      "onUpdate:open": t[1] || (t[1] = (a) => s.previewOpen = a),
      items: r.galleryList,
      "aria-label": r.previewAriaLabel
    }, null, 8, ["open", "items", "aria-label"])) : m("", !0)
  ], 64);
}
const Dc = /* @__PURE__ */ x(zc, [["render", Oc]]), Rc = ["square", "video", "auto"], Vc = {
  name: "Photos",
  components: { MediaViewer: at },
  props: {
    items: {
      type: Array,
      default: () => []
    },
    max: {
      type: Number,
      default: 4
    },
    aspect: {
      type: String,
      default: "square",
      validator: (e) => Rc.includes(e)
    },
    preview: {
      type: Boolean,
      default: !0
    }
  },
  data() {
    return {
      previewOpen: !1,
      previewIndex: 0
    };
  },
  computed: {
    normalizedItems() {
      return (this.items || []).map((e, t) => {
        const i = String((e == null ? void 0 : e.src) ?? (e == null ? void 0 : e.url) ?? "").trim();
        return i ? {
          key: (e == null ? void 0 : e.id) ?? (e == null ? void 0 : e.key) ?? null,
          src: i,
          alt: (e == null ? void 0 : e.alt) ?? "",
          favorite: !!((e == null ? void 0 : e.favorite) ?? (e == null ? void 0 : e.isFavorite) ?? (e == null ? void 0 : e.is_favorite))
        } : null;
      }).filter(Boolean);
    },
    displayCount() {
      return Math.min(this.normalizedItems.length, this.max);
    },
    overflowCount() {
      return Math.max(0, this.normalizedItems.length - this.max);
    },
    visibleItems() {
      return this.normalizedItems.length ? this.normalizedItems.slice(0, this.max) : [];
    },
    overflowLabel() {
      return this.$t("ui.photos.more", { count: this.overflowCount });
    },
    layoutClass() {
      const e = this.visibleItems.length;
      return z(
        e ? `ui-photos--count-${Math.min(e, 4)}` : "ui-photos--empty",
        this.overflowCount > 0 && e >= this.max ? "ui-photos--has-overflow" : ""
      );
    },
    viewerItems() {
      return this.normalizedItems.map((e) => ({
        key: e.key ?? e.src,
        src: e.src,
        type: "image",
        alt: e.alt || this.$t("ui.photo.fallbackAlt")
      }));
    },
    previewAriaLabel() {
      return this.$t("ui.photo.previewAria");
    }
  },
  methods: {
    openPreviewAt(e) {
      !this.preview || !this.normalizedItems.length || (this.previewIndex = Math.max(0, Math.min(e, this.normalizedItems.length - 1)), this.previewOpen = !0);
    },
    closePreview() {
      this.previewOpen = !1;
    }
  }
}, Nc = ["data-count"];
function Bc(e, t, i, n, s, r) {
  const o = y("ui-photo"), l = y("MediaViewer");
  return u(), d(S, null, [
    f("div", {
      class: k(["ui-photos", r.layoutClass]),
      "data-count": r.displayCount
    }, [
      (u(!0), d(S, null, I(r.visibleItems, (a, c) => (u(), v(o, {
        key: a.key || `${a.src}-${c}`,
        src: a.src,
        alt: a.alt || "",
        favorite: !!a.favorite,
        aspect: i.aspect,
        preview: i.preview,
        "gallery-index": c,
        "overflow-label": c === r.visibleItems.length - 1 && r.overflowCount > 0 ? r.overflowLabel : "",
        "aria-label": a.alt || void 0,
        onOpenPreview: r.openPreviewAt
      }, null, 8, ["src", "alt", "favorite", "aspect", "preview", "gallery-index", "overflow-label", "aria-label", "onOpenPreview"]))), 128))
    ], 10, Nc),
    w(l, {
      open: s.previewOpen,
      "onUpdate:open": t[0] || (t[0] = (a) => s.previewOpen = a),
      index: s.previewIndex,
      "onUpdate:index": t[1] || (t[1] = (a) => s.previewIndex = a),
      items: r.viewerItems,
      "aria-label": r.previewAriaLabel
    }, null, 8, ["open", "index", "items", "aria-label"])
  ], 64);
}
const Fc = /* @__PURE__ */ x(Vc, [["render", Bc]]), $c = ["sm", "md", "lg", "xl", "2xl"], Hc = ["default", "foreground", "muted", "success", "danger", "primary"], Uc = {
  name: "PriceText",
  props: {
    value: {
      type: String,
      default: ""
    },
    size: {
      type: String,
      default: "md",
      validator: (e) => $c.includes(e)
    },
    tone: {
      type: String,
      default: "default",
      validator: (e) => Hc.includes(e)
    },
    strike: {
      type: Boolean,
      default: !1
    },
    truncate: {
      type: Boolean,
      default: !1
    }
  },
  computed: {
    rootClass() {
      return [
        `ui-price-text--${this.size}`,
        this.tone !== "default" ? `ui-price-text--${this.tone}` : null,
        this.strike ? "ui-price-text--strike" : null,
        this.truncate ? "ui-price-text--truncate" : null
      ];
    }
  }
};
function Kc(e, t, i, n, s, r) {
  return u(), d("span", {
    class: k(["ui-price-text", r.rootClass])
  }, [
    b(e.$slots, "default", {}, () => [
      E(p(i.value), 1)
    ])
  ], 2);
}
const lt = /* @__PURE__ */ x(Uc, [["render", Kc]]), Yc = U, Wc = ["sm", "md", "lg", "xl", "2xl"], Gc = ["default", "foreground", "muted", "success", "danger", "primary"], Zc = {
  name: "PriceDisplay",
  components: { PriceText: lt },
  props: {
    label: {
      type: String,
      required: !0
    },
    value: {
      type: String,
      default: ""
    },
    size: {
      type: String,
      default: "md",
      validator: (e) => Yc.includes(e)
    },
    valueSize: {
      type: String,
      default: "lg",
      validator: (e) => Wc.includes(e)
    },
    tone: {
      type: String,
      default: "default",
      validator: (e) => Gc.includes(e)
    }
  },
  computed: {
    rootClass() {
      return this.size !== "md" ? `ui-price-display--${this.size}` : null;
    }
  }
}, qc = { class: "ui-price-display__label" };
function jc(e, t, i, n, s, r) {
  const o = y("PriceText");
  return u(), d("div", {
    class: k(["ui-price-display", r.rootClass])
  }, [
    f("span", qc, p(i.label), 1),
    w(o, {
      value: i.value,
      size: i.valueSize,
      tone: i.tone
    }, {
      default: _(() => [
        b(e.$slots, "value", {}, () => [
          E(p(i.value), 1)
        ])
      ]),
      _: 3
    }, 8, ["value", "size", "tone"])
  ], 2);
}
const Xc = /* @__PURE__ */ x(Zc, [["render", jc]]), Qc = U, Jc = {
  name: "PriceDisplayGroup",
  props: {
    size: {
      type: String,
      default: "md",
      validator: (e) => Qc.includes(e)
    }
  },
  computed: {
    rootClass() {
      return this.size !== "md" ? `ui-price-display-group--${this.size}` : null;
    }
  }
};
function eh(e, t, i, n, s, r) {
  return u(), d("div", {
    class: k(["ui-price-display-group", r.rootClass])
  }, [
    b(e.$slots, "default")
  ], 2);
}
const th = /* @__PURE__ */ x(Jc, [["render", eh]]), ih = ["sm", "md", "lg", "xl", "2xl"], rh = ["default", "foreground", "muted", "success", "danger", "primary"], nh = {
  name: "PriceDisplayRow",
  components: { PriceText: lt },
  props: {
    label: {
      type: String,
      required: !0
    },
    value: {
      type: String,
      default: ""
    },
    valueSize: {
      type: String,
      default: "md",
      validator: (e) => ih.includes(e)
    },
    tone: {
      type: String,
      default: "default",
      validator: (e) => rh.includes(e)
    },
    divider: {
      type: Boolean,
      default: !1
    },
    emphasis: {
      type: Boolean,
      default: !1
    }
  },
  computed: {
    rootClass() {
      return {
        "ui-price-display-row--divider": this.divider,
        "ui-price-display-row--emphasis": this.emphasis
      };
    }
  }
}, sh = { class: "ui-price-display-row__label" };
function ah(e, t, i, n, s, r) {
  const o = y("PriceText");
  return u(), d("div", {
    class: k(["ui-price-display-row", r.rootClass])
  }, [
    f("span", sh, p(i.label), 1),
    w(o, {
      value: i.value,
      size: i.valueSize,
      tone: i.tone
    }, {
      default: _(() => [
        b(e.$slots, "value", {}, () => [
          E(p(i.value), 1)
        ])
      ]),
      _: 3
    }, 8, ["value", "size", "tone"])
  ], 2);
}
const lh = /* @__PURE__ */ x(nh, [["render", ah]]), oh = ["tr-TR", "en-US"], Ne = st({
  currency: "TRY",
  format: "tr-TR"
});
function uh(e, t = Ne.format) {
  return oh.includes(e) ? e : t;
}
function dh(e = {}) {
  e.currency != null && String(e.currency).trim() !== "" && (Ne.currency = Ke(e.currency));
  const t = e.format ?? e.locale;
  t != null && (Ne.format = uh(t));
}
function ch() {
  return Wr(Ne);
}
const hh = {
  name: "PriceInput",
  components: { CurrencyInput: Ti },
  inheritAttrs: !1,
  props: {
    modelValue: {
      type: [String, Number],
      default: ""
    },
    currency: {
      type: String,
      default: void 0
    },
    /** BCP 47 fiyat biçimi; verilmezse fewui global ayarı kullanılır. */
    format: {
      type: String,
      default: void 0
    },
    /** `format` için geriye uyumlu alias. */
    locale: {
      type: String,
      default: void 0
    }
  },
  emits: ["update:modelValue", "input", "change", "focus", "blur"],
  setup() {
    return { priceInputConfig: ch() };
  },
  computed: {
    resolvedCurrency() {
      return this.currency || this.priceInputConfig.currency;
    },
    resolvedFormat() {
      return this.format || this.locale || this.priceInputConfig.format;
    }
  }
};
function fh(e, t, i, n, s, r) {
  const o = y("CurrencyInput");
  return u(), v(o, P({
    "model-value": i.modelValue,
    currency: r.resolvedCurrency,
    locale: r.resolvedFormat
  }, e.$attrs, {
    "onUpdate:modelValue": t[0] || (t[0] = (l) => e.$emit("update:modelValue", l)),
    onInput: t[1] || (t[1] = (l) => e.$emit("input", l)),
    onChange: t[2] || (t[2] = (l) => e.$emit("change", l)),
    onFocus: t[3] || (t[3] = (l) => e.$emit("focus", l)),
    onBlur: t[4] || (t[4] = (l) => e.$emit("blur", l))
  }), null, 16, ["model-value", "currency", "locale"]);
}
const mh = /* @__PURE__ */ x(hh, [["render", fh]]), ph = ["bar", "circle"], Nt = ["sm", "md", "lg", "xl", "2xl"], Bt = ["thin", "md"], gh = ["default", "weak", "fair", "good", "strong"], Me = { sm: 16, md: 20, lg: 24, xl: 40, "2xl": 56 }, bh = { sm: 1.5, md: 2, lg: 2, xl: 3, "2xl": 3.5 }, yh = {
  name: "Progress",
  inheritAttrs: !1,
  props: {
    /** `bar` — yatay çizgi; `circle` — halka (12 yönünden saat yönü) */
    type: {
      type: String,
      default: "bar",
      validator: (e) => ph.includes(e)
    },
    /** 0 … `max` */
    value: {
      type: Number,
      default: 0
    },
    max: {
      type: Number,
      default: 100
    },
    /**
     * Daire: sm 16px, md 20px, lg 24px, xl 40px, 2xl 56px.
     * Çubuk: thin 4px (şifre gücü), md 8px (slider izi).
     */
    size: {
      type: String,
      default: "md"
    },
    /** Çubuk / halka dolgu rengi — şifre gücü vb. */
    variant: {
      type: String,
      default: "default",
      validator: (e) => gh.includes(e)
    },
    indeterminate: {
      type: Boolean,
      default: !1
    },
    /** Slider izi gibi — progressbar rolü / aria yok */
    presentational: {
      type: Boolean,
      default: !1
    },
    ariaLabel: {
      type: String,
      default: ""
    },
    ariaValuetext: {
      type: String,
      default: ""
    }
  },
  computed: {
    rootClass() {
      const e = this.type === "circle" ? Nt.includes(this.size) ? this.size : "sm" : Bt.includes(this.size) ? this.size : "md";
      return z(
        "ui-progress",
        `ui-progress--${this.type}`,
        this.type === "circle" && `ui-progress--circle-${e}`,
        this.type === "bar" && `ui-progress--bar-${e}`,
        this.variant !== "default" && `ui-progress--${this.variant}`,
        this.indeterminate && "ui-progress--indeterminate",
        this.$attrs.class
      );
    },
    circleSizeKey() {
      return Nt.includes(this.size) ? this.size : "sm";
    },
    barSizeKey() {
      return Bt.includes(this.size) ? this.size : "md";
    },
    circleRootStyle() {
      if (this.type !== "circle") return;
      const e = Me[this.circleSizeKey] ?? Me.sm;
      return { width: `${e}px`, height: `${e}px` };
    },
    clampedPercent() {
      if (this.indeterminate) return 0;
      const e = Number(this.max);
      if (!Number.isFinite(e) || e <= 0) return 0;
      const t = Number(this.value);
      return Number.isFinite(t) ? Math.min(100, Math.max(0, t / e * 100)) : 0;
    },
    ariaValueNow() {
      const e = Number(this.max);
      return !Number.isFinite(e) || e <= 0 ? 0 : Math.round(this.clampedPercent / 100 * e);
    },
    circleMetrics() {
      const e = Me[this.circleSizeKey] ?? Me.sm, t = bh[this.circleSizeKey] ?? 2, i = (e - t) / 2, n = e / 2, s = 2 * Math.PI * i, r = s * (1 - this.clampedPercent / 100);
      return { size: e, stroke: t, radius: i, center: n, circumference: s, offset: r };
    },
    resolvedAriaLabel() {
      return this.ariaLabel ? this.ariaLabel : typeof this.$t == "function" ? this.$t("ui.progress.ariaLabel") : "Progress";
    }
  }
}, vh = ["role", "aria-valuenow", "aria-valuemin", "aria-valuemax", "aria-label", "aria-valuetext"], _h = ["width", "height", "viewBox"], kh = ["cx", "cy", "r", "stroke-width"], xh = ["cx", "cy", "r", "stroke-width", "stroke-dasharray", "stroke-dashoffset"], wh = {
  key: 1,
  class: "ui-progress-bar-track",
  "aria-hidden": "true"
};
function Sh(e, t, i, n, s, r) {
  return u(), d("div", {
    class: k(r.rootClass),
    style: B(r.circleRootStyle),
    role: i.presentational ? void 0 : "progressbar",
    "aria-valuenow": i.presentational || i.indeterminate ? void 0 : r.ariaValueNow,
    "aria-valuemin": i.presentational ? void 0 : 0,
    "aria-valuemax": i.presentational ? void 0 : i.max,
    "aria-label": i.presentational ? void 0 : r.resolvedAriaLabel,
    "aria-valuetext": i.presentational ? void 0 : i.ariaValuetext
  }, [
    i.type === "circle" ? (u(), d("svg", {
      key: 0,
      class: "ui-progress-circle-svg",
      width: r.circleMetrics.size,
      height: r.circleMetrics.size,
      viewBox: `0 0 ${r.circleMetrics.size} ${r.circleMetrics.size}`,
      "aria-hidden": "true",
      focusable: "false"
    }, [
      f("circle", {
        class: "ui-progress-circle-track",
        cx: r.circleMetrics.center,
        cy: r.circleMetrics.center,
        r: r.circleMetrics.radius,
        "stroke-width": r.circleMetrics.stroke
      }, null, 8, kh),
      f("circle", {
        class: "ui-progress-circle-indicator",
        cx: r.circleMetrics.center,
        cy: r.circleMetrics.center,
        r: r.circleMetrics.radius,
        "stroke-width": r.circleMetrics.stroke,
        "stroke-dasharray": r.circleMetrics.circumference,
        "stroke-dashoffset": r.circleMetrics.offset
      }, null, 8, xh)
    ], 8, _h)) : (u(), d("div", wh, [
      f("div", {
        class: "ui-progress-bar-indicator",
        style: B({ width: `${r.clampedPercent}%` })
      }, null, 4)
    ]))
  ], 14, vh);
}
const Ch = /* @__PURE__ */ x(yh, [["render", Sh]]), Th = ["horizontal", "vertical"], Ih = "ui-resizable:", le = 1e-3;
function tt(e) {
  return Math.round(e * 100) / 100;
}
function ke(e, t, i) {
  return Math.min(i, Math.max(t, e));
}
function te(e) {
  const t = ke(Number(e.minSize) || 0, 0, 100), i = ke(Number.isFinite(Number(e.maxSize)) ? Number(e.maxSize) : 100, t, 100), n = e.collapsible ? ke(Number(e.collapsedSize) || 0, 0, t) : null;
  return { min: t, max: i, collapsed: n };
}
function je(e, t) {
  const { min: i, max: n, collapsed: s } = te(e);
  return s != null && t < i - le ? t < (s + i) / 2 ? s : i : ke(t, i, n);
}
function Ae(e, t) {
  return Array.isArray(e) && e.length === t && e.every((i) => Number.isFinite(Number(i)) && Number(i) >= 0);
}
function Pe(e) {
  const t = e.reduce((i, n) => i + n, 0);
  return e.length ? t > 0 ? e.map((i) => tt(i / t * 100)) : e.map(() => tt(100 / e.length)) : [];
}
const Lh = {
  name: "ResizableGroup",
  inheritAttrs: !1,
  provide() {
    return { uiResizable: this };
  },
  props: {
    /** `horizontal` — paneller yan yana; `vertical` — alt alta. */
    direction: {
      type: String,
      default: "horizontal",
      validator: (e) => Th.includes(e)
    },
    /** Panel boyutları (yüzde, toplam 100). Verilmezse bileşen kendi durumunu tutar. */
    modelValue: {
      type: Array,
      default: null
    },
    /** Boyutlar `localStorage` içinde bu kimlikle saklanır (yalnız mount sonrası okunur). */
    autoSaveId: {
      type: String,
      default: ""
    },
    /** Ok tuşu adımı (yüzde). */
    keyboardStep: {
      type: Number,
      default: 5
    }
  },
  emits: ["update:modelValue", "resize-end"],
  data() {
    return {
      /** DOM sırasıyla kayıtlı paneller ve tutamaçlar. */
      panels: [],
      handles: [],
      /** Mount öncesi boş: paneller `defaultSize` ile çizilir (SSR). */
      sizes: [],
      dragging: !1,
      /** Daraltmadan önceki boyut — Enter ile geri açılırken kullanılır. */
      expandedSizes: {},
      ready: !1
    };
  },
  computed: {
    rootClass() {
      return z("ui-resizable-group", `ui-resizable-group--${this.direction}`, this.$attrs.class);
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    },
    isHorizontal() {
      return this.direction === "horizontal";
    }
  },
  watch: {
    modelValue(e) {
      if (!this.ready || !Ae(e, this.panels.length)) return;
      const t = Pe(e.map(Number));
      t.some((i, n) => Math.abs(i - this.sizes[n]) > 0.01) && (this.sizes = t, this.rememberExpanded());
    }
  },
  mounted() {
    this.ready = !0, this.sizes = this.initialSizes(), this.rememberExpanded(), Ae(this.modelValue, this.sizes.length) && this.sizes.some((e, t) => Math.abs(e - Number(this.modelValue[t])) > 0.01) && this.$emit("update:modelValue", this.sizes.slice());
  },
  methods: {
    sortByDom(e) {
      return e.sort((t, i) => !t.$el || !i.$el || t.$el === i.$el ? 0 : t.$el.compareDocumentPosition(i.$el) & 4 ? -1 : 1);
    },
    registerPanel(e) {
      this.panels = this.sortByDom([...this.panels, ft(e)]), this.ready && this.relayout();
    },
    unregisterPanel(e) {
      this.panels = this.panels.filter((t) => t !== e), this.ready && this.relayout();
    },
    registerHandle(e) {
      this.handles = this.sortByDom([...this.handles, ft(e)]);
    },
    unregisterHandle(e) {
      this.handles = this.handles.filter((t) => t !== e);
    },
    /** Panel sayısı değişti: varsayılanlardan yeniden dağıt. */
    relayout() {
      this.sizes.length !== this.panels.length && (this.expandedSizes = {}, this.sizes = this.defaultSizes(), this.rememberExpanded());
    },
    defaultSizes() {
      const e = this.panels.map((s) => Number.isFinite(Number(s.defaultSize)) && s.defaultSize != null ? Number(s.defaultSize) : null), t = e.reduce((s, r) => s + (r ?? 0), 0), i = e.filter((s) => s == null).length, n = i ? Math.max(0, 100 - t) / i : 0;
      return Pe(e.map((s) => s ?? n));
    },
    initialSizes() {
      const e = this.panels.length, t = this.readStored();
      return Ae(t, e) ? Pe(t.map(Number)) : Ae(this.modelValue, e) ? Pe(this.modelValue.map(Number)) : this.defaultSizes();
    },
    storageKey() {
      return this.autoSaveId ? `${Ih}${this.autoSaveId}` : "";
    },
    readStored() {
      const e = this.storageKey();
      if (!e) return null;
      try {
        return JSON.parse(window.localStorage.getItem(e) || "null");
      } catch {
        return null;
      }
    },
    writeStored() {
      const e = this.storageKey();
      if (e)
        try {
          window.localStorage.setItem(e, JSON.stringify(this.sizes));
        } catch {
        }
    },
    indexOfPanel(e) {
      return this.panels.indexOf(e);
    },
    indexOfHandle(e) {
      return this.handles.indexOf(e);
    },
    sizeAt(e) {
      const t = this.sizes[e];
      return Number.isFinite(t) ? t : null;
    },
    isCollapsedAt(e) {
      const t = this.panels[e], i = this.sizeAt(e);
      return !t || !t.collapsible || i == null ? !1 : i <= te(t).collapsed + 0.01;
    },
    rememberExpanded() {
      this.panels.forEach((e, t) => {
        e.collapsible && !this.isCollapsedAt(t) && this.sizeAt(t) != null && (this.expandedSizes[t] = this.sizes[t]);
      });
    },
    commit(e) {
      const t = e.map(tt);
      return t.every((i, n) => Math.abs(i - this.sizes[n]) < 5e-3) ? !1 : (this.sizes = t, this.rememberExpanded(), this.$emit("update:modelValue", t.slice()), !0);
    },
    /**
     * Tutamacın iki yanındaki panelleri yeniden böler; diğer paneller değişmez.
     * @param {number} index Tutamaç dizini (önceki panel `index`, sonraki `index + 1`).
     * @param {number} desiredBefore Önceki panel için istenen yüzde.
     * @param {number[]} [base] Sürükleme başlangıcındaki boyutlar.
     */
    resizePair(e, t, i = this.sizes) {
      const n = this.panels[e], s = this.panels[e + 1];
      if (!n || !s || i[e] == null || i[e + 1] == null) return !1;
      const r = i[e] + i[e + 1];
      let o = je(n, ke(t, 0, r));
      const l = je(s, r - o);
      if (o = r - l, Math.abs(je(n, o) - o) > le) return !1;
      const a = this.sizes.slice();
      return a[e] = o, a[e + 1] = l, this.commit(a);
    },
    /** Tutamaç ARIA değerleri — önceki panelin yüzdesi. */
    handleValues(e) {
      const t = this.panels[e], i = this.panels[e + 1];
      if (!t || !i || this.sizeAt(e) == null || this.sizeAt(e + 1) == null) return null;
      const n = this.sizes[e] + this.sizes[e + 1], s = te(t), r = te(i);
      return {
        now: Math.round(this.sizes[e]),
        min: Math.round(s.collapsed ?? s.min),
        max: Math.round(Math.min(s.max, n - (r.collapsed ?? r.min))),
        controls: t.panelId
      };
    },
    panelsPixelSize() {
      return this.panels.reduce((e, t) => {
        const i = t.$el;
        return e + (i ? this.isHorizontal ? i.offsetWidth : i.offsetHeight : 0);
      }, 0);
    },
    isRtl() {
      return this.isHorizontal && getComputedStyle(this.$el).direction === "rtl";
    },
    startDrag() {
      return this.dragging = !0, { base: this.sizes.slice(), pixels: this.panelsPixelSize(), sign: this.isRtl() ? -1 : 1 };
    },
    dragTo(e, t, i) {
      if (!(t.pixels > 0)) return;
      const n = i * t.sign * 100 / t.pixels;
      this.resizePair(e, t.base[e] + n, t.base);
    },
    endDrag() {
      this.dragging && (this.dragging = !1, this.finishResize());
    },
    finishResize() {
      this.writeStored(), this.$emit("resize-end", this.sizes.slice());
    },
    /** Ok tuşu: `direction` +1 önceki paneli büyütür, -1 küçültür. */
    stepHandle(e, t) {
      const i = this.panels[e], n = this.panels[e + 1];
      if (!i || !n) return;
      const s = this.sizes[e] + this.sizes[e + 1], r = this.sizes[e], o = te(i), l = te(n), a = this.sizes[e + 1];
      let c = r + t * this.keyboardStep;
      t < 0 ? (o.collapsed != null && r <= o.min + le ? c = o.collapsed : c = Math.max(o.min, c), l.collapsed != null && a < l.min - le && (c = s - l.min)) : (o.collapsed != null && r < o.min - le && (c = o.min), l.collapsed != null && a <= l.min + le ? c = s - l.collapsed : l.collapsed != null && a < l.min - le || (c = Math.min(c, s - l.min))), this.resizePair(e, c) && this.finishResize();
    },
    /** Home / End: önceki panel izin verilen en küçük / en büyük boyuta. */
    moveHandleToLimit(e, t) {
      const i = this.panels[e], n = this.panels[e + 1];
      if (!i || !n) return;
      const s = this.sizes[e] + this.sizes[e + 1], r = te(i), o = te(n), l = t ? Math.min(r.max, s - o.min) : r.min;
      this.resizePair(e, l) && this.finishResize();
    },
    /** Enter: tutamacın yanındaki daraltılabilir paneli kapatır / geri açar. */
    toggleCollapse(e) {
      const t = this.panels[e], i = this.panels[e + 1];
      if (!t || !i) return;
      const n = t.collapsible ? e : i.collapsible ? e + 1 : -1;
      if (n < 0) return;
      const s = this.panels[n], r = te(s), o = this.sizes[e] + this.sizes[e + 1], l = this.isCollapsedAt(n) ? Math.max(r.min, this.expandedSizes[n] ?? s.defaultSize ?? r.min) : r.collapsed, a = n === e ? l : o - l;
      this.resizePair(e, a) && this.finishResize();
    }
  }
}, zh = ["data-direction", "data-dragging"];
function Mh(e, t, i, n, s, r) {
  return u(), d("div", P({
    class: r.rootClass,
    "data-direction": i.direction,
    "data-dragging": s.dragging ? "true" : void 0
  }, r.passthroughAttrs), [
    b(e.$slots, "default", { sizes: s.sizes })
  ], 16, zh);
}
const Ah = /* @__PURE__ */ x(Lh, [["render", Mh]]), Ph = {
  name: "ResizableHandle",
  inheritAttrs: !1,
  inject: {
    uiResizable: { default: null }
  },
  props: {
    /** Çizginin ortasında görünür tutma kulpu. */
    showGrip: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      /** Sürükleme başlangıcı: `{ base, pixels, sign, origin, pointerId }`. */
      dragContext: null
    };
  },
  computed: {
    isHorizontal() {
      return !this.uiResizable || this.uiResizable.isHorizontal;
    },
    index() {
      return this.uiResizable ? this.uiResizable.indexOfHandle(this) : -1;
    },
    values() {
      return this.index < 0 ? null : this.uiResizable.handleValues(this.index);
    },
    resolvedAriaLabel() {
      return this.ariaLabel || M(this, "ui.resizable.handle", "Resize panels");
    },
    rootClass() {
      return z(
        "ui-resizable-handle",
        this.isHorizontal ? "ui-resizable-handle--horizontal" : "ui-resizable-handle--vertical",
        this.showGrip && "ui-resizable-handle--grip",
        this.disabled && "ui-resizable-handle--disabled",
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  },
  mounted() {
    var e;
    (e = this.uiResizable) == null || e.registerHandle(this);
  },
  beforeUnmount() {
    var e;
    (e = this.uiResizable) == null || e.unregisterHandle(this);
  },
  methods: {
    pointerPosition(e) {
      return this.isHorizontal ? e.clientX : e.clientY;
    },
    onPointerDown(e) {
      if (!(this.disabled || this.index < 0 || e.pointerType === "mouse" && e.button !== 0)) {
        e.preventDefault();
        try {
          this.$el.setPointerCapture(e.pointerId);
        } catch {
        }
        this.$el.focus({ preventScroll: !0 }), this.dragContext = {
          ...this.uiResizable.startDrag(),
          origin: this.pointerPosition(e),
          pointerId: e.pointerId
        };
      }
    },
    onPointerMove(e) {
      const t = this.dragContext;
      !t || e.pointerId !== t.pointerId || this.uiResizable.dragTo(this.index, t, this.pointerPosition(e) - t.origin);
    },
    onPointerEnd(e) {
      const t = this.dragContext;
      if (!(!t || e.pointerId !== t.pointerId)) {
        this.dragContext = null;
        try {
          this.$el.releasePointerCapture(e.pointerId);
        } catch {
        }
        this.uiResizable.endDrag();
      }
    },
    onKeydown(e) {
      if (this.disabled || this.index < 0) return;
      const t = this.uiResizable;
      let i = 0;
      if (this.isHorizontal) {
        const n = t.isRtl() ? -1 : 1;
        e.key === "ArrowRight" ? i = n : e.key === "ArrowLeft" && (i = -n);
      } else e.key === "ArrowDown" ? i = 1 : e.key === "ArrowUp" && (i = -1);
      if (i) t.stepHandle(this.index, i);
      else if (e.key === "Home") t.moveHandleToLimit(this.index, !1);
      else if (e.key === "End") t.moveHandleToLimit(this.index, !0);
      else if (e.key === "Enter") t.toggleCollapse(this.index);
      else return;
      e.preventDefault();
    }
  }
}, Eh = ["tabindex", "aria-orientation", "aria-valuenow", "aria-valuemin", "aria-valuemax", "aria-controls", "aria-label", "aria-disabled", "data-dragging"], Oh = {
  key: 0,
  class: "ui-resizable-handle-grip",
  "aria-hidden": "true"
};
function Dh(e, t, i, n, s, r) {
  const o = y("ui-icon");
  return u(), d("div", P({
    class: r.rootClass,
    role: "separator",
    tabindex: i.disabled ? void 0 : 0,
    "aria-orientation": r.isHorizontal ? "vertical" : "horizontal",
    "aria-valuenow": r.values ? r.values.now : void 0,
    "aria-valuemin": r.values ? r.values.min : void 0,
    "aria-valuemax": r.values ? r.values.max : void 0,
    "aria-controls": r.values ? r.values.controls : void 0,
    "aria-label": r.resolvedAriaLabel,
    "aria-disabled": i.disabled ? "true" : void 0,
    "data-dragging": s.dragContext ? "true" : void 0
  }, r.passthroughAttrs, {
    onPointerdown: t[0] || (t[0] = (...l) => r.onPointerDown && r.onPointerDown(...l)),
    onPointermove: t[1] || (t[1] = (...l) => r.onPointerMove && r.onPointerMove(...l)),
    onPointerup: t[2] || (t[2] = (...l) => r.onPointerEnd && r.onPointerEnd(...l)),
    onPointercancel: t[3] || (t[3] = (...l) => r.onPointerEnd && r.onPointerEnd(...l)),
    onLostpointercapture: t[4] || (t[4] = (...l) => r.onPointerEnd && r.onPointerEnd(...l)),
    onKeydown: t[5] || (t[5] = (...l) => r.onKeydown && r.onKeydown(...l))
  }), [
    i.showGrip ? (u(), d("span", Oh, [
      w(o, {
        name: "grip-vertical",
        size: "xs"
      })
    ])) : m("", !0)
  ], 16, Eh);
}
const Rh = /* @__PURE__ */ x(Ph, [["render", Dh]]), Vh = Y("ui-resizable-panel"), Nh = {
  name: "ResizablePanel",
  inheritAttrs: !1,
  inject: {
    uiResizable: { default: null }
  },
  props: {
    /** Başlangıç boyutu (yüzde). Verilmezse kalan alan eşit paylaşılır. */
    defaultSize: {
      type: Number,
      default: null
    },
    minSize: {
      type: Number,
      default: 0
    },
    maxSize: {
      type: Number,
      default: 100
    },
    /** `minSize` altına sürüklenince `collapsedSize` değerine kapanır. */
    collapsible: {
      type: Boolean,
      default: !1
    },
    collapsedSize: {
      type: Number,
      default: 0
    }
  },
  emits: ["collapse", "expand"],
  data() {
    return { fallbackId: Vh() };
  },
  computed: {
    panelId() {
      const e = this.$attrs.id;
      return e != null && e !== "" ? String(e) : this.fallbackId;
    },
    index() {
      return this.uiResizable ? this.uiResizable.indexOfPanel(this) : -1;
    },
    size() {
      return this.index < 0 ? null : this.uiResizable.sizeAt(this.index);
    },
    collapsed() {
      return this.index >= 0 && this.uiResizable.isCollapsedAt(this.index);
    },
    /**
     * Ölçüm sonrası boyut `flex-grow` ağırlığıdır (tutamaç pikselleri hesaba katılmaz).
     * Mount öncesi (SSR) `defaultSize` yüzde taban olarak uygulanır; belirtilmeyen panel kalanı doldurur.
     */
    panelStyle() {
      return this.size != null ? { flex: `${this.size} 1 0px` } : this.defaultSize != null ? { flex: `0 1 ${this.defaultSize}%` } : { flex: "1 1 0px" };
    },
    rootClass() {
      return z("ui-resizable-panel", this.$attrs.class);
    },
    passthroughAttrs() {
      const { class: e, id: t, ...i } = this.$attrs;
      return i;
    }
  },
  watch: {
    collapsed(e, t) {
      e !== t && this.$emit(e ? "collapse" : "expand");
    }
  },
  mounted() {
    var e;
    (e = this.uiResizable) == null || e.registerPanel(this);
  },
  beforeUnmount() {
    var e;
    (e = this.uiResizable) == null || e.unregisterPanel(this);
  }
}, Bh = ["id", "data-collapsed"];
function Fh(e, t, i, n, s, r) {
  return u(), d("div", P({
    id: r.panelId,
    class: r.rootClass,
    style: r.panelStyle,
    "data-collapsed": r.collapsed ? "true" : void 0
  }, r.passthroughAttrs), [
    b(e.$slots, "default", {
      collapsed: r.collapsed,
      size: r.size
    })
  ], 16, Bh);
}
const $h = /* @__PURE__ */ x(Nh, [["render", Fh]]), Hh = ["vertical", "horizontal", "both"], Uh = {
  name: "ScrollArea",
  props: {
    /** Kaydırma ekseni. */
    orientation: {
      type: String,
      default: "vertical",
      validator: (e) => Hh.includes(e)
    },
    /** CSS uzunluğu (`"16rem"`, `"50vh"`); sayı verilirse piksel. Boşsa yükseklik ebeveynden gelir. */
    maxHeight: {
      type: [String, Number],
      default: ""
    },
    /** Kenar solması: yalnız devamı olan kenarda görünür. */
    fade: {
      type: Boolean,
      default: !1
    },
    /** İçerik taştığında bölgenin erişilebilir adı; verilmezse `ui.scrollArea.ariaLabel`. */
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      /** Taşma yoksa bölge odaklanamaz ve `role` almaz (boş sekme durağı olmasın). */
      overflowing: !1,
      edges: { top: !1, bottom: !1, left: !1, right: !1 }
    };
  },
  computed: {
    resolvedAriaLabel() {
      return this.ariaLabel || M(this, "ui.scrollArea.ariaLabel", "Scrollable area");
    },
    viewportStyle() {
      if (!(this.maxHeight === "" || this.maxHeight == null))
        return { maxHeight: typeof this.maxHeight == "number" ? `${this.maxHeight}px` : this.maxHeight };
    },
    rootClass() {
      const { top: e, bottom: t, left: i, right: n } = this.edges;
      return [
        "ui-scroll-area",
        `ui-scroll-area--${this.orientation}`,
        this.fade ? "ui-scroll-area--fade" : "",
        this.fade && e ? "ui-scroll-area--fade-top" : "",
        this.fade && t ? "ui-scroll-area--fade-bottom" : "",
        this.fade && i ? "ui-scroll-area--fade-left" : "",
        this.fade && n ? "ui-scroll-area--fade-right" : ""
      ];
    }
  },
  watch: {
    orientation() {
      this.$nextTick(this.measure);
    },
    maxHeight() {
      this.$nextTick(this.measure);
    }
  },
  mounted() {
    this.measure(), !(typeof ResizeObserver > "u") && (this.resizeObserver = new ResizeObserver(() => this.measure()), this.resizeObserver.observe(this.$refs.viewport), this.resizeObserver.observe(this.$refs.content));
  },
  beforeUnmount() {
    var e;
    (e = this.resizeObserver) == null || e.disconnect(), this.resizeObserver = null;
  },
  methods: {
    measure() {
      const e = this.$refs.viewport;
      if (!e) return;
      const t = this.orientation === "horizontal" ? 0 : Math.max(0, e.scrollHeight - e.clientHeight), i = this.orientation === "vertical" ? 0 : Math.max(0, e.scrollWidth - e.clientWidth), n = e.scrollTop, r = getComputedStyle(e).direction === "rtl" ? i - Math.abs(e.scrollLeft) : e.scrollLeft, o = {
        top: t > 1 && n > 1,
        bottom: t > 1 && n < t - 1,
        left: i > 1 && r > 1,
        right: i > 1 && r < i - 1
      }, l = t > 1 || i > 1;
      l !== this.overflowing && (this.overflowing = l);
      const a = this.edges;
      (a.top !== o.top || a.bottom !== o.bottom || a.left !== o.left || a.right !== o.right) && (this.edges = o);
    }
  }
}, Kh = ["tabindex", "role", "aria-label"], Yh = {
  ref: "content",
  class: "ui-scroll-area-content"
};
function Wh(e, t, i, n, s, r) {
  return u(), d("div", {
    class: k(r.rootClass)
  }, [
    f("div", {
      ref: "viewport",
      class: "ui-scroll-area-viewport",
      style: B(r.viewportStyle),
      tabindex: s.overflowing ? 0 : void 0,
      role: s.overflowing ? "region" : void 0,
      "aria-label": s.overflowing ? r.resolvedAriaLabel : void 0,
      onScrollPassive: t[0] || (t[0] = (...o) => r.measure && r.measure(...o))
    }, [
      f("div", Yh, [
        b(e.$slots, "default")
      ], 512)
    ], 44, Kh)
  ], 2);
}
const Gh = /* @__PURE__ */ x(Uh, [["render", Wh]]), Zh = {
  name: "Section",
  props: {
    title: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    icon: {
      type: String,
      default: ""
    },
    /**
     * Geniş yerleşimde alanlar arasına ayraç (etiket solda, kontrol sağda düzeni). Dar ekranda
     * satırlar dikeye döndüğü için ayraç çizilmez. Alanlar arasına elle `ui-divider` koymak yerine kullanılır.
     */
    divided: {
      type: Boolean,
      default: !1
    },
    /** `false`: üstteki sekme / segment konumu zaten gösteriyorsa etiketli ayırıcı çizilmez */
    showDivider: {
      type: Boolean,
      default: !0
    }
  },
  computed: {
    showSectionDivider() {
      return this.showDivider && !!(this.title || this.icon);
    },
    hasFields() {
      return !!this.$slots.default && !this.$slots.body;
    }
  }
}, qh = { class: "ui-section" }, jh = {
  key: 1,
  class: "ui-section-description ui-text-default"
}, Xh = {
  key: 4,
  class: "ui-section-body"
};
function Qh(e, t, i, n, s, r) {
  const o = y("ui-divider");
  return u(), d("section", qh, [
    r.showSectionDivider ? (u(), v(o, {
      key: 0,
      title: i.title,
      icon: i.icon,
      spacing: "md",
      decorative: !1
    }, null, 8, ["title", "icon"])) : m("", !0),
    i.description ? (u(), d("p", jh, p(i.description), 1)) : m("", !0),
    e.$slots.empty ? b(e.$slots, "empty", { key: 2 }) : r.hasFields ? (u(), d("div", {
      key: 3,
      class: k(["ui-section-fields", i.divided ? "ui-section-fields--divided" : ""])
    }, [
      b(e.$slots, "default")
    ], 2)) : e.$slots.body ? (u(), d("div", Xh, [
      b(e.$slots, "body")
    ])) : m("", !0)
  ]);
}
const Jh = /* @__PURE__ */ x(Zh, [["render", Qh]]), ef = {
  name: "SelectionIndicator",
  mixins: [Wi],
  props: {
    /** Seçili öğe seçicisi (kapsayıcı içinde aranır). */
    selector: {
      type: String,
      required: !0
    }
  },
  computed: {
    indicatorEnabled() {
      return !0;
    },
    indicatorSelector() {
      return this.selector;
    }
  },
  watch: {
    indicatorRootAttrs: {
      immediate: !0,
      handler(e) {
        this.$nextTick(() => {
          const t = this.indicatorRootEl();
          t && (t.setAttribute("data-ui-indicator-host", ""), e["data-ui-indicator"] && t.setAttribute("data-ui-indicator", e["data-ui-indicator"]));
        });
      }
    }
  },
  beforeUnmount() {
    const e = this.indicatorRootEl();
    e == null || e.removeAttribute("data-ui-indicator"), e == null || e.removeAttribute("data-ui-indicator-host");
  },
  methods: {
    indicatorRootEl() {
      var e;
      return ((e = this.$el) == null ? void 0 : e.parentElement) || null;
    }
  }
};
function tf(e, t, i, n, s, r) {
  return u(), d("span", P({
    ref: "indicator",
    class: "ui-selection-indicator"
  }, e.indicatorBind), [...t[0] || (t[0] = [
    f("span", { class: "ui-selection-indicator-fill" }, null, -1)
  ])], 16);
}
const rf = /* @__PURE__ */ x(ef, [["render", tf]]), nf = Y("ui-sheet"), sf = ["left", "right"], af = ["sm", "md", "lg", "xl"], lf = ["solid", "regular", "brands", "light", "duotone", "thin"], Ft = {
  sm: "ui-sheet-panel--sm",
  md: "ui-sheet-panel--md",
  lg: "ui-sheet-panel--lg",
  xl: "ui-sheet-panel--xl"
}, of = {
  name: "Sheet",
  mixins: [si, K],
  components: { Divider: ui },
  inheritAttrs: !1,
  props: {
    /** `v-model:open` */
    open: {
      type: Boolean,
      default: !1
    },
    /** `left` | `right` */
    side: {
      type: String,
      default: "right",
      validator: (e) => sf.includes(e)
    },
    /**
     * `true` — karartmalı tam ekran katman (modal).
     * `false` — arka plan etkileşime açık kalır; değişiklikler anında görünür.
     */
    overlay: {
      type: Boolean,
      default: !0
    },
    closeOnBackdrop: {
      type: Boolean,
      default: !0
    },
    closeOnEscape: {
      type: Boolean,
      default: !0
    },
    size: {
      type: String,
      default: "md",
      validator: (e) => af.includes(e)
    },
    title: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    /** @deprecated Başlıkta süs ikonu çizilmez (DESIGN.md § Ekran anatomisi). Prop geriye uyum için kalır. */
    icon: {
      type: String,
      default: null
    },
    iconType: {
      type: String,
      default: void 0,
      validator: (e) => e == null || lf.includes(e)
    },
    showClose: {
      type: Boolean,
      default: !0
    },
    closeLabel: {
      type: String,
      default: null
    },
    bodyPadding: {
      type: String,
      default: "default",
      validator: (e) => e === "default" || e === "none"
    },
    bodyLayout: {
      type: String,
      default: "default",
      validator: (e) => e === "default" || e === "flex"
    },
    headerDivider: {
      type: Boolean,
      default: !1
    },
    /**
     * Footer üst kenar çizgisi — `false` ile border-t kalkar.
     */
    footerBorder: {
      type: Boolean,
      default: !0
    },
    /**
     * Dar viewport’ta (`max-width: 1023px`) panel tam genişlik.
     */
    fullOnMobile: {
      type: Boolean,
      default: !1
    },
    ariaLabel: {
      type: String,
      default: ""
    },
    initialFocus: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["update:open", "after-leave"],
  data() {
    const e = nf();
    return {
      titleId: `ui-sheet-title-${e}`,
      descriptionId: `ui-sheet-desc-${e}`,
      portalReady: !1,
      focusFallbackTimer: null,
      rootZIndex: null
    };
  },
  watch: {
    open: {
      handler(e) {
        e ? (this.returnFocusEl = Te(), this.acquireLayer(), this.lockScroll(), this.scheduleInitialFocus()) : (this.releaseLayer(), this.clearFocusFallback());
      },
      flush: "post"
    }
  },
  mounted() {
    this.portalReady = !0;
  },
  beforeUnmount() {
    this.releaseLayer(), this.unlockScroll(), this.clearFocusFallback();
  },
  computed: {
    resolvedIconType() {
      return we(this.uiDefaults, this.iconType);
    },
    hasDefaultHeader() {
      return !!(this.title != null && this.title !== "" || this.description != null && this.description !== "" || this.$slots.actions || this.$slots.append || this.showClose);
    },
    hasHeaderBlock() {
      return !!this.$slots.header || this.hasDefaultHeader;
    },
    showHeaderDivider() {
      return this.headerDivider && !!this.$slots.default && (this.hasHeaderBlock || !!this.$slots.toolbar);
    },
    sizeClass() {
      return Ft[this.size] || Ft.md;
    },
    transitionName() {
      return this.side === "left" ? "ui-overlay-sheet-left" : "ui-overlay-sheet-right";
    },
    panelClasses() {
      return z(
        "ui-surface ui-card ui-sheet-panel relative z-[1] flex h-dvh max-h-dvh shrink-0 flex-col overflow-hidden",
        this.sizeClass,
        this.side === "left" ? "ui-sheet-panel--left" : "ui-sheet-panel--right",
        this.bodyLayout === "flex" ? "ui-sheet-panel--body-flex" : "",
        this.fullOnMobile ? "ui-sheet-panel--full-mobile" : "",
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      return ii(this.$attrs, ["class"]);
    },
    ariaLabelledby() {
      if (this.title != null && this.title !== "") return this.titleId;
    },
    ariaDescribedby() {
      if (this.description != null && this.description !== "") return this.descriptionId;
    },
    ariaLabelAttr() {
      if (!this.ariaLabelledby && this.ariaLabel != null && this.ariaLabel !== "")
        return this.ariaLabel;
    },
    resolvedCloseLabel() {
      return this.closeLabel != null && this.closeLabel !== "" ? this.closeLabel : M(this, "ui.dialog.close", "Close");
    },
    rootLayerStyle() {
      if (this.rootZIndex != null)
        return { zIndex: String(this.rootZIndex) };
    },
    rootLayerClasses() {
      return z(
        "ui-sheet-root fixed inset-0 flex outline-none",
        // `side` fizikseldir: RTL’de flex başlangıcı sağa geçtiği için hizalama ters çevrilir.
        this.side === "left" ? "justify-start rtl:justify-end" : "justify-end rtl:justify-start",
        !this.overlay && "ui-sheet-root--no-overlay"
      );
    }
  },
  methods: {
    acquireLayer() {
      this.rootZIndex == null && (this.rootZIndex = oi(this, "modal", () => this.close()), this.overlay && typeof document < "u" && document.addEventListener("focusin", this.onDocumentFocusIn));
    },
    /** Odak arkadaki sayfaya kaçarsa panele geri çağırır (bkz. `utils/focus-guard.js`). */
    onDocumentFocusIn(e) {
      var t, i;
      !this.overlay || !Zi(this) || qi(e.target, this.$refs.layerRef) && ((i = (t = this.$refs.panelRef) == null ? void 0 : t.focus) == null || i.call(t, { preventScroll: !0 }));
    },
    releaseLayer() {
      this.rootZIndex != null && (typeof document < "u" && document.removeEventListener("focusin", this.onDocumentFocusIn), li(this), this.rootZIndex = null);
    },
    /** Yalnız modal (`overlay`) sheet arka plan kaydırmasını kilitler; kilit çıkış animasyonu bitince açılır. */
    lockScroll() {
      this.scrollLocked || !this.overlay || (this.scrollLocked = !0, Gi());
    },
    unlockScroll() {
      this.scrollLocked && (this.scrollLocked = !1, ji());
    },
    close() {
      this.$emit("update:open", !1);
    },
    onBackdrop() {
      this.overlay && this.closeOnBackdrop && this.close();
    },
    onLayerKeydown(e) {
      if (e.key === "Escape" && this.closeOnEscape) {
        if (e.defaultPrevented) return;
        e.stopPropagation(), this.close();
        return;
      }
      this.overlay && ai(e, this.$refs.panelRef);
    },
    onOverlayAfterEnter() {
      this.scheduleInitialFocus();
    },
    onOverlayAfterLeave() {
      this.open || this.unlockScroll(), this.$emit("after-leave"), Ie(this.returnFocusEl), this.returnFocusEl = null;
    },
    clearFocusFallback() {
      this.focusFallbackTimer != null && (clearTimeout(this.focusFallbackTimer), this.focusFallbackTimer = null);
    },
    scheduleInitialFocus() {
      this.clearFocusFallback(), !(!this.initialFocus || !this.open) && this.$nextTick(() => {
        const e = this.$refs.panelRef;
        if (!e) return;
        di(e) || (this.focusFallbackTimer = setTimeout(() => {
          var i;
          this.focusFallbackTimer = null, (i = e.focus) == null || i.call(e);
        }, 50));
      });
    }
  }
}, uf = ["aria-modal", "aria-labelledby", "aria-describedby", "aria-label"], df = {
  key: 0,
  class: "ui-card-header shrink-0"
}, cf = {
  key: 0,
  class: "ui-sheet-header ui-sheet-header--no-icon"
}, hf = ["id"], ff = {
  key: 1,
  class: "ui-sheet-header__actions"
}, mf = ["id"], pf = {
  key: 1,
  class: "ui-card-toolbar shrink-0"
};
function gf(e, t, i, n, s, r) {
  const o = y("ui-button"), l = y("Divider");
  return s.portalReady ? (u(), v(He, {
    key: 0,
    to: e.portalTarget
  }, [
    w(Ue, {
      name: r.transitionName,
      appear: "",
      onAfterEnter: r.onOverlayAfterEnter,
      onAfterLeave: r.onOverlayAfterLeave
    }, {
      default: _(() => [
        i.open ? (u(), d("div", {
          key: 0,
          ref: "layerRef",
          class: k(r.rootLayerClasses),
          style: B(r.rootLayerStyle),
          tabindex: "-1",
          role: "presentation",
          onKeydown: t[2] || (t[2] = (...a) => r.onLayerKeydown && r.onLayerKeydown(...a))
        }, [
          i.overlay ? (u(), d("div", {
            key: 0,
            class: "ui-sheet-backdrop absolute inset-0 bg-black/70",
            "aria-hidden": "true",
            onClick: t[0] || (t[0] = (...a) => r.onBackdrop && r.onBackdrop(...a))
          })) : m("", !0),
          f("div", P({
            ref: "panelRef",
            class: r.panelClasses,
            role: "dialog",
            "aria-modal": i.overlay ? "true" : "false",
            tabindex: "-1",
            "aria-labelledby": r.ariaLabelledby,
            "aria-describedby": r.ariaDescribedby,
            "aria-label": r.ariaLabelAttr
          }, r.passthroughAttrs, {
            onClick: t[1] || (t[1] = Z(() => {
            }, ["stop"]))
          }), [
            r.hasHeaderBlock ? (u(), d("div", df, [
              b(e.$slots, "header", {}, () => [
                r.hasDefaultHeader ? (u(), d("div", cf, [
                  i.title ? (u(), d("h3", {
                    key: 0,
                    id: s.titleId,
                    class: "ui-sheet-header__title ui-heading-3"
                  }, p(i.title), 9, hf)) : m("", !0),
                  e.$slots.append || e.$slots.actions ? (u(), d("div", ff, [
                    b(e.$slots, "append"),
                    b(e.$slots, "actions")
                  ])) : m("", !0),
                  i.showClose ? (u(), v(o, {
                    key: 2,
                    type: "button",
                    variant: "solid",
                    color: "secondary",
                    size: "sm",
                    cubed: "",
                    "prefix-icon": "xmark",
                    "aria-label": r.resolvedCloseLabel,
                    onClick: r.close
                  }, null, 8, ["aria-label", "onClick"])) : m("", !0),
                  i.description ? (u(), d("p", {
                    key: 3,
                    id: s.descriptionId,
                    class: "ui-sheet-header__description ui-text-default"
                  }, p(i.description), 9, mf)) : m("", !0)
                ])) : m("", !0)
              ])
            ])) : m("", !0),
            e.$slots.toolbar ? (u(), d("div", pf, [
              b(e.$slots, "toolbar")
            ])) : m("", !0),
            r.showHeaderDivider ? (u(), v(l, {
              key: 2,
              spacing: "none",
              class: "!my-0 shrink-0"
            })) : m("", !0),
            e.$slots.default ? (u(), d("div", {
              key: 3,
              class: k(["ui-card-body ui-text-default", {
                "ui-card-body--flush": i.bodyPadding === "none",
                "ui-card-body--flex": i.bodyLayout === "flex"
              }])
            }, [
              b(e.$slots, "default")
            ], 2)) : m("", !0),
            e.$slots.footer ? (u(), d("div", {
              key: 4,
              class: k(["ui-card-footer", { "ui-sheet-footer--borderless": !i.footerBorder }])
            }, [
              b(e.$slots, "footer")
            ], 2)) : m("", !0)
          ], 16, uf)
        ], 38)) : m("", !0)
      ]),
      _: 3
    }, 8, ["name", "onAfterEnter", "onAfterLeave"])
  ], 8, ["to"])) : m("", !0);
}
const bf = /* @__PURE__ */ x(of, [["render", gf]]), yf = ["sm", "md", "lg"], vf = ["button", "submit", "reset"], $t = {
  sm: "ui-control-h-sm",
  md: "ui-control-h-md",
  lg: "ui-control-h-lg"
}, Ht = {
  sm: "ui-control-cubed-sm aspect-square",
  md: "ui-control-cubed-md aspect-square",
  lg: "ui-control-cubed-lg aspect-square"
}, _f = {
  name: "SidebarItem",
  mixins: [K],
  components: { RouterLink: yi },
  inheritAttrs: !1,
  props: {
    to: {
      type: [String, Object],
      default: null
    },
    nativeType: {
      type: String,
      default: "button",
      validator: (e) => vf.includes(e)
    },
    size: {
      type: String,
      default: void 0,
      validator: (e) => e == null || yf.includes(e)
    },
    prefixIcon: {
      type: String,
      default: null
    },
    suffixIcon: {
      type: String,
      default: null
    },
    cubed: {
      type: Boolean,
      default: !1
    },
    block: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    active: {
      type: Boolean,
      default: !1
    },
    textAlign: {
      type: String,
      default: "center",
      validator: (e) => e === "left" || e === "center"
    }
  },
  emits: ["click"],
  computed: {
    hasRouterTo() {
      return this.to != null && this.to !== "";
    },
    resolvedSize() {
      return rt(this.uiDefaults, this.size, { key: "controlSize", defaultSize: "md" });
    },
    usesCubedCenterLayout() {
      return !this.cubed || this.prefixIcon && this.suffixIcon ? !1 : this.prefixIcon || this.suffixIcon ? !this.hasRenderableDefaultSlot : !0;
    },
    hasRenderableDefaultSlot() {
      const e = this.$slots.default;
      return e ? e().some((t) => this.isRenderableVNode(t)) : !1;
    },
    inlineIconSize() {
      return this.resolvedSize === "lg" ? "md" : (this.resolvedSize === "md", "sm");
    },
    cubedIconSize() {
      return { sm: "sm", md: "md", lg: "md" }[this.resolvedSize] || "md";
    },
    isBlock() {
      return this.block;
    },
    textContentClass() {
      const e = this.textAlign === "left" ? "text-start" : "text-center";
      return this.isBlock ? z("ui-sidebar-item-text min-w-0 flex-1 truncate", e) : z("ui-sidebar-item-text whitespace-nowrap", e);
    },
    forwardedAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    },
    itemClasses() {
      const e = this.cubed ? Ht[this.resolvedSize] || Ht.md : $t[this.resolvedSize] || $t.md;
      return z(
        "ui-sidebar-item font-sans",
        this.active && "ui-sidebar-item--active",
        this.cubed && "ui-sidebar-item--cubed",
        this.isBlock && "ui-sidebar-item--block w-full",
        e,
        this.disabled && "cursor-not-allowed opacity-50",
        this.hasRouterTo && "inline-flex items-center",
        this.$attrs.class
      );
    }
  },
  methods: {
    isRenderableVNode(e) {
      if (e == null || typeof e != "object" || e.type === mi) return !1;
      if (e.type === pi)
        return String(e.children ?? "").trim().length > 0;
      if (e.type === S) {
        const t = e.children;
        return Array.isArray(t) ? t.some((i) => this.isRenderableVNode(i)) : !1;
      }
      return !0;
    },
    onClick(e) {
      this.disabled || this.$emit("click", e);
    },
    onRouterLinkClick(e, t) {
      if (this.disabled) {
        e.preventDefault();
        return;
      }
      this.$emit("click", e), !e.defaultPrevented && t(e);
    }
  }
}, kf = ["href", "aria-current", "aria-disabled", "tabindex", "onClick"], xf = {
  key: 0,
  class: "ui-sidebar-item-inner inline-flex size-full min-h-0 min-w-0 items-center justify-center [&_.ui-icon]:leading-none"
}, wf = {
  key: 0,
  class: "inline-flex shrink-0 items-center justify-center",
  "aria-hidden": "true"
}, Sf = {
  key: 1,
  class: "inline-flex shrink-0 items-center justify-center",
  "aria-hidden": "true"
}, Cf = ["type", "disabled", "aria-current"], Tf = {
  key: 0,
  class: "ui-sidebar-item-inner inline-flex size-full min-h-0 min-w-0 items-center justify-center [&_.ui-icon]:leading-none"
}, If = {
  key: 0,
  class: "inline-flex shrink-0 items-center justify-center",
  "aria-hidden": "true"
}, Lf = {
  key: 1,
  class: "inline-flex shrink-0 items-center justify-center",
  "aria-hidden": "true"
};
function zf(e, t, i, n, s, r) {
  const o = y("ui-icon"), l = y("RouterLink");
  return r.hasRouterTo ? (u(), v(l, {
    key: 0,
    to: i.to,
    custom: ""
  }, {
    default: _(({ href: a, navigate: c }) => [
      f("a", P({
        href: a,
        class: r.itemClasses,
        "aria-current": i.active ? "page" : void 0,
        "aria-disabled": i.disabled ? "true" : void 0,
        tabindex: i.disabled ? -1 : void 0
      }, r.forwardedAttrs, {
        onClick: (h) => r.onRouterLinkClick(h, c)
      }), [
        r.usesCubedCenterLayout ? (u(), d("span", xf, [
          i.prefixIcon ? (u(), v(o, {
            key: 0,
            size: r.cubedIconSize,
            name: i.prefixIcon
          }, null, 8, ["size", "name"])) : i.suffixIcon ? (u(), v(o, {
            key: 1,
            size: r.cubedIconSize,
            name: i.suffixIcon
          }, null, 8, ["size", "name"])) : b(e.$slots, "default", { key: 2 })
        ])) : (u(), d(S, { key: 1 }, [
          i.prefixIcon ? (u(), d("span", wf, [
            w(o, {
              size: r.inlineIconSize,
              name: i.prefixIcon
            }, null, 8, ["size", "name"])
          ])) : m("", !0),
          f("span", {
            class: k(r.textContentClass)
          }, [
            b(e.$slots, "default")
          ], 2),
          i.suffixIcon ? (u(), d("span", Sf, [
            w(o, {
              size: r.inlineIconSize,
              name: i.suffixIcon
            }, null, 8, ["size", "name"])
          ])) : m("", !0)
        ], 64))
      ], 16, kf)
    ]),
    _: 3
  }, 8, ["to"])) : (u(), d("button", P({
    key: 1,
    type: i.nativeType,
    class: r.itemClasses,
    disabled: i.disabled || void 0,
    "aria-current": i.active ? "page" : void 0
  }, r.forwardedAttrs, {
    onClick: t[0] || (t[0] = (...a) => r.onClick && r.onClick(...a))
  }), [
    r.usesCubedCenterLayout ? (u(), d("span", Tf, [
      i.prefixIcon ? (u(), v(o, {
        key: 0,
        size: r.cubedIconSize,
        name: i.prefixIcon
      }, null, 8, ["size", "name"])) : i.suffixIcon ? (u(), v(o, {
        key: 1,
        size: r.cubedIconSize,
        name: i.suffixIcon
      }, null, 8, ["size", "name"])) : b(e.$slots, "default", { key: 2 })
    ])) : (u(), d(S, { key: 1 }, [
      i.prefixIcon ? (u(), d("span", If, [
        w(o, {
          size: r.inlineIconSize,
          name: i.prefixIcon
        }, null, 8, ["size", "name"])
      ])) : m("", !0),
      f("span", {
        class: k(r.textContentClass)
      }, [
        b(e.$slots, "default")
      ], 2),
      i.suffixIcon ? (u(), d("span", Lf, [
        w(o, {
          size: r.inlineIconSize,
          name: i.suffixIcon
        }, null, 8, ["size", "name"])
      ])) : m("", !0)
    ], 64))
  ], 16, Cf));
}
const Mf = /* @__PURE__ */ x(_f, [["render", zf]]), Af = Y("ui-slider"), Pf = {
  name: "Slider",
  mixins: [de],
  inheritAttrs: !1,
  props: {
    /** Tek değer; `range` açıkken `[alt, üst]` dizisi. */
    modelValue: {
      type: [Number, Array],
      default: 0
    },
    /** İki tutamaçlı aralık seçimi. Kapalıyken (varsayılan) yerel `input[type=range]` çizilir. */
    range: {
      type: Boolean,
      default: !1
    },
    /** `range`: iki tutamaç arasında korunacak en küçük fark (değer birimi). */
    minDistance: {
      type: Number,
      default: 0
    },
    /** `range`: `(value) => string` — tutamacın `aria-valuetext` metni (örn. para biçimi). */
    formatValue: {
      type: Function,
      default: null
    },
    min: {
      type: Number,
      default: 0
    },
    max: {
      type: Number,
      default: 100
    },
    step: {
      type: Number,
      default: 1
    },
    label: {
      type: String,
      default: ""
    },
    /** Sağ üstte gösterilen biçimlendirilmiş değer (örn. para string’i). */
    valueText: {
      type: String,
      default: ""
    },
    minLabel: {
      type: String,
      default: ""
    },
    maxLabel: {
      type: String,
      default: ""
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
  emits: ["update:modelValue", "input", "change"],
  data() {
    return {
      fallbackId: Af(),
      /** `range`: son dokunulan tutamaç üstte kalır (üst üste geldiklerinde tutulabilsin). */
      activeThumb: 1,
      /** `range`: sürüklenen tutamaç ve işaretçi kimliği. */
      rangeDrag: null
    };
  },
  computed: {
    resolvedId() {
      return this.id != null && this.id !== "" ? this.id : this.fallbackId;
    },
    hasValue() {
      return this.valueText != null && this.valueText !== "";
    },
    rootClass() {
      return z(
        "ui-slider",
        this.range && "ui-slider--range",
        this.disabled && "ui-slider--disabled",
        this.$attrs.class
      );
    },
    /** `range`: geçerli `[alt, üst]`; eksik / ters değerler sınırlara oturtulur. */
    rangeValue() {
      const e = Number(this.min), t = Number(this.max), i = Array.isArray(this.modelValue) ? this.modelValue : [];
      let n = Number.isFinite(Number(i[0])) && i[0] != null ? Number(i[0]) : e, s = Number.isFinite(Number(i[1])) && i[1] != null ? Number(i[1]) : t;
      return n = Math.min(t, Math.max(e, n)), s = Math.min(t, Math.max(e, s)), n <= s ? [n, s] : [s, n];
    },
    rangeGap() {
      const e = Number(this.max) - Number(this.min);
      return Math.min(Math.max(0, Number(this.minDistance) || 0), Math.max(0, e));
    },
    rangeThumbs() {
      const [e, t] = this.rangeValue, i = this.rangeGap, n = [
        M(this, "ui.slider.minThumb", "Minimum"),
        M(this, "ui.slider.maxThumb", "Maximum")
      ];
      return [e, t].map((s, r) => ({
        index: r,
        value: s,
        // Sınırlar diğer tutamaca göre daralır: tutamaçlar birbirini geçemez.
        min: r === 0 ? Number(this.min) : e + i,
        max: r === 0 ? t - i : Number(this.max),
        label: n[r],
        text: typeof this.formatValue == "function" ? String(this.formatValue(s)) : void 0,
        style: { "--ui-slider-thumb-pos": String(this.rangePercent(s) / 100) }
      }));
    },
    rangeFillStyle() {
      const [e, t] = this.rangeValue;
      return {
        insetInlineStart: `${this.rangePercent(e)}%`,
        insetInlineEnd: `${100 - this.rangePercent(t)}%`
      };
    },
    groupAriaLabel() {
      return this.$attrs["aria-label"] || this.label || void 0;
    },
    fillPercent() {
      const e = Number(this.max) - Number(this.min);
      if (e <= 0 || !Number.isFinite(Number(this.modelValue)))
        return 0;
      const t = (Number(this.modelValue) - Number(this.min)) / e * 100;
      return Math.min(100, Math.max(0, t));
    },
    passthroughAttrs() {
      const e = /* @__PURE__ */ new Set([
        "class",
        "style",
        "id",
        "type",
        "value",
        "min",
        "max",
        "step",
        "disabled"
      ]), t = {};
      for (const [i, n] of Object.entries(this.$attrs))
        e.has(i) || (t[i] = n);
      return t;
    }
  },
  methods: {
    onNativeInput(e) {
      const t = Number(e.target.value);
      this.notifyFormDirty(), this.$emit("update:modelValue", Number.isNaN(t) ? this.min : t), this.$emit("input", e);
    },
    onChange(e) {
      this.$emit("change", e);
    },
    rangePercent(e) {
      const t = Number(this.max) - Number(this.min);
      return t <= 0 ? 0 : Math.min(100, Math.max(0, (e - Number(this.min)) / t * 100));
    },
    /** Değeri adıma oturtur (kayan nokta artığı temizlenir). */
    snapToStep(e) {
      const t = Number(this.step) > 0 ? Number(this.step) : 1, i = Number(this.min), n = Math.round((e - i) / t) * t + i, s = (String(t).split(".")[1] || "").length;
      return Number(n.toFixed(Math.min(10, s + 2)));
    },
    /**
     * Tutamacı yeni değere taşır; diğer tutamaç ve `minDistance` sınırdır.
     * @returns {boolean} Değer değiştiyse `true`.
     */
    setRangeThumb(e, t) {
      const [i, n] = this.rangeValue, s = this.rangeGap, r = e === 0 ? Number(this.min) : i + s, o = e === 0 ? n - s : Number(this.max);
      if (o < r) return !1;
      let l = this.snapToStep(t);
      l = Math.min(o, Math.max(r, l));
      const a = e === 0 ? [l, n] : [i, l];
      return a[0] === i && a[1] === n ? !1 : (this.notifyFormDirty(), this.$emit("update:modelValue", a), !0);
    },
    emitRangeChange() {
      this.$nextTick(() => this.$emit("change", this.rangeValue.slice()));
    },
    isRtl() {
      return getComputedStyle(this.$el).direction === "rtl";
    },
    onRangeKeydown(e, t) {
      if (this.disabled) return;
      const i = Number(this.step) > 0 ? Number(this.step) : 1, n = this.isRtl() ? "ArrowLeft" : "ArrowRight", s = this.isRtl() ? "ArrowRight" : "ArrowLeft", r = this.rangeThumbs[t];
      let o;
      switch (e.key) {
        case n:
        case "ArrowUp":
          o = r.value + i;
          break;
        case s:
        case "ArrowDown":
          o = r.value - i;
          break;
        case "PageUp":
          o = r.value + i * 10;
          break;
        case "PageDown":
          o = r.value - i * 10;
          break;
        case "Home":
          o = r.min;
          break;
        case "End":
          o = r.max;
          break;
        default:
          return;
      }
      e.preventDefault(), this.setRangeThumb(t, o) && this.emitRangeChange();
    },
    /** İşaretçi konumundan değer — tutamaç yarı genişliği kadar iç pay (yerel range ile aynı yol). */
    rangeValueFromPointer(e) {
      const t = this.$refs.rail, i = t.getBoundingClientRect(), n = t.querySelector(".ui-slider-range-thumb"), s = n ? n.offsetWidth / 2 : 0, r = i.width - s * 2;
      if (!(r > 0)) return Number(this.min);
      const o = this.isRtl() ? i.right - e.clientX : e.clientX - i.left, l = Math.min(1, Math.max(0, (o - s) / r));
      return Number(this.min) + l * (Number(this.max) - Number(this.min));
    },
    onRangePointerDown(e) {
      var l, a, c;
      if (this.disabled || e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      const t = this.rangeValueFromPointer(e), [i, n] = this.rangeValue, s = (a = (l = e.target) == null ? void 0 : l.getAttribute) == null ? void 0 : a.call(l, "data-thumb");
      let r;
      i === n ? t < i ? r = 0 : t > n ? r = 1 : r = i >= Number(this.max) ? 0 : 1 : s != null ? r = Number(s) : r = Math.abs(t - i) <= Math.abs(t - n) ? 0 : 1, this.activeThumb = r;
      const o = this.$refs.rail;
      try {
        o.setPointerCapture(e.pointerId);
      } catch {
      }
      (c = o.querySelector(`[data-thumb="${r}"]`)) == null || c.focus({ preventScroll: !0 }), this.rangeDrag = { index: r, pointerId: e.pointerId, changed: !1 }, s == null && this.setRangeThumb(r, t) && (this.rangeDrag.changed = !0);
    },
    onRangePointerMove(e) {
      const t = this.rangeDrag;
      !t || t.pointerId !== e.pointerId || this.setRangeThumb(t.index, this.rangeValueFromPointer(e)) && (t.changed = !0);
    },
    onRangePointerEnd(e) {
      const t = this.rangeDrag;
      if (!(!t || t.pointerId !== e.pointerId)) {
        this.rangeDrag = null;
        try {
          this.$refs.rail.releasePointerCapture(e.pointerId);
        } catch {
        }
        t.changed && this.emitRangeChange();
      }
    }
  }
}, Ef = {
  key: 0,
  class: "ui-slider-header"
}, Of = {
  key: 0,
  class: "ui-form-label"
}, Df = {
  key: 1,
  class: "ui-slider-value"
}, Rf = {
  key: 1,
  class: "ui-slider-rail"
}, Vf = ["id", "value", "min", "max", "step", "disabled", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext", "aria-describedby"], Nf = ["id", "aria-label"], Bf = {
  class: "ui-slider-range-track",
  "aria-hidden": "true"
}, Ff = ["tabindex", "data-thumb", "aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext", "aria-disabled", "aria-describedby", "onKeydown", "onFocus"], $f = {
  key: 3,
  class: "ui-slider-scale"
}, Hf = { key: 0 }, Uf = { key: 1 };
function Kf(e, t, i, n, s, r) {
  const o = y("ui-progress");
  return u(), d("div", {
    class: k(r.rootClass)
  }, [
    i.label || r.hasValue ? (u(), d("div", Ef, [
      i.label ? (u(), d("span", Of, p(i.label), 1)) : m("", !0),
      r.hasValue ? (u(), d("span", Df, p(i.valueText), 1)) : m("", !0)
    ])) : m("", !0),
    i.range ? (u(), d("div", {
      key: 2,
      id: r.resolvedId,
      ref: "rail",
      class: "ui-slider-rail ui-slider-range-rail",
      role: "group",
      "aria-label": r.groupAriaLabel,
      onPointerdown: t[2] || (t[2] = (...l) => r.onRangePointerDown && r.onRangePointerDown(...l)),
      onPointermove: t[3] || (t[3] = (...l) => r.onRangePointerMove && r.onRangePointerMove(...l)),
      onPointerup: t[4] || (t[4] = (...l) => r.onRangePointerEnd && r.onRangePointerEnd(...l)),
      onPointercancel: t[5] || (t[5] = (...l) => r.onRangePointerEnd && r.onRangePointerEnd(...l)),
      onLostpointercapture: t[6] || (t[6] = (...l) => r.onRangePointerEnd && r.onRangePointerEnd(...l))
    }, [
      f("div", Bf, [
        f("div", {
          class: "ui-slider-range-fill",
          style: B(r.rangeFillStyle)
        }, null, 4)
      ]),
      (u(!0), d(S, null, I(r.rangeThumbs, (l) => (u(), d("div", {
        key: l.index,
        class: k(["ui-slider-range-thumb", s.activeThumb === l.index && "ui-slider-range-thumb--top"]),
        style: B(l.style),
        role: "slider",
        tabindex: i.disabled ? -1 : 0,
        "data-thumb": l.index,
        "aria-label": l.label,
        "aria-valuemin": l.min,
        "aria-valuemax": l.max,
        "aria-valuenow": l.value,
        "aria-valuetext": l.text,
        "aria-disabled": i.disabled ? "true" : void 0,
        "aria-describedby": i.ariaDescribedby,
        "aria-orientation": "horizontal",
        onKeydown: (a) => r.onRangeKeydown(a, l.index),
        onFocus: (a) => s.activeThumb = l.index
      }, null, 46, Ff))), 128))
    ], 40, Nf)) : (u(), d("div", Rf, [
      w(o, {
        type: "bar",
        size: "md",
        class: "ui-slider-progress",
        value: r.fillPercent,
        presentational: ""
      }, null, 8, ["value"]),
      f("input", P(r.passthroughAttrs, {
        id: r.resolvedId,
        value: i.modelValue,
        type: "range",
        class: "ui-slider-input",
        min: i.min,
        max: i.max,
        step: i.step,
        disabled: i.disabled,
        "aria-valuemin": i.min,
        "aria-valuemax": i.max,
        "aria-valuenow": i.modelValue,
        "aria-valuetext": i.valueText || String(i.modelValue),
        "aria-describedby": i.ariaDescribedby,
        onInput: t[0] || (t[0] = (...l) => r.onNativeInput && r.onNativeInput(...l)),
        onChange: t[1] || (t[1] = (...l) => r.onChange && r.onChange(...l))
      }), null, 16, Vf)
    ])),
    i.minLabel || i.maxLabel ? (u(), d("div", $f, [
      i.minLabel ? (u(), d("span", Hf, p(i.minLabel), 1)) : m("", !0),
      i.maxLabel ? (u(), d("span", Uf, p(i.maxLabel), 1)) : m("", !0)
    ])) : m("", !0)
  ], 2);
}
const Yf = /* @__PURE__ */ x(Pf, [["render", Kf]]), Wf = U, Gf = ["primary", "secondary", "success", "warning", "info", "danger"], Zf = ["soft", "surface", "plain"], Ut = {
  sm: "ui-display-sm",
  md: "ui-display-md",
  lg: "ui-display-lg"
}, qf = {
  name: "Stat",
  inheritAttrs: !1,
  props: {
    title: {
      type: String,
      default: ""
    },
    value: {
      type: [String, Number],
      default: ""
    },
    icon: {
      type: String,
      default: ""
    },
    iconType: me,
    /** Başlık ikonu tonu */
    color: {
      type: String,
      default: "",
      validator: (e) => !e || Gf.includes(e)
    },
    /** Başlık ikonu `ui-icon-tile` içinde, `color` zemininde */
    iconTile: {
      type: Boolean,
      default: !1
    },
    /** Yüzde değişim; `undefined` satırı gizler, `null` yerini korur */
    change: {
      type: Number,
      default: void 0
    },
    /** Hazır değişim metni (biçimlendirmeyi geçersiz kılar), ör. “Yeni dönem” */
    changeText: {
      type: String,
      default: ""
    },
    /** Değişimin yanındaki nötr açıklama, ör. “(₺1.250)” veya “dünden” */
    changeLabel: {
      type: String,
      default: ""
    },
    /** Azalış iyi (gider, iptal, bekleme süresi) */
    invertTrend: {
      type: Boolean,
      default: !1
    },
    /** `soft`: kart içi dolgulu kutu · `surface`: sayfa üzerinde kart yüzeyi · `plain`: kutusuz */
    variant: {
      type: String,
      default: "soft",
      validator: (e) => Zf.includes(e)
    },
    /** Değer ölçüsü (tavan): sm 16px · md 20px · lg 24px; dar kartta genişliğe göre küçülür */
    size: {
      type: String,
      default: "lg",
      validator: (e) => Wf.includes(e)
    },
    /** Kart tıklanabilir (`click` yayar; Enter / Space ile de çalışır) */
    interactive: {
      type: Boolean,
      default: !1
    },
    loading: {
      type: Boolean,
      default: !1
    },
    /**
     * Seçili metrik (sekme gibi kullanılan kartlar: Gelir / Gider). `interactive` ile birlikte
     * `aria-pressed` taşır; seçim dili (soluk primary zemin) uygulanır. Varsayılan `null`: seçim yok.
     */
    selected: {
      type: Boolean,
      default: null
    }
  },
  emits: ["click"],
  computed: {
    rootClass() {
      return z(
        "ui-stat",
        this.variant === "surface" ? "ui-surface ui-stat--surface" : "",
        this.variant === "plain" ? "ui-stat--plain" : "",
        this.interactive ? "ui-stat--interactive" : "",
        this.selected ? "ui-stat--selected" : "",
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const { class: e, onClick: t, ...i } = this.$attrs;
      return i;
    },
    valueClass() {
      return z("ui-stat-value", Ut[this.size] || Ut.lg);
    },
    numericChange() {
      if (this.change == null) return null;
      const e = Number(this.change);
      return Number.isFinite(e) ? e : null;
    },
    showChangeRow() {
      return this.change !== void 0 || !!this.changeText;
    },
    hasChangeContent() {
      return !!this.changeText || this.numericChange != null;
    },
    trend() {
      const e = this.numericChange;
      return e == null || e === 0 ? "neutral" : e > 0 !== this.invertTrend ? "positive" : "negative";
    },
    changeIcon() {
      const e = this.numericChange;
      return e == null || e === 0 ? "" : e > 0 ? "chart-line-up" : "chart-line-down";
    },
    changeDisplay() {
      var n;
      if (this.changeText) return this.changeText;
      const e = this.numericChange;
      if (e == null) return "";
      const t = ((n = this.$i18n) == null ? void 0 : n.locale) || void 0;
      return `${new Intl.NumberFormat(t, {
        maximumFractionDigits: 1,
        signDisplay: "exceptZero"
      }).format(e)}%`;
    },
    changeClass() {
      return z(
        "ui-stat-change",
        `ui-stat-change--${this.trend}`,
        this.hasChangeContent ? "" : "invisible"
      );
    }
  },
  methods: {
    onActivate(e) {
      !this.interactive || this.loading || this.$emit("click", e);
    }
  }
}, jf = ["role", "tabindex", "aria-pressed", "aria-busy"], Xf = {
  key: 0,
  class: "ui-stat-value-skeleton"
}, Qf = {
  key: 1,
  class: "ui-stat-change-label"
}, Jf = {
  key: 3,
  class: "ui-stat-body"
}, em = {
  key: 4,
  class: "ui-stat-footer"
};
function tm(e, t, i, n, s, r) {
  const o = y("ui-skeleton"), l = y("ui-icon"), a = y("ui-field");
  return u(), d("div", P({
    class: r.rootClass,
    role: i.interactive ? "button" : void 0,
    tabindex: i.interactive ? 0 : void 0,
    "aria-pressed": i.interactive && i.selected != null ? String(!!i.selected) : void 0,
    "aria-busy": i.loading ? "true" : void 0
  }, r.passthroughAttrs, {
    onClick: t[0] || (t[0] = (...c) => r.onActivate && r.onActivate(...c)),
    onKeydown: [
      t[1] || (t[1] = Ce(Z((...c) => r.onActivate && r.onActivate(...c), ["prevent"]), ["enter"])),
      t[2] || (t[2] = Ce(Z((...c) => r.onActivate && r.onActivate(...c), ["prevent"]), ["space"]))
    ]
  }), [
    w(a, {
      card: i.variant === "soft",
      fill: "",
      title: i.title,
      icon: i.icon,
      "icon-type": i.iconType,
      "icon-tone": i.color || void 0,
      "icon-tile": i.iconTile
    }, {
      default: _(() => [
        i.loading ? (u(), d("span", Xf, [
          w(o, {
            variant: "line",
            size: "md"
          })
        ])) : (u(), d("p", {
          key: 1,
          class: k(r.valueClass)
        }, [
          b(e.$slots, "value", {}, () => [
            E(p(i.value), 1)
          ])
        ], 2)),
        r.showChangeRow ? (u(), d("p", {
          key: 2,
          class: k(r.changeClass)
        }, [
          r.hasChangeContent ? (u(), d(S, { key: 0 }, [
            r.changeIcon ? (u(), v(l, {
              key: 0,
              name: r.changeIcon,
              size: "xs",
              "aria-hidden": "true"
            }, null, 8, ["name"])) : m("", !0),
            f("span", null, p(r.changeDisplay), 1),
            i.changeLabel ? (u(), d("span", Qf, p(i.changeLabel), 1)) : m("", !0)
          ], 64)) : (u(), d(S, { key: 1 }, [
            E(p(" "))
          ], 64))
        ], 2)) : m("", !0),
        e.$slots.default ? (u(), d("div", Jf, [
          b(e.$slots, "default")
        ])) : m("", !0),
        e.$slots.footer ? (u(), d("div", em, [
          b(e.$slots, "footer")
        ])) : m("", !0)
      ]),
      _: 3
    }, 8, ["card", "title", "icon", "icon-type", "icon-tone", "icon-tile"])
  ], 16, jf);
}
const im = /* @__PURE__ */ x(qf, [["render", tm]]), rm = [1, 2, 3, 4], nm = [1, 2, 3], sm = {
  name: "StatGroup",
  inheritAttrs: !1,
  props: {
    /** Geniş ekrandaki en fazla sütun sayısı */
    columns: {
      type: Number,
      default: 3,
      validator: (e) => rm.includes(e)
    },
    /** Dar ekranda en az sütun sayısı; `2` mobilde de metrikleri ikişer dizer */
    minColumns: {
      type: Number,
      default: 1,
      validator: (e) => nm.includes(e)
    },
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  computed: {
    rootClass() {
      return z(
        "ui-stat-group",
        `ui-stat-group--cols-${this.columns}`,
        this.minColumns > 1 ? `ui-stat-group--min-cols-${this.minColumns}` : "",
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  }
}, am = ["aria-label"];
function lm(e, t, i, n, s, r) {
  return u(), d("div", P({
    class: r.rootClass,
    role: "group",
    "aria-label": i.ariaLabel || void 0
  }, r.passthroughAttrs), [
    b(e.$slots, "default")
  ], 16, am);
}
const om = /* @__PURE__ */ x(sm, [["render", lm]]), um = {
  name: "Step",
  props: {
    /** Adım paneli görünür mü */
    active: {
      type: Boolean,
      default: !1
    },
    /** Görünür olduğunda ilk form alanına odaklan (dialog içinde toolbar birincil alanı dahil) */
    autofocus: {
      type: Boolean,
      default: !0
    }
  },
  watch: {
    active(e, t) {
      e && t === !1 && this.scheduleFocus();
    }
  },
  methods: {
    resolveFocusRoot() {
      const e = this.$refs.root;
      return e instanceof HTMLElement ? e.closest(".ui-dialog-panel") || e.closest(".ui-sheet-panel") || e.closest(".ui-card") || e : null;
    },
    scheduleFocus() {
      !this.autofocus || !this.active || ei() || this.$nextTick(() => {
        requestAnimationFrame(() => {
          if (!this.active) return;
          const e = this.resolveFocusRoot();
          e && di(e);
        });
      });
    }
  }
}, dm = {
  ref: "root",
  class: "ui-step"
};
function cm(e, t, i, n, s, r) {
  return gi((u(), d("div", dm, [
    b(e.$slots, "default")
  ], 512)), [
    [bi, i.active]
  ]);
}
const hm = /* @__PURE__ */ x(um, [["render", cm]]), fm = ["horizontal", "vertical"], mm = ["default", "pills"], pm = {
  name: "Stepper",
  mixins: [K],
  inheritAttrs: !1,
  props: {
    modelValue: {
      type: Number,
      default: 0
    },
    steps: {
      type: Array,
      required: !0
    },
    /**
     * `default` — daire + başlık (yatay / dikey).
     * `pills` — hap ilerleme + `2/5 - Adım` etiketi (modal / kayıt formları için tercih).
     */
    variant: {
      type: String,
      default: "default",
      validator: (e) => mm.includes(e)
    },
    direction: {
      type: String,
      default: "horizontal",
      validator: (e) => fm.includes(e)
    },
    interactive: {
      type: Boolean,
      default: !1
    },
    /** `pills` varyantında sağdaki `1/5 - Adım` metni */
    showLabel: {
      type: Boolean,
      default: !0
    },
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  computed: {
    normalizedSteps() {
      return (Array.isArray(this.steps) ? this.steps : []).map((t) => ({
        title: (t == null ? void 0 : t.title) ?? "",
        description: (t == null ? void 0 : t.description) ?? "",
        icon: (t == null ? void 0 : t.icon) ?? null,
        iconType: (t == null ? void 0 : t.iconType) ?? we(this.uiDefaults, void 0)
      }));
    },
    rootClass() {
      return z(
        "ui-stepper",
        this.variant === "pills" && "ui-stepper--pills",
        this.variant === "pills" && this.interactive && "ui-stepper--interactive",
        this.variant === "default" && this.direction === "vertical" && "ui-stepper--vertical",
        this.variant === "default" && this.direction === "horizontal" && "ui-stepper--horizontal",
        this.$attrs.class
      );
    },
    currentStep() {
      const e = Math.min(this.normalizedSteps.length - 1, Math.max(0, this.modelValue));
      return this.normalizedSteps[e] ?? { title: "" };
    },
    pillsLabel() {
      const e = this.normalizedSteps.length;
      return `${Math.min(e, Math.max(1, this.modelValue + 1))}/${e} - ${this.currentStep.title}`;
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  },
  methods: {
    go(e) {
      if (!this.interactive) return;
      const t = this.normalizedSteps.length - 1, i = Math.min(t, Math.max(0, e));
      this.$emit("update:modelValue", i);
    },
    pillClass(e) {
      const t = this.modelValue;
      return e < t ? "ui-stepper-pill--complete" : e === t ? "ui-stepper-pill--current" : "ui-stepper-pill--upcoming";
    },
    indicatorClass(e) {
      const t = this.modelValue;
      return e < t ? "ui-stepper-indicator--complete" : e === t ? "ui-stepper-indicator--current" : "ui-stepper-indicator--upcoming";
    },
    railBeforeClass(e) {
      return this.modelValue >= e ? "ui-stepper-rail--done" : "ui-stepper-rail--todo";
    },
    railAfterClass(e) {
      return this.modelValue > e ? "ui-stepper-rail--done" : "ui-stepper-rail--todo";
    },
    verticalRailClass(e) {
      return this.modelValue > e ? "ui-stepper-rail--done" : "ui-stepper-rail--todo";
    }
  }
}, gm = ["role", "aria-label"], bm = { class: "ui-stepper-pills-track" }, ym = {
  key: 0,
  class: "ui-stepper-pills-label"
}, vm = { class: "flex w-full min-w-0 items-center justify-center" }, _m = {
  key: 1,
  class: "ui-stepper-rail-spacer w-4 shrink-0",
  "aria-hidden": "true"
}, km = {
  key: 1,
  class: "tabular-nums"
}, xm = {
  key: 3,
  class: "ui-stepper-rail-spacer w-4 shrink-0",
  "aria-hidden": "true"
}, wm = { class: "ui-stepper-title ui-stepper-title--horizontal" }, Sm = {
  key: 0,
  class: "ui-stepper-description ui-stepper-description--horizontal"
}, Cm = { class: "flex flex-col items-center" }, Tm = {
  key: 1,
  class: "tabular-nums"
}, Im = { class: "ui-stepper-copy ui-stepper-copy--vertical min-w-0 flex-1" }, Lm = { class: "ui-stepper-title" }, zm = {
  key: 0,
  class: "ui-stepper-description"
};
function Mm(e, t, i, n, s, r) {
  const o = y("ui-icon");
  return u(), d("div", P({
    class: r.rootClass,
    role: i.variant === "pills" ? "group" : "list",
    "aria-label": i.ariaLabel
  }, r.passthroughAttrs), [
    i.variant === "pills" ? (u(), d(S, { key: 0 }, [
      f("div", bm, [
        (u(!0), d(S, null, I(r.normalizedSteps, (l, a) => (u(), v(ne(i.interactive ? "button" : "span"), P({
          key: a,
          class: ["ui-stepper-pill", r.pillClass(a)],
          "aria-current": i.interactive && a === i.modelValue ? "step" : void 0,
          "aria-label": i.interactive ? l.title : void 0,
          "aria-hidden": i.interactive ? void 0 : "true"
        }, { ref_for: !0 }, i.interactive ? { type: "button" } : {}, {
          onClick: (c) => i.interactive ? r.go(a) : void 0
        }), null, 16, ["class", "aria-current", "aria-label", "aria-hidden", "onClick"]))), 128))
      ]),
      i.showLabel ? (u(), d("p", ym, p(r.pillsLabel), 1)) : m("", !0)
    ], 64)) : i.direction === "horizontal" ? (u(!0), d(S, { key: 1 }, I(r.normalizedSteps, (l, a) => (u(), d("div", {
      key: a,
      class: "ui-stepper-item ui-stepper-item--horizontal flex min-w-0 flex-1 flex-col items-center text-center",
      role: "listitem"
    }, [
      f("div", vm, [
        a > 0 ? (u(), d("span", {
          key: 0,
          class: k(["ui-stepper-rail ui-stepper-rail--h", r.railBeforeClass(a)]),
          "aria-hidden": "true"
        }, null, 2)) : (u(), d("span", _m)),
        (u(), v(ne(i.interactive ? "button" : "div"), P({
          class: ["ui-stepper-indicator shrink-0", r.indicatorClass(a)],
          "aria-current": a === i.modelValue ? "step" : void 0,
          "aria-label": l.title
        }, { ref_for: !0 }, i.interactive ? { type: "button" } : {}, {
          onClick: (c) => i.interactive ? r.go(a) : void 0
        }), {
          default: _(() => [
            l.icon ? (u(), v(o, {
              key: 0,
              name: l.icon,
              type: l.iconType || "light",
              size: "sm"
            }, null, 8, ["name", "type"])) : (u(), d("span", km, p(a + 1), 1))
          ]),
          _: 2
        }, 1040, ["class", "aria-current", "aria-label", "onClick"])),
        a < r.normalizedSteps.length - 1 ? (u(), d("span", {
          key: 2,
          class: k(["ui-stepper-rail ui-stepper-rail--h", r.railAfterClass(a)]),
          "aria-hidden": "true"
        }, null, 2)) : (u(), d("span", xm))
      ]),
      f("p", wm, p(l.title), 1),
      l.description ? (u(), d("p", Sm, p(l.description), 1)) : m("", !0)
    ]))), 128)) : (u(!0), d(S, { key: 2 }, I(r.normalizedSteps, (l, a) => (u(), d("div", {
      key: a,
      class: "ui-stepper-item ui-stepper-item--vertical flex gap-3",
      role: "listitem"
    }, [
      f("div", Cm, [
        (u(), v(ne(i.interactive ? "button" : "div"), P({
          class: ["ui-stepper-indicator shrink-0", r.indicatorClass(a)],
          "aria-current": a === i.modelValue ? "step" : void 0,
          "aria-label": l.title
        }, { ref_for: !0 }, i.interactive ? { type: "button" } : {}, {
          onClick: (c) => i.interactive ? r.go(a) : void 0
        }), {
          default: _(() => [
            l.icon ? (u(), v(o, {
              key: 0,
              name: l.icon,
              type: l.iconType || "light",
              size: "sm"
            }, null, 8, ["name", "type"])) : (u(), d("span", Tm, p(a + 1), 1))
          ]),
          _: 2
        }, 1040, ["class", "aria-current", "aria-label", "onClick"])),
        a < r.normalizedSteps.length - 1 ? (u(), d("span", {
          key: 0,
          class: k(["ui-stepper-vrail", r.verticalRailClass(a)]),
          "aria-hidden": "true"
        }, null, 2)) : m("", !0)
      ]),
      f("div", Im, [
        f("p", Lm, p(l.title), 1),
        l.description ? (u(), d("p", zm, p(l.description), 1)) : m("", !0)
      ])
    ]))), 128))
  ], 16, gm);
}
const Am = /* @__PURE__ */ x(pm, [["render", Mm]]), Pm = {
  name: "Table",
  inheritAttrs: !1,
  props: {
    /**
     * Sütun başlıkları sayfa kayarken görünür kalır (masaüstü). Üst boşluk `--ui-table-sticky-top`,
     * zemin `--ui-table-sticky-bg` ile ayarlanır.
     */
    stickyHeader: {
      type: Boolean,
      default: !1
    }
  },
  computed: {
    scrollClass() {
      return z("ui-table-scroll", this.stickyHeader && "ui-table-scroll--sticky-head");
    },
    rootClass() {
      return z("ui-table", this.$attrs.class);
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  }
};
function Em(e, t, i, n, s, r) {
  return u(), d("div", {
    class: k(r.scrollClass)
  }, [
    f("table", P({ class: r.rootClass }, r.passthroughAttrs), [
      b(e.$slots, "default")
    ], 16)
  ], 2);
}
const Om = /* @__PURE__ */ x(Pm, [["render", Em]]), Dm = {
  name: "TableBody"
}, Rm = { class: "ui-table-body" };
function Vm(e, t, i, n, s, r) {
  return u(), d("tbody", Rm, [
    b(e.$slots, "default")
  ]);
}
const Nm = /* @__PURE__ */ x(Dm, [["render", Vm]]), Bm = ["left", "center", "right"], Fm = ["title", "secondary", "body"], $m = {
  name: "TableCell",
  props: {
    colspan: {
      type: Number,
      default: 0
    },
    align: {
      type: String,
      default: "left",
      validator: (e) => Bm.includes(e)
    },
    tone: {
      type: String,
      default: "",
      validator: (e) => e === "" || Fm.includes(e)
    },
    iconCol: {
      type: Boolean,
      default: !1
    },
    empty: {
      type: Boolean,
      default: !1
    },
    /** Seçim (onay kutusu) sütunu: dar, sabit genişlik. */
    selectCol: {
      type: Boolean,
      default: !1
    }
  },
  computed: {
    rootClass() {
      return z(
        "ui-table-cell",
        this.iconCol && "ui-table-cell--icon-col",
        this.empty && "ui-table-cell--empty",
        this.selectCol && "ui-table-cell--select",
        this.align === "center" && "ui-table-cell--align-center",
        this.align === "right" && "ui-table-cell--align-end",
        this.tone === "title" && "ui-table-cell--tone-title",
        this.tone === "secondary" && "ui-table-cell--tone-secondary",
        this.tone === "body" && "ui-table-cell--tone-body",
        this.$attrs.class
      );
    }
  }
}, Hm = ["colspan"];
function Um(e, t, i, n, s, r) {
  return u(), d("td", {
    colspan: i.colspan > 0 ? i.colspan : void 0,
    class: k(r.rootClass)
  }, [
    b(e.$slots, "default")
  ], 10, Hm);
}
const Km = /* @__PURE__ */ x($m, [["render", Um]]), Ym = ["left", "center", "right"], Wm = ["sm", "md", "lg"], Gm = {
  name: "TableHead",
  props: {
    align: {
      type: String,
      default: "left",
      validator: (e) => Ym.includes(e)
    },
    width: {
      type: String,
      default: ""
    },
    iconCol: {
      type: Boolean,
      default: !1
    },
    /** Seçim (onay kutusu) sütunu: dar, sabit genişlik. */
    selectCol: {
      type: Boolean,
      default: !1
    }
  },
  computed: {
    rootClass() {
      return z(
        "ui-table-head",
        this.iconCol && "ui-table-head--icon-col",
        this.selectCol && "ui-table-head--select",
        this.align === "center" && "ui-table-head--align-center",
        this.align === "right" && "ui-table-head--align-end",
        !this.iconCol && this.width === "sm" && "ui-table-head--w-sm",
        !this.iconCol && this.width === "md" && "ui-table-head--w-md",
        !this.iconCol && this.width === "lg" && "ui-table-head--w-lg",
        this.$attrs.class
      );
    },
    widthStyle() {
      if (!(this.iconCol || Wm.includes(this.width)) && this.width)
        return { width: this.width, minWidth: this.width };
    }
  }
};
function Zm(e, t, i, n, s, r) {
  return u(), d("th", {
    class: k(r.rootClass),
    style: B(r.widthStyle)
  }, [
    b(e.$slots, "default")
  ], 6);
}
const qm = /* @__PURE__ */ x(Gm, [["render", Zm]]), jm = {
  name: "TableHeader",
  props: {
    sticky: {
      type: Boolean,
      default: !1
    }
  },
  computed: {
    rootClass() {
      return z(this.sticky && "ui-table-header--sticky", this.$attrs.class);
    }
  }
};
function Xm(e, t, i, n, s, r) {
  return u(), d("thead", {
    class: k(r.rootClass)
  }, [
    b(e.$slots, "default")
  ], 2);
}
const Qm = /* @__PURE__ */ x(jm, [["render", Xm]]), Jm = {
  name: "TablePagination",
  props: {
    currentPage: {
      type: Number,
      default: 1
    },
    lastPage: {
      type: Number,
      default: 1
    },
    metaText: {
      type: String,
      default: ""
    },
    pageLabel: {
      type: String,
      default: ""
    },
    prevAriaLabel: {
      type: String,
      default: ""
    },
    nextAriaLabel: {
      type: String,
      default: ""
    }
  },
  emits: ["prev", "next"],
  computed: {
    canPrev() {
      return this.currentPage > 1;
    },
    canNext() {
      return this.currentPage < this.lastPage;
    }
  }
}, ep = { class: "ui-table-pagination" }, tp = { class: "ui-table-pagination-meta" }, ip = { class: "ui-table-pagination-nav" }, rp = { class: "ui-table-pagination-page" };
function np(e, t, i, n, s, r) {
  const o = y("ui-button");
  return u(), d("div", ep, [
    f("div", tp, [
      b(e.$slots, "meta", {}, () => [
        E(p(i.metaText), 1)
      ])
    ]),
    f("div", ip, [
      w(o, {
        type: "button",
        variant: "outline",
        color: "secondary",
        size: "sm",
        cubed: "",
        "prefix-icon": "chevron-left",
        class: "ui-icon--dir",
        disabled: !r.canPrev,
        "aria-label": i.prevAriaLabel,
        onClick: t[0] || (t[0] = (l) => e.$emit("prev"))
      }, null, 8, ["disabled", "aria-label"]),
      f("div", rp, p(i.pageLabel), 1),
      w(o, {
        type: "button",
        variant: "outline",
        color: "secondary",
        size: "sm",
        cubed: "",
        "prefix-icon": "chevron-right",
        class: "ui-icon--dir",
        disabled: !r.canNext,
        "aria-label": i.nextAriaLabel,
        onClick: t[1] || (t[1] = (l) => e.$emit("next"))
      }, null, 8, ["disabled", "aria-label"])
    ])
  ]);
}
const sp = /* @__PURE__ */ x(Jm, [["render", np]]), ap = ["none", "soft", "strong"], lp = [
  "a[href]",
  "button",
  "input",
  "select",
  "textarea",
  "label",
  "summary",
  '[role="button"]',
  '[role="link"]',
  '[role="menu"]',
  '[role="menuitem"]',
  '[role="checkbox"]',
  '[role="switch"]',
  '[role="combobox"]',
  '[contenteditable="true"]',
  "[data-row-click-ignore]"
].join(","), op = {
  name: "TableRow",
  props: {
    hover: {
      type: String,
      default: void 0,
      validator: (e) => e == null || ap.includes(e)
    },
    clickable: {
      type: Boolean,
      default: !1
    },
    /**
     * Satır bir eylem taşır: odaklanabilir (`tabindex="0"`), Enter / Boşluk `click` yayar,
     * iç denetimlere (düğme, bağlantı, alan) yapılan tıklama satırı tetiklemez.
     */
    interactive: {
      type: Boolean,
      default: !1
    },
    selected: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["click"],
  computed: {
    rootClass() {
      return z(
        "ui-table-row",
        this.hover === "none" && "ui-table-row--no-hover",
        this.hover === "soft" && "ui-table-row--soft-hover",
        this.hover === "strong" && "ui-table-row--strong-hover",
        this.interactive && "ui-table-row--interactive",
        this.clickable && "ui-table-row--clickable",
        this.selected && "ui-table-row--selected",
        this.$attrs.class
      );
    }
  },
  methods: {
    isFromInnerControl(e) {
      const t = e.target;
      if (!(t instanceof Element) || t === this.$el) return !1;
      const i = t.closest(lp);
      return !!(i && i !== this.$el && this.$el.contains(i));
    },
    onClick(e) {
      this.interactive && this.isFromInnerControl(e) || this.$emit("click", e);
    },
    siblingRows() {
      const e = this.$el.closest("table");
      return e ? Array.from(e.querySelectorAll("tr.ui-table-row--interactive")).filter(
        (t) => t.closest("table") === e
      ) : [this.$el];
    },
    onKeydown(e) {
      if (!this.interactive || e.target !== this.$el || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault(), this.$emit("click", e);
        return;
      }
      const i = { ArrowDown: 1, ArrowUp: -1, Home: "first", End: "last" }[e.key];
      if (i === void 0) return;
      const n = this.siblingRows(), s = n.indexOf(this.$el);
      let r = s;
      i === "first" ? r = 0 : i === "last" ? r = n.length - 1 : r = Math.min(n.length - 1, Math.max(0, s + i)), e.preventDefault(), n[r] && n[r] !== this.$el && n[r].focus();
    }
  }
}, up = ["tabindex"];
function dp(e, t, i, n, s, r) {
  return u(), d("tr", {
    class: k(r.rootClass),
    tabindex: i.interactive ? 0 : void 0,
    onClick: t[0] || (t[0] = (...o) => r.onClick && r.onClick(...o)),
    onKeydown: t[1] || (t[1] = (...o) => r.onKeydown && r.onKeydown(...o))
  }, [
    b(e.$slots, "default")
  ], 42, up);
}
const cp = /* @__PURE__ */ x(op, [["render", dp]]), hp = {
  name: "TabPanel",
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
    }
  },
  computed: {
    isActive() {
      return this.uiTabs ? this.uiTabs.isSelected(this.value) : !1;
    },
    panelDomId() {
      return this.uiTabs ? this.uiTabs.panelId(this.value) : void 0;
    },
    triggerDomId() {
      return this.uiTabs ? this.uiTabs.triggerId(this.value) : void 0;
    },
    panelClass() {
      return z("ui-tab-panel min-w-0 flex-1 outline-none", this.$attrs.class);
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  },
  mounted() {
    !this.uiTabs && typeof import.meta < "u";
  }
}, fp = ["id", "aria-labelledby"];
function mp(e, t, i, n, s, r) {
  return gi((u(), d("div", P({
    role: "tabpanel",
    id: r.panelDomId,
    "aria-labelledby": r.triggerDomId,
    class: r.panelClass
  }, r.passthroughAttrs), [
    b(e.$slots, "default")
  ], 16, fp)), [
    [bi, r.isActive]
  ]);
}
const pp = /* @__PURE__ */ x(hp, [["render", mp]]), Kt = Symbol("uiThemeMode"), gp = {
  name: "ThemeProvider",
  inheritAttrs: !1,
  inject: {
    parentDefaults: { from: ht, default: () => ct },
    parentMode: { from: Kt, default: null }
  },
  provide() {
    return {
      [ht]: this.providedDefaults,
      [Kt]: Zr(() => this.resolvedMode),
      [Ji]: () => this.$refs.portal || null
    };
  },
  props: {
    /** Kayıtlı tema id'si veya `defineTheme` paketi; verilmezse yalnızca mod / override uygulanır. */
    theme: { type: [String, Object], default: null },
    /** `light` | `dark` | `system` (cihaz ayarı); verilmezse üst provider veya belge kökü. */
    mode: {
      type: String,
      default: null,
      validator: (e) => e == null || e === "light" || e === "dark" || e === "system"
    },
    /** Token override'ları — düz harita veya `{ light, dark }`. */
    overrides: { type: Object, default: null },
    /** Bileşen varsayılanı override'ları (`iconType`, `buttonRounded`, …). */
    defaults: { type: Object, default: null },
    /** Kökte `--background` dolgusu. */
    background: { type: Boolean, default: !1 },
    tag: { type: String, default: "div" }
  },
  data() {
    return {
      documentDark: !1,
      systemDark: !1,
      providedDefaults: st({ ...ct })
    };
  },
  computed: {
    pkg() {
      return this.theme ? Se(this.theme) : null;
    },
    themeId() {
      var e;
      return ((e = this.pkg) == null ? void 0 : e.id) ?? null;
    },
    resolvedMode() {
      if (this.mode === "system") return this.systemDark ? "dark" : "light";
      if (this.mode) return this.mode;
      const e = Gr(this.parentMode);
      return e || (this.documentDark ? "dark" : "light");
    },
    cssVars() {
      return { ...this.pkg ? Re(this.pkg, this.resolvedMode) : {}, ...Qi(this.overrides, this.resolvedMode) };
    },
    mergedDefaults() {
      var e;
      return Xi({
        ...this.parentDefaults,
        ...(e = this.pkg) == null ? void 0 : e.defaults,
        ...this.defaults
      });
    },
    passthroughAttrs() {
      const { class: e, style: t, ...i } = this.$attrs;
      return i;
    }
  },
  watch: {
    mergedDefaults: {
      immediate: !0,
      handler(e) {
        Object.assign(this.providedDefaults, e);
      }
    }
  },
  mounted() {
    var t;
    if (this.mode === "system" && typeof window < "u" && typeof window.matchMedia == "function") {
      const i = window.matchMedia("(prefers-color-scheme: dark)");
      this.systemDark = i.matches;
      const n = (s) => {
        this.systemDark = s.matches;
      };
      (t = i.addEventListener) == null || t.call(i, "change", n), this.stopSystemWatch = () => {
        var s;
        return (s = i.removeEventListener) == null ? void 0 : s.call(i, "change", n);
      };
    }
    if (this.mode || this.parentMode || typeof document > "u") return;
    const e = document.documentElement;
    this.documentDark = e.classList.contains("dark"), this.modeObserver = new MutationObserver(() => {
      this.documentDark = e.classList.contains("dark");
    }), this.modeObserver.observe(e, { attributes: !0, attributeFilter: ["class"] });
  },
  beforeUnmount() {
    var e, t;
    (e = this.modeObserver) == null || e.disconnect(), (t = this.stopSystemWatch) == null || t.call(this);
  }
}, bp = {
  ref: "portal",
  class: "ui-theme-provider-portal"
};
function yp(e, t, i, n, s, r) {
  return u(), v(ne(i.tag), P({
    class: ["ui-theme-provider", [
      { dark: r.resolvedMode === "dark", "ui-theme-provider--background": i.background },
      e.$attrs.class
    ]],
    "data-ui-theme": r.themeId,
    "data-ui-mode": r.resolvedMode,
    "data-ui-density": r.mergedDefaults.density === "compact" ? "compact" : void 0,
    style: r.cssVars
  }, r.passthroughAttrs), {
    default: _(() => [
      f("div", bp, null, 512),
      b(e.$slots, "default", {
        mode: r.resolvedMode,
        theme: r.pkg
      })
    ]),
    _: 3
  }, 16, ["class", "data-ui-theme", "data-ui-mode", "data-ui-density", "style"]);
}
const vp = /* @__PURE__ */ x(gp, [["render", yp]]);
function fe(e) {
  return String(e).padStart(2, "0");
}
function Mi(e, t = "HH:mm") {
  const i = /^(\d{1,2}):(\d{2})$/.exec(String(e || "").trim());
  if (!i) return String(e || "");
  const n = Number(i[1]), s = Number(i[2]);
  if (!Number.isFinite(n) || !Number.isFinite(s))
    return String(e || "");
  if (t === "HH:mm")
    return `${fe(n)}:${fe(s)}`;
  if (t === "h:mm a" || t === "h:mm A") {
    const r = n >= 12 ? "PM" : "AM";
    return `${n % 12 || 12}:${fe(s)} ${r}`;
  }
  return `${fe(n)}:${fe(s)}`;
}
function _p(e, t, i = "HH:mm") {
  return Mi(`${e}:${fe(t)}`, i);
}
const kp = Y("ui-timepicker"), Xe = 40;
function Qe(e) {
  return String(e).padStart(2, "0");
}
const xp = {
  name: "TimePicker",
  mixins: [K, de],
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
    /** `HH:mm` (24 saat) */
    modelValue: {
      type: String,
      default: ""
    },
    /** Adım (dakika) */
    stepMinutes: {
      type: Number,
      default: 15
    },
    placeholder: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    /**
     * true: tetikleyici/popover yok — tekerlek panelini doğrudan yerleştir.
     */
    embedded: {
      type: Boolean,
      default: !1
    },
    id: {
      type: String,
      default: void 0
    },
    /** `ui-popover` panel genişliği — dar zaman seçici için */
    popoverWidth: {
      type: [String, Number],
      default: "12.5rem"
    }
  },
  emits: ["update:modelValue", "change"],
  data() {
    return {
      fallbackId: kp(),
      menuOpen: !1,
      draftHour: 0,
      draftMinute: 0,
      wheelSyncing: !1
    };
  },
  computed: {
    resolvedId() {
      return this.id != null && this.id !== "" ? this.id : this.fallbackId;
    },
    hourOptions() {
      return Array.from({ length: 24 }, (e, t) => t);
    },
    minuteValues() {
      const e = Math.min(60, Math.max(1, Math.round(this.stepMinutes))), t = [];
      for (let i = 0; i < 60; i += e)
        t.push(i);
      return t;
    },
    hasValue() {
      return this.modelValue != null && this.modelValue !== "";
    },
    resolvedPlaceholder() {
      return this.placeholder != null && this.placeholder !== "" ? this.placeholder : M(this, "ui.timePicker.placeholder", "Select time");
    },
    hourAriaLabel() {
      return M(this, "ui.timePicker.hourAria", "Hour");
    },
    minuteAriaLabel() {
      return M(this, "ui.timePicker.minuteAria", "Minute");
    },
    resolvedTimeFormat() {
      return Jt(this.uiDefaults, void 0, "timeFormat");
    },
    display() {
      return this.menuOpen ? _p(this.draftHour, this.draftMinute, this.resolvedTimeFormat) : this.hasValue ? Mi(String(this.modelValue), this.resolvedTimeFormat) : this.resolvedPlaceholder;
    },
    supportsScrollEnd() {
      return typeof window > "u" ? !1 : "onscrollend" in window;
    }
  },
  watch: {
    menuOpen(e) {
      var t;
      if (e)
        this.returnFocusEl = Te(), this.applyModelToDraft(), this.$nextTick(() => {
          this.$nextTick(() => {
            var i, n, s;
            this.scrollWheelsToDraft(), this.bindWheelListeners(), (s = (n = (i = this.$refs.hourWheel) == null ? void 0 : i.closest('[role="spinbutton"]')) == null ? void 0 : n.focus) == null || s.call(n, { preventScroll: !0 });
          });
        });
      else {
        this.unbindWheelListeners();
        const i = document.activeElement, n = (t = this.$refs.hourWheel) == null ? void 0 : t.closest(".ui-timepicker-panel");
        (!i || i === document.body || n != null && n.contains(i)) && Ie(this.returnFocusEl), this.returnFocusEl = null;
      }
    },
    embedded: {
      immediate: !0,
      handler(e) {
        e && (this.applyModelToDraft(), this.$nextTick(() => {
          this.$nextTick(() => {
            this.scrollWheelsToDraft(), this.bindWheelListeners();
          });
        }));
      }
    },
    stepMinutes() {
      (this.menuOpen || this.embedded) && (this.applyModelToDraft(), this.$nextTick(() => {
        this.$nextTick(() => {
          this.scrollWheelsToDraft(), this.bindWheelListeners();
        });
      }));
    }
  },
  mounted() {
    this.embedded && (this.applyModelToDraft(), this.$nextTick(() => {
      this.$nextTick(() => {
        this.scrollWheelsToDraft(), this.bindWheelListeners();
      });
    }));
  },
  beforeUnmount() {
    clearTimeout(this._hourScrollTimer), clearTimeout(this._minuteScrollTimer), this.unbindWheelListeners();
  },
  methods: {
    pad2: Qe,
    applyModelToDraft() {
      const e = this.modelValue;
      let t = 0, i = 0;
      const n = /^(\d{1,2}):(\d{2})$/.exec(String(e ?? "").trim());
      n && (t = Math.min(23, Math.max(0, parseInt(n[1], 10))), i = Math.min(59, Math.max(0, parseInt(n[2], 10))));
      const s = this.minuteValues;
      let r = s[0] ?? 0, o = 999;
      for (const l of s) {
        const a = Math.abs(l - i);
        a < o && (o = a, r = l);
      }
      this.draftHour = t, this.draftMinute = r;
    },
    wheelItemHeight(e) {
      if (!e) return Xe;
      const t = e.querySelector(".ui-timepicker-wheel-item");
      if (!t) return Xe;
      const i = t.offsetHeight || t.getBoundingClientRect().height;
      return i > 0 ? i : Xe;
    },
    wheelSpacerTop(e) {
      if (!e) return 0;
      const t = e.querySelector(".ui-timepicker-wheel-spacer"), i = this.wheelItemHeight(e);
      if (!t) return (e.clientHeight - i) / 2;
      const n = parseFloat(window.getComputedStyle(t).paddingTop);
      return Number.isFinite(n) ? n : (e.clientHeight - i) / 2;
    },
    indexFromScroll(e, t) {
      const i = this.wheelItemHeight(e), n = this.wheelSpacerTop(e), s = e.scrollTop + e.clientHeight / 2, r = Math.round((s - n - i / 2) / i);
      return Math.min(t, Math.max(0, r));
    },
    scrollTopForIndex(e, t) {
      const i = this.wheelItemHeight(e), n = this.wheelSpacerTop(e);
      return Math.max(0, n + t * i + i / 2 - e.clientHeight / 2);
    },
    scrollWheelToIndex(e, t, { smooth: i = !1 } = {}) {
      if (!e) return;
      const n = this.scrollTopForIndex(e, t);
      i && typeof e.scrollTo == "function" ? e.scrollTo({ top: n, behavior: "smooth" }) : e.scrollTop = n;
    },
    scrollWheelsToDraft() {
      this.wheelSyncing = !0;
      const e = this.draftHour;
      let i = this.minuteValues.indexOf(this.draftMinute);
      i === -1 && (i = 0), this.scrollWheelToIndex(this.$refs.hourWheel, e), this.scrollWheelToIndex(this.$refs.minuteWheel, i), requestAnimationFrame(() => {
        this.scrollWheelToIndex(this.$refs.hourWheel, e), this.scrollWheelToIndex(this.$refs.minuteWheel, i), requestAnimationFrame(() => {
          this.wheelSyncing = !1;
        });
      });
    },
    /**
     * WAI-ARIA Spinbutton — ↑/↓ bir adım, PageUp/PageDown büyük adım (saat 6, dakika 4 adım),
     * Home/End en küçük / en büyük. Tekerlek de aynı değere kayar.
     */
    onSpinKeydown(e, t) {
      const i = t === "hour", n = i ? this.hourOptions.length : this.minuteValues.length;
      if (!n) return;
      const s = i ? this.draftHour : Math.max(0, this.minuteValues.indexOf(this.draftMinute)), r = i ? 6 : 4, o = { ArrowUp: s - 1, ArrowDown: s + 1, PageUp: s - r, PageDown: s + r, Home: 0, End: n - 1 };
      if (!(e.key in o)) return;
      e.preventDefault();
      const l = Math.min(n - 1, Math.max(0, o[e.key]));
      i ? this.selectHour(l) : this.selectMinute(l);
    },
    selectHour(e) {
      this.draftHour = e, this.wheelSyncing = !0, this.scrollWheelToIndex(this.$refs.hourWheel, e, { smooth: !0 }), window.setTimeout(() => {
        this.wheelSyncing = !1, this.emitDraft();
      }, 220);
    },
    selectMinute(e) {
      const t = this.minuteValues;
      if (!t.length) return;
      const i = Math.min(t.length - 1, Math.max(0, e));
      this.draftMinute = t[i], this.wheelSyncing = !0, this.scrollWheelToIndex(this.$refs.minuteWheel, i, { smooth: !0 }), window.setTimeout(() => {
        this.wheelSyncing = !1, this.emitDraft();
      }, 220);
    },
    bindWheelListeners() {
      this.unbindWheelListeners();
      const e = this.$refs.hourWheel, t = this.$refs.minuteWheel;
      !e || !t || (this.supportsScrollEnd ? (e.addEventListener("scroll", this.onHourScrollLive, { passive: !0 }), t.addEventListener("scroll", this.onMinuteScrollLive, { passive: !0 }), e.addEventListener("scrollend", this.onHourScrollEnd), t.addEventListener("scrollend", this.onMinuteScrollEnd), this._wheelUnsub = () => {
        e.removeEventListener("scroll", this.onHourScrollLive), t.removeEventListener("scroll", this.onMinuteScrollLive), e.removeEventListener("scrollend", this.onHourScrollEnd), t.removeEventListener("scrollend", this.onMinuteScrollEnd);
      }) : (e.addEventListener("scroll", this.onHourScrollLive, { passive: !0 }), t.addEventListener("scroll", this.onMinuteScrollLive, { passive: !0 }), e.addEventListener("scroll", this.onHourScrollDebounced, { passive: !0 }), t.addEventListener("scroll", this.onMinuteScrollDebounced, { passive: !0 }), this._wheelUnsub = () => {
        e.removeEventListener("scroll", this.onHourScrollLive), t.removeEventListener("scroll", this.onMinuteScrollLive), e.removeEventListener("scroll", this.onHourScrollDebounced), t.removeEventListener("scroll", this.onMinuteScrollDebounced);
      }));
    },
    unbindWheelListeners() {
      typeof this._wheelUnsub == "function" && (this._wheelUnsub(), this._wheelUnsub = null), clearTimeout(this._hourScrollTimer), clearTimeout(this._minuteScrollTimer);
    },
    onHourScrollLive() {
      if (this.wheelSyncing) return;
      const e = this.$refs.hourWheel;
      e && (this.draftHour = this.indexFromScroll(e, 23));
    },
    onMinuteScrollLive() {
      if (this.wheelSyncing) return;
      const e = this.$refs.minuteWheel, t = this.minuteValues;
      if (!e || !t.length) return;
      const i = this.indexFromScroll(e, t.length - 1);
      this.draftMinute = t[i];
    },
    onHourScrollDebounced() {
      this.wheelSyncing || (clearTimeout(this._hourScrollTimer), this._hourScrollTimer = setTimeout(() => this.finalizeHourScroll(), 240));
    },
    onMinuteScrollDebounced() {
      this.wheelSyncing || (clearTimeout(this._minuteScrollTimer), this._minuteScrollTimer = setTimeout(() => this.finalizeMinuteScroll(), 240));
    },
    onHourScrollEnd() {
      this.wheelSyncing || (clearTimeout(this._hourScrollTimer), this.finalizeHourScroll());
    },
    onMinuteScrollEnd() {
      this.wheelSyncing || (clearTimeout(this._minuteScrollTimer), this.finalizeMinuteScroll());
    },
    emitDraft() {
      const e = `${Qe(this.draftHour)}:${Qe(this.draftMinute)}`;
      e !== this.modelValue && (this.notifyFormDirty(), this.$emit("update:modelValue", e), this.$emit("change", e));
    },
    finalizeHourScroll() {
      const e = this.$refs.hourWheel;
      if (!e || this.wheelSyncing) return;
      const t = this.indexFromScroll(e, 23);
      this.draftHour = t;
      const i = this.scrollTopForIndex(e, t);
      Math.abs(e.scrollTop - i) > 0.5 && (e.scrollTop = i), this.emitDraft();
    },
    finalizeMinuteScroll() {
      const e = this.$refs.minuteWheel;
      if (!e || this.wheelSyncing) return;
      const t = this.minuteValues;
      if (!t.length) return;
      const i = this.indexFromScroll(e, t.length - 1);
      this.draftMinute = t[i];
      const n = this.scrollTopForIndex(e, i);
      Math.abs(e.scrollTop - n) > 0.5 && (e.scrollTop = n), this.emitDraft();
    }
  }
}, wp = {
  key: 0,
  class: "ui-timepicker-panel w-full"
}, Sp = { class: "ui-timepicker-wheels" }, Cp = { class: "ui-timepicker-wheels-row" }, Tp = ["aria-valuetext", "aria-valuenow", "aria-label"], Ip = {
  ref: "hourWheel",
  class: "ui-timepicker-wheel-viewport",
  tabindex: "-1"
}, Lp = { class: "ui-timepicker-wheel-spacer" }, zp = ["onClick"], Mp = ["aria-valuetext", "aria-valuenow", "aria-label"], Ap = {
  ref: "minuteWheel",
  class: "ui-timepicker-wheel-viewport",
  tabindex: "-1"
}, Pp = { class: "ui-timepicker-wheel-spacer" }, Ep = ["onClick"], Op = { class: "min-w-0 flex-1 truncate text-foreground" }, Dp = { class: "ui-timepicker-panel w-full p-2" }, Rp = { class: "ui-timepicker-wheels" }, Vp = { class: "ui-timepicker-wheels-row" }, Np = ["aria-valuetext", "aria-valuenow", "aria-label"], Bp = {
  ref: "hourWheel",
  class: "ui-timepicker-wheel-viewport",
  tabindex: "-1"
}, Fp = { class: "ui-timepicker-wheel-spacer" }, $p = ["onClick"], Hp = ["aria-valuetext", "aria-valuenow", "aria-label"], Up = {
  ref: "minuteWheel",
  class: "ui-timepicker-wheel-viewport",
  tabindex: "-1"
}, Kp = { class: "ui-timepicker-wheel-spacer" }, Yp = ["onClick"];
function Wp(e, t, i, n, s, r) {
  const o = y("ui-button"), l = y("ui-popover");
  return u(), d("div", {
    class: k([
      "ui-timepicker",
      i.embedded ? "ui-timepicker--embedded" : "",
      i.disabled ? "pointer-events-none opacity-50" : "",
      e.$attrs.class
    ])
  }, [
    i.embedded ? (u(), d("div", wp, [
      f("div", Sp, [
        t[6] || (t[6] = f("div", {
          class: "ui-timepicker-selection-band",
          "aria-hidden": "true"
        }, null, -1)),
        f("div", Cp, [
          f("div", {
            class: "min-h-0 min-w-0 flex-1",
            role: "spinbutton",
            tabindex: "0",
            "data-ui-spin": "hour",
            "aria-valuetext": r.pad2(s.draftHour),
            onKeydown: t[0] || (t[0] = (a) => r.onSpinKeydown(a, "hour")),
            "aria-valuenow": s.draftHour,
            "aria-valuemin": "0",
            "aria-valuemax": "23",
            "aria-label": r.hourAriaLabel
          }, [
            f("div", Ip, [
              f("div", Lp, [
                (u(!0), d(S, null, I(r.hourOptions, (a) => (u(), d("button", {
                  key: "h-" + a,
                  type: "button",
                  tabindex: "-1",
                  class: k([
                    "ui-timepicker-wheel-item",
                    a === s.draftHour ? "ui-timepicker-wheel-item--selected" : ""
                  ]),
                  onClick: (c) => r.selectHour(a)
                }, p(r.pad2(a)), 11, zp))), 128))
              ])
            ], 512)
          ], 40, Tp),
          t[5] || (t[5] = f("span", {
            class: "ui-timepicker-colon",
            "aria-hidden": "true"
          }, ":", -1)),
          f("div", {
            class: "min-h-0 min-w-0 flex-1",
            role: "spinbutton",
            tabindex: "0",
            "data-ui-spin": "minute",
            "aria-valuetext": r.pad2(s.draftMinute),
            onKeydown: t[1] || (t[1] = (a) => r.onSpinKeydown(a, "minute")),
            "aria-valuenow": s.draftMinute,
            "aria-valuemin": "0",
            "aria-valuemax": "59",
            "aria-label": r.minuteAriaLabel
          }, [
            f("div", Ap, [
              f("div", Pp, [
                (u(!0), d(S, null, I(r.minuteValues, (a, c) => (u(), d("button", {
                  key: "m-" + a,
                  type: "button",
                  tabindex: "-1",
                  class: k([
                    "ui-timepicker-wheel-item",
                    a === s.draftMinute ? "ui-timepicker-wheel-item--selected" : ""
                  ]),
                  onClick: (h) => r.selectMinute(c)
                }, p(r.pad2(a)), 11, Ep))), 128))
              ])
            ], 512)
          ], 40, Mp)
        ]),
        t[7] || (t[7] = f("div", {
          class: "ui-timepicker-wheels-fade ui-timepicker-wheels-fade--top",
          "aria-hidden": "true"
        }, null, -1)),
        t[8] || (t[8] = f("div", {
          class: "ui-timepicker-wheels-fade ui-timepicker-wheels-fade--bottom",
          "aria-hidden": "true"
        }, null, -1))
      ])
    ])) : (u(), v(l, {
      key: 1,
      presentation: i.presentation,
      open: s.menuOpen,
      "onUpdate:open": t[4] || (t[4] = (a) => s.menuOpen = a),
      placement: "bottom-start",
      "match-trigger-width": !1,
      width: i.popoverWidth,
      disabled: i.disabled
    }, {
      trigger: _(({ open: a, toggle: c, close: h }) => [
        b(e.$slots, "trigger", {
          open: a,
          toggle: c,
          close: h
        }, () => [
          w(o, {
            type: "button",
            id: r.resolvedId,
            variant: "solid",
            color: "input",
            block: "",
            "text-align": "left",
            "prefix-icon": "clock",
            disabled: i.disabled,
            "aria-expanded": a ? "true" : "false",
            "aria-haspopup": !0,
            onClick: c
          }, {
            default: _(() => [
              f("span", Op, p(r.display), 1)
            ]),
            _: 1
          }, 8, ["id", "disabled", "aria-expanded", "onClick"])
        ])
      ]),
      content: _(() => [
        f("div", Dp, [
          f("div", Rp, [
            t[10] || (t[10] = f("div", {
              class: "ui-timepicker-selection-band",
              "aria-hidden": "true"
            }, null, -1)),
            f("div", Vp, [
              f("div", {
                class: "min-h-0 min-w-0 flex-1",
                role: "spinbutton",
                tabindex: "0",
                "data-ui-spin": "hour",
                "aria-valuetext": r.pad2(s.draftHour),
                onKeydown: t[2] || (t[2] = (a) => r.onSpinKeydown(a, "hour")),
                "aria-valuenow": s.draftHour,
                "aria-valuemin": "0",
                "aria-valuemax": "23",
                "aria-label": r.hourAriaLabel
              }, [
                f("div", Bp, [
                  f("div", Fp, [
                    (u(!0), d(S, null, I(r.hourOptions, (a) => (u(), d("button", {
                      key: "h-" + a,
                      type: "button",
                      tabindex: "-1",
                      class: k([
                        "ui-timepicker-wheel-item",
                        a === s.draftHour ? "ui-timepicker-wheel-item--selected" : ""
                      ]),
                      onClick: (c) => r.selectHour(a)
                    }, p(r.pad2(a)), 11, $p))), 128))
                  ])
                ], 512)
              ], 40, Np),
              t[9] || (t[9] = f("span", {
                class: "ui-timepicker-colon",
                "aria-hidden": "true"
              }, ":", -1)),
              f("div", {
                class: "min-h-0 min-w-0 flex-1",
                role: "spinbutton",
                tabindex: "0",
                "data-ui-spin": "minute",
                "aria-valuetext": r.pad2(s.draftMinute),
                onKeydown: t[3] || (t[3] = (a) => r.onSpinKeydown(a, "minute")),
                "aria-valuenow": s.draftMinute,
                "aria-valuemin": "0",
                "aria-valuemax": "59",
                "aria-label": r.minuteAriaLabel
              }, [
                f("div", Up, [
                  f("div", Kp, [
                    (u(!0), d(S, null, I(r.minuteValues, (a, c) => (u(), d("button", {
                      key: "m-" + a,
                      type: "button",
                      tabindex: "-1",
                      class: k([
                        "ui-timepicker-wheel-item",
                        a === s.draftMinute ? "ui-timepicker-wheel-item--selected" : ""
                      ]),
                      onClick: (h) => r.selectMinute(c)
                    }, p(r.pad2(a)), 11, Yp))), 128))
                  ])
                ], 512)
              ], 40, Hp)
            ]),
            t[11] || (t[11] = f("div", {
              class: "ui-timepicker-wheels-fade ui-timepicker-wheels-fade--top",
              "aria-hidden": "true"
            }, null, -1)),
            t[12] || (t[12] = f("div", {
              class: "ui-timepicker-wheels-fade ui-timepicker-wheels-fade--bottom",
              "aria-hidden": "true"
            }, null, -1))
          ])
        ])
      ]),
      _: 3
    }, 8, ["presentation", "open", "width", "disabled"]))
  ], 2);
}
const Gp = /* @__PURE__ */ x(xp, [["render", Wp]]), Zp = ["horizontal", "vertical"], qp = {
  name: "Toolbar",
  inheritAttrs: !1,
  props: {
    direction: {
      type: String,
      default: "horizontal",
      validator: (e) => Zp.includes(e)
    },
    /** Yatay düzende sığmayan öğeler alt satıra kayar */
    wrap: {
      type: Boolean,
      default: !0
    },
    /** Verilirse `role="toolbar"` ile erişilebilir ad */
    ariaLabel: {
      type: String,
      default: ""
    }
  },
  computed: {
    rootClass() {
      return z(
        "ui-toolbar",
        `ui-toolbar--${this.direction}`,
        this.wrap && this.direction === "horizontal" ? "ui-toolbar--wrap" : "",
        this.$attrs.class
      );
    },
    passthroughAttrs() {
      const { class: e, ...t } = this.$attrs;
      return t;
    }
  }
}, jp = ["role", "aria-label"], Xp = {
  key: 0,
  class: "ui-toolbar-start"
}, Qp = {
  key: 1,
  class: "ui-toolbar-main"
}, Jp = {
  key: 2,
  class: "ui-toolbar-end"
};
function eg(e, t, i, n, s, r) {
  return u(), d("div", P({
    class: r.rootClass,
    role: i.ariaLabel ? "toolbar" : void 0,
    "aria-label": i.ariaLabel || void 0
  }, r.passthroughAttrs), [
    e.$slots.start ? (u(), d("div", Xp, [
      b(e.$slots, "start")
    ])) : m("", !0),
    e.$slots.default ? (u(), d("div", Qp, [
      b(e.$slots, "default")
    ])) : m("", !0),
    e.$slots.end ? (u(), d("div", Jp, [
      b(e.$slots, "end")
    ])) : m("", !0)
  ], 16, jp);
}
const tg = /* @__PURE__ */ x(qp, [["render", eg]]), ig = 12;
function Ee(e, t, i, n = 1) {
  const { l: s, c: r, h: o } = sr(e, t, i), l = o * Math.PI / 180;
  return { L: s, a: r * Math.cos(l), b: r * Math.sin(l), alpha: n };
}
function rg(e) {
  const t = Math.hypot(e.a, e.b), i = (Math.atan2(e.b, e.a) * 180 / Math.PI + 360) % 360, [n, s, r] = nr(e.L, t, i).map((a) => Math.min(255, Math.max(0, Math.round(a)))), o = (a) => a.toString(16).padStart(2, "0"), l = Math.min(1, Math.max(0, e.alpha));
  return `#${o(n)}${o(s)}${o(r)}${l < 0.999 ? o(Math.round(l * 255)) : ""}`;
}
function it(e, t = ",") {
  const i = [];
  let n = 0, s = "";
  for (const r of e)
    r === "(" && (n += 1), r === ")" && (n -= 1), r === t && n === 0 ? (i.push(s.trim()), s = "") : s += r;
  return s.trim() && i.push(s.trim()), i;
}
function ng(e, t, i = 0) {
  if (i > ig) return null;
  let n = String(e);
  for (let s = 0; s < 40 && n.includes("var("); s += 1) {
    const r = n.indexOf("var(");
    let o = 0, l = -1;
    for (let g = r + 3; g < n.length; g += 1)
      if (n[g] === "(" && (o += 1), n[g] === ")" && (o -= 1, o === 0)) {
        l = g;
        break;
      }
    if (l === -1) return null;
    const [a, ...c] = it(n.slice(r + 4, l)), h = t[a] ?? (c.length ? c.join(", ") : null);
    if (h == null) return null;
    n = n.slice(0, r) + h + n.slice(l + 1);
  }
  return n.includes("var(") ? null : n;
}
function Yt(e) {
  const t = /^(-?[0-9.]+)%$/.exec(String(e).trim());
  return t ? Number.parseFloat(t[1]) / 100 : null;
}
function Ai(e) {
  var r;
  const t = String(e || "").trim();
  if (!t) return null;
  if (t === "transparent") return { L: 0, a: 0, b: 0, alpha: 0 };
  if (t === "white") return Ee(255, 255, 255);
  if (t === "black") return Ee(0, 0, 0);
  const i = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(t);
  if (i) {
    let o = i[1];
    o.length <= 4 && (o = [...o].map((h) => h + h).join(""));
    const [l, a, c] = [0, 2, 4].map((h) => parseInt(o.slice(h, h + 2), 16));
    return Ee(l, a, c, o.length === 8 ? parseInt(o.slice(6, 8), 16) / 255 : 1);
  }
  if (/^oklch\(/i.test(t) && !/^oklch\(\s*from/i.test(t)) {
    const o = rr(t);
    if (!o) return null;
    const l = (r = /\/\s*([0-9.]+%?)\s*\)$/.exec(t)) == null ? void 0 : r[1], a = l ? l.endsWith("%") ? Number.parseFloat(l) / 100 : Number.parseFloat(l) : 1, c = o.h * Math.PI / 180;
    return { L: o.l, a: o.c * Math.cos(c), b: o.c * Math.sin(c), alpha: a };
  }
  const n = /^rgba?\(\s*([0-9.]+)[\s,]+([0-9.]+)[\s,]+([0-9.]+)\s*(?:[/,]\s*([0-9.]+%?))?\s*\)$/i.exec(t);
  if (n) {
    const o = n[4] ? n[4].endsWith("%") ? Number.parseFloat(n[4]) / 100 : Number.parseFloat(n[4]) : 1;
    return Ee(Number(n[1]), Number(n[2]), Number(n[3]), o);
  }
  const s = /^color-mix\(\s*in\s+(oklab|srgb)\s*,([\s\S]*)\)$/i.exec(t);
  if (s) {
    const o = it(s[2]);
    if (o.length !== 2) return null;
    const l = o.map((O) => {
      const V = it(O, " "), q = V.findIndex((pe) => Yt(pe) != null), Ye = q === -1 ? null : Yt(V[q]), Le = V.filter((pe, We) => We !== q).join(" ");
      return { color: Ai(Le), weight: Ye };
    });
    if (l.some((O) => !O.color)) return null;
    let [a, c] = l.map((O) => O.weight);
    a == null && c == null ? a = c = 0.5 : a == null ? a = 1 - c : c == null && (c = 1 - a);
    const h = a + c;
    if (!(h > 0)) return null;
    const [g, C] = [a / h, c / h], [T, D] = l.map((O) => O.color), F = T.alpha * g + D.alpha * C;
    if (F <= 0) return { L: 0, a: 0, b: 0, alpha: 0 };
    const R = (O) => (T[O] * T.alpha * g + D[O] * D.alpha * C) / F;
    return { L: R("L"), a: R("a"), b: R("b"), alpha: F * Math.min(1, h) };
  }
  return null;
}
function sg(e, t) {
  const i = ng(e, t);
  if (i == null) return null;
  const n = Ai(i);
  return n ? rg(n) : null;
}
const ag = /^var\(\s*(--base-(\d+)|--chart-(\d+)|--white)\s*\)$/;
function lg(e) {
  const t = ag.exec(String(e).trim());
  return t ? t[2] ? `{primitive.color.base.${t[2]}}` : t[3] ? `{primitive.color.chart.${t[3]}}` : "{primitive.color.white}" : null;
}
function xe(e, t, i, { alias: n = !0, primitives: s = i } = {}) {
  var c;
  const r = sg(t, i);
  if (!r) return null;
  const o = (c = /^var\(\s*(--[a-z0-9-]+)\s*\)$/.exec(String(t).trim())) == null ? void 0 : c[1], l = o ? i[o] === s[o] : !1, a = n && l ? lg(t) : null;
  return {
    $type: "color",
    $value: a ?? r,
    $extensions: { "com.fewui": { cssVar: e, css: String(t), ...a ? { resolved: r } : {} } }
  };
}
function og(e) {
  return e.replace(/^--(ui-)?/, "").replace(/-([a-z0-9])/g, (t, i) => i.toUpperCase());
}
const Pi = [
  ...er.colors.filter((e) => e !== "white"),
  ...tr.flatMap((e) => [e, `${e}Foreground`]),
  "chart",
  "chartForeground",
  ...Array.from({ length: ir }, (e, t) => `chartSeries${t + 1}`)
], Ei = Object.keys(Je).filter(
  (e) => /^--(ui-hover|ui-focus-ring|ui-selected-fg|primary-soft|primary-soft-hover|primary-ink|warning-ink|success-ink|info-ink|danger-ink|surface-bg|control-bg|popover-bg|input-background)$/.test(e)
), gg = {
  primitive: [
    ...hi.map((e) => `--base-${e}`),
    ...fi.map((e) => `--chart-${e}`),
    "--white",
    "--font-sans",
    "--font-heading",
    "--radius"
  ],
  semantic: Pi.map(ci),
  component: [
    ...Ei,
    "--radius-sm",
    "--radius-md",
    "--ui-control-h-sm",
    "--ui-control-h-md",
    "--ui-control-h-lg"
  ]
};
function Wt(e, t) {
  const i = {};
  for (const s of Pi) {
    const r = ci(s);
    if (!(r in e)) continue;
    const o = xe(r, e[r], e, { primitives: t });
    o && (i[s] = o);
  }
  const n = {};
  for (const s of Ei) {
    if (!(s in e)) continue;
    const r = xe(s, e[s], e, { alias: !1 });
    r && (n[og(s)] = r);
  }
  return { semantic: i, component: n };
}
function Gt(e, t) {
  return { $type: "fontFamily", $value: String(t || "").split(",").map((n) => n.trim().replace(/^["']|["']$/g, "")).filter(Boolean), $extensions: { "com.fewui": { cssVar: e } } };
}
function he(e, t, i) {
  return { $type: "dimension", $value: t, $extensions: { "com.fewui": { cssVar: e, ...i ? { css: i } : {} } } };
}
function bg(e) {
  const t = Se(e), i = Re(t, "light"), n = Re(t, "dark"), s = {};
  for (const g of hi) {
    const C = xe(`--base-${g}`, i[`--base-${g}`] ?? "", i, { alias: !1 });
    C && (s[g] = C);
  }
  const r = {};
  for (const g of fi) {
    const C = xe(`--chart-${g}`, i[`--chart-${g}`] ?? "", i, { alias: !1 });
    C && (r[g] = C);
  }
  const o = xe("--white", i["--white"] ?? "", i, { alias: !1 }), l = Number.parseFloat(i["--radius"]), a = /px\s*$/.test(String(i["--radius"] || "")) && Number.isFinite(l), c = Wt(i, i), h = Wt(n, i);
  return {
    $description: `fewui theme "${t.id}" — W3C Design Tokens (DTCG). Generated from preset.js; do not edit.`,
    $extensions: {
      "com.fewui": {
        theme: t.id,
        label: t.label ?? t.id,
        modes: ["light", "dark"],
        layers: ["primitive", "semantic", "component"]
      }
    },
    primitive: {
      color: { base: s, ...Object.keys(r).length ? { chart: r } : {}, ...o ? { white: o } : {} },
      font: {
        ...i["--font-sans"] ? { body: Gt("--font-sans", i["--font-sans"]) } : {},
        ...i["--font-heading"] && !/^var\(/.test(i["--font-heading"]) ? { heading: Gt("--font-heading", i["--font-heading"]) } : {}
      },
      ...i["--radius"] ? { radius: { base: he("--radius", String(i["--radius"])) } } : {}
    },
    semantic: { light: c.semantic, dark: h.semantic },
    component: {
      light: c.component,
      dark: h.component,
      size: {
        ...a ? {
          radiusSm: he("--radius-sm", `${Math.max(l - 4, 0)}px`, Je["--radius-sm"]),
          radiusMd: he("--radius-md", `${Math.max(l - 2, 0)}px`, Je["--radius-md"])
        } : {},
        // `_shared/global.css`: `--spacing` (0.25rem = 4px) × 7 / 8 / 9.
        controlHeightSm: he("--ui-control-h-sm", "28px", "calc(var(--spacing) * 7)"),
        controlHeightMd: he("--ui-control-h-md", "32px", "calc(var(--spacing) * 8)"),
        controlHeightLg: he("--ui-control-h-lg", "36px", "calc(var(--spacing) * 9)")
      }
    }
  };
}
function Oe(e) {
  return e == null ? {} : typeof e == "string" ? { title: e } : typeof e == "object" ? e : {};
}
function yg() {
  return {
    push: be,
    dismiss: lr,
    clear: ar,
    info: (e) => be({ ...Oe(e), color: "info" }),
    success: (e) => be({ ...Oe(e), color: "success" }),
    warning: (e) => be({ ...Oe(e), color: "warning" }),
    danger: (e) => be({ ...Oe(e), color: "danger" })
  };
}
function vg(e = !1) {
  return st({
    open: !!e,
    show() {
      this.open = !0;
    },
    hide() {
      this.open = !1;
    },
    toggle() {
      this.open = !this.open;
    }
  });
}
function _g() {
  return {
    confirm: or
  };
}
const Be = {
  en: cr,
  tr: dr
};
function kg(e = "en") {
  return Be[e] ?? Be.en;
}
const ug = [
  ["ui-accordion", Jr],
  ["ui-accordion-item", pn],
  ["ui-action-card", wn],
  ["ui-action-card-list", In],
  ["ui-action-group", hr],
  ["ui-ai-button", Pn],
  ["ui-alert", fr],
  ["ui-avatar", mr],
  ["ui-avatar-group", Nn],
  ["ui-badge", pr],
  ["ui-breadcrumb", rs],
  ["ui-breadcrumb-item", vi],
  ["ui-button", ni],
  ["ui-card", gr],
  ["ui-chart", ca],
  ["ui-checkbox", _a],
  ["ui-checkbox-group", Ia],
  ["ui-chip-group", Pa],
  ["ui-collapsible", Ba],
  ["ui-color-picker", tl],
  ["ui-command", _l],
  ["ui-confirm-dialog", br],
  ["ui-context-menu", Cl],
  ["ui-currency-input", Ti],
  ["ui-date-picker", yr],
  ["ui-date-range-picker", Jl],
  ["ui-dialog", Xt],
  ["ui-divider", ui],
  ["ui-dropdown", Zt],
  ["ui-empty", jt],
  ["ui-field", ao],
  ["ui-field-action", _o],
  ["ui-file", Oo],
  ["ui-filter-chip", Bo],
  ["ui-form-row", vr],
  ["ui-guidance", fu],
  ["ui-hover-card", bu],
  ["ui-icon", _r],
  ["ui-icon-picker", Au],
  ["ui-icon-tile", kr],
  ["ui-input", xr],
  ["ui-intro", Wu],
  ["ui-kbd", Xu],
  ["ui-list", wr],
  ["ui-list-item", Sr],
  ["ui-list-group", Cr],
  ["ui-number-stepper", id],
  ["ui-title-menu", ud],
  ["ui-menu", bd],
  ["ui-menu-group", Id],
  ["ui-menu-item", Ad],
  ["ui-menu-nav", Dd],
  ["ui-menubar", xd],
  ["ui-pagination", Yd],
  ["ui-password", Jd],
  ["ui-phone", Tr],
  ["ui-photo", Dc],
  ["ui-photos", Fc],
  ["ui-media-viewer", at],
  ["ui-pin", Ir],
  ["ui-popover", $e],
  ["ui-price-display", Xc],
  ["ui-price-display-group", th],
  ["ui-price-display-row", lh],
  ["ui-price-input", mh],
  ["ui-price-text", lt],
  ["ui-progress", Ch],
  ["ui-radio", Lr],
  ["ui-radio-group", zr],
  ["ui-resizable-group", Ah],
  ["ui-resizable-handle", Rh],
  ["ui-resizable-panel", $h],
  ["ui-scroll-area", Gh],
  ["ui-section", Jh],
  ["ui-segment", Mr],
  ["ui-segment-group", Ar],
  ["ui-select", Pr],
  ["ui-selection-indicator", rf],
  ["ui-sheet", bf],
  ["ui-sidebar-item", Mf],
  ["ui-skeleton", qt],
  ["ui-slider", Yf],
  ["ui-stat", im],
  ["ui-stat-group", om],
  ["ui-step", hm],
  ["ui-stepper", Am],
  ["ui-switch", Er],
  ["ui-tab-list", Or],
  ["ui-tab-panel", pp],
  ["ui-tab-trigger", Dr],
  ["ui-table", Om],
  ["ui-table-body", Nm],
  ["ui-table-cell", Km],
  ["ui-table-head", qm],
  ["ui-table-header", Qm],
  ["ui-table-pagination", sp],
  ["ui-table-row", cp],
  ["ui-tabs", Rr],
  ["ui-tag", Vr],
  ["ui-theme-provider", vp],
  ["ui-time-picker", Gp],
  ["ui-toast", Nr],
  ["ui-toolbar", tg],
  ["ui-tooltip", ri]
];
let De = null;
function dg(e, t = {}) {
  const i = Se(e);
  if (Br(i.id) || Fr(i), $r(i, t), De && (Hr(De, { ...i.defaults, ...t.defaults }), typeof document < "u")) {
    const n = typeof t.root == "string" ? document.querySelector(t.root) : t.root;
    Ur(n || document.documentElement, De.density);
  }
  return i;
}
function cg(e, t = {}) {
  var g, C, T, D, F;
  const { i18n: i, locale: n, locales: s, theme: r, mode: o, overrides: l, inline: a, defaults: c, priceInput: h } = t;
  if (De = ur(e, c), r && dg(r, { mode: o, overrides: l, inline: a, defaults: c }), h && dh(h), (g = i == null ? void 0 : i.global) != null && g.mergeLocaleMessage) {
    const R = s ?? (n != null ? [n] : [
      typeof i.global.locale == "string" ? i.global.locale : ((C = i.global.locale) == null ? void 0 : C.value) ?? "en"
    ]);
    for (const O of R) {
      const V = Be[O];
      if (V) {
        i.global.mergeLocaleMessage(O, V);
        continue;
      }
      (F = (D = (T = i.global).getLocaleMessage) == null ? void 0 : D.call(T, O)) != null && F.ui || i.global.mergeLocaleMessage(O, Be.en);
    }
  }
  for (const [R, O] of ug)
    e.component(R, O);
}
const xg = {
  install: cg
};
export {
  Jr as Accordion,
  pn as AccordionItem,
  wn as ActionCard,
  In as ActionCardList,
  hr as ActionGroup,
  Pn as AiButton,
  fr as Alert,
  mr as Avatar,
  Nn as AvatarGroup,
  Cg as BACKDROP_BLUR_SCALE,
  ct as BASE_UI_DEFAULTS,
  pr as Badge,
  rs as Breadcrumb,
  vi as BreadcrumbItem,
  ni as Button,
  Tg as CARD_PADDING_SCALE,
  U as CONTROL_SIZES,
  gr as Card,
  ca as Chart,
  _a as Checkbox,
  Ia as CheckboxGroup,
  Pa as ChipGroup,
  Ba as Collapsible,
  tl as ColorPicker,
  _l as Command,
  br as ConfirmDialog,
  Cl as ContextMenu,
  Ti as CurrencyInput,
  Yi as DEFAULT_THEME_ID,
  Je as DERIVED_VARS,
  yr as DatePicker,
  Jl as DateRangePicker,
  Xt as Dialog,
  ui as Divider,
  Zt as Dropdown,
  jt as Empty,
  Ig as FEW_COLOR_SCALE,
  Lg as FEW_PALETTE_ID,
  zg as FEW_PRIMARY,
  Mg as FEW_PRIMARY_FOREGROUND,
  ao as Field,
  _o as FieldAction,
  Oo as File,
  Bo as FilterChip,
  vr as FormRow,
  Ag as GOOGLE_FONTS_CATALOG,
  fu as Guidance,
  bu as HoverCard,
  _r as Icon,
  Au as IconPicker,
  kr as IconTile,
  xr as Input,
  Wu as Intro,
  Xu as Kbd,
  wr as List,
  Cr as ListGroup,
  Sr as ListItem,
  ec as MEDIA_KINDS,
  Pg as MIX_FROM_MAP,
  at as MediaViewer,
  bd as Menu,
  Id as MenuGroup,
  Ad as MenuItem,
  Dd as MenuNav,
  xd as Menubar,
  id as NumberStepper,
  oh as PRICE_FORMATS,
  Yd as Pagination,
  Jd as Password,
  Tr as Phone,
  Dc as Photo,
  Fc as Photos,
  Ir as Pin,
  $e as Popover,
  Xc as PriceDisplay,
  th as PriceDisplayGroup,
  lh as PriceDisplayRow,
  mh as PriceInput,
  lt as PriceText,
  Ch as Progress,
  Lr as Radio,
  zr as RadioGroup,
  Ah as ResizableGroup,
  Rh as ResizableHandle,
  $h as ResizablePanel,
  Di as SCALE_SIZES,
  Eg as SIZE_SCALE,
  tr as STATUS_TONES,
  Gh as ScrollArea,
  Jh as Section,
  Mr as Segment,
  Ar as SegmentGroup,
  Pr as Select,
  rf as SelectionIndicator,
  bf as Sheet,
  Mf as SidebarItem,
  qt as Skeleton,
  Yf as Slider,
  im as Stat,
  om as StatGroup,
  hm as Step,
  Am as Stepper,
  Er as Switch,
  Og as THEME_CUSTOM_CSS_ID,
  Dg as TOAST_GROUP_WINDOW_MS,
  er as TOKEN_GROUPS,
  gg as TOKEN_LAYERS,
  Or as TabList,
  pp as TabPanel,
  Dr as TabTrigger,
  Om as Table,
  Nm as TableBody,
  Km as TableCell,
  qm as TableHead,
  Qm as TableHeader,
  sp as TablePagination,
  cp as TableRow,
  Rr as Tabs,
  Vr as Tag,
  vp as ThemeProvider,
  Gp as TimePicker,
  ud as TitleMenu,
  Nr as Toast,
  tg as Toolbar,
  ri as Tooltip,
  ht as UI_DEFAULTS_KEY,
  Rg as UI_DENSITIES,
  Vg as UI_FORM_DIRTY_KEY,
  Ng as UI_FORM_ERRORS_KEY,
  Bg as UI_ICON_TYPES,
  Fg as UI_KEYBOARD_INSET_EVENT,
  Ji as UI_PORTAL_KEY,
  $g as UI_THEME_MODE_EVENT,
  Hg as UI_THEME_TRANSITION_CLASS,
  Ug as applyGoogleFontsCatalogPreview,
  Kg as applyGoogleFontsForTheme,
  Yg as applyThemeCustomCss,
  Ur as applyUiDensity,
  $r as applyUiTheme,
  Wg as buildGoogleFontsLinkTag,
  Gg as buildGoogleFontsStylesheetUrl,
  Zg as buildThemeCss,
  qg as buildThemeEnforcementCss,
  jg as buildThemeModeScript,
  Xg as buildThemeStyleAttr,
  Qg as clearThemeCustomCss,
  ar as clearToasts,
  Jg as clearUiTheme,
  eb as colorToHex,
  tb as colorToRgb,
  ib as computeThemeVars,
  rb as contrastRatio,
  nb as createFormErrorsContext,
  sb as createUiId,
  Y as createUiIdFactory,
  xg as default,
  ab as defineTheme,
  lb as deriveBrandColorsFromPrimary,
  lr as dismissToast,
  ob as ensureContrastForMode,
  ub as ensureLabelContrast,
  db as expandTokens,
  cb as extendTheme,
  de as formDirtyMixin,
  pg as formatCurrencyAmount,
  hb as formatFontFamily,
  fb as formatGoogleFontFamilyName,
  Il as formatMoneyInput,
  Ki as getAppliedUiTheme,
  wi as getCurrencySymbol,
  mb as getFewPrimaryColors,
  Ci as getMoneySeparators,
  ch as getPriceInputConfig,
  pb as getThemeCssPath,
  Br as getThemePackage,
  kg as getUiMessages,
  gb as getUiThemeMode,
  bb as googleFontSelectOptions,
  yb as hexToOklchString,
  me as iconTypeProp,
  vb as isThemePackage,
  _b as listThemes,
  kb as mergeTokens,
  Xi as mergeUiDefaults,
  nr as oklchToRgb,
  xb as onVisibleViewportChange,
  wb as parseHex,
  Tl as parseLocalizedMoneyInput,
  rr as parseOklch,
  Sb as parseOklchLightness,
  Cb as pickContrastForeground,
  ii as pickPassthroughAttrs,
  ur as provideUiDefaults,
  be as pushToast,
  Tb as readKeyboardInset,
  Fr as registerTheme,
  Ib as relativeLuminance,
  or as requestConfirm,
  Lb as resetUiIds,
  zb as resolveControlSize,
  sg as resolveCssColorToHex,
  Ke as resolveCurrencyCode,
  zi as resolveMediaKind,
  Mb as resolveSystemMode,
  Se as resolveTheme,
  rt as resolveThemeControlSize,
  Jt as resolveThemeDefault,
  Ab as resolveThemeFontFamilies,
  we as resolveThemeIconType,
  Re as resolveThemeVars,
  M as resolveUiText,
  Pb as resolveUiThemeMode,
  sr as rgbToOklch,
  Si as sanitizeMoneyInput,
  dh as setPriceInputConfig,
  Eb as setToastExpanded,
  Hr as setUiDefaults,
  Ob as setUiFeedbackHandler,
  dg as setUiTheme,
  Db as setUiThemeMode,
  Rb as themeConfigToTokens,
  Fe as themeIconTypeComputed,
  bg as themeToDesignTokens,
  ci as toCssVarName,
  Vb as toggleToastExpanded,
  K as uiDefaultsMixin,
  Vi as uiFeedback,
  si as uiPortalMixin,
  _g as useConfirm,
  vg as useDialog,
  yg as useToast,
  Nb as useUiDefaults,
  Bb as visibleViewportBottom,
  Fb as withDerivedBrandTokens,
  $b as withDerivedConfigBrandColors
};
//# sourceMappingURL=index.js.map
