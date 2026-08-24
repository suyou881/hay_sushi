import { useEffect, useState } from "react";

export default function SupplierDetail({ supplier, onBack, onUpdateCounts }) {
  const [counts, setCounts] = useState(() => ({ ...(supplier?.counts || {}) }));

  useEffect(() => {
    if (supplier) onUpdateCounts(supplier.id, counts);
  }, [counts]);

  if (!supplier) {
    return (
      <div className="empty-state">
        <p>업체를 찾을 수 없습니다.</p>
        <button className="btn-secondary" onClick={onBack}>홈으로</button>
      </div>
    );
  }

  const changeCount = (productId, delta) => {
    setCounts((prev) => {
      const next = { ...prev };
      const current = next[productId] || 0;
      const updated = Math.max(0, current + delta);
      if (updated === 0) {
        delete next[productId];
      } else {
        next[productId] = updated;
      }
      return next;
    });
  };

  const setCountDirect = (productId, value) => {
    setCounts((prev) => {
      const next = { ...prev };
      const num = Math.max(0, Number(value) || 0);
      if (num === 0) {
        delete next[productId];
      } else {
        next[productId] = num;
      }
      return next;
    });
  };

  return (
    <div className="supplier-detail">
      <button className="btn-secondary back-btn" onClick={onBack}>← 홈으로</button>
      <h2>{supplier.name}</h2>

      {supplier.products.length === 0 ? (
        <p className="no-order">등록된 제품이 없습니다. "업체/제품 관리"에서 제품을 추가해주세요.</p>
      ) : (
        <ul className="product-list">
          {supplier.products.map((p) => (
            <li key={p.id} className="product-row">
              <div className="product-info">
                <span className="product-name">{p.name}</span>
                <span className="product-meta">
                  {p.par && <span>Par {p.par}</span>}
                  {p.onHand && <span>재고 {p.onHand}</span>}
                </span>
              </div>
              <div className="counter">
                <button onClick={() => changeCount(p.id, -1)}>−</button>
                <input
                  type="number"
                  min="0"
                  value={counts[p.id] || 0}
                  onChange={(e) => setCountDirect(p.id, e.target.value)}
                />
                <span className="unit">{p.unit}</span>
                <button onClick={() => changeCount(p.id, 1)}>+</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
