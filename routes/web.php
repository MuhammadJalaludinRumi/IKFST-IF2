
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

use App\Http\Controllers\SuperAdmin\UserController;

// GUEST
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


// AUTHENTICATED
Route::middleware('auth')->group(function () {

    // LOGOUT
    Route::post('/logout', [LogoutController::class, 'destroy'])
        ->name('logout');


    // DASHBOARD UTAMA
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');


    // SUPER ADMIN
    Route::middleware('superadmin')
        ->prefix('super-admin')
        ->name('super-admin.')
        ->group(function () {

            Route::get('/dashboard', [
                DashboardController::class,
                'superAdminDashboard',
            ])->name('dashboard');

            // Akses Dashboard Admin
            Route::get('/admin-dashboard', [
                DashboardController::class,
                'adminDashboard',
            ])->name('admin-dashboard');

            // Akses Dashboard Kosma / Dosen
            Route::get('/academic-dashboard', [
                DashboardController::class,
                'academicDashboard',
            ])->name('academic-dashboard');

            // Pendataan Users
            Route::get('/users', [UserController::class, 'index'])
                ->name('users.index');

            Route::post('/users', [UserController::class, 'store'])
                ->name('users.store');

            Route::put('/users/{user}', [UserController::class, 'update'])
                ->name('users.update');

            Route::delete('/users/{user}', [UserController::class, 'destroy'])
                ->name('users.destroy');
        });


    // GEDUNG
    Route::get('/gedung-r', [GedungController::class, 'show'])
        ->defaults('slug', 'gedung-r');

    Route::get('/gedung-fst', [GedungController::class, 'show'])
        ->defaults('slug', 'gedung-fst');
    // UPDATE STATUS RUANGAN
    Route::patch('/ruangan/{ruangan}/status', [
        GedungController::class,
        'updateStatus',
    ])->name('ruangan.status');


    // PENGAJUAN
    Route::get('/form-pengajuan', [PengajuanController::class, 'create'])
        ->name('pengajuan.create');

    Route::post('/form-pengajuan', [PengajuanController::class, 'store'])
        ->name('pengajuan.store');


    // ADMIN PENGAJUAN
    Route::get('/admin/pengajuan', [AdminPengajuanController::class, 'index'])
        ->name('admin.pengajuan.index');

    Route::patch('/admin/pengajuan/{pengajuan}/status', [
        AdminPengajuanController::class,
        'updateStatus',
    ])->name('admin.pengajuan.status');


    // NOTIFIKASI
    Route::patch('/notifikasi/{notifikasi}/read', [
        NotifikasiController::class,
        'markAsRead',
    ])->name('notifikasi.read');

    
});
