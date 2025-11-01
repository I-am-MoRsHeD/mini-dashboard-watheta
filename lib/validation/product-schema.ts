import { z } from "zod"

export enum Category {
    Electronics = "Electronics",
    Furniture = "Furniture",
    Clothing = "Clothing"
};

export enum Active {
    Active = "Active",
    Inactive = "Inactive"
}


export const productSchema = z.object({
    name: z.string().min(1, "Product Name is required"),
    sku: z.string().min(1, "SKU is required").transform((val) => val.toUpperCase()),
    category: z.enum(Object.values(Category) as [string], "Category is required"),
    price: z.number().min(1, "Price must be greater than 0"),
    stock: z.number().min(0, "Stock must be greater than or equal to 0"),
    description: z.string().optional(),
    image: z.any().optional(),
    active: z.enum(Object.values(Active) as [string], "Category is required")
})

export type ProductFormValues = z.infer<typeof productSchema>
