<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Notifications\Notifiable;
use App\Models\Ruangan;


class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'nama',
        'kelas',
        'nim',
        'email',
        'password',
        'is_admin',
        'is_kosma',
        'is_dosen',
        'is_pj',
        'is_active',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_kosma' => 'boolean',
            'is_dosen' => 'boolean',
            'is_admin' => 'boolean',
            'is_pj' => 'boolean',
            'is_active' => 'boolean',
        ];
    }


    public function canManageRuangan(Ruangan $ruangan): bool
    {
        if ($this->is_superAdmin || $this->is_admin) {
            return true;
        }

        if ($this->is_kosma || $this->is_pj) {
            return filled($this->kelas)
                && strcasecmp(trim($this->kelas), trim($ruangan->kelas ?? '')) === 0;
        }

        return false;
    }
}
