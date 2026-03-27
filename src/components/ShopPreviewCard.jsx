import { T, serif, fmtVND, discPct } from "../utils/theme";
import { HrsTag, Chip } from "./UI";

export default function ShopPreviewCard({ p }) {
    const pct = p.orig > 0 ? discPct(p.orig, p.sale) : 0;

    return (
        <div
            style={{
                background: T.white,
                borderRadius: 22,
                border: `1.5px solid ${T.sand}`,
                boxShadow: `0 2px 16px ${T.ink}08`,
                overflow: "hidden",
            }}
        >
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

            <div style={{ padding: "14px 18px 18px" }}>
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
                <div style={{ ...serif, fontSize: 15, fontWeight: 700, color: T.ink, marginBottom: 5, lineHeight: 1.35 }}>
                    {p.name}
                </div>
                <div style={{ fontSize: 11.5, color: T.mist, marginBottom: 10 }}>📍 {p.store}</div>
                <p style={{ fontSize: 12, color: "#5C6B68", lineHeight: 1.65, marginBottom: 12 }}>{p.desc}</p>

                <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 12 }}>
                    {p.tags.map((t) => (
                        <Chip key={t}>{t}</Chip>
                    ))}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginBottom: 14 }}>
                    {[
                        ["🏪", p.pickup],
                        ["🛵", p.eta],
                    ].map(([icon, val], i) => (
                        <div key={i} style={{ background: T.cream, borderRadius: 11, padding: "7px 10px", textAlign: "center" }}>
                            <div style={{ fontSize: 11 }}>{icon}</div>
                            <div style={{ fontSize: 10.5, fontWeight: 600, color: T.forest, marginTop: 2 }}>{val}</div>
                        </div>
                    ))}
                </div>

                <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12 }}>
                    <div>
                        <div style={{ fontSize: 11, color: T.mist, textDecoration: "line-through" }}>{fmtVND(p.orig)}</div>
                        <div style={{ ...serif, fontSize: 20, fontWeight: 700, color: T.forest }}>{fmtVND(p.sale)}</div>
                    </div>
                    <div style={{ fontSize: 12, color: T.mist }}>Tồn kho: {p.stock}</div>
                </div>
            </div>
        </div>
    );
}
