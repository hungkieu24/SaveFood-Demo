import { T, serif, sans, fmtVND, discPct } from "../utils/theme";
import { HrsTag, Chip, Btn } from "./UI";

export default function ProductModal({ p, onAdd, onClose }) {
    if (!p) return null;
    const pct = discPct(p.orig, p.sale);

    return (
        <div
            onClick={onClose}
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 999,
                background: "rgba(22,48,43,.55)",
                backdropFilter: "blur(6px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 20,
            }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    background: T.white,
                    borderRadius: 28,
                    overflow: "hidden",
                    maxWidth: 680,
                    width: "100%",
                    boxShadow: `0 40px 80px ${T.forest}44`,
                    display: "grid",
                    gridTemplateColumns: "220px 1fr",
                }}
            >
                {/* Left */}
                <div
                    style={{
                        background: `linear-gradient(160deg, ${T.forest} 0%, ${T.sage} 100%)`,
                        padding: 30,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                    }}
                >
                    <div>
                        <div style={{ fontSize: 60, marginBottom: 16 }}>{p.emoji}</div>
                        <div
                            style={{
                                ...serif,
                                fontSize: 18,
                                fontWeight: 700,
                                color: T.white,
                                lineHeight: 1.3,
                                marginBottom: 6,
                            }}
                        >
                            {p.name}
                        </div>
                        <div style={{ fontSize: 12, color: `${T.white}88` }}>
                            {p.store} · {p.km}
                        </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 24 }}>
                        <div style={{ background: `${T.white}14`, borderRadius: 12, padding: "9px 13px" }}>
                            <div style={{ fontSize: 10.5, color: `${T.white}77`, marginBottom: 2 }}>Giá gốc</div>
                            <div style={{ fontSize: 14, color: `${T.white}77`, textDecoration: "line-through" }}>
                                {fmtVND(p.orig)}
                            </div>
                        </div>
                        <div style={{ background: `${T.amber}33`, borderRadius: 12, padding: "9px 13px" }}>
                            <div style={{ fontSize: 10.5, color: T.amber, marginBottom: 2 }}>
                                Giá SaveFood • -{pct}%
                            </div>
                            <div style={{ ...serif, fontSize: 24, fontWeight: 700, color: T.white }}>
                                {fmtVND(p.sale)}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right */}
                <div style={{ padding: "28px 26px", display: "flex", flexDirection: "column", gap: 18 }}>
                    <div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                            <HrsTag hrs={p.hrs} />
                            {p.tags.map((t) => (
                                <Chip key={t}>{t}</Chip>
                            ))}
                        </div>
                        <p style={{ fontSize: 13.5, color: "#5C6B68", lineHeight: 1.7, margin: 0 }}>{p.desc}</p>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
                        {[
                            ["📦 Kho", `Còn ${p.stock} sp`],
                            ["🏪 Pickup", p.pickup],
                            ["🛵 Ship ETA", p.eta],
                            ["📍 Khoảng cách", p.km],
                        ].map(([k, v]) => (
                            <div key={k} style={{ background: T.cream, borderRadius: 12, padding: "9px 12px" }}>
                                <div style={{ fontSize: 11, color: T.mist, marginBottom: 2 }}>{k}</div>
                                <div style={{ fontSize: 13, fontWeight: 600, color: T.forest }}>{v}</div>
                            </div>
                        ))}
                    </div>

                    <div style={{ display: "flex", gap: 9, marginTop: "auto" }}>
                        <Btn
                            variant="primary"
                            full
                            onClick={() => {
                                onAdd(p);
                                onClose();
                            }}
                        >
                            Thêm vào giỏ hàng
                        </Btn>
                        <Btn variant="ghost" onClick={onClose}>
                            Đóng
                        </Btn>
                    </div>
                </div>
            </div>
        </div>
    );
}
