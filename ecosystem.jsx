/* TerraBloom Interactive ecosystem globe + organism cards */
const { useState, useMemo } = React;

const ORGANISMS = [
  {
    id: "sun",
    name: "Sunlight",
    type: "Abiotic",
    tier: 0,
    requires: [],
    color: "#F5C04A",
    stroke: "#3A2A1F",
    desc: "The energy that powers everything. Plants need it to grow.",
    icon: (s) => (
      <g>
        <circle
          cx="32"
          cy="32"
          r="14"
          fill={s.color}
          stroke={s.stroke}
          strokeWidth="3"
        />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
          const r = (a * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={32 + Math.cos(r) * 20}
              y1={32 + Math.sin(r) * 20}
              x2={32 + Math.cos(r) * 28}
              y2={32 + Math.sin(r) * 28}
              stroke={s.stroke}
              strokeWidth="3"
              strokeLinecap="round"
            />
          );
        })}
      </g>
    ),
  },
  {
    id: "water",
    name: "Rain",
    type: "Abiotic",
    tier: 0,
    requires: [],
    color: "#7DC4E0",
    stroke: "#3A2A1F",
    desc: "Without water, no living thing survives. Adds rivers and lakes.",
    icon: (s) => (
      <g>
        <path
          d="M32 8 C24 22 16 30 16 40 a16 16 0 0 0 32 0 C48 30 40 22 32 8 Z"
          fill={s.color}
          stroke={s.stroke}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  {
    id: "grass",
    name: "Grass",
    type: "Producer",
    tier: 1,
    requires: ["sun", "water"],
    color: "#7AB648",
    stroke: "#3A2A1F",
    desc: "The first life on land. Feeds insects and rabbits.",
    icon: (s) => (
      <g>
        <path
          d="M16 50 L16 30 M24 50 L24 22 M32 50 L32 18 M40 50 L40 22 M48 50 L48 30"
          stroke={s.color}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M10 50 L54 50"
          stroke={s.stroke}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    ),
  },
  {
    id: "tree",
    name: "Trees",
    type: "Producer",
    tier: 1,
    requires: ["sun", "water"],
    color: "#4F8A35",
    stroke: "#3A2A1F",
    desc: "Tall plants that shelter birds and clean the air.",
    icon: (s) => (
      <g>
        <rect
          x="28"
          y="36"
          width="8"
          height="20"
          fill="#7B5230"
          stroke={s.stroke}
          strokeWidth="3"
        />
        <path
          d="M32 8 L52 36 L42 36 L56 50 L8 50 L22 36 L12 36 Z"
          fill={s.color}
          stroke={s.stroke}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  {
    id: "bee",
    name: "Bees",
    type: "Primary consumer",
    tier: 2,
    requires: ["grass", "tree"],
    color: "#F5C04A",
    stroke: "#3A2A1F",
    desc: "Tiny pollinators. Make flowers bloom.",
    icon: (s) => (
      <g>
        <ellipse
          cx="32"
          cy="34"
          rx="14"
          ry="10"
          fill={s.color}
          stroke={s.stroke}
          strokeWidth="3"
        />
        <path
          d="M28 24 L28 44 M34 24 L34 44"
          stroke={s.stroke}
          strokeWidth="3"
        />
        <ellipse
          cx="22"
          cy="26"
          rx="7"
          ry="4"
          fill="#fff"
          stroke={s.stroke}
          strokeWidth="2"
        />
        <ellipse
          cx="42"
          cy="26"
          rx="7"
          ry="4"
          fill="#fff"
          stroke={s.stroke}
          strokeWidth="2"
        />
      </g>
    ),
  },
  {
    id: "rabbit",
    name: "Rabbits",
    type: "Primary consumer",
    tier: 2,
    requires: ["grass"],
    color: "#E8D5B7",
    stroke: "#3A2A1F",
    desc: "Eat grass, multiply quickly. Need predators to stay in balance.",
    icon: (s) => (
      <g>
        <ellipse
          cx="32"
          cy="40"
          rx="14"
          ry="10"
          fill={s.color}
          stroke={s.stroke}
          strokeWidth="3"
        />
        <circle
          cx="32"
          cy="28"
          r="8"
          fill={s.color}
          stroke={s.stroke}
          strokeWidth="3"
        />
        <ellipse
          cx="28"
          cy="18"
          rx="3"
          ry="8"
          fill={s.color}
          stroke={s.stroke}
          strokeWidth="3"
        />
        <ellipse
          cx="36"
          cy="18"
          rx="3"
          ry="8"
          fill={s.color}
          stroke={s.stroke}
          strokeWidth="3"
        />
        <circle cx="30" cy="28" r="1.5" fill={s.stroke} />
      </g>
    ),
  },
  {
    id: "bird",
    name: "Birds",
    type: "Secondary consumer",
    tier: 3,
    requires: ["tree", "bee"],
    color: "#3E8FB0",
    stroke: "#3A2A1F",
    desc: "Eat insects, balance the ecosystem.",
    icon: (s) => (
      <g>
        <path
          d="M14 36 Q26 20 40 26 L52 22 L46 32 L52 36 Q40 50 26 46 Z"
          fill={s.color}
          stroke={s.stroke}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="44" cy="28" r="1.5" fill={s.stroke} />
      </g>
    ),
  },
  {
    id: "fox",
    name: "Foxes",
    type: "Secondary consumer",
    tier: 3,
    requires: ["rabbit"],
    color: "#E07A3E",
    stroke: "#3A2A1F",
    desc: "Eat rabbits, keep their numbers in check.",
    icon: (s) => (
      <g>
        <path
          d="M16 44 L24 24 L30 32 L34 32 L40 24 L48 44 Z"
          fill={s.color}
          stroke={s.stroke}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="26" cy="36" r="1.5" fill={s.stroke} />
        <circle cx="38" cy="36" r="1.5" fill={s.stroke} />
      </g>
    ),
  },
];

const PLACEMENT_SLOTS = [
  { id: "sun", x: 78, y: 18, size: 14 },
  { id: "water", x: 18, y: 30, size: 13 },
  { id: "grass", x: 30, y: 72, size: 12 },
  { id: "tree", x: 60, y: 68, size: 14 },
  { id: "bee", x: 48, y: 40, size: 9 },
  { id: "rabbit", x: 72, y: 78, size: 11 },
  { id: "bird", x: 42, y: 24, size: 10 },
  { id: "fox", x: 22, y: 60, size: 12 },
];

function checkRequirements(orgId, placed) {
  const o = ORGANISMS.find((x) => x.id === orgId);
  return o.requires.every((r) => placed.has(r));
}

function App() {
  const [placed, setPlaced] = useState(new Set());
  const [warning, setWarning] = useState(null);
  const [pulseId, setPulseId] = useState(null);

  const health = useMemo(() => {
    return Math.min(100, Math.round((placed.size / ORGANISMS.length) * 100));
  }, [placed]);

  const status = useMemo(() => {
    if (placed.size === 0) return { label: "Barren", color: "#A26538" };
    if (placed.size < 3) return { label: "Stirring", color: "#E07A3E" };
    if (placed.size < 6) return { label: "Sprouting", color: "#F5C04A" };
    if (placed.size < 8) return { label: "Thriving", color: "#7AB648" };
    return { label: "Bloomed!", color: "#4F8A35" };
  }, [placed]);

  function place(id) {
    if (placed.has(id)) {
      // remove
      const next = new Set(placed);
      next.delete(id);
      // also remove anything that depended on it
      let changed = true;
      while (changed) {
        changed = false;
        for (const o of ORGANISMS) {
          if (next.has(o.id) && !o.requires.every((r) => next.has(r))) {
            next.delete(o.id);
            changed = true;
          }
        }
      }
      setPlaced(next);
      setWarning(null);
      return;
    }
    if (!checkRequirements(id, placed)) {
      const o = ORGANISMS.find((x) => x.id === id);
      const missing = o.requires
        .filter((r) => !placed.has(r))
        .map((r) => ORGANISMS.find((x) => x.id === r).name)
        .join(" & ");
      setWarning(`${o.name} need ${missing} first!`);
      setPulseId(id + "-shake");
      setTimeout(() => setPulseId(null), 500);
      setTimeout(() => setWarning(null), 2400);
      return;
    }
    const next = new Set(placed);
    next.add(id);
    setPlaced(next);
    setWarning(null);
    setPulseId(id + "-bounce");
    setTimeout(() => setPulseId(null), 600);
  }

  function reset() {
    setPlaced(new Set());
    setWarning(null);
  }

  // earth coloring
  const greenness = placed.size / ORGANISMS.length;
  const earthBg = `radial-gradient(circle at 30% 28%,
    ${greenness > 0.1 ? "#E5F0CF" : "#F0DBA8"} 0%,
    ${greenness > 0.2 ? "#A9D879" : "#E2B476"} 22%,
    ${greenness > 0.4 ? "#7AB648" : "#C99963"} 45%,
    ${greenness > 0.6 ? "#4F8A35" : "#A26538"} 75%,
    ${greenness > 0.8 ? "#2C5A22" : "#7B4F2A"} 100%)`;

  return (
    <div style={appStyles.wrap}>
      {/* Globe stage */}
      <div style={appStyles.stage}>
        <div style={appStyles.stageInner}>
          <div style={{ ...appStyles.earthBall, background: earthBg }}>
            {/* placed organisms */}
            {[...placed].map((id) => {
              const slot = PLACEMENT_SLOTS.find((s) => s.id === id);
              const o = ORGANISMS.find((x) => x.id === id);
              if (!slot) return null;
              return (
                <div
                  key={id}
                  style={{
                    position: "absolute",
                    left: `${slot.x}%`,
                    top: `${slot.y}%`,
                    width: `${slot.size}%`,
                    transform: "translate(-50%,-50%)",
                    animation: "pop 0.5s cubic-bezier(.34,1.56,.64,1)",
                  }}
                >
                  <svg
                    viewBox="0 0 64 64"
                    style={{
                      width: "100%",
                      height: "auto",
                      filter: "drop-shadow(0 2px 0 rgba(0,0,0,.25))",
                    }}
                  >
                    {o.icon({ color: o.color, stroke: o.stroke })}
                  </svg>
                </div>
              );
            })}

            {/* dry cracks when barren */}
            {placed.size === 0 && (
              <svg viewBox="0 0 200 200" style={appStyles.cracks}>
                <path
                  d="M40 80 L70 90 L80 110 L100 100 M120 60 L140 90 L130 120 L160 130 M60 140 L90 150 L100 170"
                  stroke="#7B4F2A"
                  strokeWidth="2"
                  fill="none"
                  opacity="0.6"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>

          {/* health meter */}
          <div style={appStyles.meter}>
            <div style={appStyles.meterLabel}>
              <span>Ecosystem health</span>
              <span style={{ color: status.color, fontWeight: 800 }}>
                {status.label}
              </span>
            </div>
            <div style={appStyles.meterTrack}>
              <div
                style={{
                  width: `${health}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, #E07A3E, #F5C04A 50%, #7AB648 100%)`,
                  borderRadius: "999px",
                  transition: "width .5s ease",
                }}
              />
            </div>
            <div style={appStyles.meterStats}>
              <span>
                <b>{placed.size}</b>/{ORGANISMS.length} placed
              </span>
              <button onClick={reset} style={appStyles.resetBtn}>
                Reset planet ↻
              </button>
            </div>
          </div>

          {warning && <div style={appStyles.warning}>⚠ {warning}</div>}
        </div>
      </div>

      {/* Cards */}
      <div style={appStyles.cardsCol}>
        <div style={appStyles.cardsHeader}>
          <span
            style={{
              fontFamily: "Bricolage Grotesque",
              fontWeight: 800,
              fontSize: 20,
              color: "#214332",
            }}
          >
            Drop something on Earth
          </span>
          <span style={{ fontSize: 14, color: "#3a4a3f" }}>Tap a card →</span>
        </div>
        <div style={appStyles.cards}>
          {ORGANISMS.map((o) => {
            const isPlaced = placed.has(o.id);
            const ok = checkRequirements(o.id, placed);
            const shaking = pulseId === o.id + "-shake";
            return (
              <button
                key={o.id}
                onClick={() => place(o.id)}
                style={{
                  ...appStyles.card,
                  background: isPlaced ? o.color : "#fff",
                  opacity: !isPlaced && !ok ? 0.55 : 1,
                  transform: isPlaced ? "translateY(0)" : "translateY(0)",
                  animation: shaking ? "shake 0.4s" : "none",
                  boxShadow: isPlaced ? "0 3px 0 #3A2A1F" : "0 6px 0 #3A2A1F",
                }}
              >
                <div
                  style={{
                    ...appStyles.cardIcon,
                    background: isPlaced ? "#fff" : o.color,
                  }}
                >
                  <svg viewBox="0 0 64 64" width="100%" height="100%">
                    {o.icon({
                      color: isPlaced ? o.color : "#fff",
                      stroke: "#3A2A1F",
                    })}
                  </svg>
                </div>
                <div style={{ textAlign: "left", flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: "Bricolage Grotesque",
                      fontWeight: 800,
                      fontSize: 16,
                      color: isPlaced ? "#fff" : "#214332",
                      lineHeight: 1.1,
                    }}
                  >
                    {o.name}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: isPlaced ? "rgba(255,255,255,.85)" : "#7B6A4F",
                      marginTop: 3,
                      textTransform: "uppercase",
                      letterSpacing: ".06em",
                    }}
                  >
                    {o.type}
                  </div>
                </div>
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    border: "2px solid #3A2A1F",
                    background: isPlaced ? "#fff" : "transparent",
                    color: "#3A2A1F",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 800,
                    fontSize: 14,
                    flexShrink: 0,
                  }}
                >
                  {isPlaced ? "✓" : "+"}
                </div>
              </button>
            );
          })}
        </div>
        <p
          style={{
            fontSize: 13,
            color: "#7B6A4F",
            marginTop: 14,
            lineHeight: 1.5,
          }}
        >
          Hint: start with the abiotic foundations (sun, rain) plants come next,
          then animals.
        </p>
      </div>

      <style>{`
        @keyframes pop {
          0% { transform: translate(-50%,-50%) scale(0); }
          70% { transform: translate(-50%,-50%) scale(1.2); }
          100% { transform: translate(-50%,-50%) scale(1); }
        }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          25% { transform: translateX(-6px); }
          75% { transform: translateX(6px); }
        }
      `}</style>
    </div>
  );
}

const appStyles = {
  wrap: {
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    gap: 40,
    alignItems: "start",
  },
  stage: {
    background: "#fff",
    border: "2px solid #3A2A1F",
    borderRadius: 32,
    padding: 32,
    boxShadow: "0 10px 0 #3A2A1F",
    position: "relative",
  },
  stageInner: { position: "relative" },
  earthBall: {
    position: "relative",
    width: "100%",
    aspectRatio: "1/1",
    borderRadius: "50%",
    border: "3px solid #3A2A1F",
    boxShadow:
      "inset -22px -28px 60px rgba(0,0,0,.35), inset 18px 22px 40px rgba(255,255,255,.18)",
    overflow: "hidden",
    transition: "background .6s ease",
  },
  cracks: { position: "absolute", inset: 0, width: "100%", height: "100%" },
  meter: {
    marginTop: 24,
    padding: "18px 20px",
    background: "#F5EDD8",
    border: "2px solid #3A2A1F",
    borderRadius: 20,
  },
  meterLabel: {
    display: "flex",
    justifyContent: "space-between",
    fontFamily: "Bricolage Grotesque",
    fontWeight: 700,
    fontSize: 14,
    color: "#214332",
    marginBottom: 8,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  },
  meterTrack: {
    width: "100%",
    height: 14,
    background: "#fff",
    border: "2px solid #3A2A1F",
    borderRadius: 999,
    overflow: "hidden",
  },
  meterStats: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    fontSize: 14,
    color: "#3a4a3f",
  },
  resetBtn: {
    background: "transparent",
    border: "2px solid #3A2A1F",
    borderRadius: 999,
    padding: "4px 12px",
    fontFamily: "Bricolage Grotesque",
    fontWeight: 700,
    fontSize: 13,
    cursor: "pointer",
    color: "#214332",
  },
  warning: {
    position: "absolute",
    left: "50%",
    top: 16,
    transform: "translateX(-50%)",
    background: "#E07A3E",
    color: "#fff",
    border: "2px solid #3A2A1F",
    borderRadius: 999,
    padding: "8px 18px",
    fontFamily: "Bricolage Grotesque",
    fontWeight: 700,
    fontSize: 14,
    boxShadow: "0 4px 0 #3A2A1F",
    whiteSpace: "nowrap",
    animation: "pop 0.4s cubic-bezier(.34,1.56,.64,1)",
  },
  cardsCol: {},
  cardsHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 14,
    paddingBottom: 14,
    borderBottom: "2px dashed rgba(58,42,31,.25)",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
  },
  card: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "12px 14px",
    border: "2px solid #3A2A1F",
    borderRadius: 18,
    cursor: "pointer",
    textAlign: "left",
    transition: "background .2s, opacity .2s, box-shadow .15s, transform .15s",
    fontFamily: "Nunito",
    appearance: "none",
    WebkitAppearance: "none",
    MozAppearance: "none",
  },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    border: "2px solid #3A2A1F",
    display: "grid",
    placeItems: "center",
    flexShrink: 0,
    padding: 6,
  },
};

const root = ReactDOM.createRoot(document.getElementById("eco-app"));
root.render(<App />);

// responsive: stack at narrow widths
const mq = window.matchMedia("(max-width: 860px)");
function applyMq() {
  const w = document.querySelector("#eco-app > div");
  if (!w) return;
  if (mq.matches) {
    w.style.gridTemplateColumns = "1fr";
  } else {
    w.style.gridTemplateColumns = "1.1fr 0.9fr";
  }
}
setTimeout(applyMq, 200);
mq.addEventListener("change", applyMq);
