/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useMutation, useQuery } from "@tanstack/react-query"
import { format } from "date-fns"

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import useProducts from "@/hooks/useProducts"
import { DeliveryStatus, OrderFormValues, orderSchema, PaymentStatus } from "@/lib/validation/order-schema"
import { deliveryStatus, paymentStatus } from "@/app/static"

const generateOrderId = () => {
    const timestamp = Date.now().toString(36)
    return `ORID-${timestamp}`
};

const CreateOrderForm = () => {
    const { products } = useProducts();
    const [totalAmount, setTotalAmount] = useState(0);
    const [orderId, setOrderId] = useState("")

    useEffect(() => {
        setOrderId(generateOrderId())
    }, [])


    const form = useForm<OrderFormValues>({
        resolver: zodResolver(orderSchema),
        defaultValues: {
            orderId: orderId,
            clientName: "",
            deliveryAddress: "",
            products: [],
            quantity: 1,
            paymentStatus: PaymentStatus.Pending,
            deliveryStatus: DeliveryStatus.Pending,
            expectedDeliveryDate: new Date(),
        },
    })

    useEffect(() => {
        if (orderId) {
            form.setValue("orderId", orderId)
        }
    }, [orderId, form])

    useEffect(() => {
        const selected = products.filter((p: any) =>
            form.watch("products").includes(p.id)
        )
        const total = selected.reduce((sum: number, p: any) => sum + p.price, 0)
        setTotalAmount(total * (form.watch("quantity") || 1))
    }, [form.watch("products"), form.watch("quantity"), products])

    const onSubmit = (values: OrderFormValues) => {
        const payload = {
            ...values,
            totalAmount,
            expectedDeliveryDate: format(values.expectedDeliveryDate, "yyyy-MM-dd HH:mm:ss"),
        };

        console.log(payload)

    };

    return (
        <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
            {/* 🧾 Form Section */}
            <Card>
                <CardHeader>
                    <CardTitle>Create Order</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            {/* id */}
                            <FormField
                                control={form.control}
                                name="orderId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Client Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder={orderId} readOnly {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            {/* name */}
                            <FormField
                                control={form.control}
                                name="clientName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Client Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="John Doe" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* address */}
                            <FormField
                                control={form.control}
                                name="deliveryAddress"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Delivery Address</FormLabel>
                                        <FormControl>
                                            <Textarea placeholder="123 Main Street" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* select product */}
                            <FormField
                                control={form.control}
                                name="products"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Select Products</FormLabel>
                                        <div className="space-y-2 rounded-md border p-3 max-h-48 overflow-y-auto">
                                            {products.map((p: any) => (
                                                <div
                                                    key={p.id}
                                                    className="flex items-center justify-between gap-2 border-b pb-1 last:border-none"
                                                >
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            type="checkbox"
                                                            checked={field.value.includes(p.id)}
                                                            onChange={(e) => {
                                                                if (e.target.checked) {
                                                                    field.onChange([...field.value, p.id])
                                                                } else {
                                                                    field.onChange(field.value.filter((v) => v !== p.id))
                                                                }
                                                            }}
                                                            className="h-4 w-4 accent-primary"
                                                        />
                                                        <span>{p.name}</span>
                                                    </div>
                                                    <span className="text-muted-foreground">${p.price}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            {/* price, payment status, delivery status */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <FormField
                                    control={form.control}
                                    name="quantity"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Quantity</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    min={1}
                                                    {...field}
                                                    onChange={(e) => field.onChange(Number(e.target.value))}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="paymentStatus"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Payment Status</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <SelectTrigger className="w-full">
                                                    <SelectValue placeholder="Select status" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {
                                                        paymentStatus.map((status, idx) => (
                                                            <SelectItem key={idx} value={status.title}>{status.title}</SelectItem>
                                                        ))
                                                    }
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="deliveryStatus"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Delivery Status</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <SelectTrigger className="w-full">
                                                    <SelectValue placeholder="Select status" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {
                                                        deliveryStatus.map((status, idx) => (
                                                            <SelectItem key={idx} value={status.title}>{status.title}</SelectItem>
                                                        ))
                                                    }
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            {/* delivery date */}
                            <FormField
                                control={form.control}
                                name="expectedDeliveryDate"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Expected Delivery Date</FormLabel>
                                        <FormControl>
                                            <Calendar
                                                mode="single"
                                                selected={field.value}
                                                onSelect={field.onChange}
                                                className="rounded-md border"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button type="submit" className="w-full">
                                Create Order
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            {/* Summury */}
            <Card>
                <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>
                        <strong>Selected Products:</strong>{" "}
                        {form.watch("products")?.length || 0}
                    </p>
                    <p>
                        <strong>Quantity:</strong> {form.watch("quantity")}
                    </p>
                    <p>
                        <strong>Total:</strong> ${totalAmount.toFixed(2)}
                    </p>
                </CardContent>
            </Card>
        </div >
    )
}


export default CreateOrderForm;