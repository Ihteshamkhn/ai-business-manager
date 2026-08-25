import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, CheckCircle, Loader2, BarChart3, Package, DollarSign, TrendingUp, Eye, ShoppingCart, Tag } from "lucide-react";

const SUGGESTED = [
  "What are my total sales this month?",
  "Which products should I reorder urgently?",
  "Why did my profit decrease last month?",
  "What should I promote next week?",
  "Find problems in my business data.",
];

type Step = { label: string; done: boolean };

type Message = {
  role: "user" | "ai";
  text: string;
  steps?: Step[];
  result?: {
    title: string;
    summary: string;
    highlights: { icon: string; label: string; value: string }[];
    actions: string[];
  };
};

const RESPONSES: Record<string, Message> = {
  "What are my total sales this month?": {
    role: "ai",
    text: "",
    steps: [
      { label: "Understanding question", done: true },
      { label: "Loading business data", done: true },
      { label: "Aggregating sales records", done: true },
      { label: "Verifying results", done: true },
      { label: "Generating recommendation", done: true },
    ],
    result: {
      title: "Monthly Sales Analysis — August 2026",
      summary:
        "Total revenue this month reached PKR 61,800, up 9.6% from July (PKR 56,400). You processed 1,248 orders at an average order value of PKR 49.5. Running Shoes and Women's Lawn Suits drove 54% of total revenue.",
      highlights: [
        { icon: "revenue", label: "Total Revenue", value: "PKR 61,800" },
        { icon: "orders", label: "Orders Processed", value: "1,248" },
        { icon: "aov", label: "Avg Order Value", value: "PKR 49.5" },
        { icon: "growth", label: "Month-on-Month Growth", value: "+9.6%" },
      ],
      actions: ["View Analysis", "Export Report"],
    },
  },
  "Which products should I reorder urgently?": {
    role: "ai",
    text: "",
    steps: [
      { label: "Understanding question", done: true },
      { label: "Loading inventory data", done: true },
      { label: "Calculating sales velocity", done: true },
      { label: "Comparing stock vs reorder levels", done: true },
      { label: "Generating recommendation", done: true },
    ],
    result: {
      title: "Urgent Reorder Recommendation",
      summary:
        "2 products need immediate reordering. Running Shoes have only 12 units left against a daily sell-through rate of 18 — you will stock out in less than 1 day. Yoga Pants have 8 units with a velocity of 12/day. Both products are in peak season demand.",
      highlights: [
        { icon: "critical", label: "Running Shoes", value: "12 units — reorder 60" },
        { icon: "critical", label: "Yoga Pants", value: "8 units — reorder 40" },
        { icon: "warning", label: "Women's Lawn Suits", value: "48 units — reorder 80" },
        { icon: "warning", label: "Sports Caps", value: "28 units — reorder 50" },
      ],
      actions: ["Add to Order", "View Inventory", "Set Alerts"],
    },
  },
  "Why did my profit decrease last month?": {
    role: "ai",
    text: "",
    steps: [
      { label: "Understanding question", done: true },
      { label: "Loading finance data", done: true },
      { label: "Revenue analysis", done: true },
      { label: "Expense analysis", done: true },
      { label: "Identifying root causes", done: true },
      { label: "Generating recommendation", done: true },
    ],
    result: {
      title: "Profit Decline Root Cause Analysis — July",
      summary:
        "Despite revenue growing from PKR 49,200 to PKR 56,400 (+14.6%), profit declined because total expenses grew from PKR 36,800 to PKR 39,200 (+6.5%). Marketing spend increased by 18% without a proportional revenue uplift, and supplier costs rose 8% due to seasonal demand.",
      highlights: [
        { icon: "revenue", label: "Revenue Change", value: "+PKR 7,200" },
        { icon: "expenses", label: "Marketing Expense", value: "+18% MoM" },
        { icon: "expenses", label: "COGS Increase", value: "+8% MoM" },
        { icon: "orders", label: "Profit Impact", value: "−PKR 4,800" },
      ],
      actions: ["View Finance Report", "Reduce Ad Spend", "Renegotiate Suppliers"],
    },
  },
  "What should I promote next week?": {
    role: "ai",
    text: "",
    steps: [
      { label: "Understanding question", done: true },
      { label: "Loading sales data", done: true },
      { label: "Inventory analysis", done: true },
      { label: "Margin analysis", done: true },
      { label: "Generating recommendation", done: true },
    ],
    result: {
      title: "Promotion Strategy Recommendation",
      summary:
        "Classic T-Shirts are the best candidate for promotion: high margin (42%), strong inventory (214 units), and consistent demand. A 15% discount bundle with Sports Caps can increase basket size and clear Sports Cap overstock before the next reorder.",
      highlights: [
        { icon: "growth", label: "T-Shirt Margin", value: "42%" },
        { icon: "orders", label: "Available Stock", value: "214 units" },
        { icon: "aov", label: "Projected Uplift", value: "+18% sales" },
        { icon: "revenue", label: "Est. Revenue Gain", value: "PKR 4,200" },
      ],
      actions: ["Create Promotion", "View Products", "Set Discount"],
    },
  },
  "Find problems in my business data.": {
    role: "ai",
    text: "",
    steps: [
      { label: "Understanding question", done: true },
      { label: "Loading all business data", done: true },
      { label: "Sales analysis", done: true },
      { label: "Inventory analysis", done: true },
      { label: "Finance analysis", done: true },
      { label: "Verifying results", done: true },
      { label: "Generating recommendation", done: true },
    ],
    result: {
      title: "Business Health Diagnostic",
      summary:
        "Scan complete. Found 4 issues across inventory, finance, and sales. Running Shoes and Yoga Pants are at critical stock levels. Marketing ROI is below threshold — every PKR 1 spent on ads returned PKR 4.2 vs the target of PKR 6. Women's Activewear shows a 11% sales decline that needs investigation.",
      highlights: [
        { icon: "critical", label: "Stock Outs Imminent", value: "2 products" },
        { icon: "warning", label: "Marketing ROI", value: "4.2x (target 6x)" },
        { icon: "warning", label: "Declining Category", value: "Activewear −11%" },
        { icon: "growth", label: "Cash Flow", value: "Positive (+PKR 19,700)" },
      ],
      actions: ["View Full Report", "Fix Inventory", "Review Ad Spend"],
    },
  },
};

