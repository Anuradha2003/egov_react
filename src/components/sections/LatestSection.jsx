import { TABS } from "../../data/constants";
import { useState, useEffect } from "react";
import { CardSkeleton } from "../ui/CardSkeleton";
import { NewsCard } from "../ui/NewsCard";
import { MOCK_ITEMS } from "../../data/mockData";

function LatestSection() {
  const [activeTab, setActiveTab] = useState("whats-new");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([]);
  const [showAll, setShowAll] = useState(false); 

  const visibleTabs = showAll ? TABS : TABS.filter(t => t.key !== "all");

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      let filtered = MOCK_ITEMS;
      if (activeTab !== "all") filtered = filtered.filter(i => i.category === activeTab);
      if (search.trim()) filtered = filtered.filter(i =>
        i.title.toLowerCase().includes(search.toLowerCase()) ||
        i.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
      );
      setItems(filtered);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [activeTab, search]);

  return (
    <section style={{ padding: "80px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 32 }}>
          <h2 style={{ fontSize: "clamp(26px,4vw,42px)", fontWeight: 400, color: "#0A2240", margin: 0 }}>
            Latest at <strong style={{ fontWeight: 800, color: "#F26522" }}>eGov</strong>
          </h2>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#6B7A99", fontSize: 14 }}>🔍</span>
            <input
              type="text"
              placeholder="Search by name or tag..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                paddingLeft: 36, paddingRight: 16, paddingTop: 10, paddingBottom: 10,
                border: "1.5px solid #e2e6f0", borderRadius: 10, fontSize: 14, fontFamily: "inherit",
                outline: "none", width: 260, background: "#fff", color: "#1A1A2E",
                transition: "border-color .2s"
              }}
              onFocus={e => e.target.style.borderColor = "#00A3AD"}
              onBlur={e => e.target.style.borderColor = "#e2e6f0"}
            />
          </div>
        </div>

      
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 36 }}>
          {visibleTabs.map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
              padding: "8px 18px", borderRadius: 20, fontSize: 14, fontWeight: 500,
              border: `1.5px solid ${activeTab === tab.key ? "#00A3AD" : "#e2e6f0"}`,
              background: activeTab === tab.key ? "#00A3AD" : "#fff",
              color: activeTab === tab.key ? "#fff" : "#1A1A2E",
              cursor: "pointer", transition: "all .2s", fontFamily: "inherit"
            }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[1, 2, 3].map(i => <CardSkeleton key={i} />)}
          </div>
        ) : items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🔎</div>
            <h3 style={{ fontSize: 24, fontWeight: 600, color: "#0A2240", marginBottom: 8 }}>No results found</h3>
            <p style={{ color: "#6B7A99", fontSize: 16 }}>Try a different search term or category filter.</p>
            <button onClick={() => { setSearch(""); setActiveTab("whats-new"); setShowAll(false); }}
              style={{ marginTop: 20, background: "#F26522", color: "#fff", border: "none", padding: "10px 24px", borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {items.map(item => <NewsCard key={item.id} item={item} />)}
          </div>
        )}

        {!loading && items.length > 0 && (
          <div style={{ marginTop: 36 }}>
            <button
              onClick={() => {
                setShowAll(true);    
                setActiveTab("all"); 
              }}
              style={{ background: "#F26522", color: "#fff", padding: "10px 24px",
                borderRadius: 8, fontWeight: 600, fontSize: 14, border: "none",
                cursor: "pointer", fontFamily: "inherit" }}>
              See All
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default LatestSection;