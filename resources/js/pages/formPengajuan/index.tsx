import { Head, useForm, usePage } from "@inertiajs/react";
import type { FormEvent } from "react";
import AppLayout from "../../layouts/AppLayout";

interface Props {
    gedungs: {
        id: number;
        nama_gedung: string;
    }[];
    auth: {
        user: {
            nama: string;
            email: string;
            nim?: string | null;
            kelas?: string | null;
        };
    };
    flash?: {
        success?: string;
    };
}

export default function FormPengajuan({ gedungs }: Props) {
    const { auth, flash } = usePage<Props>().props;

    const { data, setData, post, processing, errors } = useForm({
        gedung_id: "",
        tanggal: "",
        jam_mulai: "",
        jam_selesai: "",
        mata_kuliah: "",
        jumlah_peserta: "",
        alasan: "",
    });

    function submit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post("/form-pengajuan");
    }

    const inputClass =
        "w-full rounded-xl border border-[#E6E8DC] bg-white px-4 py-3 text-sm text-[#20251F] outline-none transition focus:border-[#263B2A] focus:ring-2 focus:ring-[#263B2A]/10";

    const labelClass = "mb-2 block text-sm font-semibold text-[#20251F]";

    return (
        <>
            <Head title="Form Pengajuan Kelas" />

            <AppLayout userName={auth.user.nama} userEmail={auth.user.email}>
                <div className="mx-auto max-w-3xl">
                    <div className="mb-8">
                        <p className="text-sm font-medium text-[#64745F]">
                            Pengajuan Ruangan
                        </p>

                        <h1 className="mt-1 text-2xl font-bold text-[#20251F]">
                            Form Pengajuan Kelas
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Lengkapi informasi berikut untuk mengajukan
                            penggunaan ruang kelas.
                        </p>
                    </div>

                    {flash?.success && (
                        <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                            {flash.success}
                        </div>
                    )}

                    <form
                        onSubmit={submit}
                        className="rounded-2xl border border-[#E6E8DC] bg-white p-6 shadow-sm sm:p-8"
                    >
                        {/* INFORMASI PENGAJU */}
                        <div className="mb-8 space-y-4">
                            <h2 className="mb-1 font-bold text-[#263B2A]">
                                Informasi Pengaju
                            </h2>

                            <div>
                                <label className={labelClass}>
                                    Nama Pengaju
                                </label>
                                <input
                                    type="text"
                                    value={auth.user.nama}
                                    disabled
                                    className={`${inputClass} cursor-not-allowed bg-gray-50 text-gray-500`}
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className={labelClass}>NIM</label>
                                    <input
                                        type="text"
                                        value={auth.user.nim ?? "-"}
                                        disabled
                                        className={`${inputClass} cursor-not-allowed bg-gray-50 text-gray-500`}
                                    />
                                </div>

                                <div>
                                    <label className={labelClass}>Kelas</label>
                                    <input
                                        type="text"
                                        value={auth.user.kelas ?? "-"}
                                        disabled
                                        className={`${inputClass} cursor-not-allowed bg-gray-50 text-gray-500`}
                                    />
                                </div>
                            </div>

                            <p className="text-xs text-gray-400">
                                Data diambil otomatis dari akun yang sedang
                                login.
                            </p>
                        </div>

                        {/* DETAIL PENGAJUAN */}
                        <div className="space-y-5">
                            <h2 className="font-bold text-[#263B2A]">
                                Detail Pengajuan
                            </h2>

                            <div>
                                <label className={labelClass}>Gedung</label>

                                <select
                                    value={data.gedung_id}
                                    onChange={(e) =>
                                        setData("gedung_id", e.target.value)
                                    }
                                    className={inputClass}
                                >
                                    <option value="">Pilih gedung</option>

                                    {gedungs.map((gedung) => (
                                        <option
                                            key={gedung.id}
                                            value={gedung.id}
                                        >
                                            {gedung.nama_gedung}
                                        </option>
                                    ))}
                                </select>

                                {errors.gedung_id && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.gedung_id}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Tanggal Penggunaan
                                </label>

                                <input
                                    type="date"
                                    min={new Date().toLocaleDateString("en-CA")}
                                    value={data.tanggal}
                                    onChange={(e) =>
                                        setData("tanggal", e.target.value)
                                    }
                                    className={inputClass}
                                />

                                {errors.tanggal && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.tanggal}
                                    </p>
                                )}
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label className={labelClass}>
                                        Jam Mulai
                                    </label>

                                    <input
                                        type="time"
                                        value={data.jam_mulai}
                                        onChange={(e) =>
                                            setData("jam_mulai", e.target.value)
                                        }
                                        className={inputClass}
                                    />

                                    {errors.jam_mulai && (
                                        <p className="mt-1 text-xs text-red-600">
                                            {errors.jam_mulai}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        Jam Selesai
                                    </label>

                                    <input
                                        type="time"
                                        value={data.jam_selesai}
                                        onChange={(e) =>
                                            setData(
                                                "jam_selesai",
                                                e.target.value,
                                            )
                                        }
                                        className={inputClass}
                                    />

                                    {errors.jam_selesai && (
                                        <p className="mt-1 text-xs text-red-600">
                                            {errors.jam_selesai}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Mata Kuliah / Kegiatan
                                </label>

                                <input
                                    type="text"
                                    placeholder="Contoh: Pemrograman Web"
                                    value={data.mata_kuliah}
                                    onChange={(e) =>
                                        setData("mata_kuliah", e.target.value)
                                    }
                                    className={inputClass}
                                />

                                {errors.mata_kuliah && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.mata_kuliah}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Jumlah Peserta
                                </label>

                                <input
                                    type="number"
                                    min="1"
                                    placeholder="Masukkan jumlah peserta"
                                    value={data.jumlah_peserta}
                                    onChange={(e) =>
                                        setData(
                                            "jumlah_peserta",
                                            e.target.value,
                                        )
                                    }
                                    className={inputClass}
                                />

                                {errors.jumlah_peserta && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.jumlah_peserta}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Alasan Pengajuan
                                </label>

                                <textarea
                                    rows={4}
                                    placeholder="Jelaskan alasan penggunaan ruangan..."
                                    value={data.alasan}
                                    onChange={(e) =>
                                        setData("alasan", e.target.value)
                                    }
                                    className={inputClass}
                                />

                                {errors.alasan && (
                                    <p className="mt-1 text-xs text-red-600">
                                        {errors.alasan}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="mt-8 border-t border-[#E6E8DC] pt-6">
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-xl bg-[#263B2A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#354D39] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {processing
                                    ? "Mengirim Pengajuan..."
                                    : "Kirim Pengajuan"}
                            </button>
                        </div>
                    </form>
                </div>
            </AppLayout>
        </>
    );
}
