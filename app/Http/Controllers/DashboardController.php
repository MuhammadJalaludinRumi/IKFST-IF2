<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Pengajuan;
use App\Models\User;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        // Super Admin
        if ($user->is_superAdmin) {
            return $this->superAdminDashboard($request);
        }

        // Admin
        if ($user->is_admin) {
            return $this->adminDashboard();
        }

        // Kosma dan Dosen
        return Inertia::render('dashboard');
    }

    public function superAdminDashboard(Request $request)
    {
        return Inertia::render('superAdmin/dashboard/index', [
            'stats' => [
                'totalUsers' => User::count(),
                'totalAdmin' => User::where('is_admin', true)->count(),
                'totalKosma' => User::where('is_kosma', true)->count(),
                'totalDosen' => User::where('is_dosen', true)->count(),
            ],
        ]);
    }

    public function adminDashboard()
    {
        $pengajuans = Pengajuan::with(['user', 'gedung'])
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('admin/index', [
            'pengajuans' => $pengajuans,
        ]);
    }
    public function academicDashboard()
    {
        return Inertia::render('dashboard');
    }
}
