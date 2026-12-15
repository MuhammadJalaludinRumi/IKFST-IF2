<?php

namespace App\Http\Controllers;

use App\Models\Gedung;
use App\Models\Ruangan;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GedungController extends Controller
{
    public function show(Request $request, string $slug)
    {
        $gedung = Gedung::where('slug', $slug)->firstOrFail();

        if ($slug === 'gedung-r') {
            $page = 'gedungR/index';
        } elseif ($slug === 'gedung-fst') {
            $page = 'gedungFST/index';
        } else {
            abort(404);
        }

        $validated = $request->validate([
            'kelas' => ['nullable', 'string', 'max:20'],
            'hari' => ['nullable', 'in:Senin,Selasa,Rabu,Kamis,Jumat'],
            'search' => ['nullable', 'string', 'max:100'],
        ]);

        // Postgres: LIKE case-sensitive, jadi pakai ILIKE. MySQL tetap LIKE.
        $likeOperator = $gedung->getConnection()->getDriverName() === 'pgsql'
            ? 'ilike'
            : 'like';

        $ruangans = $gedung->ruangans()
            ->when($validated['kelas'] ?? null, function ($query, $kelas) {
                $query->where('kelas', $kelas);
            })
            ->when($validated['hari'] ?? null, function ($query, $hari) {
                $query->where('hari', $hari);
            })
            ->when($validated['search'] ?? null, function ($query, $search) use ($likeOperator) {
                $query->where('nama_ruangan', $likeOperator, "%{$search}%");
            })
            // Pengganti FIELD() MySQL, kompatibel dengan MySQL dan Postgres
            ->orderByRaw("CASE hari
                WHEN 'Senin' THEN 1
                WHEN 'Selasa' THEN 2
                WHEN 'Rabu' THEN 3
                WHEN 'Kamis' THEN 4
                WHEN 'Jumat' THEN 5
                ELSE 6
            END")
            ->orderBy('jam_mulai')
            ->orderBy('kelas')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render($page, [
            'gedung' => $gedung,
            'ruangans' => $ruangans,
            'filters' => [
                'kelas' => $validated['kelas'] ?? '',
                'hari' => $validated['hari'] ?? '',
                'search' => $validated['search'] ?? '',
            ],
        ]);
    }

    public function updateStatus(Request $request, Ruangan $ruangan)
    {
        $user = $request->user();

        abort_unless(
            $user->is_kosma ||
                $user->is_dosen ||
                $user->is_admin ||
                $user->is_superAdmin,
            403,
            'Kamu tidak memiliki akses untuk mengubah status ruangan.'
        );

        $validated = $request->validate([
            'is_dipakai' => ['required', 'boolean'],
        ]);

        $ruangan->update([
            'is_dipakai' => $validated['is_dipakai'],
        ]);

        return back()->with('success', 'Status ruangan berhasil diperbarui.');
    }
}