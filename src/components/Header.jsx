import { T, serif } from "../utils/theme";
import logo from "../assets/logo.png";

export default function Header({ cart, currentPage, onCartClick, onUserClick, onLogoClick, onShopClick }) {
    const count = cart.reduce((a, i) => a + i.qty, 0);
    const isShopPage = currentPage === "shop";

    return (
        <header
            style={{
                position: "sticky",
                top: 0,
                zIndex: 100,
                background: `${T.forest}F5`,
                backdropFilter: "blur(16px)",
                borderBottom: `1px solid ${T.sage}44`,
            }}
        >
            <div
                style={{
                    maxWidth: 1280,
                    margin: "0 auto",
                    padding: "0 24px",
                    height: 64,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                }}
            >
                <button
                    onClick={onLogoClick}
                    style={{
                        background: "none",
                        border: "none",
                        padding: 0,
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        cursor: "pointer",
                        flexShrink: 0,
                    }}
                >
                    <div
                        style={{
                            width: 36,
                            height: 36,
                            borderRadius: 12,
                            // background: `linear-gradient(135deg, ${T.mint}, ${T.gold})`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <img
                            src={logo}
                            alt="SaveFood logo"
                            style={{
                                width: 35,
                                height: 35,
                                objectFit: "contain",
                            }}
                        />
                    </div>
                    <span style={{ ...serif, fontSize: 20, fontWeight: 700, color: T.white, letterSpacing: "-0.01em" }}>
                        SaveFood
                    </span>
                </button>

                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <button
                        onClick={onShopClick}
                        style={{
                            height: 40,
                            borderRadius: 999,
                            padding: "0 14px",
                            border: `1px solid ${T.white}22`,
                            background: isShopPage ? T.amber : `${T.white}14`,
                            color: T.white,
                            cursor: "pointer",
                            fontSize: 13,
                            fontWeight: 700,
                        }}
                    >
                        {isShopPage ? "Trang Mua" : "Shop"}
                    </button>

                    {!isShopPage && (
                        <>
                            <button
                                onClick={onCartClick}
                                style={{
                                    position: "relative",
                                    width: 44,
                                    height: 44,
                                    borderRadius: 14,
                                    background: `${T.white}14`,
                                    border: `1px solid ${T.white}22`,
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    transition: "all .18s",
                                }}
                            >
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke={T.white}
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <path d="M16 10a4 4 0 0 1-8 0" />
                                </svg>
                                {count > 0 && (
                                    <span
                                        style={{
                                            position: "absolute",
                                            top: -5,
                                            right: -5,
                                            minWidth: 20,
                                            height: 20,
                                            borderRadius: 999,
                                            background: T.amber,
                                            color: T.white,
                                            fontSize: 11,
                                            fontWeight: 700,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            padding: "0 4px",
                                            boxSizing: "border-box",
                                            border: `2px solid ${T.forest}`,
                                        }}
                                    >
                                        {count}
                                    </span>
                                )}
                            </button>

                            <button
                                onClick={onUserClick}
                                style={{
                                    width: 44,
                                    height: 44,
                                    borderRadius: 14,
                                    background: `${T.white}14`,
                                    border: `1px solid ${T.white}22`,
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    transition: "all .18s",
                                }}
                            >
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke={T.white}
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </button>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
