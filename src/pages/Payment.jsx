import { useState } from "react";
import { T, serif, sans, fmtVND } from "../utils/theme";
import { PageWrap, Btn } from "../components/UI";

const METHODS = [
    { id: "qr", icon: "📱", label: "QR Banking" },
    { id: "wallet", icon: "💳", label: "Ví điện tử" },
    { id: "card", icon: "🏦", label: "Thẻ ngân hàng" },
];

export default function Payment({ cart, checkoutForm, total, onPay, onBack }) {
    const [pm, setPm] = useState("qr");
    const [paying, setPaying] = useState(false);

    const handle = () => {
        setPaying(true);
        setTimeout(() => onPay(), 1500);
    };

    return (
        <PageWrap>
            <div style={{ maxWidth: 1020, margin: "0 auto", padding: "36px 20px" }}>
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
                    ← Quay lại thông tin
                </button>

                <h1 style={{ ...serif, fontSize: 28, fontWeight: 700, color: T.ink, margin: "0 0 24px" }}>
                    Thanh toán
                </h1>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20, alignItems: "start" }}>
                    {/* Left */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        {/* Method selector */}
                        <div
                            style={{
                                background: T.white,
                                borderRadius: 22,
                                border: `1.5px solid ${T.sand}`,
                                padding: 22,
                            }}
                        >
                            <div
                                style={{
                                    fontSize: 13,
                                    fontWeight: 600,
                                    color: T.forest,
                                    marginBottom: 14,
                                    letterSpacing: "0.04em",
                                    textTransform: "uppercase",
                                }}
                            >
                                Chọn phương thức
                            </div>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
                                {METHODS.map((m) => (
                                    <button
                                        key={m.id}
                                        onClick={() => setPm(m.id)}
                                        style={{
                                            padding: "15px 12px",
                                            borderRadius: 15,
                                            cursor: "pointer",
                                            textAlign: "center",
                                            background: pm === m.id ? `${T.forest}0C` : T.white,
                                            border: `2px solid ${pm === m.id ? T.forest : T.sand}`,
                                            transition: "all .17s",
                                            ...sans,
                                        }}
                                    >
                                        <div style={{ fontSize: 26, marginBottom: 7 }}>{m.icon}</div>
                                        <div style={{ fontSize: 13, fontWeight: 600, color: T.ink }}>{m.label}</div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* QR / amount panel */}
                        <div
                            style={{
                                background: `linear-gradient(135deg, ${T.forest}07 0%, ${T.mint}18 100%)`,
                                border: `1.5px dashed ${T.mint}`,
                                borderRadius: 20,
                                padding: 22,
                                display: "grid",
                                gridTemplateColumns: "1fr 150px",
                                gap: 18,
                                alignItems: "center",
                            }}
                        >
                            <div>
                                <div style={{ fontSize: 11, color: T.mist, marginBottom: 4, fontWeight: 500 }}>
                                    Số tiền cần thanh toán
                                </div>
                                <div style={{ ...serif, fontSize: 36, fontWeight: 700, color: T.forest }}>
                                    {fmtVND(total)}
                                </div>
                                <div style={{ fontSize: 12.5, color: T.mist, marginTop: 8, lineHeight: 1.65 }}>
                                    Đơn hàng giữ trong <b style={{ color: T.ink }}>15 phút</b>. Thanh toán xong hệ thống
                                    xác nhận ngay.
                                </div>

                                {/* Confirm info */}
                                <div
                                    style={{
                                        marginTop: 14,
                                        padding: "10px 13px",
                                        background: T.white,
                                        borderRadius: 12,
                                        fontSize: 12.5,
                                        lineHeight: 1.8,
                                        color: T.forest,
                                        border: `1px solid ${T.sand}`,
                                    }}
                                >
                                    <b>Người nhận:</b> {checkoutForm.name} · {checkoutForm.phone}
                                    <br />
                                    {checkoutForm.mode === "pickup" ? (
                                        <>
                                            <b>Lấy tại:</b> {checkoutForm.store} · {checkoutForm.time}
                                        </>
                                    ) : (
                                        <>
                                            <b>Giao đến:</b> {checkoutForm.addr}, {checkoutForm.dist}
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* QR mock */}
                            <div
                                style={{
                                    width: 140,
                                    height: 140,
                                    borderRadius: 20,
                                    flexShrink: 0,
                                    background: `repeating-conic-gradient(${T.forest} 0% 25%, ${T.white} 0% 50%) 0 0/18px 18px`,
                                    position: "relative",
                                    boxShadow: `0 8px 24px ${T.forest}22`,
                                }}
                            >
                                <div
                                    style={{
                                        position: "absolute",
                                        inset: 18,
                                        background: T.white,
                                        borderRadius: 10,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <span
                                        style={{
                                            ...serif,
                                            fontSize: 11,
                                            fontWeight: 700,
                                            color: T.forest,
                                            textAlign: "center",
                                        }}
                                    >
                                        QR{"\n"}Demo
                                    </span>
                                </div>
                            </div>
                        </div>

                        <Btn
                            variant="accent"
                            full
                            disabled={paying}
                            onClick={handle}
                            style={{ fontSize: 15, padding: "16px 22px" }}
                        >
                            {paying ? "⏳ Đang xử lý thanh toán..." : "Xác nhận thanh toán →"}
                        </Btn>
                    </div>

                    {/* Right: cart recap */}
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
                        <div style={{ ...serif, fontSize: 16, fontWeight: 700, color: T.ink, marginBottom: 14 }}>
                            Đơn hàng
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
                                    gap: 8,
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                                    <span style={{ fontSize: 20 }}>{x.emoji}</span>
                                    <div>
                                        <div style={{ fontSize: 12, fontWeight: 600, color: T.ink }}>{x.name}</div>
                                        <div style={{ fontSize: 11, color: T.mist }}>× {x.qty}</div>
                                    </div>
                                </div>
                                <div style={{ fontSize: 12.5, fontWeight: 700, color: T.forest, flexShrink: 0 }}>
                                    {fmtVND(x.sale * x.qty)}
                                </div>
                            </div>
                        ))}
                        <div
                            style={{
                                marginTop: 14,
                                padding: "14px 0 0",
                                display: "flex",
                                justifyContent: "space-between",
                                borderTop: `2px solid ${T.sand}`,
                            }}
                        >
                            <span style={{ fontSize: 14, fontWeight: 700, color: T.ink }}>Tổng cộng</span>
                            <span style={{ ...serif, fontSize: 18, fontWeight: 700, color: T.forest }}>
                                {fmtVND(total)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </PageWrap>
    );
}
