<?php

namespace App\Http\Controllers;

use App\Models\News;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = [
            'search' => trim((string) $request->input('search', '')),
            'category' => trim((string) $request->input('category', '')),
        ];

        $news = News::query()
            ->published()
            ->when($filters['search'], function ($query, $search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('title', 'like', "%{$search}%")
                        ->orWhere('excerpt', 'like', "%{$search}%")
                        ->orWhere('author_name', 'like', "%{$search}%");
                });
            })
            ->when(
                $filters['category'],
                fn ($query, $category) => $query->where('category', $category)
            )
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->get([
                'id',
                'title',
                'slug',
                'category',
                'thumbnail',
                'excerpt',
                'author_name',
                'published_at',
            ]);

        return Inertia::render('news/index', [
            'news' => $news,
            'filters' => $filters,
            'categories' => News::categoryOptions(),
        ]);
    }

    public function show(string $slug): Response
    {
        $news = News::query()
            ->published()
            ->where('slug', $slug)
            ->firstOrFail([
                'id',
                'title',
                'slug',
                'category',
                'thumbnail',
                'excerpt',
                'content',
                'author_name',
                'published_at',
            ]);

        return Inertia::render('news/show', [
            'news' => $news,
        ]);
    }
}