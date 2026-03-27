export function createEmptyShopForm() {
    return {
        name: "Combo trái cây cuối ngày",
        cat: "Combo",
        store: "Mini Mart Bách Khoa",
        orig: "59000",
        sale: "32000",
        stock: "8",
        hrs: "8",
        pickup: "20 phút",
        eta: "45–60 phút",
        emoji: "🍎",
        desc: "Combo sản phẩm cận date hợp lệ, còn mới và phù hợp bán nhanh trong ngày để giảm lãng phí thực phẩm.",
        tags: "-46%, Mới đăng, Bán nhanh",
    };
}

export function makeShopPreview(form) {
    const tags = String(form.tags || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

    return {
        id: Date.now(),
        emoji: form.emoji || "📦",
        name: form.name || "Tên sản phẩm",
        cat: form.cat || "Combo",
        store: form.store || "Tên cửa hàng",
        km: "0.8 km",
        hrs: Number(form.hrs || 0),
        orig: Number(form.orig || 0),
        sale: Number(form.sale || 0),
        stock: Number(form.stock || 0),
        pickup: form.pickup || "20 phút",
        eta: form.eta || "45–60 phút",
        desc: form.desc || "Mô tả sản phẩm sẽ hiển thị tại đây.",
        tags: tags.length ? tags : ["Mới đăng"],
    };
}
