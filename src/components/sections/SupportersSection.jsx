function SupportersSection() {
  const logos = ["Omidyar", "Bill Gates", "TATA TRUSTS", "The Skoll Fndn", "Nilekani Phlnthr"];
  return (
    <section style={{ padding: "60px 0", background: "#F5F7FA" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <h2 style={{ textAlign: "center", fontSize: "clamp(26px,4vw,42px)", fontWeight: 400, color: "#0A2240", marginBottom: 48 }}>
          Our <strong style={{ fontWeight: 800 }}>Supporters</strong>
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 32, alignItems: "center" }}>
          {logos.map(l => (
            <div key={l} style={{ filter: "grayscale(1) opacity(.5)", transition: "filter .3s", cursor: "pointer" }}
              onMouseEnter={e => e.currentTarget.style.filter = "grayscale(0) opacity(1)"}
              onMouseLeave={e => e.currentTarget.style.filter = "grayscale(1) opacity(.5)"}
            >
              <img src={`https://placehold.co/120x40/ccc/555?text=${encodeURIComponent(l)}`} alt={l} style={{ maxHeight: 40, objectFit: "contain" }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 
export default SupportersSection