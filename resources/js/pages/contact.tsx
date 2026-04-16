import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealProps = {
    children: ReactNode;
    delay?: number;
    className?: string;
};

function Reveal({ children, delay = 0, className = '' }: RevealProps) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.14 },
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={[
                'transition-all duration-700 ease-out will-change-transform',
                visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
                className,
            ].join(' ')}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}

const contactCards = [
    {
        label: 'Office',
        value: 'Jln. Prof. Dr. Hamka Air Tawar Padang, Indonesia 25131',
        href: null,
    },
    {
        label: 'Website',
        value: 'campbiotics.lp2m.unp.ac.id',
        href: 'https://campbiotics.lp2m.unp.ac.id',
    },
    {
        label: 'Phone',
        value: '+62-89693711428',
        href: 'tel:+6289693711428',
    },
];

const communicationItems = [
    {
        title: 'General Information',
        description:
            'Untuk pertanyaan umum mengenai CAMP-BIOTICS, identitas kelembagaan, dan arah pengembangan pusat riset.',
    },
    {
        title: 'Research Collaboration',
        description:
            'Untuk peluang kolaborasi riset, penguatan jejaring akademik, serta komunikasi dengan mitra ilmiah dan institusi terkait.',
    },
    {
        title: 'Scientific Communication',
        description:
            'Untuk kebutuhan publikasi, diseminasi hasil penelitian, dan komunikasi ilmiah agar temuan riset lebih mudah diakses.',
    },
];

export default function Contact() {
    return (
        <>
            <Head title="Contact" />

            <PublicLayout>
                <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0f1115_0%,#171a20_58%,#232932_100%)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.14),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.045),transparent_25%)]" />

                    <div className="relative mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                        <div className="grid gap-10 xl:grid-cols-[0.92fr_1.08fr] xl:items-start">
                            <Reveal>
                                <div className="max-w-4xl">
                                    <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                                        Contact
                                    </p>

                                    <h1 className="mt-4 text-4xl font-black leading-[1.06] text-white xl:text-6xl">
                                        Terhubung dengan CAMP-BIOTICS untuk informasi dan kolaborasi.
                                    </h1>

                                    <p className="mt-6 max-w-3xl text-base leading-8 text-white/72">
                                        CAMP-BIOTICS membuka ruang komunikasi untuk kebutuhan
                                        informasi umum, pengembangan kolaborasi riset, serta
                                        keterhubungan dengan jejaring ilmiah yang lebih luas.
                                    </p>

                                    <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                                        <Link
                                            href="/research-and-innovation"
                                            className="inline-flex items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-bold text-[var(--brand-navy-deep)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
                                        >
                                            Research and Innovation
                                        </Link>

                                        <Link
                                            href="/news"
                                            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/8"
                                        >
                                            Lihat News
                                        </Link>
                                    </div>
                                </div>
                            </Reveal>

                            <div className="grid gap-5 md:grid-cols-2">
                                {contactCards.map((item, index) => (
                                    <Reveal
                                        key={item.label}
                                        delay={index * 90}
                                        className={item.label === 'Office' ? 'md:col-span-2' : ''}
                                    >
                                        <div className="h-full rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))] p-7 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))]">
                                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                                                {item.label}
                                            </p>

                                            {item.href ? (
                                                <a
                                                    href={item.href}
                                                    target={item.href.startsWith('http') ? '_blank' : undefined}
                                                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                                                    className="mt-5 block break-words text-lg font-semibold leading-8 text-white transition hover:text-white/80"
                                                >
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <p className="mt-5 text-lg font-semibold leading-8 text-white">
                                                    {item.value}
                                                </p>
                                            )}
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-[#f3eee5]">
                    <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                        <Reveal>
                            <div className="mb-8 max-w-[860px]">
                                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                                    Communication Scope
                                </p>

                                <h2 className="mt-3 text-3xl font-black leading-[1.08] text-[#171a20] xl:text-5xl">
                                    Ruang komunikasi yang didukung oleh CAMP-BIOTICS.
                                </h2>
                            </div>
                        </Reveal>

                        <div className="grid gap-6 xl:grid-cols-3">
                            {communicationItems.map((item, index) => (
                                <Reveal key={item.title} delay={index * 90}>
                                    <div className="group flex h-full flex-col rounded-[30px] border border-[#ddd5c6] bg-white p-7 shadow-[0_12px_32px_rgba(15,17,21,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(15,17,21,0.08)]">
                                        <div className="h-1.5 w-20 rounded-full bg-[var(--brand-gold)]" />

                                        <h3 className="mt-6 text-[28px] font-black leading-[1.16] text-[#171a20]">
                                            {item.title}
                                        </h3>

                                        <p className="mt-5 text-base leading-8 text-[#171a20]/72">
                                            {item.description}
                                        </p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0f1115_0%,#171a20_58%,#232932_100%)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.04),transparent_26%)]" />

                    <div className="relative mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                        <Reveal>
                            <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-center">
                                <div>
                                    <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                                        Explore More
                                    </p>

                                    <h2 className="mt-3 text-3xl font-black leading-[1.08] text-white xl:text-5xl">
                                        <span className="whitespace-nowrap">Lanjutkan eksplorasi informasi</span>
                                        <br />
                                        <span className="whitespace-nowrap">CAMP-BIOTICS.</span>
                                    </h2>
                                    <p className="mt-5 max-w-2xl text-base leading-8 text-white/72">
                                        Setelah melihat informasi kontak, pengunjung dapat
                                        melanjutkan ke halaman Research and Innovation atau
                                        melihat berita terbaru CAMP-BIOTICS.
                                    </p>
                                </div>

                                <div className="flex flex-col gap-4 sm:flex-row xl:justify-end">
                                    <Link
                                        href="/research-and-innovation"
                                        className="inline-flex items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-bold text-[var(--brand-navy-deep)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
                                    >
                                        Research and Innovation
                                    </Link>

                                    <Link
                                        href="/news"
                                        className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/8"
                                    >
                                        Lihat News
                                    </Link>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>
            </PublicLayout>
        </>
    );
}