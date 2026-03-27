import { useState } from "react";
import { T, serif, sans, fmtVND } from "../utils/theme";
import { PageWrap, Btn } from "../components/UI";

const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px 15px",
    borderRadius: 12,
    border: `1.5px solid ${T.sand}`,
    ...sans,
    fontSize: 14,
    color: T.ink,
    background: T.white,
    outline: "none",
};
const labelStyle = {
    fontSize: 12,
    fontWeight: 600,
    color: T.forest,
    marginBottom: 6,
    display: "block",
    letterSpacing: "0.02em",
};
function Field({ label, children }) {
    return (
        <div>
            <label style={labelStyle}>{label}</label>
            {children}
        </div>
    );
}

export default function Checkout({ cart, user, onProceed, onBack }) {
    const [form, setForm] = useState({
        name: user.name,
        phone: user.phone,
        email: user.email,
        note: "",
        mode: "pickup",
        store: user.store,
        time: "Hôm nay, 18:00–18:30",
        addr: user.addr,
        dist: user.dist,
    });
    const pf = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    const sub = cart.reduce((a, i) => a + i.sale * i.qty, 0);
    const saved = cart.reduce((a, i) => a + (i.orig - i.sale) * i.qty, 0);
    const deli = form.mode === "ship" ? 5000 : 0;
    const svc = 3000;
    const total = sub + deli + svc;

    const canProceed = form.name.trim() && form.phone.trim() && (form.mode === "pickup" || form.addr.trim());

    const preFilled = user.name && user.phone;

    return (
        <PageWrap>
            <div style={{ maxWidth: 1060, margin: "0 auto", padding: "36px 20px" }}>
                <button
                    onClick={onBack}
                    style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontSize: 13,
                        color: T.mist,
                        fontWeight: 500,
                        ...sans,
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                        marginBottom: 14,
                    }}
                >
                    ← Quay lại giỏ hàng
                </button>

                <h1 style={{ ...serif, fontSize: 28, fontWeight: 700, color: T.ink, margin: "0 0 6px" }}>
                    Thông tin nhận hàng
                </h1>

                {preFilled && (
                    <div
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 7,
                            background: `${T.sage}18`,
                            border: `1px solid ${T.mint}`,
                            borderRadius: 10,
                            padding: "7px 14px",
                            fontSize: 13,
                            color: T.sage,
                            fontWeight: 500,
                            marginBottom: 22,
                        }}
                    >
                        ✓ Thông tin đã điền sẵn từ hồ sơ của bạn
                    </div>
                )}

                <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20, alignItems: "start" }}>
                    {/* Form */}
                    <div
                        style={{ background: T.white, borderRadius: 22, border: `1.5px solid ${T.sand}`, padding: 24 }}
                    >
                        {/* Mode toggle */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24 }}>
                            {[
                                ["pickup", "🏪", "Nhận tại cửa hàng", "Nhanh nhất, không phí ship"],
                                ["ship", "🛵", "Ship tận nơi", `Thêm ${fmtVND(5000)} phí giao hàng`],
                            ].map(([m, icon, title, desc]) => (
                                <button
                                    key={m}
                                    onClick={() => setForm((f) => ({ ...f, mode: m }))}
                                    style={{
                                        padding: "16px 16px",
                                        borderRadius: 16,
                                        cursor: "pointer",
                                        textAlign: "left",
                                        background: form.mode === m ? `${T.forest}0C` : T.white,
                                        border: `2px solid ${form.mode === m ? T.forest : T.sand}`,
                                        transition: "all .17s",
                                        ...sans,
                                    }}
                                >
                                    <div style={{ fontSize: 22, marginBottom: 7 }}>{icon}</div>
                                    <div style={{ fontSize: 14, fontWeight: 700, color: T.ink, marginBottom: 3 }}>
                                        {title}
                                    </div>
                                    <div style={{ fontSize: 12, color: T.mist }}>{desc}</div>
                                </button>
                            ))}
                        </div>

                        {/* Personal info */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                            <Field label="Họ và tên *">
                                <input
                                    value={form.name}
                                    onChange={pf("name")}
                                    placeholder="Nguyễn Văn A"
                                    style={inputStyle}
                                />
                            </Field>
                            <Field label="Số điện thoại *">
                                <input
                                    value={form.phone}
                                    onChange={pf("phone")}
                                    placeholder="09xx xxx xxx"
                                    style={inputStyle}
                                />
                            </Field>
                            <div style={{ gridColumn: "1/-1" }}>
                                <Field label="Email">
                                    <input
                                        value={form.email}
                                        onChange={pf("email")}
                                        placeholder="ban@example.com"
                                        style={inputStyle}
                                    />
                                </Field>
                            </div>
                        </div>

                        {/* Conditional fields */}
                        {form.mode === "pickup" ? (
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                                <Field label="Cửa hàng nhận">
                                    <select
                                        value={form.store}
                                        onChange={pf("store")}
                                        style={{ ...inputStyle, appearance: "none" }}
                                    >
                                        {["Mini Mart Bách Khoa", "Campus Mart", "SaveFood Partner Q.10"].map((x) => (
                                            <option key={x}>{x}</option>
                                        ))}
                                    </select>
                                </Field>
                                <Field label="Khung giờ lấy">
                                    <select
                                        value={form.time}
                                        onChange={pf("time")}
                                        style={{ ...inputStyle, appearance: "none" }}
                                    >
                                        {["Hôm nay, 18:00–18:30", "Hôm nay, 19:00–19:30", "Ngày mai, 08:00–08:30"].map(
                                            (x) => (
                                                <option key={x}>{x}</option>
                                            ),
                                        )}
                                    </select>
                                </Field>
                            </div>
                        ) : (
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                                <div style={{ gridColumn: "1/-1" }}>
                                    <Field label="Địa chỉ giao hàng *">
                                        <input
                                            value={form.addr}
                                            onChange={pf("addr")}
                                            placeholder="Số nhà, đường, phường/xã"
                                            style={inputStyle}
                                        />
                                    </Field>
                                </div>
                                <Field label="Khu vực">
                                    <select
                                        value={form.dist}
                                        onChange={pf("dist")}
                                        style={{ ...inputStyle, appearance: "none" }}
                                    >
                                        {["Quận 10", "Quận 3", "Quận 1", "Tân Bình", "Phú Nhuận"].map((x) => (
                                            <option key={x}>{x}</option>
                                        ))}
                                    </select>
                                </Field>
                                <div
                                    style={{
                                        background: `${T.amber}0F`,
                                        border: `1px solid ${T.amber}44`,
                                        borderRadius: 12,
                                        padding: "11px 13px",
                                        fontSize: 12.5,
                                        color: T.forest,
                                        lineHeight: 1.7,
                                    }}
                                >
                                    🛵 Dự kiến <b>45–90 phút</b>
                                    <br />
                                    Phí ship: <b>{fmtVND(5000)}</b>
                                </div>
                            </div>
                        )}

                        <Field label="Ghi chú">
                            <textarea
                                value={form.note}
                                onChange={pf("note")}
                                rows={3}
                                placeholder="Gọi trước khi giao / chuẩn bị sớm để tôi ghé lấy"
                                style={{ ...inputStyle, resize: "vertical" }}
                            />
                        </Field>
                    </div>

                    {/* Order summary */}
                    <div
                        style={{
                            background: T.white,
                            borderRadius: 20,
                            border: `1.5px solid ${T.sand}`,
                            padding: 20,
                            position: "sticky",
                            top: 88,
                        }}
                    >
                        <div style={{ ...serif, fontSize: 17, fontWeight: 700, color: T.ink, marginBottom: 14 }}>
                            Tóm tắt
                        </div>
                        {cart.map((x) => (
                            <div
                                key={x.id}
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    padding: "8px 0",
                                    borderBottom: `1px solid ${T.sand}`,
                                    gap: 10,
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                    <span style={{ fontSize: 22 }}>{x.emoji}</span>
                                    <div>
                                        <div style={{ fontSize: 12.5, fontWeight: 600, color: T.ink }}>{x.name}</div>
                                        <div style={{ fontSize: 11, color: T.mist }}>× {x.qty}</div>
                                    </div>
                                </div>
                                <div style={{ fontSize: 13, fontWeight: 700, color: T.forest, flexShrink: 0 }}>
                                    {fmtVND(x.sale * x.qty)}
                                </div>
                            </div>
                        ))}
                        <div style={{ padding: "12px 0 0", display: "flex", flexDirection: "column", gap: 7 }}>
                            {[
                                ["Tạm tính", fmtVND(sub), T.mist],
                                ["Phí dịch vụ", fmtVND(svc), T.mist],
                                form.mode === "ship" && ["Phí giao hàng", fmtVND(5000), T.mist],
                                ["🌿 Tiết kiệm", `-${fmtVND(saved)}`, T.amber],
                            ]
                                .filter(Boolean)
                                .map(([k, v, c]) => (
                                    <div
                                        key={k}
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            fontSize: 12.5,
                                            color: c,
                                        }}
                                    >
                                        <span>{k}</span>
                                        <span>{v}</span>
                                    </div>
                                ))}
                            <div
                                style={{
                                    borderTop: `1.5px solid ${T.sand}`,
                                    paddingTop: 10,
                                    marginTop: 4,
                                    display: "flex",
                                    justifyContent: "space-between",
                                }}
                            >
                                <span style={{ fontSize: 14, fontWeight: 700, color: T.ink }}>Tổng</span>
                                <span style={{ ...serif, fontSize: 19, fontWeight: 700, color: T.forest }}>
                                    {fmtVND(total)}
                                </span>
                            </div>
                        </div>
                        <div style={{ marginTop: 14 }}>
                            <Btn variant="accent" full disabled={!canProceed} onClick={() => onProceed(form, total)}>
                                Sang bước thanh toán →
                            </Btn>
                            {!canProceed && (
                                <div style={{ fontSize: 11.5, color: T.amber, textAlign: "center", marginTop: 8 }}>
                                    Điền đủ thông tin để tiếp tục
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </PageWrap>
    );
}
