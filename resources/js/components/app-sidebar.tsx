import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { LayoutGrid, Newspaper } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        url: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'News',
        url: '/admin/news',
        icon: Newspaper,
    },
];

export function AppSidebar() {
    return (
        <Sidebar
            collapsible="icon"
            variant="inset"
            className="border-r border-sidebar-border bg-sidebar text-sidebar-foreground"
        >
            <SidebarHeader className="border-b border-sidebar-border bg-sidebar px-3 py-4 group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:py-4">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            tooltip="CAMP-BIOTICS"
                            className="h-auto min-h-[76px] rounded-3xl border border-sidebar-border bg-card px-3 py-3 shadow-[0_1px_3px_rgba(27,42,78,0.08)] transition hover:bg-accent group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-12 group-data-[collapsible=icon]:min-h-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:rounded-2xl group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:py-0 dark:shadow-none"
                        >
                            <Link
                                href="/dashboard"
                                prefetch
                                className="flex w-full items-center group-data-[collapsible=icon]:justify-center"
                            >
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="bg-sidebar px-3 py-4 group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:py-5">
                <div className="mb-3 px-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground group-data-[collapsible=icon]:hidden">
                    Navigation
                </div>

                <div className="mb-2 px-2 text-sm font-medium text-muted-foreground group-data-[collapsible=icon]:hidden">
                    Platform
                </div>

                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter className="border-t border-sidebar-border bg-sidebar px-3 py-3 group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:py-4">
                <div className="mb-3 overflow-hidden rounded-3xl border border-sidebar-border bg-[linear-gradient(135deg,#303744_0%,#3B4350_62%,#5E5447_100%)] px-4 py-4 text-[color:var(--color-brand-cream)] shadow-[0_12px_30px_rgba(27,42,78,0.14)] group-data-[collapsible=icon]:hidden dark:border-sidebar-border dark:bg-[linear-gradient(135deg,#171A20_0%,#23272F_62%,#403828_100%)] dark:shadow-none">
                    <div className="mb-3 h-[2px] w-14 rounded-full bg-[color:var(--color-brand-gold-strong)]" />

                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--color-brand-cream)]/75">
                        CAMP-BIOTICS
                    </p>

                    <p className="mt-1 text-sm font-semibold leading-6">
                        Content Management System
                    </p>

                    <p className="mt-2 text-xs leading-5 text-[color:var(--color-brand-cream)]/82">
                        Kelola berita dan konten website dengan identitas visual yang
                        lebih konsisten.
                    </p>
                </div>

                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}