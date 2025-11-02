export interface INavInfo {
    title: string;
    url: string;
    items: {
        title: string;
        url: string;
    }[]
}


export const navInfo: INavInfo[] = [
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
            },
        ],
    },
];

export const categories = [
    {
        title: "Electronics",
    },
    {
        title: "Furniture",
    },
    {
        title: "Clothing",
    },
];

export const status = [
    {
        title: "Active",
    },
    {
        title: "Inactive",
    },
];

export const paymentStatus = [
    {
        title: 'Penidng'
    },
    {
        title: "Paid"
    },
    {
        title: "Refunded"
    }
];


export const deliveryStatus = [
    {
        title: "Pending"
    },
    {
        title: "Shipped"
    },
    {
        title: "Delivered"
    },
    {
        title: "Cancelled"
    }
]