export const T = {
    forest: "#16302B",
    sage: "#4A7C6F",
    mint: "#A8C5BC",
    cream: "#F5F0E8",
    sand: "#E8DFD0",
    amber: "#C8874A",
    gold: "#D4A853",
    ink: "#1C1C1C",
    mist: "#8A9E99",
    white: "#FFFFFF",
    red: "#D14343",
};

export const serif = { fontFamily: "'Playfair Display', serif" };
export const sans = { fontFamily: "'DM Sans', sans-serif" };

export const fmtVND = (v) => new Intl.NumberFormat("vi-VN").format(v) + "đ";
export const discPct = (orig, sale) => Math.round(((orig - sale) / orig) * 100);
