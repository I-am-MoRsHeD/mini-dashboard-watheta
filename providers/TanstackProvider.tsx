'use client';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

interface ILayoutProps {
    children: React.ReactNode;
}


const TanstackProvider = ({ children }: ILayoutProps) => {
    const queryClient = new QueryClient()

    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
};

export default TanstackProvider;