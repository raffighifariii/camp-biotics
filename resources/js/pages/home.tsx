import { Head, Link } from '@inertiajs/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import PublicLayout from '@/layouts/public-layout';

const DARK_LOGO = '/images/brand/camp-biotics-logo-dark.png';

const primaryResearch = [
    {
        title: 'Advanced Material Processing',
        description:
            'Eksplorasi material fungsional, rekayasa proses, dan pendekatan eksperimental untuk mendukung pengembangan inovasi terapan.',
    },
    {
        title: 'Artificial Intelligence',
        description:
            'Pemanfaatan machine learning, analitik cerdas, dan sistem berbasis data untuk memperkuat penelitian modern.',
    },
    {
        title: 'Biophys-Informatics',
        description:
            'Pendekatan multidisiplin yang menghubungkan biofisika, komputasi, dan informatika dalam satu ekosistem ilmiah.',
    },
];

const supportingResearch = [
    'Computational Chemistry',
    'Bioinformatika',
    'Expert Advisory',
    'Teknologi Data Sains',
];

const objectives = [
    'Mengembangkan SDM unggul dalam komputasi, pemodelan, material maju, AI, dan biofisik-informatika.',
    'Memperkuat kompetensi peneliti melalui kolaborasi riset dan pengembangan teknologi berorientasi solusi.',
    'Meningkatkan kerja sama nasional dan internasional untuk mendorong inovasi yang berdampak.',
];

const journals = [
    {
        code: 'CATALYTIC',
        title: 'Journal of Catalyst and Bioinformatics',
        href: 'https://catalytic.ppj.unp.ac.id',
    },
    {
        code: 'JHICE',
        title: 'International Journal of High Information, Computerization, Engineering and Applied Science',
        href: 'https://jhice.ppj.unp.ac.id',
    },
];

function scrollToSection(id: string) {
    if (typeof window !== 'undefined' && window.location.hash) {
        window.history.replaceState(
            {},
            document.title,
            window.location.pathname + window.location.search,
        );
    }

    const element = document.getElementById(id);

    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    }
}

