import { br as E, be as F, ai as C, bL as _, aF as L, A as U, a as S, b as A, e as D, f as I, j as O, k as M, n as v, o as R, q as y, E as G, u as P, I as k, v as w, w as N, L as x, y as B, x as W, P as H, J as V, K as q, R as K, N as Y, T as j, U as J, V as X, W as $, X as z, _ as Q, a0 as Z, $ as aa, a2 as ea } from "./custom-css-Wvu-GHpF.js";
import { d as na, l as ua, F as ma, r as ga, s as Ta, t as ca, G as ba, Y as da, a4 as pa, ab as ha, ac as fa, ae as Ea, af as Fa, ag as Ca, aj as _a, ak as La, am as Ua, an as Sa, ao as Aa, aq as Da, ar as Ia, as as Oa, av as Ma, aw as va, ax as Ra, aA as ya, aB as Ga, aC as Pa, aD as ka, aE as wa, aG as Na, aH as xa, aI as Ba, aJ as Wa, aN as Ha, aO as Va, aR as qa, aS as Ka, aT as Ya, aU as ja, aV as Ja, b1 as Xa, b4 as $a, b5 as za, b7 as Qa, ba as Za, bc as ae, bg as ee, bi as se, bl as oe, bm as te, bq as ie, bu as le, bw as re, by as ne, bC as ue, bD as me, bF as ge, bH as Te, bK as ce, bN as be, bR as de, bT as pe, bU as he } from "./custom-css-Wvu-GHpF.js";
const c = {
  en: L,
  tr: _
}, sa = [
  ["ui-action-group", U],
  ["ui-alert", S],
  ["ui-avatar", A],
  ["ui-badge", D],
  ["ui-button", I],
  ["ui-card", O],
  ["ui-confirm-dialog", M],
  ["ui-date-picker", v],
  ["ui-dialog", R],
  ["ui-dropdown", y],
  ["ui-empty", G],
  ["ui-form-row", P],
  ["ui-icon", k],
  ["ui-icon-tile", w],
  ["ui-input", N],
  ["ui-list", x],
  ["ui-list-item", B],
  ["ui-list-group", W],
  ["ui-phone", H],
  ["ui-pin", V],
  ["ui-popover", q],
  ["ui-radio", K],
  ["ui-radio-group", Y],
  ["ui-segment", j],
  ["ui-segment-group", J],
  ["ui-select", X],
  ["ui-skeleton", $],
  ["ui-switch", z],
  ["ui-tab-list", Q],
  ["ui-tabs", Z],
  ["ui-tab-trigger", aa],
  ["ui-toast", ea]
];
function oa(t, b = {}) {
  var r, n, u, m, g;
  const { i18n: a, locale: i, locales: d, theme: l, mode: p, overrides: h, inline: f } = b, s = l ? E(l) : null;
  if (F(t, s == null ? void 0 : s.defaults), s && C(s, { mode: p, overrides: h, inline: f }), (r = a == null ? void 0 : a.global) != null && r.mergeLocaleMessage) {
    const o = d ?? (i != null ? [i] : [
      typeof a.global.locale == "string" ? a.global.locale : ((n = a.global.locale) == null ? void 0 : n.value) ?? "en"
    ]);
    for (const e of o) {
      const T = c[e];
      T ? a.global.mergeLocaleMessage(e, T) : (g = (m = (u = a.global).getLocaleMessage) == null ? void 0 : m.call(u, e)) != null && g.ui || a.global.mergeLocaleMessage(e, c.en);
    }
  }
  for (const [o, e] of sa)
    t.component(o, e);
}
const ia = {
  install: oa
};
export {
  na as BASE_UI_DEFAULTS,
  ua as DEFAULT_THEME_ID,
  ma as FEW_COLOR_SCALE,
  ga as FEW_PALETTE_ID,
  Ta as FEW_PRIMARY,
  ca as FEW_PRIMARY_FOREGROUND,
  ba as GOOGLE_FONTS_CATALOG,
  da as TOAST_GROUP_WINDOW_MS,
  pa as UI_DEFAULTS_KEY,
  ha as UI_THEME_MODE_EVENT,
  fa as UI_THEME_TRANSITION_CLASS,
  Ea as applyGoogleFontsCatalogPreview,
  Fa as applyGoogleFontsForTheme,
  Ca as applyThemeCustomCss,
  C as applyUiTheme,
  _a as buildGoogleFontsLinkTag,
  La as buildGoogleFontsStylesheetUrl,
  Ua as buildThemeEnforcementCss,
  Sa as buildThemeModeScript,
  Aa as buildThemeStyleAttr,
  Da as clearThemeCustomCss,
  Ia as clearToasts,
  Oa as clearUiTheme,
  Ma as colorToRgb,
  va as computeThemeVars,
  Ra as contrastRatio,
  ya as createUiId,
  Ga as createUiIdFactory,
  ia as default,
  Pa as defineTheme,
  ka as deriveBrandColorsFromPrimary,
  wa as dismissToast,
  Na as ensureContrastForMode,
  xa as ensureLabelContrast,
  Ba as expandTokens,
  Wa as extendTheme,
  Ha as formatFontFamily,
  Va as formatGoogleFontFamilyName,
  qa as getFewPrimaryColors,
  Ka as getThemeCssPath,
  Ya as getThemePackage,
  ja as getUiThemeMode,
  Ja as googleFontSelectOptions,
  Xa as listThemes,
  $a as mergeTokens,
  za as mergeUiDefaults,
  Qa as oklchToRgb,
  Za as parseOklch,
  ae as pickContrastForeground,
  F as provideUiDefaults,
  ee as pushToast,
  se as registerTheme,
  oe as requestConfirm,
  te as resetUiIds,
  ie as resolveSystemMode,
  E as resolveTheme,
  le as resolveThemeFontFamilies,
  re as resolveThemeVars,
  ne as resolveUiThemeMode,
  ue as setToastExpanded,
  me as setUiDefaults,
  ge as setUiThemeMode,
  Te as themeConfigToTokens,
  ce as toggleToastExpanded,
  be as uiDefaultsMixin,
  de as useUiDefaults,
  pe as withDerivedBrandTokens,
  he as withDerivedConfigBrandColors
};
//# sourceMappingURL=landing.js.map
