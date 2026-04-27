import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { useState, type FormEvent, type ReactNode } from 'react';

type NewsItem = {
    id: number;
    title: string;
    slug: string;
    category: string;
    author_name: string;
    status: 'draft' | 'published';
    published_at: string | null;
    created_at: string;
};

type Filters = {
    search: string;
    category: string;
    status: string;
};

type DeleteTarget = {
    slug: string;
    title: string;
} | null;

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'News', href: '/admin/news' },
];

function formatDate(date: string | null) {
    if (!date) return '-';

    return new Date(date).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });
}

function getLatestUpdate(news: NewsItem[]) {
    if (!news.length) return null;

    const latest = [...news].sort(
        (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )[0];

    return latest.created_at;
}

function getStatusBadge(status: NewsItem['status']) {
    if (status === 'published') {
        return 'inline-flex min-w-[94px] items-center justify-center rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-950/30 dark:text-teal-300';
    }

    return 'inline-flex min-w-[76px] items-center justify-center rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 dark:bg-orange-950/30 dark:text-orange-300';
}

function getCategoryBadge(category: string) {
    return (
        <span className="inline-flex min-h-[34px] min-w-[104px] max-w-[140px] items-center justify-center rounded-full border border-border bg-secondary px-3 py-1.5 text-center text-xs font-semibold leading-[1.15] text-[#2E3641] dark:border-white/10 dark:bg-white/[0.03] dark:text-[color:var(--color-brand-cream)]">
            <span className="break-words whitespace-normal">{category}</span>
        </span>
    );
}

function buildFilterPayload(filters: Filters) {
    return Object.fromEntries(
        Object.entries(filters).filter(([, value]) => value.trim() !== ''),
    );
}

function inputClass() {
    return 'w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#D8C897] focus:ring-4 focus:ring-[#D8C897]/15';
}

function ActionButtons({
    item,
    onDelete,
}: {
    item: NewsItem;
    onDelete: (slug: string, title: string) => void;
}) {
    return (
        <div className="mx-auto flex w-[92px] flex-col items-stretch gap-2">
            <Link
                href={route('admin.news.edit', item.slug)}
                className="inline-flex h-9 items-center justify-center rounded-full border border-border px-3 text-sm font-semibold text-foreground transition hover:bg-accent"
            >
                Edit
            </Link>

            {item.status === 'published' && (
                <Link
                    href={route('news.show', item.slug)}
                    className="inline-flex h-9 items-center justify-center rounded-full bg-[#D8C897] px-3 text-sm font-semibold text-[#111318] transition hover:bg-[#E4D7AE]"
                >
                    Lihat
                </Link>
            )}

            <button
                type="button"
                onClick={() => onDelete(item.slug, item.title)}
                className="inline-flex h-9 items-center justify-center rounded-full border border-[#5B2F2B] bg-[#2D1C1A] px-3 text-sm font-semibold text-[#E6B2A7] transition hover:bg-[#382220]"
            >
                Hapus
            </button>
        </div>
    );
}

function DeleteConfirmModal({
    open,
    title,
    deleting,
    onClose,
    onConfirm,
}: {
    open: boolean;
    title: string;
    deleting: boolean;
    onClose: () => void;
    onConfirm: () => void;
}) {
    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 backdrop-blur-[2px]"
            onClick={onClose}
        >
            <div
                className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-[0_24px_60px_rgba(0,0,0,0.35)] dark:shadow-none"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2D1C1A] text-lg font-bold text-[#E6B2A7]">
                    !
                </div>

                <h3 className="text-xl font-bold text-foreground">
                    Hapus berita ini?
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Berita{' '}
                    <span className="font-semibold text-foreground">
                        "{title}"
                    </span>{' '}
                    akan dihapus dari sistem. Tindakan ini tidak dapat dibatalkan.
                </p>

                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={deleting}
                        className="inline-flex h-10 items-center justify-center rounded-full border border-border px-5 text-sm font-semibold text-foreground transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Batal
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={deleting}
                        className="inline-flex h-10 items-center justify-center rounded-full border border-[#5B2F2B] bg-[#2D1C1A] px-5 text-sm font-semibold text-[#E6B2A7] transition hover:bg-[#382220] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {deleting ? 'Menghapus...' : 'Ya, Hapus'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function AdminNewsIndex({
    news,
    filters,
    categories,
}: {
    news: NewsItem[];
    filters: Partial<Filters>;
    categories: string[];
}) {
    const totalNews = news.length;
    const totalPublished = news.filter((item) => item.status === 'published').length;
    const totalDraft = totalNews - totalPublished;
    const latestUpdate = getLatestUpdate(news);

    const hasActiveFilters = Boolean(
        (filters.search ?? '').trim() ||
            (filters.category ?? '').trim() ||
            (filters.status ?? '').trim(),
    );

    const [searchValue, setSearchValue] = useState(filters.search ?? '');
    const [categoryValue, setCategoryValue] = useState(filters.category ?? '');
    const [statusValue, setStatusValue] = useState(filters.status ?? '');

    const [deleteTarget, setDeleteTarget] = useState<DeleteTarget>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    function applyFilters(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        router.get(
            route('admin.news.index'),
            buildFilterPayload({
                search: searchValue,
                category: categoryValue,
                status: statusValue,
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
        setCategoryValue('');
        setStatusValue('');

        router.get(route('admin.news.index'), {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }

    function openDeleteModal(slug: string, title: string) {
        setDeleteTarget({ slug, title });
    }

    function closeDeleteModal() {
        if (isDeleting) return;
        setDeleteTarget(null);
    }

    function confirmDelete() {
        if (!deleteTarget) return;

        setIsDeleting(true);

        router.delete(route('admin.news.destroy', deleteTarget.slug), {
            preserveScroll: true,
            onFinish: () => {
                setIsDeleting(false);
                setDeleteTarget(null);
            },
        });
    }

    return (
        <>
            <Head title="Admin News" />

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
                                    News Management
                                </h1>

                                <p className="mt-3 max-w-xl text-sm text-[color:var(--color-brand-cream)]/86 md:text-base">
                                    Kelola seluruh berita CAMP-BIOTICS dengan tampilan admin yang
                                    lebih rapi, ringan, dan konsisten dengan dashboard utama.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="/news"
                                    className="inline-flex items-center rounded-xl border border-[color:var(--color-brand-cream)]/30 px-5 py-3 text-sm font-semibold text-[color:var(--color-brand-cream)] transition hover:bg-white/10"
                                >
                                    Lihat Public News
                                </Link>

                                <Link
                                    href={route('admin.news.create')}
                                    className="inline-flex items-center rounded-xl bg-[#D8C897] px-5 py-3 text-sm font-semibold text-[#111318] shadow-sm transition hover:bg-[#E4D7AE]"
                                >
                                    + Tambah Berita
                                </Link>
                            </div>
                        </div>
                    </section>

                    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                            <p className="text-sm font-medium text-muted-foreground">
                                {hasActiveFilters ? 'Hasil Filter' : 'Total Berita'}
                            </p>
                            <h2 className="mt-3 text-3xl font-bold text-[#2F3743] dark:text-[#E6D6A8]">
                                {totalNews}
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                {hasActiveFilters
                                    ? 'Jumlah berita yang sesuai dengan pencarian saat ini.'
                                    : 'Seluruh data berita di sistem.'}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                            <p className="text-sm font-medium text-muted-foreground">
                                Published
                            </p>
                            <h2 className="mt-3 text-3xl font-bold text-[#0F8B8D] dark:text-[#2DD4BF]">
                                {totalPublished}
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Berita yang sudah tampil di halaman public.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                            <p className="text-sm font-medium text-muted-foreground">Draft</p>
                            <h2 className="mt-3 text-3xl font-bold text-[#A56A4F] dark:text-[#D39A74]">
                                {totalDraft}
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Berita yang masih disimpan sebagai draft.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                            <p className="text-sm font-medium text-muted-foreground">
                                Update Terakhir
                            </p>
                            <h2 className="mt-3 text-lg font-bold text-[#2F3743] dark:text-[color:var(--color-brand-cream)]">
                                {latestUpdate ? formatDate(latestUpdate) : '-'}
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Aktivitas pembaruan konten terakhir.
                            </p>
                        </div>
                    </section>

                    <section className="rounded-3xl border border-border bg-card p-6 shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                        <div className="flex flex-col gap-2">
                            <h2 className="text-xl font-bold text-foreground">
                                Filter Berita
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Cari berita berdasarkan judul, penulis, kategori, atau status.
                            </p>
                        </div>

                        <form
                            onSubmit={applyFilters}
                            className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.25fr)_220px_220px_auto_auto]"
                        >
                            <input
                                type="text"
                                value={searchValue}
                                onChange={(e) => setSearchValue(e.target.value)}
                                className={inputClass()}
                                placeholder="Cari judul, penulis, atau slug..."
                            />

                            <select
                                value={categoryValue}
                                onChange={(e) => setCategoryValue(e.target.value)}
                                className={inputClass()}
                            >
                                <option value="">Semua kategori</option>
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>

                            <select
                                value={statusValue}
                                onChange={(e) => setStatusValue(e.target.value)}
                                className={inputClass()}
                            >
                                <option value="">Semua status</option>
                                <option value="published">Published</option>
                                <option value="draft">Draft</option>
                            </select>

                            <button
                                type="submit"
                                className="inline-flex min-h-[52px] items-center justify-center rounded-2xl bg-[#D8C897] px-5 text-sm font-semibold text-[#111318] transition hover:bg-[#E4D7AE]"
                            >
                                Terapkan
                            </button>

                            <button
                                type="button"
                                onClick={resetFilters}
                                className="inline-flex min-h-[52px] items-center justify-center rounded-2xl border border-border px-5 text-sm font-semibold text-foreground transition hover:bg-accent"
                            >
                                Reset
                            </button>
                        </form>
                    </section>

                    <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                        <div className="flex flex-col gap-4 border-b border-border px-6 py-5 md:flex-row md:items-center md:justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-foreground">
                                    Daftar Berita
                                </h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Tabel berita disusun lebih bersih agar tetap nyaman dipakai di
                                    kedua tema.
                                </p>
                            </div>

                            <div className="rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-semibold text-muted-foreground">
                                Total: {news.length} item
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1080px] border-collapse table-fixed">
                                <colgroup>
                                    <col className="w-[30%]" />
                                    <col className="w-[12%]" />
                                    <col className="w-[15%]" />
                                    <col className="w-[10%]" />
                                    <col className="w-[10%]" />
                                    <col className="w-[10%]" />
                                    <col className="w-[13%]" />
                                </colgroup>

                                <thead className="bg-secondary/60 dark:bg-white/[0.03]">
                                    <tr>
                                        <th className="px-4 py-4 text-left text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
                                            <div className="pl-10">Judul</div>
                                        </th>

                                        <th className="px-3 py-4 text-center text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
                                            Kategori
                                        </th>

                                        <th className="px-3 py-4 text-left text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
                                            Penulis
                                        </th>

                                        <th className="px-3 py-4 text-center text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
                                            Status
                                        </th>

                                        <th className="px-3 py-4 text-center text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
                                            Publish
                                        </th>

                                        <th className="px-3 py-4 text-center text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
                                            Dibuat
                                        </th>

                                        <th className="px-5 py-4 text-center text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-border">
                                    {news.length > 0 ? (
                                        news.map((item, index) => (
                                            <tr
                                                key={item.id}
                                                className="align-top transition hover:bg-secondary/35 dark:hover:bg-white/[0.02]"
                                            >
                                                <td className="px-4 py-6">
                                                    <div className="flex items-start gap-3">
                                                        <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-secondary text-[12px] font-semibold text-muted-foreground dark:bg-white/[0.05]">
                                                            {index + 1}
                                                        </span>

                                                        <div className="min-w-0 max-w-[355px]">
                                                            <p className="line-clamp-3 text-[15px] font-semibold leading-7 text-foreground">
                                                                {item.title}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-3 py-6 text-center">
                                                    <div className="flex justify-center">
                                                        {getCategoryBadge(item.category)}
                                                    </div>
                                                </td>

                                                <td className="px-3 py-6">
                                                    <p className="max-w-[220px] text-sm leading-7 text-foreground/90">
                                                        {item.author_name}
                                                    </p>
                                                </td>

                                                <td className="px-3 py-6 text-center">
                                                    <div className="flex justify-center pt-1">
                                                        <span className={getStatusBadge(item.status)}>
                                                            {item.status === 'published'
                                                                ? 'Published'
                                                                : 'Draft'}
                                                        </span>
                                                    </div>
                                                </td>

                                                <td className="px-3 py-6 text-center">
                                                    <p className="whitespace-nowrap pt-1 text-sm leading-7 text-muted-foreground">
                                                        {formatDate(item.published_at)}
                                                    </p>
                                                </td>

                                                <td className="px-3 py-6 text-center">
                                                    <p className="whitespace-nowrap pt-1 text-sm leading-7 text-muted-foreground">
                                                        {formatDate(item.created_at)}
                                                    </p>
                                                </td>

                                                <td className="px-5 py-6 text-center">
                                                    <ActionButtons
                                                        item={item}
                                                        onDelete={openDeleteModal}
                                                    />
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="px-6 py-14 text-center text-sm text-muted-foreground"
                                            >
                                                {hasActiveFilters
                                                    ? 'Tidak ada berita yang cocok dengan filter saat ini.'
                                                    : 'Belum ada berita.'}
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </div>

            <DeleteConfirmModal
                open={!!deleteTarget}
                title={deleteTarget?.title ?? ''}
                deleting={isDeleting}
                onClose={closeDeleteModal}
                onConfirm={confirmDelete}
            />
        </>
    );
}

AdminNewsIndex.layout = (page: ReactNode) => (
    <AppLayout breadcrumbs={breadcrumbs}>{page}</AppLayout>
);