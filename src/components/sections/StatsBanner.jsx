import StatCounter from "../ui/StatCounter";

function StatsBanner() {
  return (
    <section style={{ background: "linear-gradient(135deg, #0A2240 0%, #0d3060 100%)", color: "#fff", padding: "60px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: "clamp(52px,8vw,96px)", fontWeight: 800, letterSpacing: -2, lineHeight: 1 }}>
              <StatCounter target={1000000100} suffix="+" />
            </div>
            <p style={{ fontSize: 14, color: "#aac4e8", maxWidth: 260, lineHeight: 1.5, marginTop: 12 }}>
              Citizens availing public services through eGov's Digital Public Goods (DPG)
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
            {[
              { target: 1.1, suffix: " Billion+", dec: 1, label: "Public services delivered" },
              { target: 50, suffix: "+", dec: 0, label: "Partners from technology, governments and NGOs" }
            ].map((s, i) => (
              <div key={i} style={{ borderLeft: "1px solid rgba(255,255,255,.15)", paddingLeft: 24 }}>
                <div style={{ fontSize: 32, fontWeight: 800 }}>
                  <StatCounter target={s.target} suffix={s.suffix} decimals={s.dec} />
                </div>
                <div style={{ fontSize: 14, color: "#aac4e8", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsBanner