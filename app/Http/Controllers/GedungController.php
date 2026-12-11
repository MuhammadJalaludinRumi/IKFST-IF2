<?php

namespace App\Http\Controllers;

use App\Models\Gedung;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GedungController extends Controller
{
    public function show(Request $request, string $slug)
    {
        $gedung = Gedung::where('slug', $slug)->firstOrFail();

        $ruangans = $gedung->ruangans()
            ->orderByRaw("FIELD(hari,'Senin','Selasa','Rabu','Kamis','Jumat')")
            ->orderBy('jam_mulai')
            ->orderBy('kelas')
            ->paginate(10)
            ->withQueryString();

        if ($slug === 'gedung-r') {
            $page = 'gedungR/index';
        } elseif ($slug === 'gedung-fst') {
            $page = 'gedungFST/index';
        } else {
            abort(404);
        }

        return Inertia::render($page, [
            'gedung' => $gedung,
            'ruangans' => $ruangans,
        ]);
    }
}
