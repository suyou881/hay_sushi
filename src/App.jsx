import { useEffect, useState } from "react";
import { loadSuppliers, saveSuppliers } from "./lib/storage";
import Home from "./pages/Home";
import SupplierDetail from "./pages/SupplierDetail";
import ManageSuppliers from "./pages/ManageSuppliers";
import "./App.css";

export default function App() {
  const [suppliers, setSuppliers] = useState(() => loadSuppliers());
  const [view, setView] = useState({ page: "home" });

  useEffect(() => {
    saveSuppliers(suppliers);
  }, [suppliers]);

  const openSupplier = (supplierId) => setView({ page: "supplier", supplierId });
  const openManage = () => setView({ page: "manage" });
  const goHome = () => setView({ page: "home" });

  const updateSupplierCounts = (supplierId, counts) => {
    setSuppliers((prev) =>
      prev.map((s) => (s.id === supplierId ? { ...s, counts } : s))
    );
  };

  const clearSupplierCounts = (supplierId) => {
    setSuppliers((prev) =>
      prev.map((s) => (s.id === supplierId ? { ...s, counts: {} } : s))
    );
  };

  const updateSupplierGreeting = (supplierId, greeting) => {
    setSuppliers((prev) =>
      prev.map((s) => (s.id === supplierId ? { ...s, greeting } : s))
    );
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 onClick={goHome} className="app-title">🍣 하이스시 발주 관리</h1>
        <nav>
          {view.page !== "home" && (
            <button className="btn-secondary" onClick={goHome}>홈</button>
          )}
          <button className="btn-secondary" onClick={openManage}>업체/제품 관리</button>
        </nav>
      </header>

      <main className="app-main">
        {view.page === "home" && (
          <Home
            suppliers={suppliers}
            onOpenSupplier={openSupplier}
            onClearCounts={clearSupplierCounts}
            onUpdateGreeting={updateSupplierGreeting}
          />
        )}
        {view.page === "supplier" && (
          <SupplierDetail
            supplier={suppliers.find((s) => s.id === view.supplierId)}
            onBack={goHome}
            onUpdateCounts={updateSupplierCounts}
          />
        )}
        {view.page === "manage" && (
          <ManageSuppliers suppliers={suppliers} setSuppliers={setSuppliers} />
        )}
      </main>
    </div>
  );
}
