import type { ReactNode } from 'react';
import PublicFooter from '@/components/public-footer';
import PublicNavbar from '@/components/public-navbar';

export default function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="dark min-h-screen bg-[var(--background)] text-[var(--foreground)]">
            <div className="flex min-h-screen flex-col">
                <PublicNavbar />
                <main className="relative -mt-px flex-1 pt-[92px]">
                    {children}
                </main>
                <PublicFooter />
            </div>
        </div>
    );
}