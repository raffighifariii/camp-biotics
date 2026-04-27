import { Head, Link } from '@inertiajs/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import PublicLayout from '@/layouts/public-layout';

const researchPillars = [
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

const innovationApproach = [
    {
        number: '01',
        title: 'Interdisciplinary Research',
        description:
            'Material maju, AI, dan biofisik-informatika dipadukan dalam arah riset yang saling menguatkan dan berorientasi solusi.',
    },
    {
        number: '02',
        title: 'Applied Innovation',
        description:
            'Penelitian diarahkan tidak hanya pada publikasi ilmiah, tetapi juga pada pengembangan inovasi yang relevan dan dapat diterapkan.',
    },
    {
        number: '03',
        title: 'Scientific Dissemination',
        description:
            'Hasil riset didorong untuk hadir dalam bentuk publikasi, komunikasi ilmiah, dan kontribusi nyata bagi pengembangan keilmuan.',
    },
];

const ecosystemItems = [
    {
        label: 'Area 01',
        title: 'Kolaborasi peneliti, dosen, dan mahasiswa',
        description:
            'Ekosistem kerja ilmiah dibangun untuk memperkuat kolaborasi lintas peran dalam satu arah pengembangan riset.',
    },
    {
        label: 'Area 02',
        title: 'Penguatan riset berbasis komputasi dan data',
        description:
            'Pendekatan komputasional, data-driven research, dan integrasi lintas metode menjadi bagian penting dari penguatan riset.',
    },
    {
        label: 'Area 03',
        title: 'Jejaring nasional dan internasional',
        description:
            'Keterhubungan dengan jejaring akademik dan mitra strategis memperluas relevansi, kualitas, dan dampak penelitian.',
    },
    {
        label: 'Area 04',
        title: 'Publikasi, komunikasi ilmiah, dan hilirisasi',
        description:
            'Riset diarahkan untuk menghasilkan publikasi, komunikasi ilmiah yang kuat, serta peluang pengembangan inovasi terapan.',
    },
];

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

export default function ResearchAndInnovation() {
    return (
        <>
            <Head title="Research and Innovation" />

            <PublicLayout>
                <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0f1115_0%,#171a20_56%,#232932_100%)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.14),transparent_20%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.04),transparent_24%)]" />

                    <div className="relative mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                        <div className="grid gap-10 xl:grid-cols-[1.02fr_0.98fr] xl:items-start">
                            <Reveal className="max-w-4xl">
                                <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                                    Research and Innovation
                                </p>

                                <h1 className="mt-4 text-4xl font-black leading-[1.06] text-white xl:text-6xl">
                                    Arah riset dan inovasi CAMP-BIOTICS dalam satu ekosistem ilmiah.
                                </h1>

                                <p className="mt-6 max-w-3xl text-base leading-8 text-white/72 xl:text-[17px]">
                                    Fokus penelitian CAMP-BIOTICS dibangun untuk memperkuat
                                    material maju, artificial intelligence, dan
                                    biophys-informatics dalam ekosistem riset yang kolaboratif,
                                    terarah, dan relevan secara terapan.
                                </p>

                                <div className="mt-8 flex flex-wrap items-center gap-4">
                                    <Link
                                        href="/news"
                                        className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-bold text-[var(--brand-navy-deep)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
                                    >
                                        Lihat News
                                    </Link>
                                </div>
                            </Reveal>

                            <Reveal delay={120} className="grid gap-5 sm:grid-cols-2">
                                <div className="rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))] p-6 backdrop-blur-sm">
                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                                        Core Focus
                                    </p>
                                    <p className="mt-4 text-[19px] font-semibold leading-9 text-white">
                                        Material science, AI, dan biophys-informatics sebagai
                                        pilar utama pengembangan riset.
                                    </p>
                                </div>

                                <div className="rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))] p-6 backdrop-blur-sm">
                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                                        Research Direction
                                    </p>
                                    <p className="mt-4 text-[19px] font-semibold leading-9 text-white">
                                        Riset yang terhubung dengan publikasi, inovasi, dan
                                        kolaborasi.
                                    </p>
                                </div>

                                <div className="rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))] p-6 backdrop-blur-sm sm:col-span-2">
                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                                        Research Environment
                                    </p>
                                    <p className="mt-4 text-[18px] font-medium leading-9 text-white/88">
                                        CAMP-BIOTICS dirancang sebagai ruang riset yang mendorong
                                        integrasi keilmuan, penguatan kapasitas peneliti, dan
                                        pengembangan inovasi berbasis kebutuhan nyata.
                                    </p>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </section>

                <section className="bg-[#fcfbf8]">
                    <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                        <Reveal className="mb-8 max-w-5xl">
                            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                                Research Pillars
                            </p>
                            <h2 className="mt-3 max-w-4xl text-3xl font-black leading-[1.08] text-[#171a20] xl:text-5xl">
                                Bidang utama yang membentuk arah riset CAMP-BIOTICS.
                            </h2>
                        </Reveal>

                        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                            {researchPillars.map((item, index) => (
                                <Reveal key={item.title} delay={index * 90}>
                                    <div className="flex h-full flex-col rounded-[30px] border border-[#ddd5c6] bg-white p-7 shadow-[0_12px_32px_rgba(15,17,21,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(15,17,21,0.08)]">
                                        <div className="h-1.5 w-20 rounded-full bg-[var(--brand-gold)]" />

                                        <h3 className="mt-6 text-[28px] font-black leading-[1.14] text-[#171a20]">
                                            {item.title}
                                        </h3>

                                        <p className="mt-4 text-base leading-8 text-[#171a20]/72">
                                            {item.description}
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
                                Research Process
                            </p>
                            <h2 className="mt-3 text-3xl font-black leading-[1.1] text-white xl:text-5xl">
                                Bagaimana riset dijalankan dan diperkuat.
                            </h2>
                        </Reveal>

                        <div className="grid gap-6 xl:grid-cols-3">
                            {innovationApproach.map((item, index) => (
                                <Reveal key={item.number} delay={index * 90}>
                                    <div className="flex h-full flex-col rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.025))] p-7 transition duration-300 hover:-translate-y-1 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))]">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand-gold)] text-sm font-black text-[var(--brand-navy-deep)]">
                                            {item.number}
                                        </div>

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
                </section>

                <section className="bg-[#fcfbf8]">
                    <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                        <Reveal className="mb-8 max-w-5xl">
                            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                                Collaboration Ecosystem
                            </p>
                            <h2 className="mt-3 max-w-5xl text-3xl font-black leading-[1.08] text-[#171a20] xl:text-5xl">
                                Lingkungan kerja ilmiah yang menopang arah riset.
                            </h2>
                        </Reveal>

                        <div className="grid gap-5 md:grid-cols-2">
                            {ecosystemItems.map((item, index) => (
                                <Reveal key={item.label} delay={index * 80}>
                                    <div className="flex h-full flex-col rounded-[28px] border border-[#ddd5c6] bg-white p-6 shadow-[0_12px_28px_rgba(15,17,21,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(15,17,21,0.07)]">
                                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-gold)]">
                                            {item.label}
                                        </p>

                                        <h3 className="mt-5 text-[20px] font-bold leading-8 text-[#171a20]">
                                            {item.title}
                                        </h3>

                                        <p className="mt-4 text-base leading-8 text-[#171a20]/72">
                                            {item.description}
                                        </p>
                                    </div>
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
                                        <span className="whitespace-nowrap">Lanjutkan eksplorasi informasi</span>
                                        <br />
                                        <span className="whitespace-nowrap">CAMP-BIOTICS.</span>
                                    </h2>
                                <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">
                                    Setelah memahami arah riset dan inovasi, pengunjung dapat
                                    melanjutkan ke berita terbaru untuk melihat implementasi dan
                                    perkembangan terbaru CAMP-BIOTICS.
                                </p>
                            </div>

                            <div className="flex flex-col gap-4 sm:flex-row xl:justify-end">
                                <Link
                                    href="/news"
                                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-bold text-[var(--brand-navy-deep)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
                                >
                                    Buka Halaman News
                                </Link>
                            </div>
                        </Reveal>
                    </div>
                </section>
            </PublicLayout>
        </>
    );
}