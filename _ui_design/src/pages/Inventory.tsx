import { Sparkles, AlertTriangle, TrendingUp, Package } from "lucide-react";
import { inventoryItems } from "../data/mockData";

function StatusBadge({ status }: { status: string }) {
  if (status === "critical") return <span className="badge-critical">Critical</span>;
  if (status === "warning") return <span className="badge-warning">Watch</span>;
  return <span className="badge-healthy">Healthy</span>;
}

function VelocityBar({ velocity, max }: { velocity: number; max: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ width: 64, height: 4, background: "#F0EDE8", borderRadius: 999 }}>
        <div style={{ height: "100%", width: `${(velocity / max) * 100}%`, background: "#2D5016", borderRadius: 999 }} />
      </div>
      <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "#44403C" }}>{velocity}/day</span>
    </div>
  );
}

const urgentReorders = inventoryItems.filter((i) => i.status === "critical" || i.status === "warning");
const maxVelocity = Math.max(...inventoryItems.map((i) => i.velocity));

export default function Inventory() {
  return (
    <div style={{ padding: "32px 36px", maxWidth: 1400 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28 }}>
        <div>
          <h1 className="page-title">Inventory</h1>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "#6B7280", fontFamily: "var(--font-body)" }}>
            {inventoryItems.filter(i => i.status === "critical").length} critical · {inventoryItems.filter(i => i.status === "warning").length} watch · {inventoryItems.filter(i => i.status === "healthy").length} healthy
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn-secondary">Export CSV</button>
          <button className="btn-primary">Place Order</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20 }}>
        {/* Table */}
        <div className="card" style={{ overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#F7F6F3", borderBottom: "1px solid #E5E0D8" }}>
                {["Product", "Category", "Stock", "Velocity", "Reorder Level", "Status", "Recommended Qty"].map((h) => (
                  <th key={h} style={{ padding: "11px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#6B7280", fontFamily: "var(--font-body)", textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {inventoryItems.map((item, i) => (
                <tr key={item.product} style={{ borderBottom: i < inventoryItems.length - 1 ? "1px solid #F0EDE8" : "none", background: item.status === "critical" ? "#FFFAFA" : "white" }}>
                  <td style={{ padding: "13px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {item.status !== "healthy" && (
                        <AlertTriangle size={13} color={item.status === "critical" ? "#DC2626" : "#D97706"} />
                      )}
                      <span style={{ fontSize: 13, fontWeight: 500, color: "#1C1917", fontFamily: "var(--font-body)" }}>{item.product}</span>
                    </div>
                  </td>
                  <td style={{ padding: "13px 16px", fontSize: 12, color: "#6B7280", fontFamily: "var(--font-body)" }}>{item.category}</td>
                  <td style={{ padding: "13px 16px" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: item.stock <= item.reorder ? 700 : 400, color: item.stock <= item.reorder ? "#DC2626" : "#1C1917" }}>
                      {item.stock}
                    </span>
                  </td>
                  <td style={{ padding: "13px 16px" }}>
                    <VelocityBar velocity={item.velocity} max={maxVelocity} />
                  </td>
                  <td style={{ padding: "13px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: "#44403C" }}>{item.reorder}</td>
                  <td style={{ padding: "13px 16px" }}>
                    <StatusBadge status={item.status} />
                  </td>
                  <td style={{ padding: "13px 16px" }}>
                    {item.recommended > 0 ? (
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600, color: "#2D5016" }}>{item.recommended}</span>
                        <button className="btn-primary" style={{ padding: "3px 10px", fontSize: 11 }}>Order</button>
                      </div>
                    ) : (
                      <span style={{ fontSize: 12, color: "#9CA3AF", fontFamily: "var(--font-body)" }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* AI Reorder Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="ai-gradient-border card" style={{ padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <Sparkles size={15} color="#2D5016" />
              <span className="section-title">AI Reorder Recommendations</span>
            </div>
            <p style={{ fontSize: 12, color: "#6B7280", fontFamily: "var(--font-body)", marginBottom: 14, lineHeight: 1.5 }}>
              Products that should be reordered now based on stock level, daily sales velocity, and lead time.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {urgentReorders.map((item) => (
                <div key={item.product} style={{ background: "white", border: `1px solid ${item.status === "critical" ? "#FECACA" : "#FDE68A"}`, borderRadius: 10, padding: "12px 14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#1C1917", fontFamily: "var(--font-body)" }}>{item.product}</span>
                    <StatusBadge status={item.status} />
                  </div>
                  <div style={{ fontSize: 11, color: "#6B7280", fontFamily: "var(--font-body)", marginBottom: 8 }}>
                    {item.stock} in stock · sells {item.velocity}/day
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 12, fontFamily: "var(--font-body)", color: "#44403C" }}>Reorder: <strong style={{ fontFamily: "var(--font-mono)", color: "#2D5016" }}>{item.recommended}</strong> units</span>
                    <button className="btn-primary" style={{ padding: "4px 10px", fontSize: 11 }}>Add</button>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn-primary" style={{ width: "100%", marginTop: 14, justifyContent: "center", display: "flex", gap: 6, alignItems: "center" }}>
              <Package size={13} /> Place All Orders
            </button>
          </div>

          {/* Quick stats */}
          <div className="card" style={{ padding: "18px 20px" }}>
            <div className="section-title" style={{ marginBottom: 12 }}>Inventory Health</div>
            {[
              { label: "Total SKUs", value: inventoryItems.length, icon: <Package size={13} color="#2D5016" /> },
              { label: "Critical items", value: inventoryItems.filter(i => i.status === "critical").length, icon: <AlertTriangle size={13} color="#DC2626" /> },
              { label: "Watch items", value: inventoryItems.filter(i => i.status === "warning").length, icon: <AlertTriangle size={13} color="#D97706" /> },
              { label: "Healthy items", value: inventoryItems.filter(i => i.status === "healthy").length, icon: <TrendingUp size={13} color="#16A34A" /> },
            ].map((s) => (
              <div key={s.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #F0EDE8" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#44403C", fontFamily: "var(--font-body)" }}>
                  {s.icon} {s.label}
                </div>
                <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 14, color: "#1C1917" }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
