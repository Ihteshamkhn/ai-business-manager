import {
  LayoutDashboard,
  Bot,
  TrendingUp,
  Package,
  DollarSign,
  Users,
  BarChart3,
  Settings,
  Sparkles,
} from "lucide-react";

export type Page = "overview" | "ai" | "sales" | "inventory" | "finance" | "customers" | "reports" | "settings";

const nav: { id: Page; label: string; icon: React.FC<{ size?: number }> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "ai", label: "AI Manager", icon: Bot },
  { id: "sales", label: "Sales", icon: TrendingUp },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "finance", label: "Finance", icon: DollarSign },
  { id: "customers", label: "Customers", icon: Users },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ current, onChange }: { current: Page; onChange: (p: Page) => void }) {
  return (
    <aside
      style={{
        width: 220,
        minWidth: 220,
        height: "100vh",
        background: "#FFFFFF",
        borderRight: "1px solid #E5E0D8",
        display: "flex",
        flexDirection: "column",
        padding: "0 12px",
        position: "sticky",
        top: 0,
      }}
    >
      {/* Logo */}
      <div style={{ padding: "20px 4px 24px", borderBottom: "1px solid #F0EDE8" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "#2D5016",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Sparkles size={16} color="white" />
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 13, color: "#1C1917", lineHeight: 1.2 }}>
              AI Business
            </div>
            <div style={{ fontFamily: "var(--font-sans)", fontWeight: 400, fontSize: 11, color: "#6B7280", lineHeight: 1.2 }}>
              Manager
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, paddingTop: 12, display: "flex", flexDirection: "column", gap: 2 }}>
        {nav.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`sidebar-link${current === id ? " active" : ""}`}
            onClick={() => onChange(id)}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </nav>

      {/* Bottom user */}
      <div style={{ padding: "16px 4px", borderTop: "1px solid #F0EDE8" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "#E8DCC8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-sans)",
              fontWeight: 700,
              fontSize: 12,
              color: "#4A3728",
            }}
          >
            ZB
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 12, color: "#1C1917" }}>Zaid Butt</div>
            <div style={{ fontFamily: "var(--font-body)", fontSize: 11, color: "#9CA3AF" }}>Business Owner</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
