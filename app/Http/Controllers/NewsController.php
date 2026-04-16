<?php

namespace App\Http\Controllers;

use App\Models\News;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    public function index(): Response
    {
        $news = News::query()
            ->published()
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