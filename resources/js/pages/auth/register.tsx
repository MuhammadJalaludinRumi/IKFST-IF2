
import { Head, Link, useForm } from '@inertiajs/react';
import AuthLayout from '@/layouts/auth-layout';
import { FormEvent } from 'react';

type RegisterData = {
    nama: string;
    kelas: string;
    email: string;
    email_confirmation: string;
    password: string;
    password_confirmation: string;
};

export default function Register() {
    const { data, setData, post, processing, errors } =
        useForm<RegisterData>({
            nama: '',
            kelas: '',
            email: '',
            email_confirmation: '',
            password: '',
            password_confirmation: '',
        });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/register');
    };

    return (
        <AuthLayout>
            <Head title="Registrasi - IKFST-IF" />

            <div className="mb-7 text-center">
                <h1 className="text-3xl font-extrabold text-[#174765]">
                    IKFST-IF
                </h1>

                <p className="mt-1 text-xs tracking-[3px] text-gray-500">
                    INFORMATIKA
                </p>

                <h2 className="mt-6 text-2xl font-bold text-gray-900">
                    Buat Akun Baru
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    Lengkapi data untuk mendaftar.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <label className="mb-1.5 block text-sm font-medium">
                        Nama lengkap
                    </label>

                    <input
                        value={data.nama}
                        onChange={e => setData('nama', e.target.value)}
                        placeholder="Nama lengkap"
                        required
                        className="auth-input"
                    />

                    {errors.nama && (
                        <p className="auth-error">{errors.nama}</p>
                    )}
                </div>

                <div>
                    <label className="mb-1.5 block text-sm font-medium">
                        Kelas
                    </label>

                    <input
                        value={data.kelas}
                        onChange={e => setData('kelas', e.target.value)}
                        placeholder="Contoh: IF-3A"
                        className="auth-input"
                    />

                    {errors.kelas && (
                        <p className="auth-error">{errors.kelas}</p>
                    )}
                </div>

                <div>
                    <label className="mb-1.5 block text-sm font-medium">
                        Email
                    </label>

                    <input
                        type="email"
                        value={data.email}
                        onChange={e => setData('email', e.target.value)}
                        placeholder="nama@email.com"
                        required
                        className="auth-input"
                    />

                    {errors.email && (
                        <p className="auth-error">{errors.email}</p>
                    )}
                </div>

                <div>
                    <label className="mb-1.5 block text-sm font-medium">
                        Konfirmasi email
                    </label>

                    <input
                        type="email"
                        value={data.email_confirmation}
                        onChange={e =>
                            setData('email_confirmation', e.target.value)
                        }
                        placeholder="Ulangi email"
                        required
                        className="auth-input"
                    />
                </div>

                <div>
                    <label className="mb-1.5 block text-sm font-medium">
                        Password
                    </label>

                    <input
                        type="password"
                        value={data.password}
                        onChange={e => setData('password', e.target.value)}
                        placeholder="Minimal 8 karakter"
                        required
                        className="auth-input"
                    />

                    {errors.password && (
                        <p className="auth-error">{errors.password}</p>
                    )}
                </div>

                <div>
                    <label className="mb-1.5 block text-sm font-medium">
                        Konfirmasi password
                    </label>

                    <input
                        type="password"
                        value={data.password_confirmation}
                        onChange={e =>
                            setData('password_confirmation', e.target.value)
                        }
                        placeholder="Ulangi password"
                        required
                        className="auth-input"
                    />
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full rounded-lg bg-[#174765] py-3 text-sm font-semibold text-white transition hover:bg-[#10364d] disabled:opacity-50"
                >
                    {processing ? 'Memproses...' : 'Daftar'}
                </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
                Sudah punya akun?{' '}
                <Link
                    href="/login"
                    className="font-semibold text-[#174765] hover:underline"
                >
                    Login
                </Link>
            </p>
        </AuthLayout>
    );
}
