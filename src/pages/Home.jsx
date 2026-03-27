import { useState, useMemo } from "react";
import { CATS } from "../data/products";
import { T, serif, sans, fmtVND } from "../utils/theme";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import { PageWrap } from "../components/UI";

export default function Home({ products, onAddToCart }) {
    const [query, setQuery] = useState("");
    const [cat, setCat] = useState("Tất cả");
    const [modal, setModal] = useState(null);

    const filtered = useMemo(
        () =>
            products.filter((p) => {
                const byCat = cat === "Tất cả" || p.cat === cat;
                const byQ = `${p.name}${p.store}${p.cat}`.toLowerCase().includes(query.toLowerCase());
                return byCat && byQ;
            }),
        [cat, query],
    );

    return (
        <PageWrap>
            {/* Hero */}
            <div
                style={{
                    background: `linear-gradient(135deg, ${T.forest} 0%, ${T.sage} 100%)`,
                    padding: "44px 32px 40px",
                    borderRadius: "0 0 36px 36px",
                    marginBottom: 32,
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {[
                    ["-60px", "-60px", "180px", T.mint],
                    ["auto", "-40px", "110px", T.amber],
                    ["55%", "30px", "70px", T.sage],
                ].map(([l, t, s, c], i) => (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            left: l,
                            top: t,
                            width: s,
                            height: s,
                            borderRadius: "50%",
                            background: c,
                            opacity: 0.13,
                            pointerEvents: "none",
                        }}
                    />
                ))}
                <div style={{ position: "relative", zIndex: 1, maxWidth: 640 }}>
                    <div
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            background: `${T.white}18`,
                            borderRadius: 999,
                            padding: "4px 14px",
                            fontSize: 12,
                            fontWeight: 600,
                            color: T.white,
                            marginBottom: 14,
                            letterSpacing: "0.04em",
                        }}
                    >
                        🌿 Mua ngon, giảm lãng phí
                    </div>
                    <h1
                        style={{
                            ...serif,
                            fontSize: 38,
                            fontWeight: 700,
                            color: T.white,
                            lineHeight: 1.2,
                            margin: "0 0 10px",
                        }}
                    >
                        Last Chance Deals
                    </h1>
                    <p style={{ fontSize: 15, color: `${T.white}CC`, lineHeight: 1.65, margin: 0, maxWidth: 440 }}>
                        Thực phẩm cận date, giảm giá sâu. Còn ngon — đừng để lãng phí.
                    </p>
                    <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
                        {[
                            ["🏷️", `${products.length} deals`, "đang mở"],
                            ["💚", "Tới -50%", "tiết kiệm"],
                            ["📍", "< 3 km", "gần bạn"],
                        ].map(([icon, val, sub]) => (
                            <div key={val} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <span style={{ fontSize: 18 }}>{icon}</span>
                                <div>
                                    <div style={{ fontSize: 13, fontWeight: 700, color: T.white }}>{val}</div>
                                    <div style={{ fontSize: 11, color: `${T.white}88` }}>{sub}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Filter bar */}
            <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px 28px" }}>
                <div
                    style={{
                        background: T.white,
                        borderRadius: 18,
                        border: `1.5px solid ${T.sand}`,
                        padding: "14px 18px",
                        marginBottom: 24,
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 10,
                        alignItems: "center",
                    }}
                >
                    <div
                        style={{
                            flex: "1 1 180px",
                            display: "flex",
                            alignItems: "center",
                            gap: 9,
                            background: T.cream,
                            borderRadius: 12,
                            padding: "9px 14px",
                        }}
                    >
                        <span style={{ fontSize: 14 }}>🔍</span>
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Tìm món, cửa hàng..."
                            style={{
                                border: "none",
                                background: "transparent",
                                outline: "none",
                                ...sans,
                                fontSize: 13.5,
                                color: T.ink,
                                width: "100%",
                            }}
                        />
                    </div>
                    <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                        {CATS.map((c) => (
                            <button
                                key={c}
                                onClick={() => setCat(c)}
                                style={{
                                    padding: "7px 15px",
                                    borderRadius: 999,
                                    fontSize: 13,
                                    fontWeight: 600,
                                    border: "none",
                                    cursor: "pointer",
                                    transition: "all .15s",
                                    background: cat === c ? T.forest : T.cream,
                                    color: cat === c ? T.white : T.forest,
                                    ...sans,
                                }}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results count */}
                <div style={{ fontSize: 13, color: T.mist, marginBottom: 16, fontWeight: 500 }}>
                    {filtered.length} sản phẩm {cat !== "Tất cả" ? `trong "${cat}"` : ""}
                </div>

                {/* Grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                        gap: 18,
                    }}
                >
                    {filtered.map((p) => (
                        <ProductCard key={p.id} p={p} onAdd={onAddToCart} onOpen={setModal} />
                    ))}
                </div>

                {filtered.length === 0 && (
                    <div
                        style={{
                            textAlign: "center",
                            padding: "60px 20px",
                            color: T.mist,
                            fontSize: 14,
                        }}
                    >
                        <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
                        Không tìm thấy sản phẩm phù hợp.
                    </div>
                )}
            </div>

            <ProductModal p={modal} onAdd={onAddToCart} onClose={() => setModal(null)} />
        </PageWrap>
    );
}
