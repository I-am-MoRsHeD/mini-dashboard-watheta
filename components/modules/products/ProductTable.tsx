"use client"

import { useEffect, useState } from "react"
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  PaginationState,
  useReactTable,
} from "@tanstack/react-table"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react"

import { usePagination } from "@/hooks/use-pagination"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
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
import useProducts from "@/hooks/useProducts"
import { categories, status } from "@/app/static"
import { IProduct } from "@/types"
import Dropdown from "../../Dropdown"
import { Category } from "@/lib/validation/product-schema"
import { SpinnerCustom } from "@/components/ui/spinner"

const columns: ColumnDef<IProduct>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all rows"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    size: 28,
  },
  {
    header: "Name",
    accessorKey: "name",
    size: 130,
  },
  {
    header: "SKU",
    accessorKey: "sku",
    size: 130,
  },
  {
    header: "Category",
    accessorKey: "category",
    size: 160,
  },
  {
    header: "Price",
    accessorKey: "price",
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"))
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(price)
    },
    size: 100,
  },
  {
    header: "Stock",
    accessorKey: "stock",
    size: 80,
  },
  {
    header: "Status",
    accessorKey: "active",
    cell: ({ row }) => (
      <Badge
        className={cn(
          row.getValue("active")
            ? "bg-green-500 text-white"
            : "bg-muted-foreground/60 text-primary-foreground"
        )}
      >
        {row.getValue("active") ? "Active" : "Inactive"}
      </Badge>
    ),
    size: 100,
  },
  {
    header: "Action",
    id: "actions",
    cell: ({ row }) => {
      const product = row.original

      return (
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => console.log("Edit:", product.id)}
          >
            Edit
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => console.log("Delete:", product.id)}
          >
            Delete
          </Button>
        </div>
      )
    },
    size: 140,
  },

]

export default function ProductTable() {
  const { products, isLoading } = useProducts();
  const [data, setData] = useState(products);
  const [category, setCategory] = useState<(Category | string) | undefined>(undefined);
  const [selectStatus, setSelectStatus] = useState<string | undefined>(undefined);

  const pageSize = 10
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize,
  });


  const table = useReactTable({
    data: products,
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
      <div className="flex flex-row gap-5 justify-end w-full items-center">
        <Dropdown
          title="category"
          options={categories}
          setData={(value: string) => setCategory(value)}
          data={category as Category}
        />
        <Dropdown
          title="status"
          options={status}
          setData={(value: string) => setSelectStatus(value)}
          data={selectStatus}
        />
      </div>
      <div className="overflow-hidden rounded-md border bg-background">
        {
          isLoading ? <div className="flex flex-col justify-center items-center w-full">
            <SpinnerCustom />
          </div> :
            <Table className="table-fixed">
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id} className="hover:bg-transparent">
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
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      No products.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
        }
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between gap-3 max-sm:flex-col">
        <div className="grow">
          <Pagination>
            <PaginationContent>
              {/* Previous */}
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

              {/* Next */}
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
    </div>
  )
}
