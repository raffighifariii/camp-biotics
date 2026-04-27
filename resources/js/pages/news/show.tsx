import { Head, Link } from '@inertiajs/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import PublicLayout from '@/layouts/public-layout';

type NewsDetail = {
    id: number;
    title: string;
    slug: string;
    category: string;
    thumbnail: string | null;
    excerpt: string | null;
    content: string;
    author_name: string;
    published_at: string | null;
};

function formatDate(date: string | null) {
    if (!date) return '-';

    return new Date(date).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

function getCategoryLabel(category: string) {
    return category || 'News';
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

function CategoryBadge({
    label,
    dark = false,
}: {
    label: string;
    dark?: boolean;
}) {
    return (
        <span
            className={`inline-flex min-h-11 items-center justify-center rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-[0.14em] leading-none ${
                dark
                    ? 'border border-white/10 bg-white/5 text-[var(--brand-gold)]'
                    : 'border border-[#d8cfbf] bg-white text-[var(--brand-gold)]'
            }`}
        >
            {label}
        </span>
    );
}

export default function NewsShow({ news }: { news: NewsDetail }) {
    return (
        <>
            <Head title={news.title} />

            <PublicLayout>
                <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0f1115_0%,#171a20_58%,#232932_100%)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.04),transparent_24%)]" />

                    <div className="relative mx-auto max-w-[1380px] px-5 py-12 sm:px-6 lg:px-8 lg:py-14">
                        <div className="grid gap-10 xl:grid-cols-[1.02fr_0.98fr] xl:items-center">
                            <Reveal className="max-w-4xl">
                                <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                                    CAMP-BIOTICS News
                                </p>

                                <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-white/68">
                                    <CategoryBadge
                                        label={getCategoryLabel(news.category)}
                                        dark
                                    />
                                    <span>{formatDate(news.published_at)}</span>
                                    <span>•</span>
                                    <span>{news.author_name}</span>
                                </div>

                                <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.08] text-white xl:text-6xl">
                                    {news.title}
                                </h1>

                                <p className="mt-6 max-w-3xl text-base leading-8 text-white/72">
                                    {news.excerpt || 'Belum ada ringkasan berita.'}
                                </p>

                                <div className="mt-8 flex flex-wrap items-center gap-4">
                                    <Link
                                        href={route('news.index')}
                                        className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-bold text-[var(--brand-navy-deep)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
                                    >
                                        Kembali ke News
                                    </Link>
                                </div>
                            </Reveal>

                            <Reveal delay={120}>
                                <div className="overflow-hidden rounded-[34px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))] shadow-2xl">
                                    {news.thumbnail ? (
                                        <img
                                            src={news.thumbnail}
                                            alt={news.title}
                                            className="h-[430px] w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-[430px] items-center justify-center bg-white/5 text-white/50">
                                            No Image
                                        </div>
                                    )}
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </section>

                <section className="bg-[#fcfbf8]">
                    <div className="mx-auto max-w-[1380px] px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
                        <Reveal className="mx-auto max-w-4xl">
                            <div className="mb-8 flex flex-wrap items-center gap-3">
                                <Link
                                    href={route('news.index')}
                                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8cfbf] bg-white px-5 py-2 text-sm font-semibold text-[#171a20]/78 transition duration-300 hover:border-[var(--brand-gold)] hover:text-[var(--brand-gold)]"
                                >
                                    ← Kembali ke daftar berita
                                </Link>

                                <CategoryBadge label={getCategoryLabel(news.category)} />
                            </div>

                            <article className="overflow-hidden rounded-[32px] border border-[#ddd5c6] bg-white shadow-[0_12px_32px_rgba(15,17,21,0.04)]">
                                <div className="border-b border-[#e5ddcf] px-6 py-6 sm:px-8">
                                    <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                                        Detail Artikel
                                    </p>
                                    <h2 className="mt-3 text-3xl font-black leading-tight text-[#171a20] sm:text-4xl">
                                        {news.title}
                                    </h2>
                                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#171a20]/60">
                                        <span>{formatDate(news.published_at)}</span>
                                        <span>•</span>
                                        <span>{news.author_name}</span>
                                        <span>•</span>
                                        <span>{getCategoryLabel(news.category)}</span>
                                    </div>
                                </div>

                                <div className="px-6 py-8 sm:px-8">
                                    {news.excerpt && (
                                        <div className="mb-8 rounded-2xl border border-[#e5ddcf] bg-[var(--brand-cream)] px-5 py-4">
                                            <p className="text-base leading-8 text-[#171a20]/75">
                                                {news.excerpt}
                                            </p>
                                        </div>
                                    )}

                                    <div className="prose prose-neutral max-w-none text-[#171a20] prose-headings:text-[#171a20] prose-p:leading-8">
                                        <div className="whitespace-pre-line text-base leading-8 text-[#171a20]/82">
                                            {news.content}
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </Reveal>
                    </div>
                </section>
            </PublicLayout>
        </>
    );
}