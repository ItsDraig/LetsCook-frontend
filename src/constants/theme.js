export const AQUA = {
  // Overall app background
  bg: "#f3f4f6",

  // Surfaces / cards / inputs
  glass: "#ffffff",
  glassBorder: "rgba(15,23,42,0.08)",
  glassShadow: "0 10px 30px rgba(15,23,42,0.06)",

  // Brand / accent colors
  accent: "#2563eb",
  accentLight: "#60a5fa",
  accentDark: "#1d4ed8",

  // Semantic
  danger: "#ef4444",
  warn: "#f59e0b",
  ok: "#22c55e",

  // Typography
  text: "#111827",
  textSoft: "#4b5563",
  textMuted: "#9ca3af",

  // Chrome
  navBg: "#ffffff",
};

export const GLASS = {
  background: AQUA.glass,
  border: `1px solid ${AQUA.glassBorder}`,
  boxShadow: AQUA.glassShadow,
  borderRadius: 16,
  // Keep a tiny blur on some overlays, but much more subtle
  backdropFilter: "blur(6px)",
  WebkitBackdropFilter: "blur(6px)",
};
