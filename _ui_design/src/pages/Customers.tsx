import { Sparkles, Crown, Star, UserPlus, AlertCircle } from "lucide-react";
import { customers } from "../data/mockData";

const segments = [
  { id: "vip", label: "VIP", color: "#2D5016", bg: "#F0F7EB", border: "#C8DDB8", icon: <Crown size={12} /> },
  { id: "regular", label: "Regular", color: "#1D4ED8", bg: "#EFF6FF", border: "#BFDBFE", icon: <Star size={12} /> },
  { id: "new", label: "New", color: "#7C3AED", bg: "#F5F3FF", border: "#DDD6FE", icon: <UserPlus size={12} /> },
  { id: "at-risk", label: "At Risk", color: "#DC2626", bg: "#FEF2F2", border: "#FECACA", icon: <AlertCircle size={12} /> },
];

function SegmentBadge({ segment }: { segment: string }) {
  const s = segments.find((x) => x.id === segment)!;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: s.bg, color: s.color, border: `1px solid ${s.border}`, borderRadius: 999, padding: "2px 8px", fontSize: 11, fontWeight: 600, fontFamily: "var(--font-body)" }}>
      {s.icon} {s.label}
    </span>
  );
}

export default function Customers() {
  const vip = customers.filter((c) => c.segment === "vip");
  const regular = customers.filter((c) => c.segment === "regular");
  const newC = customers.filter((c) => c.segment === "new");
  const atRisk = customers.filter((c) => c.segment === "at-risk");

  return (
    <div style={{ padding: "32px 36px", maxWidth: 1400 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 className="page-title">Customers</h1>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#6B7280", fontFamily: "var(--font-body)" }}>Customer analytics & segmentation</p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Total Customers", value: "248", sub: "+12 this month" },
          { label: "Repeat Customers", value: "68%", sub: "+14% MoM" },
          { label: "Avg Customer Value", value: "PKR 14,600", sub: "Lifetime" },
          { label: "Orders per Customer", value: "5.2", sub: "Avg frequency" },
        ].map((k) => (
          <div key={k.label} className="kpi-card" style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: "#6B7280", fontWeight: 500, marginBottom: 8, fontFamily: "var(--font-body)", textTransform: "uppercase", letterSpacing: "0.04em" }}>{k.label}</div>
            <div style={{ fontFamily: "var(--font-sans)", fontSize: 24, fontWeight: 700, color: "#1C1917", marginBottom: 4 }}>{k.value}</div>
            <div style={{ fontSize: 12, color: "#9CA3AF", fontFamily: "var(--font-body)" }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Segment Pills */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        {[
          { ...segments[0], count: vip.length },
          { ...segments[1], count: regular.length },
          { ...segments[2], count: newC.length },
          { ...segments[3], count: atRisk.length },
        ].map((s) => (
          <div key={s.id} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 10, padding: "14px 20px", flex: 1, cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
              <span style={{ color: s.color }}>{s.icon}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: s.color, fontFamily: "var(--font-body)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</span>
            </div>
            <div style={{ fontFamily: "var(--font-sans)", fontSize: 28, fontWeight: 700, color: "#1C1917" }}>{s.count}</div>
            <div style={{ fontSize: 11, color: "#6B7280", fontFamily: "var(--font-body)" }}>customers</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
        {/* Table */}
        <div className="card" style={{ overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid #F0EDE8" }}>
            <div className="section-title">Top Customers</div>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#F7F6F3", borderBottom: "1px solid #E5E0D8" }}>
                {["Customer", "Segment", "Orders", "Total Value", "Last Order"].map((h) => (
                  <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#6B7280", fontFamily: "var(--font-body)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {customers.map((c, i) => (
                <tr key={c.name} style={{ borderBottom: i < customers.length - 1 ? "1px solid #F0EDE8" : "none" }}>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#E8DCC8", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 12, color: "#4A3728", flexShrink: 0 }}>
                        {c.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: "#1C1917", fontFamily: "var(--font-body)" }}>{c.name}</div>
                        <div style={{ fontSize: 11, color: "#9CA3AF", fontFamily: "var(--font-body)" }}>{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "12px 16px" }}><SegmentBadge segment={c.segment} /></td>
                  <td style={{ padding: "12px 16px", fontFamily: "var(--font-mono)", fontSize: 13, color: "#44403C" }}>{c.orders}</td>
                  <td style={{ padding: "12px 16px", fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600, color: "#1C1917" }}>PKR {c.value.toLocaleString()}</td>
                  <td style={{ padding: "12px 16px", fontSize: 12, color: "#6B7280", fontFamily: "var(--font-body)" }}>{c.lastOrder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* AI Panel */}
        <div className="ai-gradient-border card" style={{ padding: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <Sparkles size={15} color="#2D5016" />
            <span className="section-title">AI Customer Insights</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              {
                type: "action",
                title: "Re-engage At-Risk customers",
                detail: "2 customers haven't ordered since June. Send a 10% discount code to Zara Hussain and Fahad Iqbal before they churn permanently.",
                cta: "Create Campaign",
              },
              {
                type: "positive",
                title: "VIP retention strong",
                detail: "Your 2 VIP customers — Amna and Bilal — account for PKR 71,000 (38% of revenue). Offer them early access to new stock.",
                cta: "Send Offer",
              },
              {
                type: "action",
                title: "Upsell Regular customers",
                detail: "Sara Khan and Hamid Raza have high purchase frequency. A loyalty program could move them to VIP tier within 2 months.",
                cta: "Set Up Loyalty",
              },
            ].map((ins, i) => (
              <div key={i} style={{ background: ins.type === "positive" ? "#F0F7EB" : "white", border: `1px solid ${ins.type === "positive" ? "#C8DDB8" : "#E5E0D8"}`, borderRadius: 10, padding: "12px 14px" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1C1917", fontFamily: "var(--font-body)", marginBottom: 4 }}>
                  {ins.type === "positive" ? "✅" : "💡"} {ins.title}
                </div>
                <div style={{ fontSize: 12, color: "#44403C", fontFamily: "var(--font-body)", lineHeight: 1.5, marginBottom: 8 }}>{ins.detail}</div>
                <button className="btn-primary" style={{ fontSize: 11, padding: "4px 12px" }}>{ins.cta}</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
