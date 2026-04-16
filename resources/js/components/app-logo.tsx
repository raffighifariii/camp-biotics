import AppLogoIcon from './app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-white p-1.5 shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:bg-[color:var(--color-brand-navy-deep)] dark:shadow-none">
                <AppLogoIcon className="size-9 object-contain" />
            </div>

            <div className="ml-3 flex min-w-0 flex-1 flex-col justify-center leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate text-sm font-bold tracking-[0.02em] text-[color:var(--color-brand-navy)] dark:text-[color:var(--color-brand-cream)]">
                    CAMP-BIOTICS
                </span>

                <span className="mt-1 truncate text-xs font-medium text-muted-foreground">
                    Admin Panel
                </span>
            </div>
        </>
    );
}