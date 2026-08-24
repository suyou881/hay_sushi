import { useState } from "react";

export default function ManageSuppliers({ suppliers, setSuppliers }) {
  const [newSupplierName, setNewSupplierName] = useState("");
  const [productDrafts, setProductDrafts] = useState({});

  const addSupplier = () => {
    const name = newSupplierName.trim();
    if (!name) return;
    setSuppliers((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name, products: [], counts: {} },
    ]);
    setNewSupplierName("");
  };

  const removeSupplier = (supplierId) => {
    if (!confirm("이 업체와 등록된 제품을 모두 삭제할까요?")) return;
    setSuppliers((prev) => prev.filter((s) => s.id !== supplierId));
  };

  const renameSupplier = (supplierId, name) => {
    setSuppliers((prev) =>
      prev.map((s) => (s.id === supplierId ? { ...s, name } : s))
    );
  };

  const addProduct = (supplierId) => {
    const draft = productDrafts[supplierId] || { name: "", unit: "", par: "", onHand: "" };
    const name = draft.name.trim();
    if (!name) return;
    setSuppliers((prev) =>
      prev.map((s) =>
        s.id === supplierId
          ? {
              ...s,
              products: [
                ...s.products,
                {
                  id: crypto.randomUUID(),
                  name,
                  unit: draft.unit.trim(),
                  par: draft.par.trim(),
                  onHand: draft.onHand.trim(),
                },
              ],
            }
          : s
      )
    );
    setProductDrafts((prev) => ({ ...prev, [supplierId]: { name: "", unit: "", par: "", onHand: "" } }));
  };

  const removeProduct = (supplierId, productId) => {
    setSuppliers((prev) =>
      prev.map((s) =>
        s.id === supplierId
          ? { ...s, products: s.products.filter((p) => p.id !== productId) }
          : s
      )
    );
  };

  const renameProduct = (supplierId, productId, field, value) => {
    setSuppliers((prev) =>
      prev.map((s) =>
        s.id === supplierId
          ? {
              ...s,
              products: s.products.map((p) =>
                p.id === productId ? { ...p, [field]: value } : p
              ),
            }
          : s
      )
    );
  };

  return (
    <div className="manage-page">
      <section className="add-supplier-section">
        <h2>업체 추가</h2>
        <div className="inline-form">
          <input
            type="text"
            placeholder="업체명 (예: 서울수산)"
            value={newSupplierName}
            onChange={(e) => setNewSupplierName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addSupplier()}
          />
          <button className="btn-primary" onClick={addSupplier}>추가</button>
        </div>
      </section>

      <section>
        <h2>업체별 제품 관리</h2>
        {suppliers.length === 0 && <p className="no-order">등록된 업체가 없습니다.</p>}
        {suppliers.map((supplier) => {
          const draft = productDrafts[supplier.id] || { name: "", unit: "", par: "", onHand: "" };
          return (
            <div className="manage-supplier-card" key={supplier.id}>
              <div className="inline-form">
                <input
                  type="text"
                  value={supplier.name}
                  onChange={(e) => renameSupplier(supplier.id, e.target.value)}
                />
                <button className="btn-danger-outline" onClick={() => removeSupplier(supplier.id)}>
                  업체 삭제
                </button>
              </div>

              <ul className="manage-product-list">
                {supplier.products.map((p) => (
                  <li key={p.id} className="manage-product-row">
                    <input
                      type="text"
                      value={p.name}
                      onChange={(e) => renameProduct(supplier.id, p.id, "name", e.target.value)}
                    />
                    <input
                      type="text"
                      className="unit-input"
                      placeholder="단위(kg, box...)"
                      value={p.unit}
                      onChange={(e) => renameProduct(supplier.id, p.id, "unit", e.target.value)}
                    />
                    <input
                      type="text"
                      className="unit-input"
                      placeholder="Par"
                      value={p.par || ""}
                      onChange={(e) => renameProduct(supplier.id, p.id, "par", e.target.value)}
                    />
                    <input
                      type="text"
                      className="unit-input"
                      placeholder="재고(on hand)"
                      value={p.onHand || ""}
                      onChange={(e) => renameProduct(supplier.id, p.id, "onHand", e.target.value)}
                    />
                    <button className="btn-danger-outline" onClick={() => removeProduct(supplier.id, p.id)}>
                      삭제
                    </button>
                  </li>
                ))}
              </ul>

              <div className="inline-form">
                <input
                  type="text"
                  placeholder="새 제품명"
                  value={draft.name}
                  onChange={(e) =>
                    setProductDrafts((prev) => ({
                      ...prev,
                      [supplier.id]: { ...draft, name: e.target.value },
                    }))
                  }
                  onKeyDown={(e) => e.key === "Enter" && addProduct(supplier.id)}
                />
                <input
                  type="text"
                  className="unit-input"
                  placeholder="단위"
                  value={draft.unit}
                  onChange={(e) =>
                    setProductDrafts((prev) => ({
                      ...prev,
                      [supplier.id]: { ...draft, unit: e.target.value },
                    }))
                  }
                  onKeyDown={(e) => e.key === "Enter" && addProduct(supplier.id)}
                />
                <input
                  type="text"
                  className="unit-input"
                  placeholder="Par"
                  value={draft.par}
                  onChange={(e) =>
                    setProductDrafts((prev) => ({
                      ...prev,
                      [supplier.id]: { ...draft, par: e.target.value },
                    }))
                  }
                  onKeyDown={(e) => e.key === "Enter" && addProduct(supplier.id)}
                />
                <input
                  type="text"
                  className="unit-input"
                  placeholder="재고(on hand)"
                  value={draft.onHand}
                  onChange={(e) =>
                    setProductDrafts((prev) => ({
                      ...prev,
                      [supplier.id]: { ...draft, onHand: e.target.value },
                    }))
                  }
                  onKeyDown={(e) => e.key === "Enter" && addProduct(supplier.id)}
                />
                <button className="btn-secondary" onClick={() => addProduct(supplier.id)}>
                  제품 추가
                </button>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
