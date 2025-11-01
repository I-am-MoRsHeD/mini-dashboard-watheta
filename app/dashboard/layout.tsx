import React from 'react';

interface ILayoutProps {
    children: React.ReactNode;
}

const DashboardLayout = ({ children }: ILayoutProps) => {
    return (
        <div>
            {children}
        </div>
    );
};

export default DashboardLayout;