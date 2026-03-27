import { T } from "../../utils/theme";
import { Card, Btn, SectionTitle } from "../../components/UI";
import ShopPreviewCard from "../../components/ShopPreviewCard";

function Field({ label, children }) {
    return (
        <label style={{ display: "block" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: T.forest, marginBottom: 7 }}>{label}</div>
            {children}
        </label>
    );
}

const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    borderRadius: 14,
    border: `1.5px solid ${T.sand}`,
    padding: "12px 14px",
    fontSize: 14,
    outline: "none",
    background: T.white,
    color: T.ink,
};

export default function ShopForm({ form, preview, onChange, onBack, onNext }) {
    const canNext = form.name.trim() && form.store.trim() && Number(form.sale) > 0 && Number(form.stock) > 0;

    return (
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 20px 0", display: "grid", gap: 24, gridTemplateColumns: "minmax(0,1.1fr) minmax(320px,0.9fr)" }}>
            <Card style={{ padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    <SectionTitle label="Bước 1" title="Điền thông tin sản phẩm" />
                    <Btn variant="ghost" onClick={onBack}>Quay lại dashboard</Btn>
                </div>

                <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(2, minmax(0,1fr))" }}>
                    <div style={{ gridColumn: "1 / -1" }}>
                        <Field label="Tên sản phẩm">
                            <input style={inputStyle} value={form.name} onChange={(e) => onChange("name", e.target.value)} />
                        </Field>
                    </div>

                    <Field label="Danh mục">
                        <select style={inputStyle} value={form.cat} onChange={(e) => onChange("cat", e.target.value)}>
                            <option>Combo</option>
                            <option>Đồ uống</option>
                            <option>Tươi sống</option>
                            <option>Bakery</option>
                            <option>Cơm & Bún</option>
                        </select>
                    </Field>

                    <Field label="Tên shop">
                        <input style={inputStyle} value={form.store} onChange={(e) => onChange("store", e.target.value)} />
                    </Field>

                    <Field label="Giá gốc">
                        <input style={inputStyle} value={form.orig} onChange={(e) => onChange("orig", e.target.value.replace(/[^0-9]/g, ""))} />
                    </Field>

                    <Field label="Giá bán SaveFood">
                        <input style={inputStyle} value={form.sale} onChange={(e) => onChange("sale", e.target.value.replace(/[^0-9]/g, ""))} />
                    </Field>

                    <Field label="Số lượng còn lại">
                        <input style={inputStyle} value={form.stock} onChange={(e) => onChange("stock", e.target.value.replace(/[^0-9]/g, ""))} />
                    </Field>

                    <Field label="Còn dùng trong (giờ)">
                        <input style={inputStyle} value={form.hrs} onChange={(e) => onChange("hrs", e.target.value.replace(/[^0-9]/g, ""))} />
                    </Field>

                    <Field label="Pickup ready">
                        <input style={inputStyle} value={form.pickup} onChange={(e) => onChange("pickup", e.target.value)} />
                    </Field>

                    <Field label="Ship ETA">
                        <input style={inputStyle} value={form.eta} onChange={(e) => onChange("eta", e.target.value)} />
                    </Field>

                    <Field label="Emoji / icon">
                        <input style={inputStyle} value={form.emoji} onChange={(e) => onChange("emoji", e.target.value)} />
                    </Field>

                    <div style={{ gridColumn: "1 / -1" }}>
                        <Field label="Tags (ngăn cách bằng dấu phẩy)">
                            <input style={inputStyle} value={form.tags} onChange={(e) => onChange("tags", e.target.value)} />
                        </Field>
                    </div>

                    <div style={{ gridColumn: "1 / -1" }}>
                        <Field label="Mô tả sản phẩm">
                            <textarea rows="5" style={{ ...inputStyle, resize: "vertical" }} value={form.desc} onChange={(e) => onChange("desc", e.target.value)} />
                        </Field>
                    </div>
                </div>
            </Card>

            <div style={{ display: "grid", gap: 24, alignSelf: "start" }}>
                <Card style={{ padding: 24 }}>
                    <SectionTitle label="Preview nhanh" title="Cách customer sẽ nhìn thấy" />
                    <ShopPreviewCard p={preview} />
                    <div style={{ marginTop: 18 }}>
                        <Btn variant="primary" full onClick={onNext} disabled={!canNext}>Xem trước trước khi đăng</Btn>
                    </div>
                </Card>
            </div>
        </div>
    );
}
