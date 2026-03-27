import { T } from "../../utils/theme";
import { Card, Btn, SectionTitle, Chip } from "../../components/UI";

export default function ShopDashboard({ inventory, onCreate }) {
    const totalStock = inventory.reduce((acc, item) => acc + item.stock, 0);

    return (
        <>
            <div style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 20px 0" }}>
                <Card style={{ padding: 24, marginBottom: 24 }}>
                    <SectionTitle label="Shop dashboard" title="Mini Mart Bách Khoa" />
                    <p style={{ fontSize: 14, lineHeight: 1.75, color: T.mist, marginTop: -4 }}>
                        Theo dõi các sản phẩm cận date đang hiển thị và tạo deal mới cho SaveFood.
                    </p>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                            gap: 14,
                            marginTop: 18,
                        }}
                    >
                        {[
                            ["Sản phẩm đang bán", inventory.length],
                            ["Tổng tồn kho demo", totalStock],
                            ["Mức giảm trung bình", "43%"],
                        ].map(([label, value]) => (
                            <div key={label} style={{ background: T.cream, borderRadius: 18, padding: 18 }}>
                                <div style={{ fontSize: 12, color: T.mist }}>{label}</div>
                                <div style={{ fontSize: 28, fontWeight: 700, color: T.forest, marginTop: 8 }}>{value}</div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card style={{ padding: 24 }}>
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 12,
                            alignItems: "center",
                            flexWrap: "wrap",
                            marginBottom: 18,
                        }}
                    >
                        <SectionTitle label="Danh sách đang hiển thị" title="Sản phẩm đã đăng" />
                        <Btn variant="primary" onClick={onCreate}>
                            + Đăng sản phẩm mới
                        </Btn>
                    </div>

                    <div style={{ display: "grid", gap: 14 }}>
                        {inventory.map((item) => (
                            <div
                                key={item.id}
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    gap: 12,
                                    background: T.cream,
                                    borderRadius: 18,
                                    padding: 16,
                                    flexWrap: "wrap",
                                }}
                            >
                                <div style={{ display: "flex", gap: 14 }}>
                                    <div
                                        style={{
                                            width: 56,
                                            height: 56,
                                            borderRadius: 18,
                                            background: T.white,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: 28,
                                        }}
                                    >
                                        {item.emoji}
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 16, fontWeight: 700, color: T.ink }}>{item.name}</div>
                                        <div style={{ fontSize: 12, color: T.mist, marginTop: 3 }}>
                                            {item.cat} • {item.store}
                                        </div>
                                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
                                            <Chip tone="accent">-{Math.round(((item.orig - item.sale) / item.orig) * 100)}%</Chip>
                                            <Chip>Còn {item.hrs} giờ</Chip>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ textAlign: "right", minWidth: 120 }}>
                                    <div style={{ fontSize: 12, color: T.mist, textDecoration: "line-through" }}>{item.orig.toLocaleString("vi-VN")}đ</div>
                                    <div style={{ fontSize: 18, fontWeight: 700, color: T.forest }}>{item.sale.toLocaleString("vi-VN")}đ</div>
                                    <div style={{ fontSize: 12, color: T.mist, marginTop: 4 }}>Tồn kho: {item.stock}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </>
    );
}
