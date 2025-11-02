import { useQuery } from "@tanstack/react-query"

const useOrders = () => {
    const { data: orders = [], refetch, isPending, isLoading, } = useQuery({
        queryKey: ["orders"],
        queryFn: async () => {
            const res = await fetch(`https://69060ff6ee3d0d14c134ab17.mockapi.io/api/orders`, {
                headers: {
                    "Content-Type": "application/json",
                },
            })

            if (!res.ok) {
                throw new Error("Failed to fetch orders")
            }

            const data = await res.json()
            return data;
        },
    })

    return { orders, refetch, isPending, isLoading }
}

export default useOrders
