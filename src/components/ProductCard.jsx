import { useState } from "react";
import { T, serif, sans, fmtVND, discPct } from "../utils/theme";
import { HrsTag, Chip, Btn } from "./UI";

export default function ProductCard({ p, onAdd, onOpen }) {
    const [hov, setHov] = useState(false);
    const pct = discPct(p.orig, p.sale);

    return (
        <div
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
            style={{
                background: T.white,
                borderRadius: 22,
                border: `1.5px solid ${hov ? T.mint : T.sand}`,
                overflow: "hidden",
                transition: "all .22s ease",
                transform: hov ? "translateY(-5px)" : "translateY(0)",
                boxShadow: hov ? `0 20px 50px ${T.sage}22` : `0 2px 16px ${T.ink}08`,
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* Top band */}
            <div
                style={{
                    padding: "18px 18px 14px",
                    background: `linear-gradient(135deg, ${T.forest}08 0%, ${T.mint}22 100%)`,
                    borderBottom: `1px solid ${T.sand}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                }}
            >
                <span style={{ fontSize: 40, lineHeight: 1 }}>{p.emoji}</span>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 5 }}>
                    <HrsTag hrs={p.hrs} />
                    <span
                        style={{
                            fontSize: 12,
                            fontWeight: 700,
                            color: T.amber,
                            background: `${T.amber}15`,
                            padding: "2px 9px",
                            borderRadius: 999,
                        }}
                    >
                        -{pct}%
                    </span>
                </div>
            </div>

            {/* Body */}
            <div style={{ padding: "14px 18px 18px", flex: 1, display: "flex", flexDirection: "column" }}>
                <div
                    style={{
                        fontSize: 10.5,
                        color: T.mist,
                        fontWeight: 600,
                        letterSpacing: "0.07em",
                        textTransform: "uppercase",
                        marginBottom: 3,
                    }}
                >
                    {p.cat}
                </div>
                <div
                    style={{ ...serif, fontSize: 15, fontWeight: 700, color: T.ink, marginBottom: 5, lineHeight: 1.35 }}
                >
                    {p.name}
                </div>
                <div
                    style={{
                        fontSize: 11.5,
                        color: T.mist,
                        marginBottom: 8,
                        display: "flex",
                        alignItems: "center",
                        gap: 3,
                    }}
                >
                    📍 {p.store} · {p.km}
                </div>
                <p
                    style={{
                        fontSize: 12,
                        color: "#5C6B68",
                        lineHeight: 1.65,
                        marginBottom: 12,
                        flex: 1,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                    }}
                >
                    {p.desc}
                </p>

                {/* Chips */}
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 12 }}>
                    {p.tags.map((t) => (
                        <Chip key={t}>{t}</Chip>
                    ))}
                </div>

                {/* Pickup/delivery */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginBottom: 14 }}>
                    {[
                        ["🏪", p.pickup],
                        ["🛵", p.eta],
                    ].map(([icon, val], i) => (
                        <div
                            key={i}
                            style={{ background: T.cream, borderRadius: 11, padding: "7px 10px", textAlign: "center" }}
                        >
                            <div style={{ fontSize: 11 }}>{icon}</div>
                            <div style={{ fontSize: 10.5, fontWeight: 600, color: T.forest, marginTop: 2 }}>{val}</div>
                        </div>
                    ))}
                </div>

                {/* Price + CTA */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                    <div>
                        <div style={{ fontSize: 11, color: T.mist, textDecoration: "line-through" }}>
                            {fmtVND(p.orig)}
                        </div>
                        <div style={{ ...serif, fontSize: 20, fontWeight: 700, color: T.forest }}>{fmtVND(p.sale)}</div>
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                        <Btn variant="ghost" small onClick={() => onOpen(p)}>
                            Chi tiết
                        </Btn>
                        <Btn variant="primary" small onClick={() => onAdd(p)}>
                            + Giỏ
                        </Btn>
                    </div>
                </div>
            </div>
        </div>
    );
}
