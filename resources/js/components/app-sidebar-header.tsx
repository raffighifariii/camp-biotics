import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { type BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
    return (
        <header className="sticky top-0 z-20 flex h-[72px] shrink-0 items-center justify-between border-b border-border/80 bg-background/90 px-4 backdrop-blur md:px-6">
            <div className="flex min-w-0 items-center gap-3">
                <div className="flex items-center justify-center rounded-2xl border border-border bg-card p-2 shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                    <SidebarTrigger className="size-4 text-foreground transition hover:text-[color:var(--color-brand-gold)] dark:hover:text-[color:var(--color-brand-gold-strong)]" />
                </div>

                <div className="min-w-0">
                    <Breadcrumbs breadcrumbs={breadcrumbs} />
                </div>
            </div>

            <div className="hidden items-center gap-2 md:flex">
                <div className="flex items-center gap-3 rounded-full border border-border bg-card px-3 py-1.5 shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                    <img
                        src="/images/brand/camp-biotics-seal-eng.png"
                        alt="CAMP-BIOTICS Seal"
                        className="size-6 rounded-full object-contain"
                    />

                    <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold tracking-[0.08em] text-[color:var(--color-brand-navy)] dark:text-[color:var(--color-brand-cream)]">
                            CAMP-BIOTICS Admin
                        </span>

                        <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-brand-gold)]" />
                    </div>
                </div>
            </div>
        </header>
    );
}