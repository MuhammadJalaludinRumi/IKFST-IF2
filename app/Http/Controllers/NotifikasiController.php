<?php

namespace App\Http\Controllers;

use App\Models\Notifikasi;
use Illuminate\Http\Request;

class NotifikasiController extends Controller
{
    public function markAsRead(Request $request, Notifikasi $notifikasi)
    {
        abort_unless(
            $notifikasi->user_id === $request->user()->id,
            403
        );

        $notifikasi->update([
            'sudah_dibaca' => true,
        ]);

        return back();
    }
}
