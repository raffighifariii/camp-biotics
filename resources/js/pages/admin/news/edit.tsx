import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import type { FormEvent, ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

type NewsItem = {
    id: number;
    title: string;
    slug: string;
    category: string;
    thumbnail: string | null;
    excerpt: string | null;
    content: string;
    author_name: string;
    status: 'draft' | 'published';
    published_at: string | null;
};

type NewsForm = {
    title: string;
    slug: string;
    category: string;
    thumbnail: string;
    excerpt: string;
    content: string;
    author_name: string;
    status: 'draft' | 'published';
    published_at: string;
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'News', href: '/admin/news' },
    { title: 'Edit', href: '#' },
];

const cardClass =
    'rounded-3xl border border-border bg-card shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none';

function formatDateTimeLocal(value: string | null): string {
    if (!value) return '';

    const normalized = value.trim();

    if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(normalized)) {
        return normalized.slice(0, 16).replace(' ', 'T');
    }

    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(normalized)) {
        return normalized;
    }

    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(normalized)) {
        return normalized.slice(0, 16);
    }

    const match = normalized.match(
        /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})(?::\d{2})?(?:\.\d+)?Z?$/,
    );

    if (match) {
        return `${match[1]}T${match[2]}`;
    }

    return '';
}

function inputClass(hasError: boolean) {
    return [
        'w-full rounded-2xl border px-4 py-3 text-sm outline-none transition',
        'border-border bg-background text-foreground placeholder:text-muted-foreground',
        'focus:border-[#D8C897] focus:ring-4 focus:ring-[#D8C897]/15',
        'disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground',
        hasError
            ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100 dark:border-rose-500/60 dark:focus:border-rose-400 dark:focus:ring-rose-500/10'
            : '',
    ].join(' ');
}

function selectClass(hasError: boolean) {
    return `${inputClass(hasError)} appearance-none pr-12`;
}

type PreviewStatus = 'draft' | 'pending' | 'published';

function getPreviewStatus(
    status: 'draft' | 'published',
    publishedAt: string,
): PreviewStatus {
    if (status === 'draft') {
        return 'draft';
    }

    if (!publishedAt.trim()) {
        return 'published';
    }

    const publishDate = new Date(publishedAt);

    if (Number.isNaN(publishDate.getTime())) {
        return 'published';
    }

    return publishDate.getTime() > Date.now() ? 'pending' : 'published';
}

function getStatusBadge(status: PreviewStatus) {
    if (status === 'published') {
        return 'rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-950/30 dark:text-teal-300';
    }

    if (status === 'pending') {
        return 'rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/30 dark:text-amber-300';
    }

    return 'rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 dark:bg-orange-950/30 dark:text-orange-300';
}

function getPreviewLabel(status: PreviewStatus) {
    if (status === 'published') return 'Published';
    if (status === 'pending') return 'Pending';
    return 'Draft';
}

function getPreviewTitle(status: PreviewStatus) {
    if (status === 'published') return 'Status Published';
    if (status === 'pending') return 'Status Pending';
    return 'Status Draft';
}

function getPreviewMeta(status: PreviewStatus) {
    if (status === 'published') return 'Tanggal Publish Tersimpan';
    if (status === 'pending') return 'Tayang Sesuai Jadwal';
    return 'Belum Dipublikasikan';
}

