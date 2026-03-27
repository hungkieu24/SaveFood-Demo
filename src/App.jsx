import React, { useState } from "react";
import { PRODUCTS } from "./data/products";

if (typeof document !== "undefined" && !document.getElementById("sf-fonts")) {
    const l = document.createElement("link");
    l.id = "sf-fonts";
    l.rel = "stylesheet";
    l.href =
        "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=DM+Sans:wght@300;400;500;600&display=swap";
    document.head.appendChild(l);
}

window.React = React;

import Header from "./components/Header";
import Home from "./pages/Home";
import CartPage from "./pages/CartPage";
import UserProfile from "./pages/UserProfile";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import Success from "./pages/Success";
import ShopPage from "./pages/ShopPage";

const DEFAULT_USER = {
    name: "Nguyễn Minh Khoa",
    phone: "0901 234 567",
    email: "khoa@example.com",
    addr: "123 Nguyễn Trãi, Phường 3",
    dist: "Quận 10",
    store: "Mini Mart Bách Khoa",
};


export default function App() {
    const [page, setPage] = useState("home");
    const [cart, setCart] = useState([]);
    const [user, setUser] = useState(DEFAULT_USER);
    const [checkoutForm, setCheckoutForm] = useState(null);
    const [orderTotal, setOrderTotal] = useState(0);
    const [orderCode] = useState("SF" + Math.floor(100000 + Math.random() * 900000));
    const [products, setProducts] = useState(PRODUCTS);

    const addToCart = (p) => {
        setCart((prev) => {
            const ex = prev.find((x) => x.id === p.id);
            if (ex) return prev.map((x) => (x.id === p.id ? { ...x, qty: Math.min(x.qty + 1, p.stock) } : x));
            return [...prev, { ...p, qty: 1 }];
        });
    };

    const handlePublishProduct = (product) => {
        setProducts((prev) => [product, ...prev]);
    };

    const deltaCart = (id, d) => {
        setCart((prev) =>
            prev
                .map((x) => (x.id === id ? { ...x, qty: Math.max(0, Math.min(x.stock, x.qty + d)) } : x))
                .filter((x) => x.qty > 0),
        );
    };

    const handleCheckoutProceed = (form, total) => {
        setCheckoutForm(form);
        setOrderTotal(total);
        setPage("payment");
    };

    const handlePay = () => {
        setPage("success");
    };

    const handleNewOrder = () => {
        setCart([]);
        setCheckoutForm(null);
        setPage("home");
    };

    const nav = {
        currentPage: page,
        onCartClick: () => setPage("cart"),
        onUserClick: () => setPage("profile"),
        onLogoClick: () => setPage("home"),
        onShopClick: () => setPage((prev) => (prev === "shop" ? "home" : "shop")),
    };

    return (
        <>
            <Header cart={cart} {...nav} />

            {page === "home" && <Home products={products} onAddToCart={addToCart} />}

            {page === "shop" && (
                <ShopPage
                    inventory={products}
                    onPublishProduct={handlePublishProduct}
                />
            )}

            {page === "cart" && (
                <CartPage
                    cart={cart}
                    onDelta={deltaCart}
                    onCheckout={() => setPage("checkout")}
                    onContinue={() => setPage("home")}
                />
            )}

            {page === "profile" && (
                <UserProfile user={user} onSave={(updated) => setUser(updated)} onBack={() => setPage("home")} />
            )}

            {page === "checkout" && (
                <Checkout cart={cart} user={user} onProceed={handleCheckoutProceed} onBack={() => setPage("cart")} />
            )}

            {page === "payment" && checkoutForm && (
                <Payment
                    cart={cart}
                    checkoutForm={checkoutForm}
                    total={orderTotal}
                    onPay={handlePay}
                    onBack={() => setPage("checkout")}
                />
            )}

            {page === "success" && checkoutForm && (
                <Success
                    cart={cart}
                    checkoutForm={checkoutForm}
                    total={orderTotal}
                    orderCode={orderCode}
                    onNewOrder={handleNewOrder}
                    onHome={() => setPage("home")}
                />
            )}
        </>
    );
}
