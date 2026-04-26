function Footer() {
  return (
    <footer style={{ background: "#0A2240", color: "#aac4e8", padding: "60px 0 30px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 2fr", gap: 48, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 12 }}>
              <span style={{ color: "#F26522" }}>e</span>GOV <span style={{ fontWeight: 400, fontSize: 16 }}>Foundation</span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.7 }}>Catalyzing digital transformation in public service delivery at speed & scale.</p>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              {["f", "𝕏", "in", "▶"].map((icon, i) => (
                <a key={i} href="#" style={{ width: 36, height: 36, borderRadius: 8, border: "1px solid rgba(255,255,255,.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "#aac4e8", fontSize: 14, textDecoration: "none", transition: "all .2s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#F26522"; e.currentTarget.style.borderColor = "#F26522"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(255,255,255,.2)"; e.currentTarget.style.color = "#aac4e8"; }}
                >{icon}</a>
              ))}
            </div>
          </div>
          <div>
            <h6 style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 16 }}>Useful Links</h6>
            {["About Us", "Our Impact", "DIGIT Sandbox"].map(l => (
              <div key={l} style={{ marginBottom: 10 }}><a href="#" style={{ color: "#aac4e8", textDecoration: "none", fontSize: 14 }}>{l}</a></div>
            ))}
          </div>
          <div>
            <h6 style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 16 }}>&nbsp;</h6>
            {["Our People", "Financials", "Contact Us"].map(l => (
              <div key={l} style={{ marginBottom: 10 }}><a href="#" style={{ color: "#aac4e8", textDecoration: "none", fontSize: 14 }}>{l}</a></div>
            ))}
          </div>
          <div>
            <h6 style={{ fontSize: 15, fontWeight: 700, color: "#fff", marginBottom: 16 }}>Subscribe Now</h6>
            <p style={{ fontSize: 14, color: "#aac4e8", marginBottom: 14 }}>Receive regular updates of our monthly newsletter DOT — in your inbox.</p>
            <div style={{ display: "flex", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.15)", borderRadius: 8, overflow: "hidden" }}>
              <input type="email" placeholder="Enter your email address" style={{ flex: 1, background: "transparent", border: "none", padding: "12px 16px", color: "#fff", fontSize: 14, fontFamily: "inherit", outline: "none" }} />
              <button style={{ background: "#F26522", border: "none", padding: "0 18px", color: "#fff", fontSize: 18, cursor: "pointer" }}>→</button>
            </div>
          </div>
        </div>
        <div style={{ marginTop: 50, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,.1)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, fontSize: 13 }}>
          <span>© 2026, eGov. All Rights Reserved.</span>
          <div style={{ display: "flex", gap: 24 }}>
            <a href="#" style={{ color: "#aac4e8", textDecoration: "none" }}>Privacy Policy</a>
            <a href="#" style={{ color: "#aac4e8", textDecoration: "none" }}>Terms and Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer