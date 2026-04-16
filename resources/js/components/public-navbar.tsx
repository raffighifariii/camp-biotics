import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

type NavItem = {
    label: string;
    href?: string;
};

const LIGHT_LOGO = '/images/brand/camp-biotics-logo.png';

const navItems: NavItem[] = [
    { label: 'Home', href: '/' },
    { label: 'Research and Innovation', href: '/research-and-innovation' },
    { label: 'News', href: '/news' },
    { label: 'Contact', href: '/contact' },
    { label: 'Our Journal' },
];

function isCurrentPath(currentUrl: string, href: string) {
    const cleanUrl = currentUrl.split('?')[0];

    if (href === '/') return cleanUrl === '/';

    return cleanUrl.startsWith(href);
}

function DesktopNavItem({
    item,
    currentUrl,
}: {
    item: NavItem;
    currentUrl: string;
}) {
    if (!item.href) {
        return (
            <span className="inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold text-[#171a20]/72 transition hover:text-[#171a20]">
                {item.label}
            </span>
        );
    }

    const active = isCurrentPath(currentUrl, item.href);

    return (
        <Link
            href={item.href}
            className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${
                active
                    ? 'bg-[var(--brand-gold)] text-[var(--brand-navy-deep)] shadow-sm'
                    : 'text-[#171a20]/78 hover:bg-black/5 hover:text-[#171a20]'
            }`}
        >
            {item.label}
        </Link>
    );
}

function MobileNavItem({
    item,
    currentUrl,
    onNavigate,
}: {
    item: NavItem;
    currentUrl: string;
    onNavigate: () => void;
}) {
    if (!item.href) {
        return (
            <div className="rounded-2xl border border-black/8 bg-black/[0.03] px-4 py-3 text-sm font-semibold text-[#171a20]/72">
                {item.label}
            </div>
        );
    }

    const active = isCurrentPath(currentUrl, item.href);

    return (
        <Link
            href={item.href}
            onClick={onNavigate}
            className={`block rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                active
                    ? 'bg-[var(--brand-gold)] text-[var(--brand-navy-deep)]'
                    : 'border border-black/8 bg-black/[0.03] text-[#171a20]/78 hover:bg-black/[0.05]'
            }`}
        >
            {item.label}
        </Link>
    );
}

export default function PublicNavbar() {
    const { url } = usePage();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [isCompact, setIsCompact] = useState(false);

    useEffect(() => {
        if (mobileOpen) {
            setIsVisible(true);
            return;
        }

        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY <= 20) {
                setIsVisible(true);
                setIsCompact(false);
                lastScrollY = currentScrollY;
                return;
            }

            setIsCompact(currentScrollY > 24);

            if (currentScrollY > lastScrollY + 8) {
                setIsVisible(false);
            } else if (currentScrollY < lastScrollY - 8) {
                setIsVisible(true);
            }

            lastScrollY = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => window.removeEventListener('scroll', handleScroll);
    }, [mobileOpen]);

    return (
        <div
            className={`fixed inset-x-0 top-0 z-50 transform-gpu transition-all duration-300 ${
                isVisible ? 'translate-y-0 opacity-100' : '-translate-y-[120%] opacity-0'
            }`}
        >
            <header
                className={`border-b border-[#e4dccd] bg-[var(--brand-cream)] transition-all duration-300 ${
                    isCompact
                        ? 'shadow-[0_10px_28px_rgba(15,17,21,0.08)]'
                        : 'shadow-none'
                }`}
            >
                <div className="mx-auto max-w-[1420px] px-5 sm:px-6 lg:px-8">
                    <div
                        className={`flex items-center justify-between gap-6 transition-all duration-300 ${
                            isCompact ? 'min-h-[76px]' : 'min-h-[92px]'
                        }`}
                    >
                        <Link href="/" className="flex min-w-0 items-center gap-4">
                            <img
                                src={LIGHT_LOGO}
                                alt="CAMP-BIOTICS"
                                className={`w-auto shrink-0 transition-all duration-300 ${
                                    isCompact ? 'h-10 sm:h-11' : 'h-11 sm:h-13'
                                }`}
                            />

                            <div className="hidden min-[920px]:block">
                                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[var(--brand-gold)]">
                                    Research Center
                                </p>
                                <p className="mt-1 text-sm font-bold text-[#171a20]">
                                    CAMP-BIOTICS
                                </p>
                                <p className="text-xs text-[#171a20]/62">
                                    LP2M Universitas Negeri Padang
                                </p>
                            </div>
                        </Link>

                        <nav className="hidden lg:flex lg:items-center">
                            <div className="flex items-center gap-1 rounded-full border border-black/7 bg-white/55 px-2 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] xl:gap-2">
                                {navItems.map((item) => (
                                    <DesktopNavItem
                                        key={item.label}
                                        item={item}
                                        currentUrl={url}
                                    />
                                ))}
                            </div>
                        </nav>

                        <button
                            type="button"
                            onClick={() => setMobileOpen((prev) => !prev)}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-black/8 bg-white text-[#171a20] transition hover:bg-black/[0.03] lg:hidden"
                            aria-label="Toggle navigation"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d={
                                        mobileOpen
                                            ? 'M6 18L18 6M6 6l12 12'
                                            : 'M4 7h16M4 12h16M4 17h16'
                                    }
                                />
                            </svg>
                        </button>
                    </div>

                    {mobileOpen ? (
                        <div className="border-t border-black/6 py-4 lg:hidden">
                            <div className="mb-4 rounded-2xl border border-black/8 bg-white px-4 py-4">
                                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[var(--brand-gold)]">
                                    Research Center
                                </p>
                                <p className="mt-1 text-sm font-bold text-[#171a20]">
                                    CAMP-BIOTICS
                                </p>
                                <p className="text-xs text-[#171a20]/62">
                                    LP2M Universitas Negeri Padang
                                </p>
                            </div>

                            <nav className="flex flex-col gap-3">
                                {navItems.map((item) => (
                                    <MobileNavItem
                                        key={item.label}
                                        item={item}
                                        currentUrl={url}
                                        onNavigate={() => setMobileOpen(false)}
                                    />
                                ))}
                            </nav>
                        </div>
                    ) : null}
                </div>
            </header>
        </div>
    );
}