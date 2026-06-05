// ── Design Panel Tokens ────────────────────────────────────────────────
// Single source of truth for the instrument-panel aesthetic.

export const PANEL_COLOR = {
  bg: "#0C0C0E",
  surface: "#18181B",
  border: "#27272A",
  borderSubtle: "rgba(255, 255, 255, 0.06)",
  textPrimary: "#FAFAFA",
  textSecondary: "#A1A1AA",
  textTertiary: "#52525B",
  textMuted: "#3F3F46",
  accent: "#3B82F6",
  accentMuted: "rgba(59, 130, 246, 0.3)",
  danger: "#EF4444",
} as const;

export const PANEL_FIELD_CLS =
  "min-w-0 rounded-md border border-neutral-800 bg-neutral-900/95 px-3 py-2 text-neutral-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition-colors focus-within:border-neutral-500";

export const PANEL_LABEL_CLS = "text-[11px] font-medium text-neutral-400";

export const PANEL_SECTION_HEADER_CLS =
  "text-[10px] font-semibold uppercase tracking-[0.08em] text-neutral-500";

export const PANEL_TOGGLE = {
  width: 28,
  height: 16,
  knob: 12,
  onBg: PANEL_COLOR.accent,
  offBg: PANEL_COLOR.border,
  onKnob: PANEL_COLOR.textPrimary,
  offKnob: PANEL_COLOR.textTertiary,
} as const;
