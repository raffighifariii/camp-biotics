<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\News;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    public function index(): Response
    {
        $news = News::query()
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
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/news/create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:100'],
            'thumbnail' => ['nullable', 'string', 'max:2048'],
            'excerpt' => ['nullable', 'string'],
            'content' => ['required', 'string'],
            'author_name' => ['required', 'string', 'max:255'],
            'status' => ['required', Rule::in(['draft', 'published'])],
            'published_at' => ['nullable', 'date'],
        ]);

        $validated['slug'] = $this->generateUniqueSlug($validated['title']);

        if ($validated['status'] === 'published' && empty($validated['published_at'])) {
            $validated['published_at'] = now();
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
            'category' => ['required', 'string', 'max:100'],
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

        if ($validated['status'] === 'published' && empty($validated['published_at'])) {
            $validated['published_at'] = $news->published_at ?? now();
        }

        if ($validated['status'] === 'draft') {
            $validated['published_at'] = $news->published_at;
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