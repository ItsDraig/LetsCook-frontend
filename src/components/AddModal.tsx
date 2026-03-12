import { useState, CSSProperties } from "react";
import { AQUA, GLASS } from "../constants/theme";
import { Ingredient } from "../types";

type ModeId = "manual" | "barcode" | "photo" | "voice";

interface Mode {
  id: ModeId;
  icon: string;
  label: string;
}

interface FormState {
  name: string;
  quantity: string;
  unit: string;
  expiry: string;
}

interface AddModalProps {
  onClose: () => void;
  onAdd: (ingredient: Ingredient) => void;
}

const INPUT_STYLE: CSSProperties = {
  width: "100%", padding: "11px 14px", borderRadius: 14,
  border: `1.5px solid ${AQUA.glassBorder}`,
  background: "rgba(255,255,255,0.7)",
  fontSize: 14, color: AQUA.text, outline: "none", boxSizing: "border-box",
};

const MODES: Mode[] = [
  { id: "manual",  icon: "✏️", label: "Manual"  },
  { id: "barcode", icon: "📷", label: "Barcode" },
  { id: "photo",   icon: "🖼️", label: "Photo"   },
  { id: "voice",   icon: "🎤", label: "Voice"   },
];

const UNITS: string[] = ["pcs", "g", "kg", "mL", "L", "cup", "tbsp", "tsp", "bag", "bottle", "cloves"];

export function AddModal({ onClose, onAdd }: AddModalProps) {
  const [mode, setMode] = useState<ModeId>("manual");
  const [form, setForm] = useState<FormState>({ name: "", quantity: "", unit: "pcs", expiry: "" });
  const [listening, setListening] = useState<boolean>(false);

  const handleAdd = () => {
    if (!form.name || !form.expiry) return;
    onAdd({ ...form, id: Date.now(), category: "Other" });
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "rgba(20,50,80,0.38)", backdropFilter: "blur(6px)",
        display: "flex", alignItems: "flex-end", justifyContent: "center",
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ ...GLASS, borderRadius: "24px 24px 0 0", width: "100%", maxWidth: 480, padding: "24px 20px 40px" }}
      >
        <div style={{ width: 40, height: 4, background: AQUA.accentLight, borderRadius: 99, margin: "0 auto 20px" }} />
        <div style={{ fontWeight: 700, fontSize: 18, color: AQUA.text, marginBottom: 16 }}>Add Ingredient</div>

        {/* Mode tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              style={{
                flex: 1, padding: "8px 4px", borderRadius: 14,
                border: mode === m.id ? `2px solid ${AQUA.accent}` : `1.5px solid ${AQUA.glassBorder}`,
                background: mode === m.id ? AQUA.accent + "18" : "transparent",
                color: mode === m.id ? AQUA.accent : AQUA.textSoft,
                cursor: "pointer", fontSize: 11, fontWeight: 600,
                display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
              }}
            >
              <span style={{ fontSize: 18 }}>{m.icon}</span>
              {m.label}
            </button>
          ))}
        </div>

        {/* Manual */}
        {mode === "manual" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "Name", key: "name", type: "text", placeholder: "e.g. Chicken Breast" },
              { label: "Expiry Date", key: "expiry", type: "date", placeholder: "" },
            ].map((f) => (
              <div key={f.key}>
                <div style={{ fontSize: 12, color: AQUA.textMuted, marginBottom: 4, fontWeight: 600 }}>{f.label}</div>
                <input
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
                  style={INPUT_STYLE}
                />
              </div>
            ))}
            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ flex: 2 }}>
                <div style={{ fontSize: 12, color: AQUA.textMuted, marginBottom: 4, fontWeight: 600 }}>Qty</div>
                <input
                  type="number" placeholder="1" value={form.quantity}
                  onChange={(e) => setForm((p) => ({ ...p, quantity: e.target.value }))}
                  style={INPUT_STYLE}
                />
              </div>
              <div style={{ flex: 3 }}>
                <div style={{ fontSize: 12, color: AQUA.textMuted, marginBottom: 4, fontWeight: 600 }}>Unit</div>
                <select
                  value={form.unit}
                  onChange={(e) => setForm((p) => ({ ...p, unit: e.target.value }))}
                  style={INPUT_STYLE}
                >
                  {UNITS.map((u) => <option key={u}>{u}</option>)}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Barcode */}
        {mode === "barcode" && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{
              width: 130, height: 130, margin: "0 auto 14px", borderRadius: 20,
              border: `3px solid ${AQUA.accent}`, background: "rgba(33,150,196,0.07)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52,
            }}>📷</div>
            <p style={{ color: AQUA.textSoft, fontSize: 13, marginBottom: 14 }}>Point at a barcode to scan</p>
            <button style={{ background: AQUA.accent, color: "#fff", border: "none", borderRadius: 14, padding: "12px 28px", fontWeight: 700, cursor: "pointer" }}>
              ▶ Start Camera
            </button>
          </div>
        )}

        {/* Photo */}
        {mode === "photo" && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{
              width: 130, height: 130, margin: "0 auto 14px", borderRadius: 20,
              border: `3px dashed ${AQUA.accentLight}`, background: "rgba(33,150,196,0.05)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48,
            }}>🖼️</div>
            <p style={{ color: AQUA.textSoft, fontSize: 13, marginBottom: 14 }}>Photo of your fridge or receipt</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button style={{ background: AQUA.accent, color: "#fff", border: "none", borderRadius: 14, padding: "11px 18px", fontWeight: 700, cursor: "pointer" }}>📸 Take</button>
              <button style={{ background: "rgba(33,150,196,0.12)", color: AQUA.accent, border: `1.5px solid ${AQUA.accent}`, borderRadius: 14, padding: "11px 18px", fontWeight: 700, cursor: "pointer" }}>🗂 Upload</button>
            </div>
          </div>
        )}

        {/* Voice */}
        {mode === "voice" && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div
              onClick={() => setListening((l) => !l)}
              style={{
                width: 110, height: 110, margin: "0 auto 14px", borderRadius: "50%",
                background: listening ? `radial-gradient(circle, ${AQUA.accentLight}, ${AQUA.accent})` : "rgba(33,150,196,0.1)",
                border: `3px solid ${listening ? AQUA.accent : AQUA.accentLight}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 44, cursor: "pointer",
                boxShadow: listening ? "0 0 0 12px rgba(91,200,245,0.2)" : "none",
                transition: "all 0.3s",
              }}
            >🎤</div>
            <p style={{ color: AQUA.textSoft, fontSize: 13 }}>{listening ? "Listening..." : "Tap to start"}</p>
            {listening && (
              <p style={{ color: AQUA.accent, fontSize: 13, fontWeight: 600, fontStyle: "italic" }}>
                "2 chicken breasts, expiring Friday..."
              </p>
            )}
          </div>
        )}

        <button
          onClick={handleAdd}
          style={{
            marginTop: 20, width: "100%", padding: "15px",
            background: `linear-gradient(135deg, ${AQUA.accent}, ${AQUA.accentDark})`,
            color: "#fff", border: "none", borderRadius: 16,
            fontSize: 16, fontWeight: 700, cursor: "pointer",
            boxShadow: `0 4px 16px ${AQUA.accent}44`,
          }}
        >
          + Add Ingredient
        </button>
      </div>
    </div>
  );
}
