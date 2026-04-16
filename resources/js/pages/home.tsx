import { Head, Link } from '@inertiajs/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import PublicLayout from '@/layouts/public-layout';

const DARK_LOGO = '/images/brand/camp-biotics-logo-dark.PNG';

const primaryResearch = [
    {
        title: 'Advanced Material Processing',
        description:
            'Pengembangan material maju dan pendekatan rekayasa untuk mendukung inovasi terapan yang berkelanjutan.',
    },
    {
        title: 'Artificial Intelligence',
        description:
            'Pemanfaatan machine learning dan sistem cerdas untuk analisis, prediksi, dan pengambilan keputusan berbasis data.',
    },
    {
        title: 'Biophys-Informatics',
        description:
            'Integrasi biofisika, komputasi, dan informatika untuk menjawab tantangan riset yang kompleks dan multidisiplin.',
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
                <section className="relative overflow-hidden border-b border-white/8 bg-[linear-gradient(135deg,#0f1115_0%,#171a20_58%,#232932_100%)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.14),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.045),transparent_24%)]" />

                    <div className="relative mx-auto max-w-[1380px] px-5 py-8 sm:px-6 lg:px-8 lg:py-10">
                        <div className="grid items-center gap-8 xl:grid-cols-[1.04fr_0.96fr]">
                            <div className="max-w-4xl">
                                <p className="inline-flex items-center rounded-full border border-[var(--brand-gold)]/20 bg-[var(--brand-gold)]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                                    LP2M Universitas Negeri Padang
                                </p>

                                <h1 className="mt-5 text-4xl font-black leading-[1.06] text-white sm:text-5xl xl:text-6xl">
                                    Riset Material Maju, Artificial Intelligence,
                                    dan Biophys-Informatics.
                                </h1>

                                <p className="mt-5 max-w-2xl text-base leading-8 text-white/72 xl:text-lg">
                                    CAMP-BIOTICS merupakan pusat riset lintas
                                    disiplin yang menghubungkan pengembangan
                                    material maju, kecerdasan artifisial, dan
                                    biofisik-informatika untuk mendorong inovasi
                                    yang relevan, kolaboratif, dan berkelanjutan.
                                </p>

                                <div className="mt-7 flex flex-col gap-4 sm:flex-row">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            scrollToSection('about-camp-biotics')
                                        }
                                        className="inline-flex items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-bold text-[var(--brand-navy-deep)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
                                    >
                                        Tentang CAMP-BIOTICS
                                    </button>

                                    <Link
                                        href="/news"
                                        className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/8"
                                    >
                                        Lihat News
                                    </Link>
                                </div>
                            </div>

                            <div className="xl:pl-2">
                                <div className="mx-auto max-w-[470px] rounded-[30px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.025))] p-6 shadow-2xl backdrop-blur-sm lg:p-7">
                                    <img
                                        src={DARK_LOGO}
                                        alt="CAMP-BIOTICS"
                                        className="w-full"
                                    />

                                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                        <div className="flex min-h-[148px] flex-col rounded-[22px] border border-white/8 bg-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-gold)]/20">
                                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                                                Interdisciplinary
                                            </p>
                                            <p className="mt-4 text-base leading-8 text-white/74">
                                                Material, AI, dan biophys-informatics
                                                dalam satu ekosistem riset.
                                            </p>
                                        </div>

                                        <div className="flex min-h-[148px] flex-col rounded-[22px] border border-white/8 bg-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-gold)]/20">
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
                            </div>
                        </div>
                    </div>
                </section>

                <section
                    id="about-camp-biotics"
                    className="scroll-mt-32 border-b border-[#ddd5c6] bg-[var(--brand-cream)]"
                >
                    <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-18">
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

                            <div className="space-y-5 text-[17px] leading-8 text-[#171a20]/74">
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
                                    <div className="flex min-h-[168px] flex-col rounded-[26px] border border-[#ddd5c6] bg-white px-7 py-6 shadow-[0_10px_30px_rgba(15,17,21,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,17,21,0.08)]">
                                        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand-gold)] text-sm font-black text-[var(--brand-navy-deep)]">
                                            {String(index + 1).padStart(2, '0')}
                                        </div>
                                        <p className="text-base leading-8 text-[#171a20]/76">
                                            {item}
                                        </p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="border-b border-white/8 bg-[var(--brand-navy-deep)]">
                    <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-18">
                        <Reveal className="grid gap-9 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
                            <div>
                                <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                                    Research Focus
                                </p>
                                <h2 className="mt-4 text-3xl font-black leading-[1.08] text-white xl:text-5xl">
                                    Fokus riset utama CAMP-BIOTICS.
                                </h2>
                                <p className="mt-5 max-w-xl text-base leading-8 text-white/68">
                                    Halaman utama cukup menampilkan fokus riset
                                    utama secara ringkas. Detail yang lebih lengkap
                                    nantinya bisa masuk ke halaman Research and
                                    Innovation.
                                </p>

                                <div className="mt-8 rounded-[26px] border border-white/8 bg-white/4 p-5">
                                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                                        Supporting Domains
                                    </p>

                                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                        {supportingResearch.map((item, index) => (
                                            <Reveal
                                                key={item}
                                                delay={index * 60}
                                                className="h-full"
                                            >
                                                <div className="flex h-full items-center rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm font-medium text-white/78 transition duration-300 hover:border-[var(--brand-gold)]/20 hover:bg-white/8">
                                                    {item}
                                                </div>
                                            </Reveal>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                                {primaryResearch.map((item, index) => (
                                    <Reveal key={item.title} delay={index * 100}>
                                        <div className="flex min-h-[320px] flex-col rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--brand-gold)]/20 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))]">
                                            <div className="mb-5 h-1.5 w-16 rounded-full bg-[var(--brand-gold)]" />
                                            <h3 className="min-h-[88px] text-[22px] font-black leading-[1.25] text-white">
                                                {item.title}
                                            </h3>
                                            <p className="mt-4 text-base leading-8 text-white/68">
                                                {item.description}
                                            </p>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </section>

                <section className="border-b border-[#ddd5c6] bg-white">
                    <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-18">
                        <Reveal className="grid gap-9 xl:grid-cols-[0.88fr_1.12fr] xl:items-start">
                            <div>
                                <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                                    Publications & Journals
                                </p>
                                <h2 className="mt-4 text-3xl font-black leading-[1.08] text-[#171a20] xl:text-5xl">
                                    Jalur publikasi ilmiah dalam ekosistem
                                    CAMP-BIOTICS.
                                </h2>
                                <p className="mt-5 max-w-xl text-base leading-8 text-[#171a20]/72">
                                    Home tidak perlu memuat terlalu banyak detail.
                                    Cukup tampilkan jalur publikasi utama agar
                                    pengunjung langsung memahami arah dan output
                                    ilmiah dari pusat riset ini.
                                </p>

                                <div className="mt-7">
                                    <Link
                                        href="/news"
                                        className="inline-flex items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-bold text-[var(--brand-navy-deep)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
                                    >
                                        Buka Halaman News
                                    </Link>
                                </div>
                            </div>

                            <div className="grid gap-5 lg:grid-cols-2">
                                {journals.map((item, index) => (
                                    <Reveal key={item.code} delay={index * 100}>
                                        <a
                                            href={item.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex h-full min-h-[320px] flex-col rounded-[30px] border border-[#ddd5c6] bg-[var(--brand-cream)] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(15,17,21,0.08)]"
                                        >
                                            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                                                {item.code}
                                            </p>

                                            <h3 className="mt-5 text-[22px] font-black leading-[1.28] text-[#171a20]">
                                                {item.title}
                                            </h3>

                                            <p className="mt-auto pt-6 text-base leading-8 text-[#171a20]/72">
                                                Akses jurnal untuk melihat publikasi dan
                                                pengembangan keilmuan yang terhubung
                                                dengan CAMP-BIOTICS.
                                            </p>
                                        </a>
                                    </Reveal>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </section>

                <section className="bg-[var(--brand-cream)]">
                    <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-6 lg:px-8 lg:py-18">
                        <Reveal>
                            <div className="rounded-[34px] border border-[#ddd5c6] bg-white p-8 shadow-[0_12px_32px_rgba(15,17,21,0.05)] lg:p-10">
                                <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
                                    <div>
                                        <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                                            Contact & Collaboration
                                        </p>
                                        <h2 className="mt-4 text-3xl font-black leading-[1.08] text-[#171a20] xl:text-4xl">
                                            Ruang kolaborasi untuk riset dan komunikasi
                                            ilmiah.
                                        </h2>
                                        <p className="mt-5 max-w-xl text-base leading-8 text-[#171a20]/72">
                                            CAMP-BIOTICS terbuka untuk penguatan jejaring
                                            riset, komunikasi ilmiah, dan pengembangan
                                            inovasi yang bermanfaat bagi masyarakat.
                                        </p>
                                    </div>

                                    <div className="grid gap-5 md:grid-cols-3">
                                        <Reveal delay={0}>
                                            <div className="flex h-full min-h-[178px] flex-col rounded-[24px] border border-[#ece5d6] bg-[var(--brand-cream)] p-6 transition duration-300 hover:-translate-y-1">
                                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                                                    Office
                                                </p>
                                                <p className="mt-4 text-base leading-8 text-[#171a20]/78">
                                                    Jln. Prof. Dr. Hamka Air Tawar Padang,
                                                    Indonesia 25131
                                                </p>
                                            </div>
                                        </Reveal>

                                        <Reveal delay={80}>
                                            <div className="flex h-full min-h-[178px] flex-col rounded-[24px] border border-[#ece5d6] bg-[var(--brand-cream)] p-6 transition duration-300 hover:-translate-y-1">
                                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                                                    Website
                                                </p>
                                                <p className="mt-4 text-base leading-8 text-[#171a20]/78 break-words">
                                                    campbiotics.lp2m.unp.ac.id
                                                </p>
                                            </div>
                                        </Reveal>

                                        <Reveal delay={160}>
                                            <div className="flex h-full min-h-[178px] flex-col rounded-[24px] border border-[#ece5d6] bg-[var(--brand-cream)] p-6 transition duration-300 hover:-translate-y-1">
                                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                                                    Phone
                                                </p>
                                                <p className="mt-4 text-base leading-8 text-[#171a20]/78">
                                                    +62-89693711428
                                                </p>
                                            </div>
                                        </Reveal>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </section>
            </PublicLayout>
        </>
    );
}