import { useState } from "react";
import Sidebar, { type Page } from "./components/Sidebar";
import Overview from "./pages/Overview";
import AIManager from "./pages/AIManager";
import Sales from "./pages/Sales";
import Inventory from "./pages/Inventory";
import Finance from "./pages/Finance";
import Customers from "./pages/Customers";
import Placeholder from "./pages/Placeholder";

export default function App() {
  const [page, setPage] = useState<Page>("overview");

  function renderPage() {
    switch (page) {
      case "overview": return <Overview />;
      case "ai": return <AIManager />;
      case "sales": return <Sales />;
      case "inventory": return <Inventory />;
      case "finance": return <Finance />;
      case "customers": return <Customers />;
      case "reports": return <Placeholder title="Reports" />;
      case "settings": return <Placeholder title="Settings" />;
      default: return <Overview />;
    }
  }

  return (
    <div style={{ display: "flex", height: "100vh", background: "#F7F6F3", overflow: "hidden" }}>
      <Sidebar current={page} onChange={setPage} />
      <main
        style={{
          flex: 1,
          overflowY: page === "ai" ? "hidden" : "auto",
          overflowX: "hidden",
        }}
      >
        {renderPage()}
      </main>
    </div>
  );
}
