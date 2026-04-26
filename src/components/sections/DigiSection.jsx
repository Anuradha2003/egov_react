function DigiSection() {
  return (
    <section style={{ background: "linear-gradient(135deg, #0A2240 0%, #0a3060 100%)", padding: "80px 0", color: "#fff", position: "relative", overflow: "hidden" }}>
      <img src="https://placehold.co/700x560/0d3060/0d3060" alt="" style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "45%", objectFit: "cover", opacity: .6 }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 2 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          <div style={{textAlign:"start"}}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,.1)", padding: "8px 16px", borderRadius: 8, fontSize: 22, fontWeight: 800, marginBottom: 20 }}>
              <span style={{ display: "flex", gap: 4 }}>
                {["#4CAF50", "#2196F3", "#FF9800", "#E91E63"].map(c => <span key={c} style={{ width: 8, height: 8, borderRadius: 2, background: c, display: "block" }} />)}
              </span>
              DIGIT <span style={{ fontSize: 13, fontWeight: 400, opacity: .7 }}>by eGov Foundation</span>
            </div>
            <h2 style={{ fontSize: "clamp(26px,4vw,40px)", fontWeight: 400, lineHeight: 1.3, maxWidth: 440 }}>
              Our open source <strong style={{ fontWeight: 800 }}>technology-for-good platform</strong>
            </h2>
            <p style={{ fontSize: 15, color: "#aac4e8", lineHeight: 1.8, maxWidth: 440, margin: "20px 0 32px" }}>
              DIGIT, short for Digital Infrastructure for Governance, Inclusion and Transformation is eGov's open source platform with reusable building blocks and shared data registries.
            </p>
            <a href="#" style={{ background: "#F26522", color: "#fff", padding: "12px 28px", borderRadius: 8, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>Explore the platform</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DigiSection