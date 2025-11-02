"use client"

import { useState } from "react"
import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    useReactTable,
    PaginationState,
} from "@tanstack/react-table"
import {
    ChevronLeftIcon,
    ChevronRightIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
} from "@/components/ui/pagination"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { usePagination } from "@/hooks/use-pagination"
import useOrders from "@/hooks/useOrders"
import { IOrder } from "@/types"
import { SpinnerCustom } from "@/components/ui/spinner"

const columns: ColumnDef<IOrder>[] = [
    {
        header: "Order ID",
        accessorKey: "orderId",
        cell: ({ row }) => (
            <div className="font-medium text-blue-600 cursor-pointer hover:underline">
                {row.getValue("orderId")}
            </div>
        ),
        size: 140,
    },
    {
        header: "Client Name",
        accessorKey: "clientName",
        size: 180,
    },
    {
        header: "Quantity",
        accessorKey: "quantity",
        size: 130,
    },
    {
        header: "Payment Status",
        accessorKey: "paymentStatus",
        cell: ({ row }) => {
            const status = row.getValue("paymentStatus") as string
            const color =
                status === "Paid"
                    ? "bg-green-500 text-white"
                    : status === "Pending"
                        ? "bg-yellow-500 text-white"
                        : "bg-red-500 text-white"

            return <Badge className={color}>{status}</Badge>
        },
        size: 140,
    },
    {
        header: "Delivery Status",
        accessorKey: "deliveryStatus",
        cell: ({ row }) => {
            const status = row.getValue("deliveryStatus") as string
            const color =
                status === "Delivered"
                    ? "bg-green-500 text-white"
                    : status === "Shipped"
                        ? "bg-blue-500 text-white"
                        : status === "Pending"
                            ? "bg-yellow-500 text-white"
                            : "bg-red-500 text-white"

            return <Badge className={color}>{status}</Badge>
        },
        size: 140,
    },
    {
        header: "Total Amount",
        accessorKey: "totalAmount",
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("totalAmount"))
            const formatted = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
            }).format(amount)
            return formatted
        },
        size: 120,
    },
    {
        header: "Created At",
        accessorKey: "createdAt",
        cell: ({ row }) => {
            const date = new Date(row.getValue("createdAt"))
            return date.toLocaleString()
        },
        size: 160,
    },
    {
        header: "Actions",
        id: "actions",
        cell: () => (
            <div className="flex gap-2">
                <Button size="sm" variant="outline">Edit</Button>
                <Button size="sm" variant="destructive">Delete</Button>
            </div>
        ),
        size: 140,
    },
]

export default function OrderTable() {
    const { orders, isLoading } = useOrders();
    const pageSize = 5

    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize,
    });

    const table = useReactTable({
        data: orders,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        onPaginationChange: setPagination,
        state: { pagination },
    })

    const { pages, showLeftEllipsis, showRightEllipsis } = usePagination({
        currentPage: table.getState().pagination.pageIndex + 1,
        totalPages: table.getPageCount(),
        paginationItemsToDisplay: 5,
    })

    return (
        <div className="space-y-4">
            <div className="overflow-hidden rounded-md border bg-background">
                {
                    isLoading ? <div className="flex flex-col justify-center items-center w-full">
                        <SpinnerCustom />
                    </div> : (
                        <Table className="table-fixed">
                            <TableHeader>
                                {table.getHeaderGroups().map((headerGroup) => (
                                    <TableRow key={headerGroup.id}>
                                        {headerGroup.headers.map((header) => (
                                            <TableHead
                                                key={header.id}
                                                style={{ width: `${header.getSize()}px` }}
                                                className="h-11"
                                            >
                                                {flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                            </TableHead>
                                        ))}
                                    </TableRow>
                                ))}
                            </TableHeader>
                            <TableBody>
                                {table.getRowModel().rows?.length ? (
                                    table.getRowModel().rows.map((row) => (
                                        <TableRow key={row.id}>
                                            {row.getVisibleCells().map((cell) => (
                                                <TableCell key={cell.id}>
                                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={columns.length} className="h-24 text-center">
                                            No orders found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    )
                }
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between gap-3 max-sm:flex-col">
                <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                            <Button
                                size="icon"
                                variant="outline"
                                onClick={() => table.previousPage()}
                                disabled={!table.getCanPreviousPage()}
                            >
                                <ChevronLeftIcon size={16} />
                            </Button>
                        </PaginationItem>

                        {showLeftEllipsis && (
                            <PaginationItem>
                                <PaginationEllipsis />
                            </PaginationItem>
                        )}

                        {pages.map((page) => {
                            const isActive =
                                page === table.getState().pagination.pageIndex + 1
                            return (
                                <PaginationItem key={page}>
                                    <Button
                                        size="icon"
                                        variant={isActive ? "outline" : "ghost"}
                                        onClick={() => table.setPageIndex(page - 1)}
                                    >
                                        {page}
                                    </Button>
                                </PaginationItem>
                            )
                        })}

                        {showRightEllipsis && (
                            <PaginationItem>
                                <PaginationEllipsis />
                            </PaginationItem>
                        )}

                        <PaginationItem>
                            <Button
                                size="icon"
                                variant="outline"
                                onClick={() => table.nextPage()}
                                disabled={!table.getCanNextPage()}
                            >
                                <ChevronRightIcon size={16} />
                            </Button>
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </div>
        </div>
    )
}
