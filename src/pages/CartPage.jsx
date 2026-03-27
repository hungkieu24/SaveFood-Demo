import { T, serif, sans, fmtVND } from "../utils/theme";
import { PageWrap, Btn, Card } from "../components/UI";

export default function CartPage({ cart, onDelta, onCheckout, onContinue }) {
    const sub = cart.reduce((a, i) => a + i.sale * i.qty, 0);
    const saved = cart.reduce((a, i) => a + (i.orig - i.sale) * i.qty, 0);
    const svc = cart.length > 0 ? 3000 : 0;

    return (
        <PageWrap>
            <div style={{ maxWidth: 820, margin: "0 auto", padding: "36px 20px" }}>
                {/* Title */}
                <div style={{ marginBottom: 28 }}>
                    <button
                        onClick={onContinue}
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
                            marginBottom: 12,
                        }}
                    >
                        ← Tiếp tục mua sắm
                    </button>
                    <h1 style={{ ...serif, fontSize: 30, fontWeight: 700, color: T.ink, margin: 0 }}>
                        Giỏ hàng của bạn
                    </h1>
                    <div style={{ fontSize: 13, color: T.mist, marginTop: 4 }}>
                        {cart.reduce((a, i) => a + i.qty, 0)} sản phẩm
                    </div>
                </div>

                {cart.length === 0 ? (
                    <div
                        style={{
                            textAlign: "center",
                            padding: "80px 20px",
                            background: T.white,
                            borderRadius: 22,
                            border: `1.5px solid ${T.sand}`,
                        }}
                    >
                        <div style={{ fontSize: 52, marginBottom: 16 }}>🛒</div>
                        <div style={{ ...serif, fontSize: 20, fontWeight: 700, color: T.ink, marginBottom: 8 }}>
                            Giỏ hàng trống
                        </div>
                        <div style={{ fontSize: 14, color: T.mist, marginBottom: 24 }}>
                            Hãy thêm một vài deal vào giỏ!
                        </div>
                        <Btn variant="primary" onClick={onContinue}>
                            Khám phá sản phẩm
                        </Btn>
                    </div>
                ) : (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20, alignItems: "start" }}>
                        {/* Items */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    style={{
                                        background: T.white,
                                        borderRadius: 18,
                                        border: `1.5px solid ${T.sand}`,
                                        padding: "16px 20px",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 16,
                                    }}
                                >
                                    <span style={{ fontSize: 36, flexShrink: 0 }}>{item.emoji}</span>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontSize: 14, fontWeight: 600, color: T.ink, marginBottom: 2 }}>
                                            {item.name}
                                        </div>
                                        <div style={{ fontSize: 12, color: T.mist, marginBottom: 6 }}>{item.store}</div>
                                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                            <span
                                                style={{ fontSize: 11, color: T.mist, textDecoration: "line-through" }}
                                            >
                                                {fmtVND(item.orig)}
                                            </span>
                                            <span style={{ ...serif, fontSize: 16, fontWeight: 700, color: T.forest }}>
                                                {fmtVND(item.sale)}
                                            </span>
                                        </div>
                                    </div>
                                    {/* Qty controls */}
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 0,
                                            background: T.cream,
                                            borderRadius: 12,
                                            overflow: "hidden",
                                            border: `1px solid ${T.sand}`,
                                        }}
                                    >
                                        {[
                                            [-1, "−"],
                                            [1, "+"],
                                        ].map(([d, lbl], i) => (
                                            <button
                                                key={i}
                                                onClick={() => onDelta(item.id, d)}
                                                style={{
                                                    width: 34,
                                                    height: 34,
                                                    border: "none",
                                                    background: "transparent",
                                                    fontSize: 16,
                                                    cursor: "pointer",
                                                    color: T.forest,
                                                    fontWeight: 700,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    ...sans,
                                                }}
                                            >
                                                {lbl}
                                            </button>
                                        ))}
                                        <span
                                            style={{
                                                width: 28,
                                                textAlign: "center",
                                                fontSize: 14,
                                                fontWeight: 700,
                                                color: T.ink,
                                            }}
                                        >
                                            {item.qty}
                                        </span>
                                    </div>
                                    {/* Line total */}
                                    <div
                                        style={{
                                            ...serif,
                                            fontSize: 16,
                                            fontWeight: 700,
                                            color: T.ink,
                                            minWidth: 80,
                                            textAlign: "right",
                                        }}
                                    >
                                        {fmtVND(item.sale * item.qty)}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Summary */}
                        <div
                            style={{
                                background: T.white,
                                borderRadius: 20,
                                border: `1.5px solid ${T.sand}`,
                                padding: 22,
                                position: "sticky",
                                top: 88,
                            }}
                        >
                            <div style={{ ...serif, fontSize: 18, fontWeight: 700, color: T.ink, marginBottom: 16 }}>
                                Tóm tắt đơn
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
                                {[
                                    ["Tạm tính", fmtVND(sub), T.mist],
                                    ["Phí dịch vụ", fmtVND(svc), T.mist],
                                ].map(([k, v, c]) => (
                                    <div
                                        key={k}
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            fontSize: 13,
                                            color: c,
                                        }}
                                    >
                                        <span>{k}</span>
                                        <span>{v}</span>
                                    </div>
                                ))}
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        fontSize: 13,
                                        color: T.amber,
                                        fontWeight: 600,
                                    }}
                                >
                                    <span>🌿 Bạn tiết kiệm</span>
                                    <span>-{fmtVND(saved)}</span>
                                </div>
                                <div
                                    style={{
                                        borderTop: `1.5px solid ${T.sand}`,
                                        paddingTop: 12,
                                        marginTop: 4,
                                        display: "flex",
                                        justifyContent: "space-between",
                                    }}
                                >
                                    <span style={{ fontSize: 15, fontWeight: 700, color: T.ink }}>Tổng tạm tính</span>
                                    <span style={{ ...serif, fontSize: 20, fontWeight: 700, color: T.forest }}>
                                        {fmtVND(sub + svc)}
                                    </span>
                                </div>
                            </div>
                            <Btn variant="accent" full onClick={onCheckout}>
                                Đặt hàng ngay →
                            </Btn>
                            <div style={{ fontSize: 11.5, color: T.mist, textAlign: "center", marginTop: 10 }}>
                                Phí ship sẽ tính ở bước tiếp theo
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </PageWrap>
    );
}
