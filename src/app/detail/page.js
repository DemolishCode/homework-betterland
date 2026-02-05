"use client";
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { productApi } from '../../services/productApi';

function ProductDetailContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const sku = searchParams.get('sku');

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!sku) return;

        const fetchData = async () => {
            try {
                const res = await productApi.get({ page: 1, limit: 1, sku: sku });
                const items = res.ProductItems || res.productitems || res.data || (Array.isArray(res) ? res : []);
                const found = items.length > 0 ? items[0] : null;
                setProduct(found);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [sku]);

    if (loading) return <div className="loading-state">กำลังโหลดข้อมูล...</div>;
    if (!product) return <div className="error-state">❌ ไม่พบข้อมูลสินค้า</div>;

    return (
        <div className="detail-wrapper">
            <div className="detail-header">
                <div>
                    <h1 className="detail-title">{product.sku_name}</h1>
                    <p className="detail-sku">SKU: {product.sku}</p>
                </div>
                <button onClick={() => router.back()} className="btn-back">
                    🔙 ย้อนกลับ
                </button>
            </div>

            <div className="detail-grid">
                <div>
                    <h3 className="detail-section-title">ข้อมูลทั่วไป</h3>
                    <div className="info-list">
                        <p><span className="label-strong">Barcode:</span> {product.barcode}</p>
                        <p><span className="label-strong">Packsize:</span> {product.packsize}</p>
                        <p><span className="label-strong">Brand:</span> {product.brand || '-'}</p>
                        <p><span className="label-strong">Shop ID:</span> {product.shopid || '-'}</p>
                    </div>
                </div>

                <div>
                    <h3 className="detail-section-title">ลักษณะสินค้า</h3>
                    <div className="info-list">
                        <p><span className="label-strong">Color:</span> {product.color || '-'}</p>
                        <p><span className="label-strong">Size:</span> {product.size || '-'}</p>
                        <p><span className="label-strong">Weight:</span> {product.weight} g</p>
                        <p><span className="label-strong">Dimension (WxLxH):</span> {product.dim_w} x {product.dim_l} x {product.dim_h}</p>
                    </div>
                </div>

                <div className="section-divider">
                    <h3 className="detail-system-title">System Info</h3>
                    <div className="system-grid">
                        <div><span className="block-label">MCHID:</span> {product.mchid}</div>
                        <div><span className="block-label">Type:</span> {product.product_type}</div>
                        <div><span className="block-label">Stage:</span> {product.packing_stage}</div>
                        <div><span className="block-label">SKU ID:</span> {product.skuid}</div>
                    </div>
                </div>
            </div>

            <div className="form-actions-spaced">
                <button
                    onClick={() => router.push(`/update?sku=${product.sku}`)}
                    className="btn-edit-block"
                >
                    ✏️ แก้ไขสินค้านี้
                </button>
            </div>
        </div>
    );
}

export default function DetailPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ProductDetailContent />
        </Suspense>
    );
}