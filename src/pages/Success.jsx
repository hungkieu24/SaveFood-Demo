import { T, serif, sans, fmtVND } from "../utils/theme";
import { PageWrap, Btn } from "../components/UI";

export default function Success({ cart, checkoutForm, total, orderCode, onNewOrder, onHome }) {
    const sub = cart.reduce((a, i) => a + i.sale * i.qty, 0);
    const saved = cart.reduce((a, i) => a + (i.orig - i.sale) * i.qty, 0);
    const deli = checkoutForm.mode === "ship" ? 18000 : 0;
    const svc = 3000;

    return (
        <PageWrap>
            <div style={{ maxWidth: 780, margin: "0 auto", padding: "48px 20px 60px" }}>
                {/* Hero card */}
                <div
                    style={{
                        background: `linear-gradient(135deg, ${T.forest} 0%, ${T.sage} 100%)`,
                        borderRadius: 26,
                        padding: "34px 30px",
                        marginBottom: 18,
                        position: "relative",
                        overflow: "hidden",
                    }}
                >
                    {[
                        ["right", "-30px", "-40px", "180px", T.mint, 0.12],
                        ["right", "60px", "auto", "90px", T.amber, 0.15],
                    ].map(([side, r, b, s, c, o], i) => (
                        <div
                            key={i}
                            style={{
                                position: "absolute",
                                right: r,
                                bottom: b,
                                width: s,
                                height: s,
                                borderRadius: "50%",
                                background: c,
                                opacity: o,
                            }}
                        />
                    ))}
                    <div style={{ position: "relative", zIndex: 1 }}>
                        <div
                            style={{
                                width: 52,
                                height: 52,
                                borderRadius: 18,
                                background: `${T.white}18`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 24,
                                marginBottom: 14,
                            }}
                        >
                            ✅
                        </div>
                        <div
                            style={{
                                fontSize: 11,
                                color: `${T.white}88`,
                                fontWeight: 600,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                marginBottom: 6,
                            }}
                        >
                            Đặt hàng thành công
                        </div>
                        <h2 style={{ ...serif, fontSize: 28, fontWeight: 700, color: T.white, margin: "0 0 8px" }}>
                            Cảm ơn bạn, {checkoutForm.name}! 🌿
                        </h2>
                        <p style={{ fontSize: 14, color: `${T.white}CC`, margin: 0, lineHeight: 1.65 }}>
                            Đơn đã được xác nhận & thanh toán. Cửa hàng đối tác đã nhận thông báo.
                        </p>
                    </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                    {/* Order code */}
                    <div
                        style={{ background: T.white, borderRadius: 20, border: `1.5px solid ${T.sand}`, padding: 20 }}
                    >
                        <div style={{ fontSize: 11.5, color: T.mist, marginBottom: 4, fontWeight: 500 }}>
                            Mã đơn hàng
                        </div>
                        <div style={{ ...serif, fontSize: 28, fontWeight: 700, color: T.ink }}>#{orderCode}</div>
                        <div
                            style={{
                                marginTop: 10,
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 6,
                                background: `${T.sage}18`,
                                borderRadius: 999,
                                padding: "4px 12px",
                                fontSize: 12,
                                fontWeight: 600,
                                color: T.sage,
                            }}
                        >
                            ● Đã thanh toán
                        </div>
                    </div>

                    {/* Delivery */}
                    <div
                        style={{ background: T.white, borderRadius: 20, border: `1.5px solid ${T.sand}`, padding: 20 }}
                    >
                        <div style={{ fontSize: 11.5, color: T.mist, marginBottom: 10, fontWeight: 500 }}>
                            Hình thức nhận hàng
                        </div>
                        {checkoutForm.mode === "pickup" ? (
                            <div style={{ fontSize: 13, color: T.forest, lineHeight: 2 }}>
                                🏪 <b>{checkoutForm.store}</b>
                                <br />
                                🕐 {checkoutForm.time}
                                <br />
                                📋 Đưa mã đơn khi đến lấy
                            </div>
                        ) : (
                            <div style={{ fontSize: 13, color: T.forest, lineHeight: 2 }}>
                                🛵 <b>{checkoutForm.addr}</b>
                                <br />
                                📍 {checkoutForm.dist}
                                <br />⏱ Dự kiến 45–90 phút
                            </div>
                        )}
                    </div>
                </div>

                {/* Items + totals */}
                <div
                    style={{
                        background: T.white,
                        borderRadius: 20,
                        border: `1.5px solid ${T.sand}`,
                        padding: 22,
                        marginBottom: 18,
                    }}
                >
                    <div style={{ ...serif, fontSize: 17, fontWeight: 700, color: T.ink, marginBottom: 14 }}>
                        Tóm tắt đơn hàng
                    </div>
                    {cart.map((x) => (
                        <div
                            key={x.id}
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                padding: "10px 0",
                                borderBottom: `1px solid ${T.sand}`,
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <span style={{ fontSize: 24 }}>{x.emoji}</span>
                                <div>
                                    <div style={{ fontSize: 13, fontWeight: 600, color: T.ink }}>{x.name}</div>
                                    <div style={{ fontSize: 11.5, color: T.mist }}>× {x.qty}</div>
                                </div>
                            </div>
                            <div style={{ ...serif, fontSize: 14, fontWeight: 700, color: T.forest }}>
                                {fmtVND(x.sale * x.qty)}
                            </div>
                        </div>
                    ))}
                    <div style={{ padding: "12px 0 0", display: "flex", flexDirection: "column", gap: 7 }}>
                        {[
                            ["Tạm tính", fmtVND(sub), T.mist],
                            ["Phí dịch vụ", fmtVND(svc), T.mist],
                            deli > 0 && ["Phí giao hàng", fmtVND(deli), T.mist],
                            ["🌿 Tiết kiệm được", `-${fmtVND(saved)}`, T.amber],
                        ]
                            .filter(Boolean)
                            .map(([k, v, c]) => (
                                <div
                                    key={k}
                                    style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: c }}
                                >
                                    <span>{k}</span>
                                    <span>{v}</span>
                                </div>
                            ))}
                        <div
                            style={{
                                borderTop: `2px solid ${T.sand}`,
                                paddingTop: 10,
                                marginTop: 4,
                                display: "flex",
                                justifyContent: "space-between",
                            }}
                        >
                            <span style={{ fontSize: 15, fontWeight: 700, color: T.ink }}>Tổng thanh toán</span>
                            <span style={{ ...serif, fontSize: 20, fontWeight: 700, color: T.forest }}>
                                {fmtVND(total)}
                            </span>
                        </div>
                    </div>
                </div>

                <div style={{ display: "flex", gap: 10 }}>
                    <Btn variant="primary" onClick={onNewOrder}>
                        Tạo đơn mới
                    </Btn>
                    <Btn variant="ghost" onClick={onHome}>
                        Xem thêm sản phẩm
                    </Btn>
                </div>
            </div>
        </PageWrap>
    );
}
