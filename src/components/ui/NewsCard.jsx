import { useState } from "react";

export function NewsCard({ item }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        borderRadius: 16, overflow: "hidden", border: "1px solid #e8ecf4", background: "#fff", height: "100%",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 12px 36px rgba(0,0,0,.1)" : "none",
        transition: "transform .3s, box-shadow .3s"
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ position: "relative", overflow: "hidden" }}>
        <img src={item.image} alt={item.title} style={{ width: "100%", height: 200, objectFit: "cover", display: "block", transition: "transform .4s", transform: hovered ? "scale(1.04)" : "scale(1)" }} />
        <div style={{
          position: "absolute", inset: 0, background: "rgba(0,0,0,.75)", color: "#fff",
          display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start",
          padding: "20px 22px", opacity: hovered ? 1 : 0, transition: "opacity .3s ease"
        }}>
          <p style={{ fontSize: 13, lineHeight: 1.65, color: "#e8e8e8", margin: "0 0 14px" }}>{item.excerpt}</p>
          <a href="#" style={{ display: "inline-block", padding: "6px 16px", border: "1.5px solid #fff", borderRadius: 20, color: "#fff", fontSize: 12, fontWeight: 600, textDecoration: "none" }}>Read More →</a>
        </div>
      </div>
      <div style={{ padding: 20 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
          {item.tags.map(tag => (
            <span key={tag} style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 12, background: "#F5F7FA", color: "#6B7A99", letterSpacing: ".4px" }}>{tag}</span>
          ))}
        </div>
        <h5 style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.4, color: "#1A1A2E", marginBottom: 10 }}>{item.title}</h5>
        <p style={{ fontSize: 12, color: "#6B7A99", margin: 0 }}>eGov Foundation · {item.date}</p>
      </div>
    </div>
  );
}