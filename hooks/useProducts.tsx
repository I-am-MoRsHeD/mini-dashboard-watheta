import { useQuery } from "@tanstack/react-query"

const useProducts = () => {
    const { data: products = [], refetch, isPending, isLoading, } = useQuery({
        queryKey: ["products"],
        queryFn: async () => {
            const res = await fetch(`https://69060ff6ee3d0d14c134ab17.mockapi.io/api/products`, {
                headers: {
                    "Content-Type": "application/json",
                },
            })

            if (!res.ok) {
                throw new Error("Failed to fetch products")
            }

            const data = await res.json()
            return data;
        },
    })

    return { products, refetch, isPending, isLoading }
}

export default useProducts
