import { T, fmtVND } from "../../utils/theme";
import { Card, Btn, SectionTitle } from "../../components/UI";
import ShopPreviewCard from "../../components/ShopPreviewCard";

export default function ShopSuccess({ product, onNew, onDashboard }) {
    return (
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "32px 20px 0" }}>
            <Card style={{ overflow: "hidden" }}>
                <div style={{ background: `linear-gradient(135deg, ${T.forest}, ${T.sage})`, color: T.white, padding: "32px 28px" }}>
                    <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.8 }}>
                        Đăng bán thành công
                    </div>
                    <h2 style={{ fontSize: 32, lineHeight: 1.2, margin: "10px 0 8px" }}>Sản phẩm đã được đưa lên SaveFood</h2>
                    <p style={{ fontSize: 14, lineHeight: 1.7, margin: 0, opacity: 0.9 }}>
                        Thẻ sản phẩm đã sẵn sàng để hiển thị cho customer.
                    </p>
                </div>

                <div style={{ display: "grid", gap: 24, gridTemplateColumns: "minmax(0,1fr) minmax(320px,0.95fr)", padding: 24 }}>
                    <div style={{ display: "grid", gap: 16, alignSelf: "start" }}>
                        <Card style={{ padding: 18, background: T.cream }}>
                            <SectionTitle label="Sản phẩm vừa đăng" title={product.name} />
                            <div style={{ display: "grid", gap: 8, fontSize: 14, color: T.ink }}>
                                <div>Danh mục: <strong>{product.cat}</strong></div>
                                <div>Giá gốc: <strong>{fmtVND(product.orig)}</strong></div>
                                <div>Giá bán: <strong>{fmtVND(product.sale)}</strong></div>
                                <div>Tồn kho: <strong>{product.stock} sản phẩm</strong></div>
                                <div>Hạn dùng còn lại: <strong>{product.hrs} giờ</strong></div>
                            </div>
                        </Card>

                        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                            <Btn variant="primary" onClick={onNew}>Đăng thêm sản phẩm</Btn>
                            <Btn variant="ghost" onClick={onDashboard}>Về dashboard shop</Btn>
                        </div>
                    </div>

                    <div style={{ alignSelf: "start" }}>
                        <ShopPreviewCard p={product} />
                    </div>
                </div>
            </Card>
        </div>
    );
}
