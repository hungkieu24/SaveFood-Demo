import { T, serif, sans } from "../utils/theme";
import { PageWrap, Btn } from "../components/UI";

const inputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "12px 15px",
    borderRadius: 12,
    border: `1.5px solid ${T.sand}`,
    ...sans,
    fontSize: 14,
    color: T.ink,
    background: T.white,
    outline: "none",
    transition: "border .15s",
};
const labelStyle = {
    fontSize: 12,
    fontWeight: 600,
    color: T.forest,
    marginBottom: 6,
    display: "block",
    letterSpacing: "0.02em",
};

function Field({ label, children }) {
    return (
        <div>
            <label style={labelStyle}>{label}</label>
            {children}
        </div>
    );
}

export default function UserProfile({ user, onSave, onBack }) {
    // local state mirrors prop so we can edit without immediately committing
    const [form, setForm] = window.React.useState({ ...user });
    const [saved, setSaved] = window.React.useState(false);

    const pf = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const handleSave = () => {
        onSave(form);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <PageWrap>
            <div style={{ maxWidth: 680, margin: "0 auto", padding: "36px 20px" }}>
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
                    ← Quay lại
                </button>

                {/* Profile header */}
                <div
                    style={{
                        background: `linear-gradient(135deg, ${T.forest} 0%, ${T.sage} 100%)`,
                        borderRadius: 22,
                        padding: "28px 26px",
                        marginBottom: 22,
                        display: "flex",
                        alignItems: "center",
                        gap: 18,
                        position: "relative",
                        overflow: "hidden",
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            right: -30,
                            top: -30,
                            width: 120,
                            height: 120,
                            borderRadius: "50%",
                            background: T.mint,
                            opacity: 0.13,
                        }}
                    />
                    <div
                        style={{
                            width: 64,
                            height: 64,
                            borderRadius: 20,
                            background: `${T.white}22`,
                            border: `2px solid ${T.white}33`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 28,
                            flexShrink: 0,
                        }}
                    >
                        👤
                    </div>
                    <div>
                        <div
                            style={{
                                fontSize: 11,
                                color: `${T.white}88`,
                                fontWeight: 600,
                                letterSpacing: "0.06em",
                                textTransform: "uppercase",
                                marginBottom: 4,
                            }}
                        >
                            Hồ sơ cá nhân
                        </div>
                        <div style={{ ...serif, fontSize: 22, fontWeight: 700, color: T.white }}>
                            {form.name || "Khách hàng"}
                        </div>
                        <div style={{ fontSize: 13, color: `${T.white}99`, marginTop: 3 }}>
                            {form.email || "Chưa có email"}
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div
                    style={{
                        background: T.white,
                        borderRadius: 22,
                        border: `1.5px solid ${T.sand}`,
                        padding: 26,
                    }}
                >
                    <div style={{ ...serif, fontSize: 18, fontWeight: 700, color: T.ink, marginBottom: 20 }}>
                        Thông tin cá nhân
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                        <Field label="Họ và tên *">
                            <input
                                value={form.name}
                                onChange={pf("name")}
                                placeholder="Nguyễn Văn A"
                                style={inputStyle}
                            />
                        </Field>
                        <Field label="Số điện thoại *">
                            <input
                                value={form.phone}
                                onChange={pf("phone")}
                                placeholder="09xx xxx xxx"
                                style={inputStyle}
                            />
                        </Field>
                        <div style={{ gridColumn: "1/-1" }}>
                            <Field label="Email">
                                <input
                                    value={form.email}
                                    onChange={pf("email")}
                                    placeholder="ban@example.com"
                                    style={inputStyle}
                                />
                            </Field>
                        </div>
                    </div>

                    <div
                        style={{
                            height: 1,
                            background: T.sand,
                            margin: "20px 0",
                        }}
                    />

                    <div style={{ ...serif, fontSize: 16, fontWeight: 700, color: T.ink, marginBottom: 16 }}>
                        Địa chỉ giao hàng mặc định
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                        <div style={{ gridColumn: "1/-1" }}>
                            <Field label="Địa chỉ">
                                <input
                                    value={form.addr}
                                    onChange={pf("addr")}
                                    placeholder="Số nhà, tên đường, phường/xã"
                                    style={inputStyle}
                                />
                            </Field>
                        </div>
                        <Field label="Quận / Huyện">
                            <select
                                value={form.dist}
                                onChange={pf("dist")}
                                style={{ ...inputStyle, appearance: "none" }}
                            >
                                {["Quận 10", "Quận 3", "Quận 1", "Tân Bình", "Phú Nhuận", "Bình Thạnh"].map((x) => (
                                    <option key={x}>{x}</option>
                                ))}
                            </select>
                        </Field>
                        <Field label="Cửa hàng pickup yêu thích">
                            <select
                                value={form.store}
                                onChange={pf("store")}
                                style={{ ...inputStyle, appearance: "none" }}
                            >
                                {["Mini Mart Bách Khoa", "Campus Mart", "SaveFood Partner Q.10"].map((x) => (
                                    <option key={x}>{x}</option>
                                ))}
                            </select>
                        </Field>
                    </div>

                    <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                        <Btn variant={saved ? "sand" : "primary"} onClick={handleSave}>
                            {saved ? "✓ Đã lưu!" : "Lưu thông tin"}
                        </Btn>
                        <Btn variant="ghost" onClick={onBack}>
                            Quay lại
                        </Btn>
                    </div>
                </div>

                {/* Info note */}
                <div
                    style={{
                        marginTop: 14,
                        padding: "12px 16px",
                        background: `${T.amber}12`,
                        borderRadius: 14,
                        border: `1px solid ${T.amber}33`,
                        fontSize: 12.5,
                        color: T.forest,
                        lineHeight: 1.65,
                    }}
                >
                    💡 Thông tin này sẽ được <b>tự động điền</b> khi bạn đặt hàng, giúp checkout nhanh hơn.
                </div>
            </div>
        </PageWrap>
    );
}
