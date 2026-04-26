export function CardSkeleton() {
  return (
    <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid #e8ecf4", background: "#fff" }}>
      <div style={{ width: "100%", height: 200, background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.5s infinite" }} />
      <div style={{ padding: 20 }}>
        <div style={{ height: 12, background: "#f0f0f0", borderRadius: 6, width: "60%", marginBottom: 12 }} />
        <div style={{ height: 16, background: "#f0f0f0", borderRadius: 6, marginBottom: 8 }} />
        <div style={{ height: 16, background: "#f0f0f0", borderRadius: 6, width: "80%", marginBottom: 12 }} />
        <div style={{ height: 12, background: "#f0f0f0", borderRadius: 6, width: "50%" }} />
      </div>
      <style>{`@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }`}</style>
    </div>
  );
}