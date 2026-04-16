<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('guests are redirected to the admin login page', function () {
    $this->get('/dashboard')
        ->assertRedirect(route('login', absolute: false));
});

test('non admin users cannot visit the dashboard', function () {
    $user = User::factory()->create([
        'is_admin' => false,
    ]);

    $this->actingAs($user)
        ->get('/dashboard')
        ->assertForbidden();
});

test('admin users can visit the dashboard', function () {
    $user = User::factory()->create([
        'is_admin' => true,
    ]);

    $this->actingAs($user)
        ->get('/dashboard')
        ->assertOk();
});