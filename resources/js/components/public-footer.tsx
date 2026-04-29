import { Link } from '@inertiajs/react';

const DARK_LOGO = '/images/brand/camp-biotics-logo-dark.png';

const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Research and Innovation', href: '/research-and-innovation' },
    { label: 'News', href: '/news' },
    { label: 'Contact', href: '/contact' },
    { label: 'Our Journal' },
];

const journals = [
    {
        label: 'Journal of Catalyst and Bioinformatics (CATALYTIC)',
        href: 'https://catalytic.ppj.unp.ac.id',
    },
    {
        label: 'International Journal of High Information, Computerization, Engineering and Applied Science (JHICE)',
        href: 'https://jhice.ppj.unp.ac.id',
    },
];

export default function PublicFooter() {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-white/8 bg-[var(--brand-navy-deep)] text-white">
            <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                <div className="grid gap-10 xl:grid-cols-[1.15fr_0.7fr_0.95fr_0.9fr]">
                    <div>
                        <img
                            src={DARK_LOGO}
                            alt="CAMP-BIOTICS"
                            className="h-16 w-auto"
                        />

                        <p className="mt-6 max-w-xl text-sm leading-8 text-white/72">
                            CAMP-BIOTICS merupakan pusat riset yang berfokus pada
                            material maju, artificial intelligence, dan
                            biophys-informatics dalam ekosistem ilmiah yang modern,
                            kolaboratif, dan terstruktur.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                            Explore
                        </h3>

                        <div className="space-y-3">
                            {quickLinks.map((item) =>
                                item.href ? (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        className="block text-sm text-white/74 transition hover:text-white"
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    <span
                                        key={item.label}
                                        className="block cursor-default text-sm text-white/56"
                                    >
                                        {item.label}
                                    </span>
                                ),
                            )}
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                            Journals
                        </h3>

                        <div className="space-y-4">
                            {journals.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="block text-sm leading-7 text-white/72 transition hover:text-white"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                            Contact
                        </h3>

                        <div className="space-y-3 text-sm leading-7 text-white/72">
                            <p>Jln. Prof. Dr. Hamka Air Tawar Padang, Indonesia 25131</p>
                            <a
                                href="https://campbiotics.lp2m.unp.ac.id"
                                target="_blank"
                                rel="noreferrer"
                                className="block transition hover:text-white"
                            >
                                campbiotics.lp2m.unp.ac.id
                            </a>
                            <a
                                href="tel:+6289693711428"
                                className="block transition hover:text-white"
                            >
                                +62-89693711428
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-10 border-t border-white/8 pt-6 text-sm text-white/52">
                    © {year} CAMP-BIOTICS. All rights reserved.
                </div>
            </div>
        </footer>
    );
}