<?php

namespace App\Http\Controllers;

use App\Models\Gedung;
use App\Models\Pengajuan;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PengajuanController extends Controller
{
    private function authorizePengajuan(Request $request): void
    {
        $user = $request->user();

        abort_unless(
            $user && ($user->is_kosma || $user->is_dosen|| $user->is_pj || $user->is_superAdmin),
            403,
            'Kamu tidak memiliki akses ke halaman ini.'
        );
    }

    public function create(Request $request)
    {
        $this->authorizePengajuan($request);

        return Inertia::render('formPengajuan/index', [
            'gedungs' => Gedung::select('id', 'nama_gedung')
                ->orderBy('nama_gedung')
                ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $this->authorizePengajuan($request);

        $validated = $request->validate([
            'gedung_id' => ['required', 'exists:gedungs,id'],
            'tanggal' => ['required', 'date', 'after_or_equal:today'],
            'jam_mulai' => ['required', 'date_format:H:i'],
            'jam_selesai' => [
                'required',
                'date_format:H:i',
                'after:jam_mulai',
            ],
            'mata_kuliah' => ['required', 'string', 'max:255'],
            'jumlah_peserta' => ['required', 'integer', 'min:1'],
            'alasan' => ['required', 'string', 'max:2000'],
        ]);

        Pengajuan::create([
            ...$validated,
            'user_id' => $request->user()->id,
            'status' => 'menunggu',
        ]);

        return redirect()
            ->route('pengajuan.create')
            ->with('success', 'Pengajuan kelas berhasil dikirim.');
    }
}
