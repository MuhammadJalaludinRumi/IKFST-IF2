<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use App\Models\Notifikasi;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function share(Request $request): array
    {
        return [
            ...parent::share($request),

            'auth' => [
                'user' => fn () => $request->user()
                    ?->only([
                        'id',
                        'nama',
                        'email',
                        'kelas',
                        'nim',
                        'is_kosma',
                        'is_dosen',
                        'is_admin',
                        'is_superAdmin',
                        'is_pj',
                    ]),
            ],

            'notifikasis' => fn () => $request->user()
                ? Notifikasi::where('user_id', $request->user()->id)
                    ->latest()
                    ->take(5)
                    ->get([
                        'id',
                        'judul',
                        'pesan',
                        'sudah_dibaca',
                        'created_at',
                    ])
                : [],

            'flash' => [
                'success' => fn () => $request->session()->get('success'),
            ],
        ];
    }
}
