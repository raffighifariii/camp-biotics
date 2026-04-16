<?php

use App\Http\Controllers\Admin\NewsController as AdminNewsController;
use App\Http\Controllers\NewsController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    return Inertia::render('home');
})->name('home');

Route::get('/news', [NewsController::class, 'index'])->name('news.index');
Route::get('/news/{slug}', [NewsController::class, 'show'])->name('news.show');

Route::get('/research-and-innovation', function () {
    return Inertia::render('research-and-innovation');
})->name('research.index');

Route::get('/contact', function () {
    return Inertia::render('contact');
})->name('contact');

/*
|--------------------------------------------------------------------------
| Admin Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'admin'])->group(function () {
    Route::get('/dashboard', function () {
        $totalNews = \App\Models\News::count();
        $publishedNews = \App\Models\News::where('status', 'published')->count();
        $draftNews = \App\Models\News::where('status', 'draft')->count();

        $recentNews = \App\Models\News::query()
            ->latest()
            ->take(5)
            ->get([
                'id',
                'title',
                'slug',
                'category',
                'author_name',
                'status',
                'published_at',
                'created_at',
            ]);

        return Inertia::render('dashboard', [
            'stats' => [
                'total_news' => $totalNews,
                'published_news' => $publishedNews,
                'draft_news' => $draftNews,
                'latest_update' => optional(
                    \App\Models\News::latest('updated_at')->first()
                )?->updated_at?->toDateTimeString(),
            ],
            'recentNews' => $recentNews,
        ]);
    })->name('dashboard');

    Route::prefix('admin')->name('admin.')->group(function () {
        Route::resource('news', AdminNewsController::class)->except('show');
    });
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';