function Reveal({
    children,
    className = '',
    delay = 0,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
}) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(node);
                }
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -60px 0px',
            },
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`${className} transform-gpu transition-all duration-700 ease-out ${
                visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
        >
            {children}
        </div>
    );
}

export default function Home() {
    return (
        <>
            <Head title="CAMP-BIOTICS" />

            <PublicLayout>
                <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0f1115_0%,#171a20_56%,#232932_100%)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.14),transparent_20%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.04),transparent_24%)]" />

                    <div className="relative mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                        <div className="grid gap-10 xl:grid-cols-[1.02fr_0.98fr] xl:items-center">
                            <Reveal className="max-w-4xl">
                                <p className="inline-flex items-center rounded-full border border-[var(--brand-gold)]/20 bg-[var(--brand-gold)]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                                    LP2M Universitas Negeri Padang
                                </p>

                                <h1 className="mt-5 text-4xl font-black leading-[1.06] text-white xl:text-6xl">
                                    Riset Material Maju, Artificial Intelligence, dan
                                    Biophys-Informatics.
                                </h1>

                                <p className="mt-6 max-w-3xl text-base leading-8 text-white/72 xl:text-[17px]">
                                    CAMP-BIOTICS merupakan pusat riset lintas
                                    disiplin yang menghubungkan pengembangan
                                    material maju, kecerdasan artifisial, dan
                                    biofisik-informatika untuk mendorong inovasi
                                    yang relevan, kolaboratif, dan berkelanjutan.
                                </p>

                                <div className="mt-8 flex flex-wrap items-center gap-4">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            scrollToSection('about-camp-biotics')
                                        }
                                        className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-bold text-[#111111] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
                                    >
                                        Tentang CAMP-BIOTICS
                                    </button>

                                    <Link
                                        href="/news"
                                        className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/8"
                                    >
                                        Lihat News
                                    </Link>
                                </div>
                            </Reveal>

                            <Reveal delay={120}>
                                <div className="mx-auto max-w-[470px] rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.025))] p-6 shadow-2xl backdrop-blur-sm lg:p-7">
                                    <img
                                        src={DARK_LOGO}
                                        alt="CAMP-BIOTICS"
                                        className="w-full"
                                    />

                                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                        <div className="flex min-h-[148px] flex-col rounded-[22px] border border-white/8 bg-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-gold)]/20 hover:bg-white/8">
                                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                                                Interdisciplinary
                                            </p>
                                            <p className="mt-4 text-base leading-8 text-white/74">
                                                Material, AI, dan biophys-informatics
                                                dalam satu ekosistem riset.
                                            </p>
                                        </div>

                                        <div className="flex min-h-[148px] flex-col rounded-[22px] border border-white/8 bg-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-gold)]/20 hover:bg-white/8">
                                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                                                Research Platform
                                            </p>
                                            <p className="mt-4 text-base leading-8 text-white/74">
                                                Wadah kolaborasi ilmiah untuk inovasi
                                                yang bermanfaat bagi masyarakat.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </section>

                <section
                    id="about-camp-biotics"
                    className="scroll-mt-32 bg-[#fcfbf8]"
                >
                    <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                        <Reveal className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr] xl:items-start">
                            <div>
                                <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                                    About CAMP-BIOTICS
                                </p>
                                <h2 className="mt-4 text-3xl font-black leading-[1.08] text-[#171a20] xl:text-5xl">
                                    Pusat riset untuk menjawab tantangan inovasi di
                                    era teknologi yang terus bergerak.
                                </h2>
                            </div>

                            <div className="space-y-5 text-base leading-8 text-[#171a20]/72 xl:text-[17px]">
                                <p>
                                    Era Revolusi Industri 4.0 menuntut penguasaan
                                    teknologi di bidang material maju, kecerdasan
                                    buatan, dan biofisik-informatika sebagai
                                    penopang inovasi global. Indonesia memiliki
                                    potensi besar melalui sumber daya alamnya,
                                    tetapi pemanfaatannya masih memerlukan penguatan
                                    riset dan teknologi agar bernilai tambah.
                                </p>

                                <p>
                                    Di saat yang sama, AI mendorong kemajuan di
                                    berbagai sektor, sementara integrasi biofisika
                                    dan informatika membuka peluang besar dalam
                                    kesehatan, lingkungan, dan penyelesaian masalah
                                    kemanusiaan. CAMP-BIOTICS hadir untuk menjadi
                                    ruang kolaborasi lintas disiplin bagi lahirnya
                                    inovasi yang berkelanjutan.
                                </p>
                            </div>
                        </Reveal>

                        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {objectives.map((item, index) => (
                                <Reveal key={item} delay={index * 90}>
                                    <div className="flex min-h-[188px] flex-col rounded-[28px] border border-[#ddd5c6] bg-white p-7 shadow-[0_12px_32px_rgba(15,17,21,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(15,17,21,0.08)]">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand-gold)] text-sm font-black text-[#111111]">
                                            {String(index + 1).padStart(2, '0')}
                                        </div>

                                        <p className="mt-5 text-base leading-8 text-[#171a20]/74">
                                            {item}
                                        </p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="relative overflow-hidden bg-[linear-gradient(135deg,#101319_0%,#151922_56%,#20262e_100%)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.07),transparent_18%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.03),transparent_22%)]" />

                    <div className="relative mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                        <Reveal className="mb-8 max-w-5xl">
                            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                                Research Focus
                            </p>
                            <h2 className="mt-3 text-3xl font-black leading-[1.08] text-white xl:text-5xl">
                                Fokus riset utama CAMP-BIOTICS.
                            </h2>
                        </Reveal>

                        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
                            <Reveal>
                                <div>
                                    <p className="max-w-2xl text-base leading-8 text-white/70 xl:text-[17px]">
                                        Tiga bidang utama ini menjadi fondasi
                                        pengembangan penelitian CAMP-BIOTICS, dengan
                                        dukungan domain komputasi dan konsultasi
                                        ilmiah yang saling melengkapi.
                                    </p>

                                    <div className="mt-8 rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.025))] p-6 backdrop-blur-sm">
                                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                                            Supporting Domains
                                        </p>

                                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                            {supportingResearch.map((item, index) => (
                                                <Reveal
                                                    key={item}
                                                    delay={index * 60}
                                                >
                                                    <div className="rounded-[18px] border border-white/8 bg-white/5 px-4 py-3 text-sm font-medium text-white/78 transition duration-300 hover:border-[var(--brand-gold)]/20 hover:bg-white/8">
                                                        {item}
                                                    </div>
                                                </Reveal>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Reveal>

                            <div className="grid gap-6 xl:grid-cols-3">
                                {primaryResearch.map((item, index) => (
                                    <Reveal key={item.title} delay={index * 90}>
                                        <div className="flex h-full flex-col rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.025))] p-7 transition duration-300 hover:-translate-y-1 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))]">
                                            <div className="h-1.5 w-20 rounded-full bg-[var(--brand-gold)]" />

                                            <h3 className="mt-6 text-[28px] font-black leading-[1.14] text-white">
                                                {item.title}
                                            </h3>

                                            <p className="mt-4 text-base leading-8 text-white/70">
                                                {item.description}
                                            </p>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-[#fcfbf8]">
                    <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                        <Reveal className="mb-8 max-w-5xl">
                            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                                Journals & Scientific Access
                            </p>
                            <h2 className="mt-3 max-w-4xl text-3xl font-black leading-[1.08] text-[#171a20] xl:text-5xl">
                                Jalur publikasi ilmiah yang terhubung dengan
                                CAMP-BIOTICS.
                            </h2>
                        </Reveal>

                        <div className="grid gap-6 lg:grid-cols-2">
                            {journals.map((item, index) => (
                                <Reveal key={item.code} delay={index * 100}>
                                    <a
                                        href={item.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex min-h-[310px] h-full flex-col rounded-[30px] border border-[#ddd5c6] bg-white p-8 shadow-[0_12px_32px_rgba(15,17,21,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(15,17,21,0.08)]"
                                    >
                                        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                                            {item.code}
                                        </p>

                                        <h3 className="mt-5 text-[28px] font-black leading-[1.18] text-[#171a20]">
                                            {item.title}
                                        </h3>

                                        <p className="mt-auto pt-8 text-base leading-8 text-[#171a20]/72">
                                            Akses jurnal untuk melihat publikasi,
                                            pengembangan keilmuan, dan jejaring
                                            ilmiah yang terhubung dengan
                                            CAMP-BIOTICS.
                                        </p>
                                    </a>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0f1115_0%,#171a20_58%,#232932_100%)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.08),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.03),transparent_24%)]" />

                    <div className="relative mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                        <Reveal className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr] xl:items-center">
                            <div>
                                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                                    Explore More
                                </p>

                                <h2 className="mt-3 text-3xl font-black leading-[1.08] text-white xl:text-5xl">
                                    <span className="block whitespace-nowrap">
                                        Lanjutkan eksplorasi
                                    </span>
                                    <span className="block whitespace-nowrap">
                                        CAMP-BIOTICS.
                                    </span>
                                </h2>

                                <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">
                                    Setelah melihat gambaran umum pusat riset,
                                    pengunjung dapat melanjutkan ke halaman
                                    Research and Innovation atau melihat berita
                                    terbaru CAMP-BIOTICS.
                                </p>
                            </div>

                            <div className="flex flex-col gap-4 sm:flex-row xl:justify-end">
                                <Link
                                    href="/research-and-innovation"
                                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-bold text-[#111111] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
                                >
                                    Research and Innovation
                                </Link>

                                <Link
                                    href="/contact"
                                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/8"
                                >
                                    Contact
                                </Link>
                            </div>
                        </Reveal>
                    </div>
                </section>
            </PublicLayout>
        </>
    );
}