import { useState } from "react";

function buildOrderText(supplier) {
  const counts = supplier.counts || {};
  const lines = supplier.products
    .filter((p) => counts[p.id] > 0)
    .map((p) => `${p.name} ${counts[p.id]}${p.unit || ""}`);
  const orderLines = lines.join("\n");
  const greeting = (supplier.greeting || "").trim();
  return greeting ? `${greeting}\n\n${orderLines}` : orderLines;
}

export default function Home({ suppliers, onOpenSupplier, onClearCounts, onUpdateGreeting }) {
  const [copiedId, setCopiedId] = useState(null);
  const [editingGreetingId, setEditingGreetingId] = useState(null);

  const handleComplete = async (supplier) => {
    const counts = supplier.counts || {};
    const hasOrder = supplier.products.some((p) => counts[p.id] > 0);
    if (!hasOrder) {
      alert("주문할 수량이 입력된 제품이 없습니다.");
      return;
    }
    const text = buildOrderText(supplier);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(supplier.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      alert("클립보드 복사에 실패했습니다. 아래 내용을 직접 복사해주세요:\n\n" + text);
    }
  };

  if (suppliers.length === 0) {
    return (
      <div className="empty-state">
        <p>등록된 업체가 없습니다. "업체/제품 관리"에서 업체를 추가해주세요.</p>
      </div>
    );
  }

  return (
    <div className="supplier-grid">
      {suppliers.map((supplier) => {
        const counts = supplier.counts || {};
        const orderedProducts = supplier.products.filter((p) => counts[p.id] > 0);
        const totalItems = orderedProducts.length;
        const isEditingGreeting = editingGreetingId === supplier.id;

        return (
          <div className="supplier-card" key={supplier.id}>
            <div className="supplier-card-header" onClick={() => onOpenSupplier(supplier.id)}>
              <h2>{supplier.name}</h2>
              <span className="product-count">{supplier.products.length}개 제품</span>
            </div>

            <div className="supplier-card-body" onClick={() => onOpenSupplier(supplier.id)}>
              {totalItems === 0 ? (
                <p className="no-order">주문 수량 미입력</p>
              ) : (
                <ul className="order-preview">
                  {orderedProducts.map((p) => (
                    <li key={p.id}>
                      {p.name} <strong>{counts[p.id]}{p.unit}</strong>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {isEditingGreeting && (
              <div className="greeting-editor" onClick={(e) => e.stopPropagation()}>
                <textarea
                  rows={3}
                  placeholder="예: 안녕하세요 하이스시입니다. 아래와 같이 주문 부탁드립니다."
                  value={supplier.greeting || ""}
                  onChange={(e) => onUpdateGreeting(supplier.id, e.target.value)}
                  autoFocus
                />
                <button className="btn-secondary" onClick={() => setEditingGreetingId(null)}>
                  닫기
                </button>
              </div>
            )}

            <div className="supplier-card-footer">
              <button className="btn-secondary" onClick={() => onOpenSupplier(supplier.id)}>
                수량 입력
              </button>
              <button
                className="btn-secondary"
                onClick={() => setEditingGreetingId(isEditingGreeting ? null : supplier.id)}
              >
                {supplier.greeting ? "인사말 ✓" : "인사말"}
              </button>
              <button
                className="btn-primary"
                disabled={totalItems === 0}
                onClick={() => handleComplete(supplier)}
              >
                {copiedId === supplier.id ? "복사됨! ✓" : "완료 (복사)"}
              </button>
              {totalItems > 0 && (
                <button
                  className="btn-danger-outline"
                  onClick={() => {
                    if (confirm(`${supplier.name}의 입력한 수량을 초기화할까요?`)) {
                      onClearCounts(supplier.id);
                    }
                  }}
                >
                  초기화
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
