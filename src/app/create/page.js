"use client";
import { useState } from 'react';
import { productApi } from '../../services/productApi';
import { useRouter } from 'next/navigation';

export default function CreateProduct() {
    const router = useRouter();

    // 1. เพิ่ม State ให้รองรับ Field ใหม่ๆ ตาม JSON
    const [formData, setFormData] = useState({
        // --- Required ---
        sku: '',
        sku_name: '',
        barcode: '',
        packsize: 1,

        // --- Optional (เพิ่มมาใหม่) ---
        brand: '',       // Brand
        weight: 0,       // น้ำหนัก (g)
        dim_w: 0,        // กว้าง
        dim_l: 0,        // ยาว
        dim_h: 0,        // สูง
        color: '',       // สี
        size: '',        // ขนาด (S, M, L)
        uom: 'Piece',    // หน่วยนับ
        sup_name: ''     // ชื่อ Supplier
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...formData,
                packsize: parseInt(formData.packsize) || 1,
                weight: parseInt(formData.weight) || 0,
                dim_w: parseInt(formData.dim_w) || 0,
                dim_l: parseInt(formData.dim_l) || 0,
                dim_h: parseInt(formData.dim_h) || 0,

                product_type: "01",
                packing_stage: "02",
                temperature: "0",
                product_is: "0"
            };

            await productApi.create(payload);
            alert('บันทึกข้อมูลสำเร็จ!');
            router.push('/');
        } catch (error) {
            alert('เกิดข้อผิดพลาดในการบันทึก');
            console.error(error);
        }
    };

    return (
        <div className="create-wrapper">
            <h2 className="header-create">
                📦 เพิ่มสินค้าใหม่
            </h2>

            <form onSubmit={handleSubmit} className="form-root">

                <section>
                    <h3 className="section-title-blue">1. ข้อมูลหลัก (จำเป็น)</h3>
                    <div className="form-grid-2">
                        <div>
                            <label className="form-label">รหัสสินค้า (SKU) <span className="text-required">*</span></label>
                            <input type="text" name="sku" required className="input-field"
                                value={formData.sku} onChange={handleChange} placeholder="" />
                        </div>
                        <div>
                            <label className="form-label">ชื่อสินค้า <span className="text-required">*</span></label>
                            <input type="text" name="sku_name" required className="input-field"
                                value={formData.sku_name} onChange={handleChange} placeholder="" />
                        </div>
                        <div>
                            <label className="form-label">บาร์โค้ด <span className="text-required">*</span></label>
                            <input type="text" name="barcode" required className="input-field"
                                value={formData.barcode} onChange={handleChange} placeholder="" />
                        </div>
                        <div>
                            <label className="form-label">จำนวนบรรจุ (Packsize) <span className="text-required">*</span></label>
                            <input type="number" name="packsize" required min="1" className="input-field"
                                value={formData.packsize} onChange={handleChange} />
                        </div>
                    </div>
                </section>

                <section>
                    <h3 className="section-title-blue">2. รายละเอียดสินค้า</h3>
                    <div className="form-grid-3">
                        <div>
                            <label className="form-label">แบรนด์ (Brand)</label>
                            <input type="text" name="brand" className="input-field"
                                value={formData.brand} onChange={handleChange} placeholder="" />
                        </div>
                        <div>
                            <label className="form-label">สี (Color)</label>
                            <input type="text" name="color" className="input-field"
                                value={formData.color} onChange={handleChange} placeholder="" />
                        </div>
                        <div>
                            <label className="form-label">ขนาด (Size)</label>
                            <select name="size" className="input-field" value={formData.size} onChange={handleChange}>
                                <option value="">-- ระบุขนาด --</option>
                                <option value="SS">SS</option>
                                <option value="S">S</option>
                                <option value="M">M</option>
                                <option value="L">L</option>
                                <option value="XL">XL</option>
                                <option value="XXL">XXL</option>
                            </select>
                        </div>
                        <div>
                            <label className="form-label">หน่วยนับ (UOM)</label>
                            <input type="text" name="uom" className="input-field"
                                value={formData.uom} onChange={handleChange} placeholder="Piece" />
                        </div>
                        <div className="form-col-span-2">
                            <label className="form-label">ชื่อ Supplier</label>
                            <input type="text" name="sup_name" className="input-field"
                                value={formData.sup_name} onChange={handleChange} placeholder="" />
                        </div>
                    </div>
                </section>

                <section>
                    <h3 className="section-title-blue">3. ขนาดและน้ำหนัก</h3>
                    <div className="form-grid-4">
                        <div>
                            <label className="form-label">น้ำหนัก (กรัม)</label>
                            <input type="number" name="weight" className="input-field"
                                value={formData.weight} onChange={handleChange} />
                        </div>
                        <div>
                            <label className="form-label">กว้าง (มม.)</label>
                            <input type="number" name="dim_w" className="input-field"
                                value={formData.dim_w} onChange={handleChange} />
                        </div>
                        <div>
                            <label className="form-label">ยาว (มม.)</label>
                            <input type="number" name="dim_l" className="input-field"
                                value={formData.dim_l} onChange={handleChange} />
                        </div>
                        <div>
                            <label className="form-label">สูง (มม.)</label>
                            <input type="number" name="dim_h" className="input-field"
                                value={formData.dim_h} onChange={handleChange} />
                        </div>
                    </div>
                </section>

                <div className="form-actions">
                    <button type="submit" className="btn-submit">
                        ✅ บันทึกสินค้า
                    </button>
                </div>
            </form>
        </div>
    );
}