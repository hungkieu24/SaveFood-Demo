import { T, serif, sans } from "../utils/theme";

export function Btn({ children, variant = "primary", onClick, disabled, full, small, style = {} }) {
    const base = {
        ...sans,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
        borderRadius: 13,
        fontWeight: 600,
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "all .17s ease",
        border: "none",
        outline: "none",
        padding: small ? "9px 16px" : "13px 22px",
        fontSize: small ? 13 : 14,
        width: full ? "100%" : "auto",
        opacity: disabled ? 0.45 : 1,
        boxSizing: "border-box",
        ...style,
    };
    const v = {
        primary: { background: T.forest, color: T.white },
        accent: { background: T.amber, color: T.white },
        ghost: {
            background: "transparent",
            color: T.forest,
            border: `1.5px solid ${T.sand}`,
            padding: small ? "8px 15px" : "12px 21px",
        },
        sand: { background: T.sand, color: T.forest },
        danger: { background: "#FEF2F2", color: T.red, border: `1.5px solid #FECACA` },
    };
    return (
        <button style={{ ...base, ...v[variant] }} onClick={onClick} disabled={disabled}>
            {children}
        </button>
    );
}

export function HrsTag({ hrs }) {
    const urgent = hrs <= 8;
    return (
        <span
            style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.04em",
                padding: "3px 10px",
                borderRadius: 999,
                background: urgent ? "#FFF0E6" : "#EBF5F3",
                color: urgent ? T.amber : T.sage,
                border: `1px solid ${urgent ? T.amber + "55" : T.mint}`,
            }}
        >
            ⏱ {hrs}h
        </span>
    );
}

export function Chip({ children, tone = "default" }) {
    const tones = {
        default: { bg: `${T.forest}10`, color: T.sage, border: `${T.mint}88` },
        accent: { bg: `${T.amber}18`, color: T.amber, border: `${T.amber}44` },
    };
    const t = tones[tone] || tones.default;
    return (
        <span
            style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "2px 9px",
                borderRadius: 999,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.03em",
                background: t.bg,
                color: t.color,
                border: `1px solid ${t.border}`,
            }}
        >
            {children}
        </span>
    );
}

export function Card({ children, style = {} }) {
    return (
        <div
            style={{
                background: T.white,
                borderRadius: 22,
                border: `1.5px solid ${T.sand}`,
                boxShadow: `0 2px 16px ${T.ink}08`,
                ...style,
            }}
        >
            {children}
        </div>
    );
}

export function PageWrap({ children }) {
    return (
        <div
            style={{
                minHeight: "100vh",
                background: `radial-gradient(ellipse 80% 50% at 20% -5%, ${T.mint}33 0%, transparent 60%),
                   radial-gradient(ellipse 60% 40% at 90% 90%, ${T.amber}22 0%, transparent 55%),
                   ${T.cream}`,
                ...sans,
                color: T.ink,
                paddingBottom: 60,
            }}
        >
            {children}
        </div>
    );
}

export function SectionTitle({ label, title }) {
    return (
        <div style={{ marginBottom: 20 }}>
            {label && (
                <div
                    style={{
                        fontSize: 11,
                        color: T.mist,
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        marginBottom: 6,
                    }}
                >
                    {label}
                </div>
            )}
            <h2 style={{ ...serif, fontSize: 24, fontWeight: 700, color: T.ink, margin: 0 }}>{title}</h2>
        </div>
    );
}
