"use client";
import { useState, useEffect } from 'react';
import { productApi } from '../services/productApi';
import Link from 'next/link';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await productApi.get({ page: 1, limit: 100 });
      const items = res.ProductItems || res.productitems || [];
      setProducts(items);
    } catch (error) {
      alert('โหลดข้อมูลไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const filteredProducts = products.filter(product => {
    const term = searchTerm.toLowerCase();
    const sku = (product.sku || '').toLowerCase();
    const name = (product.sku_name || '').toLowerCase();
    const barcode = (product.barcode || '').toLowerCase();
    return sku.includes(term) || name.includes(term) || barcode.includes(term);
  });

  return (
    <div className="page-container">
      <div className="list-wrapper">
        <div className="header-row">
          <h2 className="header-title-main">📦 รายการสินค้าทั้งหมด</h2>
          <button onClick={fetchProducts} className="btn-reload">
            🔄 รีโหลด
          </button>
        </div>

        <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', display: 'flex', gap: '1rem' }}>
          <input
            type="text"
            className="input-field"
            placeholder="🔍 Search by SKU, Name, or Barcode..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="btn-primary" style={{ padding: '0 2rem' }}>
            ค้นหา
          </button>
        </div>

        {loading ? <p className="loading-text">กำลังโหลด...</p> : (
          <>
            {filteredProducts.length === 0 && searchTerm ? (
               <div className="error-box" style={{ margin: '0 1.5rem 1.5rem', backgroundColor: 'var(--gray-50)', color: 'var(--gray-500)', border: '1px dashed var(--gray-300)' }}>
                 No matching products found for "{searchTerm}"
               </div>
            ) : (
              <table className="table-main">
                <thead className="table-head">
                  <tr>
                    <th className="table-th">SKU</th>
                    <th className="table-th">ชื่อสินค้า</th>
                    <th className="table-th">Barcode</th>
                    <th className="table-th-center">Packsize</th>
                    <th className="table-th-center">จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((p, idx) => (
                    <tr key={idx} className="table-tr">
                      <td className="table-td">{p.sku}</td>
                      <td className="table-td">{p.sku_name}</td>
                      <td className="table-td-mono">{p.barcode}</td>
                      <td className="table-td-center">{p.packsize}</td>
                      <td className="table-td-center">
                        <Link href={`/detail?sku=${p.sku}`} className="btn-view">
                          🔍 ดู
                        </Link>

                        <Link href={`/update?sku=${p.sku}`} className="btn-edit-row">
                          ✏️ แก้ไข
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
      </div>
    </div>
  );
}