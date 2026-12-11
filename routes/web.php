<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\Auth\LogoutController;

use App\Http\Controllers\GedungController;
use App\Http\Controllers\PengajuanController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Admin\PengajuanController as AdminPengajuanController;
use App\Http\Controllers\NotifikasiController;

Route::middleware('guest')->group(function () {
    Route::get('/', [LoginController::class, 'create'])
        ->name('login');

    Route::get('/login', [LoginController::class, 'create']);

    Route::post('/login', [LoginController::class, 'store'])
        ->middleware('throttle:5,1')
        ->name('login.store');

    Route::get('/register', [RegisterController::class, 'create'])
        ->name('register');

    Route::post('/register', [RegisterController::class, 'store'])
        ->middleware('throttle:5,1')
        ->name('register.store');
});

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::post('/logout', [LogoutController::class, 'destroy'])
        ->name('logout');

    Route::get('/gedung-r', [GedungController::class, 'show'])
        ->defaults('slug', 'gedung-r');

    Route::get('/gedung-fst', [GedungController::class, 'show'])
        ->defaults('slug', 'gedung-fst');

    Route::get('/form-pengajuan', [PengajuanController::class, 'create'])
        ->name('pengajuan.create');

    Route::post('/form-pengajuan', [PengajuanController::class, 'store'])
        ->name('pengajuan.store');

    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    Route::get('/admin/pengajuan', [AdminPengajuanController::class, 'index'])
        ->name('admin.pengajuan.index');

    Route::patch('/admin/pengajuan/{pengajuan}/status', [
        AdminPengajuanController::class,
        'updateStatus',
    ])->name('admin.pengajuan.status');
    Route::patch('/notifikasi/{notifikasi}/read', [
        NotifikasiController::class,
        'markAsRead',
    ])->name('notifikasi.read');
});
