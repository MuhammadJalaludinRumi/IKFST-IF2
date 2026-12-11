<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Pengajuan;
use App\Models\Notifikasi;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PengajuanController extends Controller
{
    private function checkAdmin(Request $request): void
    {
        abort_unless($request->user()?->is_admin, 403);
    }

    public function index(Request $request)
    {
        $this->checkAdmin($request);

        return Inertia::render('admin/index', [
            'pengajuans' => Pengajuan::with(['user', 'gedung'])
                ->latest()
                ->paginate(10)
                ->withQueryString(),
        ]);
    }

    public function updateStatus(Request $request, Pengajuan $pengajuan)
    {
        $this->checkAdmin($request);

        $validated = $request->validate([
            'status' => ['required', 'in:disetujui,ditolak'],
            'catatan_admin' => ['nullable', 'string', 'max:2000'],
        ]);

        if ($pengajuan->status !== 'menunggu') {
            return back()->withErrors([
                'status' => 'Pengajuan ini sudah diproses sebelumnya.',
            ]);
        }

        $pengajuan->update([
            'status' => $validated['status'],
            'catatan_admin' => $validated['catatan_admin'] ?? null,
        ]);

        $judul = $validated['status'] === 'disetujui'
            ? 'Pengajuan kelas disetujui'
            : 'Pengajuan kelas ditolak';

        $pesan = $validated['status'] === 'disetujui'
            ? "Pengajuan kelas untuk {$pengajuan->mata_kuliah} telah disetujui oleh Call Center."
            : "Pengajuan kelas untuk {$pengajuan->mata_kuliah} ditolak oleh Call Center.";

        Notifikasi::create([
            'user_id' => $pengajuan->user_id,
            'pengajuan_id' => $pengajuan->id,
            'judul' => $judul,
            'pesan' => $pesan,
        ]);

        return back()->with('success', 'Status pengajuan berhasil diperbarui.');
    }
}
