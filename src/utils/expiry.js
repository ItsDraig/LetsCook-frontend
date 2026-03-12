import { AQUA } from "../constants/theme";

export function daysUntil(dateStr) {
  return Math.ceil((new Date(dateStr) - new Date()) / 86400000);
}

export function expiryColor(days) {
  if (days <= 2) return AQUA.danger;
  if (days <= 5) return AQUA.warn;
  return AQUA.ok;
}

export function expiryLabel(days) {
  if (days < 0) return "Expired";
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  return `${days}d`;
}
