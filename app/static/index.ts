export const navInfo = {
    navMain: [
        {
            title: "Overview",
            url: "#",
            items: [
                {
                    title: "Dashboard",
                    url: "/dashboard",
                }
            ]
        },
        {
            title: "Products",
            url: "#",
            items: [
                {
                    title: "Create Product",
                    url: "/dashboard/products/create",
                },
                {
                    title: "Product List",
                    url: "/dashboard/products",
                },
            ],
        },
        {
            title: "Orders",
            url: "#",
            items: [
                {
                    title: "Create Order",
                    url: "/dashboard/orders/create",
                },
                {
                    title: "Order List",
                    url: "/dashboard/orders",
                    isActive: true,
                },
            ],
        },
    ],
}