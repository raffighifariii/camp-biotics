import { Head, Link, router } from '@inertiajs/react';
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import PublicLayout from '@/layouts/public-layout';

type NewsItem = {
    id: number;
    title: string;
    slug: string;
    category: string;
    thumbnail: string | null;
    excerpt: string | null;
    author_name: string;
    published_at: string | null;
};

type Filters = {
    search: string;
    category: string;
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

function buildFilterPayload(filters: Filters) {
    return Object.fromEntries(
        Object.entries(filters).filter(([, value]) => value.trim() !== ''),
    );
}

function getFilterChipClass(active: boolean) {
    return active
        ? 'inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--brand-gold)] bg-[var(--brand-gold)] px-5 py-2 text-sm font-bold text-[var(--brand-navy-deep)] transition duration-300'
        : 'inline-flex min-h-11 items-center justify-center rounded-full border border-[#d8cfbf] bg-white px-5 py-2 text-sm font-semibold text-[#171a20]/78 transition duration-300 hover:border-[var(--brand-gold)] hover:text-[var(--brand-gold)]';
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

export default function NewsIndex({
    news,
    filters,
    categories,
}: {
    news: NewsItem[];
    filters: Partial<Filters>;
    categories: string[];
}) {
    const featuredNews = news[0] ?? null;
    const remainingNews = news.slice(1);
    const listNews = featuredNews ? remainingNews : news;

    const hasActiveFilters = Boolean(
        (filters.search ?? '').trim() || (filters.category ?? '').trim(),
    );

    const [searchValue, setSearchValue] = useState(filters.search ?? '');
    const [selectedCategory, setSelectedCategory] = useState(filters.category ?? '');

    function applyFilters(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        router.get(
            route('news.index'),
            buildFilterPayload({
                search: searchValue,
                category: selectedCategory,
            }),
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    }

    function resetFilters() {
        setSearchValue('');
        setSelectedCategory('');

        router.get(route('news.index'), {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }

    function applyCategory(category: string) {
        setSelectedCategory(category);

        router.get(
            route('news.index'),
            buildFilterPayload({
                search: searchValue,
                category,
            }),
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    }

    return (
        <>
            <Head title="News" />

            <PublicLayout>
                {featuredNews ? (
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
                                            label={getCategoryLabel(featuredNews.category)}
                                            dark
                                        />
                                        <span>{formatDate(featuredNews.published_at)}</span>
                                        <span>•</span>
                                        <span>{featuredNews.author_name}</span>
                                    </div>

                                    <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.08] text-white xl:text-6xl">
                                        {featuredNews.title}
                                    </h1>

                                    <p className="mt-6 max-w-3xl text-base leading-8 text-white/72">
                                        {featuredNews.excerpt || 'Belum ada ringkasan berita.'}
                                    </p>

                                    <div className="mt-8 flex flex-wrap items-center gap-4">
                                        <Link
                                            href={route('news.show', featuredNews.slug)}
                                            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-bold text-[var(--brand-navy-deep)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
                                        >
                                            Baca selengkapnya
                                        </Link>

                                        <div className="inline-flex min-h-12 items-center rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/72">
                                            {hasActiveFilters
                                                ? `Ditemukan ${news.length} berita`
                                                : `Total ${news.length} berita`}
                                        </div>
                                    </div>
                                </Reveal>

                                <Reveal delay={120}>
                                    <Link
                                        href={route('news.show', featuredNews.slug)}
                                        className="group block overflow-hidden rounded-[34px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025))] shadow-2xl transition duration-300 hover:-translate-y-1"
                                    >
                                        {featuredNews.thumbnail ? (
                                            <img
                                                src={featuredNews.thumbnail}
                                                alt={featuredNews.title}
                                                className="h-[430px] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                                            />
                                        ) : (
                                            <div className="flex h-[430px] items-center justify-center bg-white/5 text-white/50">
                                                No Image
                                            </div>
                                        )}
                                    </Link>
                                </Reveal>
                            </div>
                        </div>
                    </section>
                ) : (
                    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0f1115_0%,#171a20_58%,#232932_100%)]">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.04),transparent_24%)]" />

                        <div className="relative mx-auto max-w-[1380px] px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
                            <Reveal className="max-w-4xl">
                                <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--brand-gold)]">
                                    CAMP-BIOTICS News
                                </p>

                                <h1 className="mt-4 text-4xl font-black leading-[1.06] text-white xl:text-6xl">
                                    {hasActiveFilters
                                        ? 'Tidak ada berita yang cocok dengan pencarianmu.'
                                        : 'Berita terbaru pusat riset akan tampil di sini.'}
                                </h1>

                                <p className="mt-6 max-w-3xl text-base leading-8 text-white/72">
                                    {hasActiveFilters
                                        ? 'Coba gunakan kata kunci lain atau ubah kategori filter untuk menemukan berita yang relevan.'
                                        : 'Saat ini belum ada berita yang dipublikasikan. Setelah konten tersedia dari panel admin, halaman ini akan otomatis menampilkan berita terbaru dan daftar pembaruan lainnya.'}
                                </p>
                            </Reveal>
                        </div>
                    </section>
                )}

                <section className="bg-[#fcfbf8]">
                        <div className="mx-auto max-w-[1380px] px-5 py-8 sm:px-6 lg:px-8">
                            <div className="flex flex-col gap-5">
                                <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
                                    <div>
                                        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                                            Search & Filter
                                        </p>
                                        <h2 className="mt-2 text-3xl font-black text-[#171a20]">
                                            Temukan berita lebih cepat
                                        </h2>
                                    </div>

                                    <div className="text-sm font-semibold text-[#171a20]/60">
                                        {hasActiveFilters
                                            ? `Ditemukan ${news.length} berita`
                                            : `Total ${news.length} berita`}
                                    </div>
                                </div>

                                <form
                                    onSubmit={applyFilters}
                                    className="flex flex-col gap-3 lg:flex-row lg:items-center"
                                >
                                    <div className="flex-1">
                                        <input
                                            type="text"
                                            value={searchValue}
                                            onChange={(e) => setSearchValue(e.target.value)}
                                            placeholder="Cari judul, ringkasan, atau penulis..."
                                            className="w-full rounded-full border border-[#ddd5c6] bg-white px-5 py-3 text-sm text-[#171a20] outline-none transition placeholder:text-[#171a20]/45 focus:border-[var(--brand-gold)] focus:ring-4 focus:ring-[rgba(212,175,55,0.12)]"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--brand-navy)] px-5 text-sm font-bold text-white transition duration-300 hover:bg-[var(--brand-navy-soft)]"
                                    >
                                        Cari
                                    </button>

                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                        className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#ddd5c6] bg-white px-5 text-sm font-semibold text-[#171a20] transition duration-300 hover:border-[var(--brand-gold)] hover:text-[var(--brand-gold)]"
                                    >
                                        Reset
                                    </button>
                                </form>

                                <div className="flex flex-wrap gap-3">
                                    <button
                                        type="button"
                                        onClick={() => applyCategory('')}
                                        className={getFilterChipClass(selectedCategory === '')}
                                    >
                                        Semua
                                    </button>

                                    {categories.map((category) => (
                                        <button
                                            key={category}
                                            type="button"
                                            onClick={() => applyCategory(category)}
                                            className={getFilterChipClass(selectedCategory === category)}
                                        >
                                            {category}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                {news.length === 0 ? (
                    <section className="bg-[#fcfbf8]">
                        <div className="mx-auto max-w-[1380px] px-5 pb-16 sm:px-6 lg:px-8">
                            <div className="rounded-[30px] border border-[#ddd5c6] bg-[var(--brand-cream)] p-10 text-center shadow-[0_12px_32px_rgba(15,17,21,0.04)]">
                                <h2 className="text-3xl font-black text-[#171a20]">
                                    {hasActiveFilters
                                        ? 'Tidak ada berita yang cocok.'
                                        : 'Belum ada berita dipublikasikan.'}
                                </h2>

                                <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[#171a20]/68">
                                    {hasActiveFilters
                                        ? 'Coba reset pencarian atau pilih kategori lain agar hasil berita muncul kembali.'
                                        : 'Berita yang sudah dipublikasikan dari panel admin akan muncul di halaman ini secara otomatis.'}
                                </p>

                                {hasActiveFilters && (
                                    <div className="mt-8">
                                        <button
                                            type="button"
                                            onClick={resetFilters}
                                            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 py-3 text-sm font-bold text-[var(--brand-navy-deep)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
                                        >
                                            Reset pencarian
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>
                ) : (
                    <section className="bg-[#fcfbf8]">
                        <div className="mx-auto max-w-[1380px] px-5 pb-14 pt-6 sm:px-6 lg:px-8 lg:pb-16">
                            <Reveal className="mb-8 grid gap-4 xl:grid-cols-[0.9fr_1.1fr] xl:items-end">
                                <div>
                                    <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand-gold)]">
                                        {hasActiveFilters ? 'Filtered Results' : 'Latest Updates'}
                                    </p>
                                    <h2 className="mt-3 text-3xl font-black text-[#171a20]">
                                        {hasActiveFilters
                                            ? 'Hasil berita yang sesuai pencarian'
                                            : 'Daftar berita terbaru CAMP-BIOTICS'}
                                    </h2>
                                </div>
                            </Reveal>

                            {listNews.length > 0 ? (
                                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                                    {listNews.map((item, index) => (
                                        <Reveal key={item.id} delay={index * 90}>
                                            <article className="group flex h-full flex-col overflow-hidden rounded-[30px] border border-[#ddd5c6] bg-[var(--brand-cream)] shadow-[0_12px_32px_rgba(15,17,21,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(15,17,21,0.08)]">
                                                {item.thumbnail ? (
                                                    <div className="overflow-hidden">
                                                        <img
                                                            src={item.thumbnail}
                                                            alt={item.title}
                                                            className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                                                        />
                                                    </div>
                                                ) : (
                                                    <div className="flex h-56 items-center justify-center bg-[#e9e4d9] text-[#171a20]/40">
                                                        No Image
                                                    </div>
                                                )}

                                                <div className="flex h-full flex-col p-6">
                                                    <CategoryBadge
                                                        label={getCategoryLabel(item.category)}
                                                    />
                                                    <h3 className="mt-5 min-h-[138px] text-[28px] font-black leading-[1.18] text-[#171a20] line-clamp-3">
                                                        {item.title}
                                                    </h3>

                                                    <p className="mt-2 min-h-[28px] text-sm leading-6 text-[#171a20]/60">
                                                        {formatDate(item.published_at)} • {item.author_name}
                                                    </p>

                                                    <p className="mt-2 min-h-[72px] text-[15px] leading-7 text-[#171a20]/72 line-clamp-4">
                                                        {item.excerpt || 'Belum ada ringkasan berita.'}
                                                    </p>

                                                    <div className="mt-auto pt-3">
                                                        <Link
                                                            href={route('news.show', item.slug)}
                                                            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--brand-navy)] px-5 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--brand-navy-soft)]"
                                                        >
                                                            Baca selengkapnya
                                                        </Link>
                                                    </div>
                                                </div>
                                            </article>
                                        </Reveal>
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-2xl border border-[#ddd5c6] bg-white px-5 py-4 text-sm font-medium text-[#171a20]/65">
                                    Berita unggulan sudah tampil di atas.
                                </div>
                            )}
                        </div>
                    </section>
                )}
            </PublicLayout>
        </>
    );
}