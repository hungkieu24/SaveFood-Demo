import { PRODUCTS } from "./products";

export const SHOP_SEED = PRODUCTS.slice(0, 3).map((item) => ({ ...item }));
