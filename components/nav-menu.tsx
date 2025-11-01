'use client';
import { usePathname } from 'next/navigation';
import { SidebarGroupContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from './ui/sidebar';
import Link from 'next/link';
import { INavInfo } from '@/app/static';

const NavMenu = ({ item }: { item: INavInfo }) => {
    const pathname = usePathname();

    return (
        <SidebarGroupContent>
            <SidebarMenu>

                {(item.items ?? []).map((item) => {
                    const isActive = pathname === item.url;
                    return (
                        <Link href={item.url} key={item.url}>
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton isActive={isActive}>
                                    {item.title}
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </Link>
                    )
                })}

            </SidebarMenu>
        </SidebarGroupContent>
    );
};

export default NavMenu;