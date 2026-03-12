import { useState } from "react";
import { AQUA, GLASS } from "../constants/theme";
import { MOCK_INGREDIENTS } from "../constants/data";
import { Badge, Bubble } from "../components/Badge";

const SETTINGS = ["Dietary Restrictions", "Notification Preferences", "Units & Measurements", "Sign Out"];

export function ProfileTab() {
  const [generating, setGenerating] = useState(false);
  const [profile, setProfile]       = useState(null);

  const handleGenerate = () => {
    setGenerating(true);
    // TODO: replace with real OpenAI API call using ingredient/recipe history
    setTimeout(() => {
      setGenerating(false);
      setProfile({
        summary: "You lean toward hearty, protein-rich meals with Mediterranean flavors. Quick weeknight cooking with eggs, garlic, and olive oil as staples.",
        tags: ["High Protein", "Mediterranean", "Quick Meals", "Italian", "Egg Lover"],
        avoid: ["Very spicy", "Raw fish"],
      });
    }, 2000);
  };

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "0 16px 110px" }}>
      {/* Avatar */}
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{
          width: 90, height: 90, borderRadius: "50%", margin: "0 auto 12px",
          background: `linear-gradient(135deg, ${AQUA.accentLight}, ${AQUA.accent})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 40, boxShadow: `0 6px 24px ${AQUA.accent}44`,
        }}>👤</div>
        <div style={{ fontWeight: 800, fontSize: 20, color: AQUA.text }}>Oliver</div>
        <div style={{ fontSize: 13, color: AQUA.textMuted }}>Member since March 2025</div>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        {[
          { icon: "🧂", label: "Ingredients",  val: MOCK_INGREDIENTS.length },
          { icon: "🍳", label: "Recipes Tried", val: 7                       },
          { icon: "♻️", label: "Waste Saved",   val: "3 items"               },
        ].map((s) => (
          <div key={s.label} style={{ ...GLASS, flex: 1, padding: "12px", textAlign: "center", borderRadius: 16 }}>
            <div style={{ fontSize: 22 }}>{s.icon}</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: AQUA.text }}>{s.val}</div>
            <div style={{ fontSize: 10, color: AQUA.textMuted, fontWeight: 600 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Taste Profile */}
      <Bubble style={{ marginBottom: 14 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: AQUA.text, marginBottom: 10 }}>✨ Taste Profile</div>
        {!profile ? (
          <>
            <div style={{ fontSize: 13, color: AQUA.textSoft, marginBottom: 14, lineHeight: 1.5 }}>
              Generate your AI taste profile based on your cooking history.
            </div>
            <button
              onClick={handleGenerate}
              style={{
                width: "100%", padding: "13px",
                background: `linear-gradient(135deg, ${AQUA.accent}, ${AQUA.accentDark})`,
                color: "#fff", border: "none", borderRadius: 14,
                fontSize: 14, fontWeight: 700, cursor: generating ? "wait" : "pointer",
              }}
            >
              {generating ? "⏳ Analyzing your palette..." : "Generate Taste Profile"}
            </button>
          </>
        ) : (
          <>
            <div style={{ fontSize: 13, color: AQUA.textSoft, lineHeight: 1.6, marginBottom: 12 }}>{profile.summary}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
              {profile.tags.map((t) => <Badge key={t} color={AQUA.accent}>{t}</Badge>)}
            </div>
            <div style={{ fontSize: 12, color: AQUA.textMuted, fontWeight: 600 }}>
              Prefers to avoid: {profile.avoid.join(", ")}
            </div>
          </>
        )}
      </Bubble>

      {/* Settings */}
      <Bubble>
        <div style={{ fontWeight: 700, fontSize: 14, color: AQUA.text, marginBottom: 12 }}>Settings</div>
        {SETTINGS.map((s, i) => (
          <div
            key={s}
            style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "12px 0",
              borderBottom: i < SETTINGS.length - 1 ? `1px solid ${AQUA.glassBorder}` : "none",
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: 13, color: i === SETTINGS.length - 1 ? AQUA.danger : AQUA.text, fontWeight: i === SETTINGS.length - 1 ? 600 : 400 }}>
              {s}
            </span>
            {i < SETTINGS.length - 1 && <span style={{ color: AQUA.textMuted }}>›</span>}
          </div>
        ))}
      </Bubble>
    </div>
  );
}
