<?php

use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::resource('users', UserController::class);
    Route::get('trashed-users', [UserController::class, 'trashedUsers'])->name('users.trashed');
    Route::delete('trashed-users/{id}', [UserController::class, 'deletePermanently'])->name('users.deletePermanently');
    Route::post('trashed-users/{id}/restore', [UserController::class, 'restore'])->name('users.restore');
});

require __DIR__.'/settings.php';
