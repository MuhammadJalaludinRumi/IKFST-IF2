<?php

namespace App\Http\Controllers\SuperAdmin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $users = User::query()
            ->where('is_superAdmin', false)
            ->when($request->search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('nama', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('nim', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(10)
            ->withQueryString()
            ->through(fn ($user) => [
                'id' => $user->id,
                'nama' => $user->nama,
                'kelas' => $user->kelas,
                'nim' => $user->nim,
                'email' => $user->email,
                'is_admin' => $user->is_admin,
                'is_kosma' => $user->is_kosma,
                'is_dosen' => $user->is_dosen,
                'is_pj' => $user->is_pj,
                'is_active' => $user->is_active,
            ]);

        return Inertia::render('superAdmin/users/index', [
            'users' => $users,
            'filters' => [
                'search' => $request->search,
            ],
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => ['required', 'string', 'max:255'],
            'kelas' => ['nullable', 'string', 'max:255'],
            'nim' => ['nullable', 'string', 'max:30', 'unique:users,nim'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
            'is_admin' => ['required', 'boolean'],
            'is_kosma' => ['required', 'boolean'],
            'is_dosen' => ['required', 'boolean'],
            'is_pj' => ['required', 'boolean'],
            'is_active' => ['required', 'boolean'],
        ]);

        // password otomatis di-hash oleh cast 'hashed' di model User
        User::create($validated);

        return back()->with('success', 'User berhasil ditambahkan.');
    }

    public function update(Request $request, User $user)
    {
        abort_if($user->is_superAdmin, 403, 'Akun Super Admin tidak dapat diubah.');

        $validated = $request->validate([
            'nama' => ['required', 'string', 'max:255'],
            'kelas' => ['nullable', 'string', 'max:255'],
            'nim' => [
                'nullable',
                'string',
                'max:30',
                Rule::unique('users', 'nim')->ignore($user->id),
            ],
            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique('users', 'email')->ignore($user->id),
            ],
            'is_admin' => ['required', 'boolean'],
            'is_kosma' => ['required', 'boolean'],
            'is_dosen' => ['required', 'boolean'],
            'is_pj' => ['required', 'boolean'],
            'is_active' => ['required', 'boolean'],
        ]);

        $user->update($validated);

        return back()->with('success', 'Data user berhasil diperbarui.');
    }

    public function destroy(User $user)
    {
        abort_if($user->is_superAdmin, 403, 'Akun Super Admin tidak dapat dihapus.');

        $user->delete();

        return back()->with('success', 'User berhasil dihapus.');
    }
}