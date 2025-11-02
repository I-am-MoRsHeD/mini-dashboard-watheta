import z from "zod";

export enum PaymentStatus {
    Paid = "Paid",
    Pending = "Pending",
    Refunded = "Refunded"
};

export enum DeliveryStatus {
    Pending = "Pending",
    Shipped = "Shipped",
    Delivered = "Delivered",
    Cancelled = "Cancelled"
}


export const orderSchema = z.object({
    orderId: z.string({ error: "Order Id is required" }),
    clientName: z.string().min(2, "Client name is required"),
    deliveryAddress: z.string().min(5, "Delivery address is required"),
    products: z.array(z.string()).min(1, "Select at least one product"),
    quantity: z.number().min(1, "Quantity must be at least 1"),
    paymentStatus: z.enum(Object.values(PaymentStatus)),
    deliveryStatus: z.enum(Object.values(DeliveryStatus)),
    expectedDeliveryDate: z.date({ error: "Expected delivery date required" }),
});

export type OrderFormValues = z.infer<typeof orderSchema>
