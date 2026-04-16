import { SidebarGroup, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';

export function NavMain({ items = [] }: { items: NavItem[] }) {
    const page = usePage();

    function isItemActive(url: string) {
        if (page.url === url) return true;
        if (url !== '/' && page.url.startsWith(`${url}/`)) return true;
        return false;
    }

    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarMenu className="space-y-1">
                {items.map((item) => {
                    const isActive = isItemActive(item.url);

                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton
                                asChild
                                isActive={isActive}
                                tooltip={item.title}
                                className="h-11 rounded-2xl px-3 text-sidebar-foreground transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-foreground group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-12 group-data-[collapsible=icon]:justify-center [&[data-active=true]]:bg-[#313B49] [&[data-active=true]]:text-[#F5F1E8] [&[data-active=true]]:shadow-[0_10px_24px_rgba(27,42,78,0.12)] dark:[&[data-active=true]]:bg-[#D8C897] dark:[&[data-active=true]]:text-[#111318] dark:[&[data-active=true]]:shadow-none"
                            >
                                <Link
                                    href={item.url}
                                    prefetch
                                    className="flex w-full items-center gap-3 group-data-[collapsible=icon]:justify-center"
                                >
                                    {item.icon && <item.icon className="size-4 shrink-0" />}

                                    <span className="truncate text-sm font-medium group-data-[collapsible=icon]:hidden">
                                        {item.title}
                                    </span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}