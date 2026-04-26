function SustainingSection() {
  return (
    <section style={{ padding: "80px 0", background: "#F5F7FA" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
        <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", color: "#F26522", marginBottom: 8 }}>Our Story</p>
        <h2 style={{ fontSize: "clamp(26px,4vw,42px)", fontWeight: 400, color: "#0A2240", lineHeight: 1.2 }}>
          20 years of reimagining for citizens and <strong style={{ fontWeight: 800, color: "#00A3AD" }}>sustaining change</strong>
        </h2>
        <p style={{ color: "#6B7A99", fontSize: 16, lineHeight: 1.8, maxWidth: 680, margin: "20px auto 40px" }}>
          Technology is powerful, but it is only one piece of the puzzle. To have sustainable impact at scale, the collective energy of local networks to solve local problems needs to be tapped. For 20 years, we've been turning small steps into lasting, meaningful change, so that no citizen is left behind.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, justifyContent: "center", maxWidth: 800, margin: "0 auto" }}>
          {[
            { text: '"Digital governance has transformed how I access public services in my village."', author: "Ramesh Kumar, Maharashtra" },
            { text: '"Water supply complaints now get resolved in days instead of months."', author: "Priya Sharma, Tamil Nadu" }
          ].map((t, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,.07)", transition: "transform .3s, box-shadow .3s", cursor: "default" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 36px rgba(0,0,0,.12)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,.07)"; }}
            >
              <img src={`https://placehold.co/600x200/e8f4fc/0A2240?text=Citizen+Story+${i + 1}`} alt="" style={{ width: "100%", height: 180, objectFit: "cover" }} />
              <div style={{ padding: "20px" }}>
                <p style={{ fontSize: 14, color: "#6B7A99", margin: 0, textAlign: "left", lineHeight: 1.7 }}>{t.text}</p>
                <p style={{ fontSize: 12, fontWeight: 600, marginTop: 8, textAlign: "left" }}>— {t.author}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32 }}>
          <a href="#" style={{ background: "transparent", color: "#0A2240", border: "2px solid #0A2240", padding: "11px 28px", borderRadius: 30, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>About Us</a>
        </div>
      </div>
    </section>
  );
}

export default SustainingSection