function iconForKey(key: string) {
  if (key === "revenue") return <BarChart3 size={14} color="#2D5016" />;
  if (key === "orders") return <ShoppingCart size={14} color="#2D5016" />;
  if (key === "aov") return <DollarSign size={14} color="#2D5016" />;
  if (key === "growth") return <TrendingUp size={14} color="#16A34A" />;
  if (key === "expenses") return <DollarSign size={14} color="#D97706" />;
  if (key === "critical") return <Package size={14} color="#DC2626" />;
  if (key === "warning") return <Package size={14} color="#D97706" />;
  return <BarChart3 size={14} color="#2D5016" />;
}

function actionIconFor(label: string) {
  if (label.toLowerCase().includes("order")) return <ShoppingCart size={12} />;
  if (label.toLowerCase().includes("promot")) return <Tag size={12} />;
  return <Eye size={12} />;
}

export default function AIManager() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentSteps, setCurrentSteps] = useState<Step[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, currentSteps]);

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    const response = RESPONSES[text] || {
      role: "ai" as const,
      text: "",
      steps: [
        { label: "Understanding question", done: true },
        { label: "Loading business data", done: true },
        { label: "Analyzing data", done: true },
        { label: "Generating recommendation", done: true },
      ],
      result: {
        title: "AI Analysis Complete",
        summary: "Based on your business data, here is a summary of the key insights relevant to your question.",
        highlights: [
          { icon: "revenue", label: "Revenue (Aug)", value: "PKR 61,800" },
          { icon: "orders", label: "Total Orders", value: "1,248" },
          { icon: "growth", label: "Net Profit", value: "PKR 19,700" },
          { icon: "aov", label: "Profit Margin", value: "31.9%" },
        ],
        actions: ["View Dashboard", "Export Report"],
      },
    };

    const steps = response.steps || [];
    for (let i = 0; i < steps.length; i++) {
      await new Promise((r) => setTimeout(r, 400));
      setCurrentSteps(steps.slice(0, i + 1).map((s, idx) => ({ ...s, done: idx <= i })));
    }
    await new Promise((r) => setTimeout(r, 200));
    setCurrentSteps([]);
    setMessages((m) => [...m, response as Message]);
    setLoading(false);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ background: "white", borderBottom: "1px solid #E5E0D8", padding: "20px 36px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "#2D5016", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Sparkles size={18} color="white" />
          </div>
          <div>
            <h1 className="page-title" style={{ margin: 0, fontSize: 20 }}>AI Business Manager</h1>
            <p style={{ margin: 0, fontSize: 12, color: "#6B7280", fontFamily: "var(--font-body)" }}>
              Your AI-powered business intelligence team
            </p>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6, background: "#F0F7EB", border: "1px solid #C8DDB8", borderRadius: 999, padding: "4px 10px" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#16A34A", display: "inline-block" }} />
            <span style={{ fontSize: 11, color: "#2D5016", fontWeight: 600, fontFamily: "var(--font-body)" }}>Online · Connected to business data</span>
          </div>
        </div>
      </div>

      {/* Chat area */}
      <div style={{ flex: 1, overflowY: "auto", padding: "28px 36px", display: "flex", flexDirection: "column", gap: 20 }}>
        {messages.length === 0 && !loading && (
          <div style={{ textAlign: "center", paddingTop: 40 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: "#F0F7EB", border: "1px solid #C8DDB8", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <Sparkles size={24} color="#2D5016" />
            </div>
            <div style={{ fontFamily: "var(--font-sans)", fontSize: 18, fontWeight: 700, color: "#1C1917", marginBottom: 6 }}>
              Ask me anything about your business
            </div>
            <div style={{ fontSize: 13, color: "#6B7280", fontFamily: "var(--font-body)", marginBottom: 28 }}>
              I analyze your sales, inventory, and finance data to give you actionable insights.
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", maxWidth: 600, margin: "0 auto" }}>
              {SUGGESTED.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  style={{ background: "white", border: "1px solid #E5E0D8", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#44403C", fontFamily: "var(--font-body)", cursor: "pointer", transition: "all 0.15s" }}
                  onMouseEnter={(e) => { (e.target as HTMLElement).style.borderColor = "#2D5016"; (e.target as HTMLElement).style.color = "#2D5016"; }}
                  onMouseLeave={(e) => { (e.target as HTMLElement).style.borderColor = "#E5E0D8"; (e.target as HTMLElement).style.color = "#44403C"; }}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i}>
            {msg.role === "user" ? (
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <div style={{ background: "#2D5016", color: "white", borderRadius: "12px 12px 4px 12px", padding: "10px 16px", maxWidth: 480, fontSize: 14, fontFamily: "var(--font-body)", lineHeight: 1.5 }}>
                  {msg.text}
                </div>
              </div>
            ) : (
              <div style={{ maxWidth: 720 }}>
                {msg.result && (
                  <div className="ai-gradient-border card" style={{ padding: "20px 24px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                      <Sparkles size={14} color="#2D5016" />
                      <span style={{ fontSize: 11, fontWeight: 600, color: "#2D5016", fontFamily: "var(--font-body)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        AI Recommendation
                      </span>
                    </div>
                    <div style={{ fontFamily: "var(--font-sans)", fontSize: 16, fontWeight: 700, color: "#1C1917", marginBottom: 10 }}>
                      {msg.result.title}
                    </div>
                    <div style={{ fontSize: 13, color: "#44403C", fontFamily: "var(--font-body)", lineHeight: 1.6, marginBottom: 16 }}>
                      {msg.result.summary}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 16 }}>
                      {msg.result.highlights.map((h, hi) => (
                        <div key={hi} style={{ background: "white", borderRadius: 8, padding: "10px 12px", border: "1px solid #E5E0D8", display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{ width: 28, height: 28, borderRadius: 6, background: "#F0F7EB", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            {iconForKey(h.icon)}
                          </div>
                          <div>
                            <div style={{ fontSize: 10, color: "#9CA3AF", fontFamily: "var(--font-body)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.04em" }}>{h.label}</div>
                            <div style={{ fontSize: 13, fontWeight: 600, color: "#1C1917", fontFamily: "var(--font-mono)" }}>{h.value}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {msg.result.actions.map((a, ai) => (
                        <button
                          key={ai}
                          className={ai === 0 ? "btn-primary" : "btn-secondary"}
                          style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}
                        >
                          {actionIconFor(a)}
                          {a}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {/* Loading steps */}
        {loading && currentSteps.length > 0 && (
          <div style={{ maxWidth: 360, background: "white", border: "1px solid #E5E0D8", borderRadius: 12, padding: "16px 20px" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", fontFamily: "var(--font-body)", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Analyzing...
            </div>
            {currentSteps.map((step, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                {step.done ? (
                  <CheckCircle size={14} color="#16A34A" />
                ) : (
                  <Loader2 size={14} color="#2D5016" style={{ animation: "spin 1s linear infinite" }} />
                )}
                <span style={{ fontSize: 13, color: step.done ? "#44403C" : "#2D5016", fontFamily: "var(--font-body)", fontWeight: step.done ? 400 : 500 }}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ background: "white", borderTop: "1px solid #E5E0D8", padding: "16px 36px", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 0, alignItems: "center", background: "#F7F6F3", border: "1px solid #E5E0D8", borderRadius: 12, padding: "0 0 0 16px", maxWidth: 800, transition: "border-color 0.15s" }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
            placeholder="Ask about your sales, inventory, finance, or customers..."
            disabled={loading}
            style={{ flex: 1, background: "transparent", border: "none", outline: "none", fontSize: 14, color: "#1C1917", fontFamily: "var(--font-body)", padding: "12px 0" }}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            className="btn-primary"
            style={{ borderRadius: "0 10px 10px 0", padding: "12px 18px", display: "flex", alignItems: "center", gap: 6, opacity: !input.trim() || loading ? 0.5 : 1 }}
          >
            <Send size={14} /> Send
          </button>
        </div>
        {messages.length === 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
            {SUGGESTED.slice(0, 3).map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                style={{ background: "transparent", border: "1px solid #E5E0D8", borderRadius: 6, padding: "4px 10px", fontSize: 12, color: "#6B7280", fontFamily: "var(--font-body)", cursor: "pointer" }}
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
