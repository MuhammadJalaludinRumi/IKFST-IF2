<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;

class RegisterController extends Controller
{
    public function create()
    {
        return Inertia::render('auth/register');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => ['required', 'string', 'max:255'],
            'kelas' => ['nullable', 'string', 'max:100'],

            'email' => ['required', 'email', 'max:255', 'confirmed', 'unique:users,email'],

            'password' => [
                'required',
                'confirmed',
                Password::min(8),
            ],
        ], [
            'email.confirmed' => 'Konfirmasi email tidak sama.',
            'email.unique' => 'Email sudah terdaftar.',
            'password.confirmed' => 'Konfirmasi password tidak sama.',
            'password.min' => 'Password minimal 8 karakter.',
        ]);

        User::create([
            'nama' => $validated['nama'],
            'kelas' => $validated['kelas'] ?? null,
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),

            // Role default untuk registrasi publik
            'is_kosma' => false,
            'is_dosen' => false,
            'is_admin' => false,
            'is_active' => true,
        ]);

        return redirect()
            ->route('login')
            ->with('success', 'Registrasi berhasil. Silakan login.');
    }
}