export default function AdminNewsEdit({
    news,
    categories,
}: {
    news: NewsItem;
    categories: string[];
}) {
    const {
        data,
        setData,
        put,
        processing,
        errors,
        setError,
        clearErrors,
    } = useForm<NewsForm>({
        title: news.title ?? '',
        slug: news.slug ?? '',
        category: news.category ?? '',
        thumbnail: news.thumbnail ?? '',
        excerpt: news.excerpt ?? '',
        content: news.content ?? '',
        author_name: news.author_name ?? '',
        status: news.status ?? 'draft',
        published_at: formatDateTimeLocal(news.published_at),
    });

    function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        clearErrors('published_at');

        if (data.status === 'published' && !data.published_at.trim()) {
            setError('published_at', 'Tanggal publish wajib diisi saat status Published.');
            return;
        }

        put(route('admin.news.update', news.slug));
    }

    const previewStatus = getPreviewStatus(data.status, data.published_at);

    return (
        <>
            <Head title="Edit Berita" />

            <div className="min-h-full bg-background px-4 py-6 md:px-6">
                <div className="mx-auto max-w-7xl space-y-6">
                    <section className="overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#303744_0%,#3B4350_62%,#5E5447_100%)] p-6 text-[color:var(--color-brand-cream)] shadow-[0_18px_40px_rgba(27,42,78,0.14)] md:p-8 dark:bg-[linear-gradient(135deg,#171A20_0%,#23272F_62%,#403828_100%)] dark:shadow-none">
                        <div className="mb-5 h-[2px] w-24 rounded-full bg-[color:var(--color-brand-gold-strong)]" />

                        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                            <div className="max-w-2xl">
                                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--color-brand-cream)]/75">
                                    CAMP-BIOTICS Admin
                                </p>

                                <h1 className="text-3xl font-bold leading-tight md:text-4xl">
                                    Edit Berita
                                </h1>

                                <p className="mt-3 max-w-xl text-sm text-[color:var(--color-brand-cream)]/86 md:text-base">
                                    Perbarui konten berita dengan tampilan CMS yang konsisten
                                    dengan dashboard utama dan tetap nyaman di light maupun dark
                                    mode.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <div className="inline-flex items-center rounded-xl border border-[color:var(--color-brand-cream)]/30 px-5 py-3 text-sm font-semibold text-[color:var(--color-brand-cream)]">
                                    ID Berita: {news.id}
                                </div>

                                <Link
                                    href={route('admin.news.index')}
                                    className="inline-flex items-center rounded-xl border border-[color:var(--color-brand-cream)]/30 px-5 py-3 text-sm font-semibold text-[color:var(--color-brand-cream)] transition hover:bg-white/10"
                                >
                                    Kembali ke News
                                </Link>
                            </div>
                        </div>
                    </section>

                    <form onSubmit={submit}>
                        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_380px]">
                            <div className="space-y-6">
                                <section className={cardClass}>
                                    <div className="border-b border-border px-6 py-5">
                                        <h2 className="text-xl font-bold text-foreground">
                                            Informasi Utama
                                        </h2>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            Perbarui identitas utama berita yang tersimpan di
                                            sistem.
                                        </p>
                                    </div>

                                    <div className="grid gap-5 p-6 md:grid-cols-2">
                                        <div className="md:col-span-2">
                                            <label
                                                htmlFor="title"
                                                className="mb-2 block text-sm font-semibold text-foreground"
                                            >
                                                Judul
                                            </label>
                                            <input
                                                id="title"
                                                type="text"
                                                value={data.title}
                                                onChange={(e) => setData('title', e.target.value)}
                                                className={inputClass(!!errors.title)}
                                                placeholder="Masukkan judul berita"
                                            />
                                            {errors.title && (
                                                <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">
                                                    {errors.title}
                                                </p>
                                            )}
                                        </div>

                                        <div className="md:col-span-2">
                                            <label
                                                htmlFor="slug"
                                                className="mb-2 block text-sm font-semibold text-foreground"
                                            >
                                                Slug
                                            </label>
                                            <input
                                                id="slug"
                                                type="text"
                                                value={data.slug}
                                                onChange={(e) => setData('slug', e.target.value)}
                                                className={inputClass(!!errors.slug)}
                                                placeholder="slug-berita"
                                            />
                                            {errors.slug && (
                                                <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">
                                                    {errors.slug}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="category"
                                                className="mb-2 block text-sm font-semibold text-foreground"
                                            >
                                                Kategori
                                            </label>

                                            <div className="relative">
                                                <select
                                                    id="category"
                                                    value={data.category}
                                                    onChange={(e) => setData('category', e.target.value)}
                                                    className={selectClass(!!errors.category)}
                                                >
                                                    <option value="">Pilih kategori</option>
                                                    {categories.map((category) => (
                                                        <option key={category} value={category}>
                                                            {category}
                                                        </option>
                                                    ))}
                                                </select>

                                                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/70" />
                                            </div>

                                            {errors.category && (
                                                <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">
                                                    {errors.category}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="author_name"
                                                className="mb-2 block text-sm font-semibold text-foreground"
                                            >
                                                Penulis
                                            </label>
                                            <input
                                                id="author_name"
                                                type="text"
                                                value={data.author_name}
                                                onChange={(e) =>
                                                    setData('author_name', e.target.value)
                                                }
                                                className={inputClass(!!errors.author_name)}
                                                placeholder="Contoh: Admin CAMP-BIOTICS"
                                            />
                                            {errors.author_name && (
                                                <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">
                                                    {errors.author_name}
                                                </p>
                                            )}
                                        </div>

                                        <div className="md:col-span-2">
                                            <label
                                                htmlFor="thumbnail"
                                                className="mb-2 block text-sm font-semibold text-foreground"
                                            >
                                                Thumbnail URL
                                            </label>
                                            <input
                                                id="thumbnail"
                                                type="text"
                                                value={data.thumbnail}
                                                onChange={(e) =>
                                                    setData('thumbnail', e.target.value)
                                                }
                                                className={inputClass(!!errors.thumbnail)}
                                                placeholder="https://example.com/image.jpg"
                                            />
                                            {errors.thumbnail && (
                                                <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">
                                                    {errors.thumbnail}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </section>

                                <section className={cardClass}>
                                    <div className="border-b border-border px-6 py-5">
                                        <h2 className="text-xl font-bold text-foreground">
                                            Konten Berita
                                        </h2>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            Edit ringkasan dan isi lengkap berita.
                                        </p>
                                    </div>

                                    <div className="grid gap-5 p-6">
                                        <div>
                                            <label
                                                htmlFor="excerpt"
                                                className="mb-2 block text-sm font-semibold text-foreground"
                                            >
                                                Excerpt
                                            </label>
                                            <textarea
                                                id="excerpt"
                                                value={data.excerpt}
                                                onChange={(e) =>
                                                    setData('excerpt', e.target.value)
                                                }
                                                className={`${inputClass(!!errors.excerpt)} min-h-[130px] resize-y`}
                                                placeholder="Tulis ringkasan singkat berita..."
                                            />
                                            {errors.excerpt && (
                                                <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">
                                                    {errors.excerpt}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="content"
                                                className="mb-2 block text-sm font-semibold text-foreground"
                                            >
                                                Content
                                            </label>
                                            <textarea
                                                id="content"
                                                value={data.content}
                                                onChange={(e) =>
                                                    setData('content', e.target.value)
                                                }
                                                className={`${inputClass(!!errors.content)} min-h-[320px] resize-y`}
                                                placeholder="Tulis isi lengkap berita di sini..."
                                            />
                                            {errors.content && (
                                                <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">
                                                    {errors.content}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </section>

                                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                                    <Link
                                        href={route('admin.news.index')}
                                        className="inline-flex items-center justify-center rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-accent"
                                    >
                                        Batal
                                    </Link>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center justify-center rounded-xl bg-[#D8C897] px-6 py-3 text-sm font-semibold text-[#111318] shadow-sm transition hover:bg-[#E4D7AE] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {processing ? 'Mengupdate...' : 'Update Berita'}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-6 xl:sticky xl:top-6 xl:self-start">
                                <section className={cardClass}>
                                    <div className="border-b border-border px-6 py-5">
                                        <h2 className="text-xl font-bold text-foreground">
                                            Pengaturan Publikasi
                                        </h2>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            Atur status dan jadwal tayang berita.
                                        </p>
                                    </div>

                                    <div className="space-y-5 p-6">
                                        <div>
                                            <label
                                                htmlFor="status"
                                                className="mb-2 block text-sm font-semibold text-foreground"
                                            >
                                                Status
                                            </label>

                                            <div className="relative">
                                                <select
                                                    id="status"
                                                    value={data.status}
                                                    onChange={(e) => {
                                                        clearErrors('published_at');
                                                        setData(
                                                            'status',
                                                            e.target.value as 'draft' | 'published',
                                                        );
                                                    }}
                                                    className={selectClass(!!errors.status)}
                                                >
                                                    <option value="draft">Draft</option>
                                                    <option value="published">Published</option>
                                                </select>

                                                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/70" />
                                            </div>

                                            {errors.status && (
                                                <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">
                                                    {errors.status}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="published_at"
                                                className="mb-2 block text-sm font-semibold text-foreground"
                                            >
                                                Tanggal Publish
                                            </label>
                                            <input
                                                id="published_at"
                                                type="datetime-local"
                                                value={data.published_at}
                                                onChange={(e) => {
                                                    clearErrors('published_at');
                                                    setData('published_at', e.target.value);
                                                }}
                                                disabled={data.status === 'draft'}
                                                className={inputClass(!!errors.published_at)}
                                            />
                                            {errors.published_at && (
                                                <p className="mt-2 text-sm text-rose-600 dark:text-rose-400">
                                                    {errors.published_at}
                                                </p>
                                            )}
                                        </div>

                                        <div className="mt-4">
                                            <label className="mb-2 block text-sm font-semibold text-foreground">
                                                Preview Status
                                            </label>

                                            <div className="rounded-2xl bg-secondary px-4 py-3">
                                                <div className="flex flex-wrap items-center justify-between gap-3">
                                                    <span className={getStatusBadge(previewStatus)}>
                                                        {getPreviewLabel(previewStatus)}
                                                    </span>

                                                    <span className="rounded-full bg-[#D8C897]/20 px-3 py-1 text-xs font-semibold text-[#2F3743] dark:text-[color:var(--color-brand-cream)]">
                                                        {getPreviewMeta(previewStatus)}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <section className={`${cardClass} p-6`}>
                                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--color-brand-gold)] dark:text-[color:var(--color-brand-gold-strong)]">
                                        Detail Editor
                                    </p>

                                    <h2 className="mt-2 text-xl font-bold text-[#20242B] dark:text-[color:var(--color-brand-cream)]">
                                        Pembaruan yang terkontrol
                                    </h2>

                                    <div className="mt-5 space-y-4 text-sm leading-6 text-muted-foreground">
                                        <div className="rounded-2xl bg-secondary px-4 py-3">
                                            Saat mengubah <span className="font-semibold text-foreground">slug</span>, periksa kembali link publik agar tetap sesuai.
                                        </div>

                                        <div className="rounded-2xl bg-secondary px-4 py-3">
                                            Status <span className="font-semibold text-foreground">Published</span> sebaiknya disertai tanggal publish yang benar.
                                        </div>

                                        <div className="rounded-2xl bg-secondary px-4 py-3">
                                            Cek ulang judul, kategori, dan isi berita sebelum menyimpan perubahan.
                                        </div>
                                    </div>
                                </section>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

AdminNewsEdit.layout = (page: ReactNode) => (
    <AppLayout breadcrumbs={breadcrumbs}>{page}</AppLayout>
);