
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <>
            <Head title="Login - IKFST-IF" />

            <main className="min-h-screen bg-[#F7F6EF] flex items-center justify-center px-5 py-10">
                <div className="w-full max-w-md">

                    {/* Branding */}
                    <div className="flex items-center justify-center gap-3 mb-8">
                        <div className="w-12 h-12 rounded-2xl bg-[#C8E6C9] flex items-center justify-center">
                            <span className="text-2xl font-black text-[#20251F]">I</span>
                        </div>

                        <div>
                            <h1 className="text-xl font-extrabold tracking-tight text-[#20251F]">
                                IKFST-IF
                            </h1>
                            <p className="text-xs tracking-[0.2em] text-gray-500">
                                INFORMATIKA
                            </p>
                        </div>
                    </div>

                    {/* Login Card */}
                    <div className="bg-white border border-[#E6E8DC] rounded-3xl p-7 sm:p-9 shadow-[0_15px_50px_rgba(32,37,31,0.06)]">

                        <div className="mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-[#EAF4E8] flex items-center justify-center mb-5">
                                <svg
                                    className="w-7 h-7 text-[#426E49]"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.8"
                                        d="M12 14v2m-7 5h14a2 2 0 002-2v-9a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2zm12-13V7a5 5 0 00-10 0v2h10z"
                                    />
                                </svg>
                            </div>

                            <h2 className="text-3xl font-bold text-[#20251F] tracking-tight">
                                Selamat Datang!
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                Silakan login untuk melanjutkan ke akun Anda.
                            </p>
                        </div>

                        <form onSubmit={submit} className="space-y-5">

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-semibold text-[#20251F] mb-2">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="nama@email.com"
                                    autoComplete="email"
                                    required
                                    className="w-full px-4 py-3.5 rounded-xl border border-[#E0E3D9] bg-[#FCFCF9] text-[#20251F] placeholder:text-gray-400 outline-none transition focus:border-[#8CBF91] focus:ring-4 focus:ring-[#C8E6C9]/40"
                                />

                                {errors.email && (
                                    <p className="text-sm text-red-500 mt-2">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-sm font-semibold text-[#20251F] mb-2">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Masukkan password"
                                    autoComplete="current-password"
                                    required
                                    className="w-full px-4 py-3.5 rounded-xl border border-[#E0E3D9] bg-[#FCFCF9] text-[#20251F] placeholder:text-gray-400 outline-none transition focus:border-[#8CBF91] focus:ring-4 focus:ring-[#C8E6C9]/40"
                                />

                                {errors.password && (
                                    <p className="text-sm text-red-500 mt-2">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Remember */}
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                    className="w-4 h-4 accent-[#426E49] rounded"
                                />
                                <span className="text-sm text-gray-600">
                                    Ingat saya
                                </span>
                            </label>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full bg-[#263B2A] hover:bg-[#36583B] disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition duration-200 shadow-lg shadow-[#263B2A]/10"
                            >
                                {processing ? 'Memproses...' : 'Masuk ke Akun'}
                            </button>
                        </form>

                        {/* Register */}
                        <div className="mt-7 pt-6 border-t border-[#ECEDE7] text-center">
                            <p className="text-sm text-gray-500">
                                Belum punya akun?{' '}
                                <Link
                                    href="/register"
                                    className="font-semibold text-[#426E49] hover:text-[#263B2A] transition"
                                >
                                    Daftar sekarang
                                </Link>
                            </p>
                        </div>
                    </div>

                    <p className="text-center text-xs text-gray-400 mt-7">
                        IKFST-IF · Informatika
                    </p>
                </div>
            </main>
        </>
    );
}
