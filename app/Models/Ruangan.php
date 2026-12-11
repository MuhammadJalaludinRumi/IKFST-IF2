<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Ruangan extends Model
{
    protected $fillable = [
        'gedung_id',
        'kelas',
        'hari',
        'mata_kuliah',
        'jam_mulai',
        'jam_selesai',
        'nama_ruangan',
        'dosen',
    ];

    public function gedung()
    {
        return $this->belongsTo(Gedung::class);
    }
}
