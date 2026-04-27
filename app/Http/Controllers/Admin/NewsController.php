<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\News;
use Carbon\Carbon;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = [
            'search' => trim((string) $request->input('search', '')),
            'category' => trim((string) $request->input('category', '')),
            'status' => trim((string) $request->input('status', '')),
        ];

        $news = News::query()
            ->when($filters['search'], function ($query, $search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('title', 'like', "%{$search}%")
                        ->orWhere('author_name', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%");
                });
            })
            ->when(
                $filters['category'],
                fn ($query, $category) => $query->where('category', $category)
            )
            ->when(
                $filters['status'],
                fn ($query, $status) => $query->where('status', $status)
            )
            ->latest()
            ->get([
                'id',
                'title',
                'slug',
                'category',
                'thumbnail',
                'excerpt',
                'author_name',
                'status',
                'published_at',
                'created_at',
            ]);

        return Inertia::render('admin/news/index', [
            'news' => $news,
            'filters' => $filters,
            'categories' => News::categoryOptions(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/news/create', [
            'categories' => News::categoryOptions(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', Rule::in(News::categoryOptions())],
            'thumbnail' => ['nullable', 'string', 'max:2048'],
            'excerpt' => ['nullable', 'string'],
            'content' => ['required', 'string'],
            'author_name' => ['required', 'string', 'max:255'],
            'status' => ['required', Rule::in(['draft', 'published'])],
            'published_at' => ['nullable', 'date'],
        ]);

        $validated['slug'] = $this->generateUniqueSlug($validated['title']);

        if (!empty($validated['published_at'])) {
            $validated['published_at'] = $this->normalizePublishedAt($validated['published_at']);
        }

        if ($validated['status'] === 'published' && empty($validated['published_at'])) {
            $validated['published_at'] = now(config('app.timezone'))->format('Y-m-d H:i:s');
        }

        if ($validated['status'] === 'draft') {
            $validated['published_at'] = null;
        }

        News::create($validated);

        return redirect()
            ->route('admin.news.index')
            ->with('success', 'Berita berhasil ditambahkan.');
    }

    public function edit(News $news): Response
    {
        return Inertia::render('admin/news/edit', [
            'news' => $news,
            'categories' => News::categoryOptions(),
        ]);
    }

    public function update(Request $request, News $news): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('news', 'slug')->ignore($news->id),
            ],
            'category' => ['required', 'string', Rule::in(News::categoryOptions())],
            'thumbnail' => ['nullable', 'string', 'max:2048'],
            'excerpt' => ['nullable', 'string'],
            'content' => ['required', 'string'],
            'author_name' => ['required', 'string', 'max:255'],
            'status' => ['required', Rule::in(['draft', 'published'])],
            'published_at' => ['nullable', 'date'],
        ]);

        $validated['slug'] = !empty($validated['slug'])
            ? $this->generateUniqueSlug($validated['slug'], $news->id)
            : $this->generateUniqueSlug($validated['title'], $news->id);

        if (!empty($validated['published_at'])) {
            $validated['published_at'] = $this->normalizePublishedAt($validated['published_at']);
        }

        if ($validated['status'] === 'published' && empty($validated['published_at'])) {
            $validated['published_at'] = $news->published_at
                ? Carbon::parse($news->published_at, config('app.timezone'))->format('Y-m-d H:i:s')
                : now(config('app.timezone'))->format('Y-m-d H:i:s');
        }

        if ($validated['status'] === 'draft') {
            $validated['published_at'] = $news->published_at
                ? Carbon::parse($news->published_at, config('app.timezone'))->format('Y-m-d H:i:s')
                : null;
        }

        $news->update($validated);

        return redirect()
            ->route('admin.news.index')
            ->with('success', 'Berita berhasil diperbarui.');
    }

    public function destroy(News $news): RedirectResponse
    {
        $news->delete();

        return redirect()
            ->route('admin.news.index')
            ->with('success', 'Berita berhasil dihapus.');
    }

    private function normalizePublishedAt(string $value): string
    {
        return Carbon::parse($value, config('app.timezone'))
            ->setTimezone(config('app.timezone'))
            ->format('Y-m-d H:i:s');
    }

    private function generateUniqueSlug(string $value, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($value);
        $baseSlug = $baseSlug !== '' ? $baseSlug : 'news';

        $slug = $baseSlug;
        $counter = 1;

        while (
            News::query()
                ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->where('slug', $slug)
                ->exists()
        ) {
            $slug = $baseSlug . '-' . $counter;
            $counter++;
        }

        return $slug;
    }
}