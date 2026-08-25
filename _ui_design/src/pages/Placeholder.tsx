import { Construction } from "lucide-react";

export default function Placeholder({ title }: { title: string }) {
  return (
    <div style={{ padding: "32px 36px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 400, gap: 16 }}>
      <div style={{ width: 56, height: 56, borderRadius: 14, background: "#F3F0EB", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Construction size={24} color="#9CA3AF" />
      </div>
      <div style={{ fontFamily: "var(--font-sans)", fontSize: 18, fontWeight: 700, color: "#1C1917" }}>{title}</div>
      <div style={{ fontSize: 13, color: "#9CA3AF", fontFamily: "var(--font-body)" }}>This section is coming soon.</div>
    </div>
  );
}
