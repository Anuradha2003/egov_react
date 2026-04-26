function TopBar() {
  return (
    <div style={{ background: "#0A2240", color: "#aac4e8", fontSize: 12, padding: "6px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "flex-end", gap: 24 }}>
        <a href="#" style={{ color: "#aac4e8", textDecoration: "none" }}>Events</a>
        <a href="#" style={{ color: "#aac4e8", textDecoration: "none" }}>Contact us</a>
        <a href="#" style={{ color: "#aac4e8", textDecoration: "none" }}>🌐 ENG</a>
      </div>
    </div>
  );
}

export default TopBar