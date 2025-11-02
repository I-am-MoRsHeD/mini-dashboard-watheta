import { Category } from "@/lib/validation/product-schema";


export interface IProduct {
    id: string,
    name: string,
    sku: string,
    category: Category,
    price: number,
    stock: number,
    description: string,
    image: string | null,
    active: boolean,
};