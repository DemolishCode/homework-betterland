"use client";
import { useState, useEffect, Suspense, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { productApi } from '../../services/productApi';

function UpdateContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const urlSku = searchParams.get('sku');

    const [notFound, setNotFound] = useState(false);
    const [product, setProduct] = useState(null);

    const performSearch = useCallback(async (skuToSearch) => {
        if (!skuToSearch) return;
        try {
            const res = await productApi.get({ page: 1, limit: 1, sku: skuToSearch });
            const items = res.ProductItems || res.productitems || res.data || (Array.isArray(res) ? res : []);
            const found = items.length > 0 ? items[0] : null;

            if (found) {
                setProduct({
                    ...found,
                    weight: found.weight || 0,
                    dim_w: found.dim_w || 0,
                    dim_l: found.dim_l || 0,
                    dim_h: found.dim_h || 0,
                    brand: found.brand || '',
                    color: found.color || '',
                    size: found.size || '',
                    uom: found.uom || '',
                    sup_name: found.sup_name || ''
                });
                setNotFound(false);
            } else {
                setProduct(null);
                setNotFound(true);
            }
        } catch (error) {
            console.error(error);
            alert('เกิดข้อผิดพลาดในการค้นหา');
        }
    }, []);

    useEffect(() => {
        if (urlSku) {
            const timer = setTimeout(() => performSearch(urlSku), 0);
            return () => clearTimeout(timer);
        }
    }, [urlSku, performSearch]);

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...product,
                packsize: parseInt(product.packsize) || 1,
                weight: parseFloat(product.weight) || 0,
                dim_w: parseFloat(product.dim_w) || 0,
                dim_l: parseFloat(product.dim_l) || 0,
                dim_h: parseFloat(product.dim_h) || 0,

                product_type: "01",
                packing_stage: "02",
                temperature: "0",
                product_is: "0"
            };

            console.log("Sending Update Payload:", payload);

            const res = await productApi.update(payload);

            if (res.code === "0" || res.message === "success") {
                alert('✅ แก้ไขข้อมูลสำเร็จ!');
                router.push('/');
            } else {
                alert(`❌ แก้ไขไม่สำเร็จ: ${res.message}`);
            }

        } catch (error) {
            alert('เกิดข้อผิดพลาดในการบันทึก');
        }
    };

    return (
        <div className="page-container">
            <h2 className="page-header">
                ✏️ แก้ไขข้อมูลสินค้า
            </h2>

            {notFound && <p className="error-box">❌ ไม่พบสินค้ารหัสนี้</p>}

            {product && (
                <form onSubmit={handleUpdate} className="form-container">

                    <section>
                        <h3 className="section-title">1. ข้อมูลหลัก (จำเป็น)</h3>
                        <div className="form-grid-2">
                            <div>
                                <label className="form-label">รหัสสินค้า (SKU) <span className="text-hint">(ห้ามแก้ไข)</span></label>
                                <input type="text" name="sku" disabled className="input-disabled" value={product.sku} />
                            </div>
                            <div>
                                <label className="form-label">ชื่อสินค้า <span className="text-required">*</span></label>
                                <input type="text" name="sku_name" required className="input-field" value={product.sku_name} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="form-label">บาร์โค้ด <span className="text-required">*</span></label>
                                <input type="text" name="barcode" required className="input-field" value={product.barcode} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="form-label">Packsize <span className="text-required">*</span></label>
                                <input type="number" name="packsize" required min="1" className="input-field" value={product.packsize} onChange={handleChange} />
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 className="section-title">2. รายละเอียดสินค้า</h3>
                        <div className="form-grid-3">
                            <div>
                                <label className="form-label">แบรนด์</label>
                                <input type="text" name="brand" className="input-field" value={product.brand} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="form-label">สี</label>
                                <input type="text" name="color" className="input-field" value={product.color} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="form-label">ขนาด</label>
                                <input type="text" name="size" className="input-field" value={product.size} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="form-label">หน่วยนับ</label>
                                <input type="text" name="uom" className="input-field" value={product.uom} onChange={handleChange} />
                            </div>
                            <div className="form-col-span-2">
                                <label className="form-label">Supplier</label>
                                <input type="text" name="sup_name" className="input-field" value={product.sup_name} onChange={handleChange} />
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 className="section-title">3. ขนาดและน้ำหนัก</h3>
                        <div className="form-grid-4">
                            <div>
                                <label className="form-label">น้ำหนัก (g)</label>
                                <input type="number" step="0.01" name="weight" className="input-field" value={product.weight} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="form-label">กว้าง (mm)</label>
                                <input type="number" step="0.01" name="dim_w" className="input-field" value={product.dim_w} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="form-label">ยาว (mm)</label>
                                <input type="number" step="0.01" name="dim_l" className="input-field" value={product.dim_l} onChange={handleChange} />
                            </div>
                            <div>
                                <label className="form-label">สูง (mm)</label>
                                <input type="number" step="0.01" name="dim_h" className="input-field" value={product.dim_h} onChange={handleChange} />
                            </div>
                        </div>
                    </section>

                    <button type="submit" className="btn-submit">
                        💾 บันทึกการแก้ไข
                    </button>
                </form>
            )}

        </div>
    );
}

function UpdatePageWrapper() {
    const searchParams = useSearchParams();
    const sku = searchParams.get('sku');
    return <UpdateContent key={sku} />;
}

export default function UpdatePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <UpdatePageWrapper />
        </Suspense>
    );
}