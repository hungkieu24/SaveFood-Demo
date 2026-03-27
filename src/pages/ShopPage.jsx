import { useMemo, useState } from "react";
import { PageWrap } from "../components/UI";
import { createEmptyShopForm, makeShopPreview } from "../utils/shopHelpers";
import ShopDashboard from "./shop/ShopDashboard";
import ShopForm from "./shop/ShopForm";
import ShopPreview from "./shop/ShopPreview";
import ShopSuccess from "./shop/ShopSuccess";

export default function ShopPage({ inventory, onPublishProduct }) {
    const [step, setStep] = useState("dashboard");
    const [form, setForm] = useState(createEmptyShopForm());
    const [lastPublished, setLastPublished] = useState(null);

    const preview = useMemo(() => makeShopPreview(form), [form]);

    const handleChange = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handlePublish = () => {
        const nextProduct = { ...preview, id: Date.now() };
        onPublishProduct(nextProduct);
        setLastPublished(nextProduct);
        setStep("success");
    };

    const handleNew = () => {
        setForm(createEmptyShopForm());
        setStep("form");
    };

    return (
        <PageWrap>
            {step === "dashboard" && <ShopDashboard inventory={inventory} onCreate={() => setStep("form")} />}
            {step === "form" && (
                <ShopForm
                    form={form}
                    preview={preview}
                    onChange={handleChange}
                    onBack={() => setStep("dashboard")}
                    onNext={() => setStep("preview")}
                />
            )}
            {step === "preview" && (
                <ShopPreview preview={preview} onBack={() => setStep("form")} onPublish={handlePublish} />
            )}
            {step === "success" && lastPublished && (
                <ShopSuccess product={lastPublished} onNew={handleNew} onDashboard={() => setStep("dashboard")} />
            )}
        </PageWrap>
    );
}
