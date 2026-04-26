import useInView from "../../hooks/useInView";

function HeroSection() {
  const [ref, inView] = useInView(0.1);
  return (
    <section ref={ref} style={{
      background: "linear-gradient(135deg, #e8f4fc 0%, #f0f8ff 40%, #fff 70%)",
      padding: "80px 0 60px", overflow: "hidden", position: "relative"
    }}>
      <div style={{
        position: "absolute", right: -60, top: -60, width: 500, height: 500,
        borderRadius: "50%", background: "radial-gradient(circle, rgba(0,163,173,.1) 0%, transparent 70%)", pointerEvents: "none"
      }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(30px)", transition: "all .7s ease", textAlign:"start"  }}>
            <span style={{ display: "inline-block", background: "rgba(242,101,34,.1)", color: "#F26522", fontSize: 13, fontWeight: 600, padding: "4px 14px", borderRadius: 20, marginBottom: 20, letterSpacing: ".5px" }}>
              20 Years of Impact
            </span>
            <h1 style={{ fontSize: "clamp(32px,4vw,52px)", fontWeight: 400, lineHeight: 1.15, color: "#0A2240", marginBottom: 8 }}>
              20 years of digital transformation in<br />public service delivery<br />
              <strong style={{ fontWeight: 800 }}>It's possible.</strong>
            </h1>
            <p style={{ color: "#6B7A99", fontSize: 16, lineHeight: 1.7, maxWidth: 420, margin: "20px 0 36px" }}>
              Catalysts. Ecosystem enablers. Problem Solvers. At eGov, we're driven by the power of open digital infrastructure to enable governments deliver accessible, inclusive and transparent services to every citizen.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a href="#" style={{ background: "#F26522", color: "#fff", padding: "12px 28px", borderRadius: 8, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>Our Approach</a>
              <a href="#" style={{ background: "transparent", color: "#0A2240", border: "2px solid #0A2240", padding: "11px 28px", borderRadius: 8, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>Our Impact</a>
            </div>
          </div>
          <div style={{ position: "relative", opacity: inView ? 1 : 0, transform: inView ? "translateX(0)" : "translateX(30px)", transition: "all .7s ease .2s" }}>
            <img src="https://placehold.co/640x440/d4eaf7/0A2240?text=Citizens+%26+Services" alt="Digital Transformation"
              style={{ borderRadius: 20, width: "100%", objectFit: "cover", boxShadow: "0 20px 60px rgba(0,0,0,.12)" }} />
            <div style={{
              position: "absolute", bottom: 24, left: -20, background: "#fff", borderRadius: 12,
              padding: "12px 18px", boxShadow: "0 8px 30px rgba(0,0,0,.12)", display: "flex", alignItems: "center", gap: 10,
              animation: "floatY 3s ease-in-out infinite"
            }}>
              <div><div style={{ fontSize: 22, fontWeight: 800, color: "#F26522" }}>1B+</div><div style={{ fontSize: 12, color: "#6B7A99" }}>Lives impacted</div></div>
              <div style={{ width: 1, height: 36, background: "#eee" }} />
              <div><div style={{ fontSize: 22, fontWeight: 800, color: "#F26522" }}>20</div><div style={{ fontSize: 12, color: "#6B7A99" }}>Years of work</div></div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes floatY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }`}</style>
    </section>
  );
}

export default HeroSection