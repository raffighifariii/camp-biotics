import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '@/components/ui/sidebar';
import { UserInfo } from '@/components/user-info';
import { UserMenuContent } from '@/components/user-menu-content';
import { useIsMobile } from '@/hooks/use-mobile';
import { type SharedData } from '@/types';
import { usePage } from '@inertiajs/react';
import { ChevronsUpDown } from 'lucide-react';

export function NavUser() {
    const { auth } = usePage<SharedData>().props;
    const { state } = useSidebar();
    const isMobile = useIsMobile();

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton
                            size="lg"
                            tooltip="Account"
                            className="
                                group
                                h-14
                                w-full
                                rounded-2xl
                                border
                                border-sidebar-border
                                bg-card
                                px-3
                                text-sidebar-foreground
                                shadow-[0_1px_3px_rgba(27,42,78,0.08)]
                                transition-all
                                duration-200
                                hover:bg-accent
                                data-[state=open]:border-[color:var(--color-brand-gold)]/20
                                data-[state=open]:bg-accent
                                dark:shadow-none
                                group-data-[collapsible=icon]:mx-auto
                                group-data-[collapsible=icon]:h-14
                                group-data-[collapsible=icon]:w-14
                                group-data-[collapsible=icon]:justify-center
                                group-data-[collapsible=icon]:rounded-full
                                group-data-[collapsible=icon]:px-0
                            "
                        >
                            <div className="min-w-0 flex-1 group-data-[collapsible=icon]:flex-none">
                                <UserInfo user={auth.user} />
                            </div>

                            <ChevronsUpDown className="ml-2 size-4 shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                        className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-xl border border-border bg-popover text-popover-foreground shadow-lg"
                        align="end"
                        side={isMobile ? 'bottom' : state === 'collapsed' ? 'right' : 'bottom'}
                    >
                        <UserMenuContent user={auth.user} />
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}