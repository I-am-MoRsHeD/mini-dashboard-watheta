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
                    url: "/products/create",
                },
                {
                    title: "Product List",
                    url: "/products",
                },
            ],
        },
        {
            title: "Orders",
            url: "#",
            items: [
                {
                    title: "Create Order",
                    url: "/orders/create",
                },
                {
                    title: "Order List",
                    url: "/orders",
                    isActive: true,
                },
            ],
        },
    ],
}