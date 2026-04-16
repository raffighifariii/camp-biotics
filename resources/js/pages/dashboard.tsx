import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

type DashboardStats = {
    total_news: number;
    published_news: number;
    draft_news: number;
    latest_update: string | null;
};

type RecentNewsItem = {
    id: number;
    title: string;
    slug: string;
    category: string;
    author_name: string;
    status: 'draft' | 'published';
    published_at: string | null;
    created_at: string;
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

function formatDate(date: string | null) {
    if (!date) return '-';

    return new Date(date).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

function getCategoryBadge(category: string) {
    return (
        <span className="inline-flex min-h-[34px] max-w-[132px] items-center justify-center rounded-full border border-border bg-secondary px-3 py-1.5 text-center text-xs font-semibold leading-[1.15] text-[#2E3641] dark:border-white/10 dark:bg-white/[0.03] dark:text-[color:var(--color-brand-cream)]">
            <span className="break-words whitespace-normal">{category}</span>
        </span>
    );
}

export default function Dashboard({
    stats,
    recentNews,
}: {
    stats: DashboardStats;
    recentNews: RecentNewsItem[];
}) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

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
                                    Dashboard Pengelolaan Konten
                                </h1>

                                <p className="mt-3 max-w-xl text-sm text-[color:var(--color-brand-cream)]/86 md:text-base">
                                    Kelola berita website CAMP-BIOTICS dengan panel admin
                                    yang lebih rapi, terstruktur, dan selaras dengan
                                    identitas visual brand.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="/admin/news/create"
                                    className="inline-flex items-center rounded-xl bg-[#D8C897] px-5 py-3 text-sm font-semibold text-[#111318] shadow-sm transition hover:bg-[#E4D7AE]"
                                >
                                    + Tambah Berita
                                </Link>

                                <Link
                                    href="/admin/news"
                                    className="inline-flex items-center rounded-xl border border-[color:var(--color-brand-cream)]/30 px-5 py-3 text-sm font-semibold text-[color:var(--color-brand-cream)] transition hover:bg-white/10"
                                >
                                    Kelola News
                                </Link>

                                <Link
                                    href="/news"
                                    className="inline-flex items-center rounded-xl border border-[color:var(--color-brand-cream)]/30 px-5 py-3 text-sm font-semibold text-[color:var(--color-brand-cream)] transition hover:bg-white/10"
                                >
                                    Lihat Public News
                                </Link>
                            </div>
                        </div>
                    </section>

                    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                            <p className="text-sm font-medium text-muted-foreground">
                                Total Berita
                            </p>
                            <h2 className="mt-3 text-3xl font-bold text-[#2F3743] dark:text-[#E6D6A8]">
                                {stats.total_news}
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Seluruh data berita di sistem.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                            <p className="text-sm font-medium text-muted-foreground">
                                Published
                            </p>
                            <h2 className="mt-3 text-3xl font-bold text-[#0F8B8D] dark:text-[#2DD4BF]">
                                {stats.published_news}
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Berita yang sudah tampil di halaman public.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                            <p className="text-sm font-medium text-muted-foreground">
                                Draft
                            </p>
                            <h2 className="mt-3 text-3xl font-bold text-[#A56A4F] dark:text-[#D39A74]">
                                {stats.draft_news}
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
                                {stats.latest_update ? formatDate(stats.latest_update) : '-'}
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                Aktivitas pembaruan konten terakhir.
                            </p>
                        </div>
                    </section>

                    <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
                        <div className="rounded-3xl border border-border bg-card shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                            <div className="flex items-center justify-between border-b border-border px-6 py-5">
                                <div>
                                    <h2 className="text-xl font-bold text-foreground">
                                        Berita Terbaru
                                    </h2>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Ringkasan berita terbaru yang ada di sistem admin.
                                    </p>
                                </div>

                                <Link
                                    href="/admin/news"
                                    className="rounded-xl bg-[#313B49] px-4 py-2 text-sm font-semibold text-[#F5F1E8] transition hover:opacity-95 dark:bg-[#D8C897] dark:text-[#111318]"
                                >
                                    Lihat Semua
                                </Link>
                            </div>

                            <div className="divide-y divide-border">
                                {recentNews.length === 0 ? (
                                    <div className="px-6 py-10 text-center text-sm text-muted-foreground">
                                        Belum ada data berita.
                                    </div>
                                ) : (
                                    recentNews.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between"
                                        >
                                            <div className="min-w-0 flex-1">
                                                <div className="mb-2 flex flex-wrap items-center gap-2">
                                                    {getCategoryBadge(item.category)}

                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                            item.status === 'published'
                                                                ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/30 dark:text-teal-300'
                                                                : 'bg-orange-50 text-orange-700 dark:bg-orange-950/30 dark:text-orange-300'
                                                        }`}
                                                    >
                                                        {item.status === 'published'
                                                            ? 'Published'
                                                            : 'Draft'}
                                                    </span>
                                                </div>

                                                <h3 className="line-clamp-2 text-base font-semibold text-foreground md:text-lg">
                                                    {item.title}
                                                </h3>

                                                <p className="mt-2 text-sm text-muted-foreground">
                                                    {item.author_name} •{' '}
                                                    {item.status === 'published'
                                                        ? formatDate(item.published_at)
                                                        : formatDate(item.created_at)}
                                                </p>
                                            </div>

                                            <div className="flex shrink-0 gap-2">
                                                <Link
                                                    href={route('admin.news.edit', item.slug)}
                                                    className="rounded-xl border border-border px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-accent"
                                                >
                                                    Edit
                                                </Link>

                                                {item.status === 'published' ? (
                                                    <Link
                                                        href={route('news.show', item.slug)}
                                                        className="rounded-xl bg-[#D8C897] px-4 py-2 text-sm font-semibold text-[#111318] transition hover:bg-[#E4D7AE]"
                                                    >
                                                        Lihat
                                                    </Link>
                                                ) : null}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="rounded-3xl border border-border bg-card p-6 shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                                <h2 className="text-xl font-bold text-foreground">
                                    Panduan Singkat Admin
                                </h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Ringkasan kecil agar pengelolaan berita tetap konsisten.
                                </p>

                                <div className="mt-5 space-y-4 text-sm leading-6 text-muted-foreground">
                                    <div className="rounded-2xl bg-secondary px-4 py-3">
                                        <span className="font-semibold text-foreground">
                                            Published
                                        </span>{' '}
                                        berarti berita sudah dapat tampil di halaman public.
                                    </div>

                                    <div className="rounded-2xl bg-secondary px-4 py-3">
                                        <span className="font-semibold text-foreground">
                                            Draft
                                        </span>{' '}
                                        berarti berita masih disimpan dan belum ditampilkan.
                                    </div>

                                    <div className="rounded-2xl bg-secondary px-4 py-3">
                                        Gunakan judul yang jelas, kategori yang sesuai, dan cek
                                        kembali tanggal publish sebelum menyimpan.
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-3xl border border-border bg-card p-6 shadow-[0_1px_3px_rgba(27,42,78,0.08)] dark:shadow-none">
                                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--color-brand-gold)] dark:text-[color:var(--color-brand-gold-strong)]">
                                    Insight
                                </p>

                                <h2 className="mt-2 text-xl font-bold text-[#20242B] dark:text-[color:var(--color-brand-cream)]">
                                    Admin yang lebih fokus
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-[#6B7280] dark:text-[#C2C9D4]">
                                    Dashboard ini dirancang agar pengelolaan berita CAMP-BIOTICS
                                    lebih efisien, mulai dari pemantauan jumlah konten, status
                                    publikasi, hingga akses cepat ke halaman edit.
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </AppLayout>
    );
}