import useInView from "../../hooks/useInView";
import { useState } from "react";
import { APPROACH_TABS } from "../../data/constants";

 function ApproachesSection() {
  const [active, setActive] = useState(0);
  const [ref, inView] = useInView(0.15);
 
  return (
    <section ref={ref} style={{ padding: "80px 0", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 48, alignItems: "start" }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", color: "#F26522", marginBottom: 8 }}>Our Focus Areas</p>
            <h2 style={{ fontSize: "clamp(26px,4vw,42px)", fontWeight: 400, color: "#0A2240", lineHeight: 1.2, marginBottom: 24 }}>
              Big problems need <strong style={{ fontWeight: 800 }}>bold approaches</strong>
            </h2>
            <div>
              {APPROACH_TABS.map((tab, i) => (
                <button key={tab} onClick={() => setActive(i)} style={{
                  display: "block", width: "100%", textAlign: "left", padding: "14px 20px",
                  border: `1.5px solid ${active === i ? "#F26522" : "#e2e6f0"}`,
                  borderRadius: 10, background: active === i ? "#F26522" : "#fff",
                  fontSize: 15, fontWeight: 500, color: active === i ? "#fff" : "#1A1A2E",
                  marginBottom: 10, cursor: "pointer", transform: active === i ? "translateX(4px)" : "none",
                  transition: "all .25s", boxShadow: active === i ? "0 4px 16px rgba(242,101,34,.25)" : "none"
                }}>{tab}</button>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {[
              { color: "linear-gradient(135deg, #00A3AD, #007a82)", num: "210+", label: "Cities live with DIGIT's Urban platform", img: "https://placehold.co/400x160/007a82/fff?text=Urban+Health" },
              { color: "linear-gradient(135deg, #1B5EAE, #0d3a72)", num: "2 Bn", label: "Transactions processed on our finance platform", img: "https://placehold.co/400x160/0d3a72/fff?text=Public+Finance" }
            ].map((card, i) => (
              <div key={i} style={{
                background: card.color, borderRadius: 16, padding: "28px 24px", color: "#fff",
                opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(30px)",
                transition: `all .6s ease ${i * .1}s`, cursor: "pointer"
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,.18)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1 }}>{card.num}</div>
                <div style={{ fontSize: 14, opacity: .85, marginTop: 6 }}>{card.label}</div>
                <img src={card.img} alt="" style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 10, marginTop: 16, opacity: .8 }} />
                <br />
                <a href="#" style={{ display: "inline-block", marginTop: 14, fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,.8)", border: "1px solid rgba(255,255,255,.4)", padding: "6px 16px", borderRadius: 20, textDecoration: "none" }}>Know More →</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
 
export default ApproachesSection
