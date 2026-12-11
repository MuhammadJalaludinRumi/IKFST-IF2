<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Pengajuan;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->is_admin) {
            $pengajuans = Pengajuan::with(['user', 'gedung'])
                ->latest()
                ->paginate(10)
                ->withQueryString();

            return Inertia::render('admin/index', [
                'pengajuans' => $pengajuans,
            ]);
        }

        return Inertia::render('dashboard');
    }
}
