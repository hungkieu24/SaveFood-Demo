import { T, fmtVND } from "../../utils/theme";
import { Card, Btn, SectionTitle } from "../../components/UI";
import ShopPreviewCard from "../../components/ShopPreviewCard";

export default function ShopPreview({ preview, onBack, onPublish }) {
    return (
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 20px 0", display: "grid", gap: 24, gridTemplateColumns: "minmax(0,1fr) minmax(320px,0.92fr)" }}>
            <Card style={{ padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    <SectionTitle label="Bước 2" title="Xem trước thẻ sản phẩm" />
                    <Btn variant="ghost" onClick={onBack}>Quay lại chỉnh sửa</Btn>
                </div>
                <ShopPreviewCard p={preview} />
            </Card>

            <Card style={{ padding: 24, alignSelf: "start" }}>
                <SectionTitle label="Xác nhận" title="Đăng bán lên SaveFood" />
                <div style={{ display: "grid", gap: 12 }}>
                    {[
                        ["Tên sản phẩm", preview.name],
                        ["Giá hiển thị", `${fmtVND(preview.sale)} / Giá gốc ${fmtVND(preview.orig)}`],
                        ["Số lượng & hạn dùng", `${preview.stock} sản phẩm • Còn ${preview.hrs} giờ`],
                        ["Nhận hàng", `Pickup ${preview.pickup} • Ship ${preview.eta}`],
                    ].map(([label, value]) => (
                        <div key={label} style={{ background: T.cream, borderRadius: 16, padding: 14 }}>
                            <div style={{ fontSize: 12, color: T.mist }}>{label}</div>
                            <div style={{ fontSize: 14, fontWeight: 600, color: T.ink, marginTop: 4 }}>{value}</div>
                        </div>
                    ))}
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.7, color: T.mist, marginTop: 16 }}>
                    Sau khi đăng, sản phẩm sẽ xuất hiện trong danh sách deal để customer có thể xem và đặt mua.
                </p>
                <Btn variant="primary" full onClick={onPublish}>Đăng sản phẩm</Btn>
            </Card>
        </div>
    );
}
