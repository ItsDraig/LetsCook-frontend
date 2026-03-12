import { AQUA, GLASS } from "../constants/theme";
import { ReactNode, CSSProperties } from "react";

interface BadgeProps {
  color: string;
  children: ReactNode;
}

interface BubbleProps {
  style?: CSSProperties;
  children: ReactNode;
}

export function Badge({ color, children }: BadgeProps) {
  return (
    <span style={{
      background: color + "22",
      color,
      borderRadius: 999,
      padding: "2px 9px",
      fontSize: 11,
      fontWeight: 600,
    }}>
      {children}
    </span>
  );
}

export function Bubble({ style, children }: BubbleProps) {
  return (
    <div style={{ ...GLASS, padding: "14px 18px", ...style }}>
      {children}
    </div>
  );
}
