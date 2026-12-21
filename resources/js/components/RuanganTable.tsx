import { Link, router } from "@inertiajs/react";
import { useState } from "react";

export interface Ruangan {
    id: number;
    kelas: string;
    hari: string;
    mata_kuliah: string;
    jam_mulai: string;
    jam_selesai: string;
    nama_ruangan: string;
    dosen: string;
    is_dipakai: boolean;
    can_manage: boolean;
}

export interface Paginated<T> {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
    from: number | null;
    to: number | null;
    total: number;
}

interface Props {
    namaGedung: string;
    ruangans: Paginated<Ruangan>;
    canEditStatus: boolean;
    filters: {
        kelas: string;
        hari: string;
        search: string;
    };
}
const formatJam = (jam: string) => jam.slice(0, 5).replace(":", ".");

const formatLabel = (label: string) =>
    label
        .replace("&laquo; Previous", "←")
        .replace("Next &raquo;", "→")
        .replace("&laquo;", "←")
        .replace("&raquo;", "→");

export default function RuanganTable({
    namaGedung,
    ruangans,
    canEditStatus,
    filters,
}: Props) {
    const [changingId, setChangingId] = useState<number | null>(null);
    const [search, setSearch] = useState(filters.search);

    const applyFilter = (key: string, value: string) => {
        const params = {
            kelas: filters.kelas,
            hari: filters.hari,
            search,
            [key]: value,
        };

        router.get(window.location.pathname, params, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const resetFilter = () => {
        setSearch("");

        router.get(
            window.location.pathname,
            {},
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const toggleStatus = (ruangan: Ruangan) => {
        setChangingId(ruangan.id);

        router.patch(
            `/ruangan/${ruangan.id}/status`,
            {
                is_dipakai: !ruangan.is_dipakai,
            },
            {
                preserveScroll: true,
                onFinish: () => setChangingId(null),
            },
        );
    };

    return (
        <div>
            <h1 className="text-2xl font-bold">Jadwal {namaGedung}</h1>
            {/* FILTER JADWAL */}
            <div className="mt-6 rounded-2xl border border-[#E6E8DC] bg-white p-5">
                <div className="flex flex-col gap-5">
                    {/* FILTER KELAS */}
                    <div>
                        <p className="mb-3 text-sm font-semibold text-[#263B2A]">
                            Filter Kelas
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {["", "A", "B", "C", "D"].map((kelas) => (
                                <button
                                    key={kelas || "semua"}
                                    type="button"
                                    onClick={() => applyFilter("kelas", kelas)}
                                    className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
                                        filters.kelas === kelas
                                            ? "bg-[#263B2A] text-white"
                                            : "border border-[#E6E8DC] bg-white text-[#263B2A] hover:bg-[#E6E8DC]"
                                    }`}
                                >
                                    {kelas || "Semua"}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* FILTER HARI */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-[#263B2A]">
                            Filter Hari
                        </label>

                        <select
                            value={filters.hari}
                            onChange={(e) =>
                                applyFilter("hari", e.target.value)
                            }
                            className="w-full rounded-lg border border-[#E6E8DC] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#263B2A] sm:w-64"
                        >
                            <option value="">Semua Hari</option>
                            {["Senin", "Selasa", "Rabu", "Kamis", "Jumat"].map(
                                (hari) => (
                                    <option key={hari} value={hari}>
                                        {hari}
                                    </option>
                                ),
                            )}
                        </select>
                    </div>

                    {/* SEARCH RUANGAN */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-[#263B2A]">
                            Cari Ruangan
                        </label>

                        <div className="flex flex-col gap-2 sm:flex-row">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        applyFilter("search", search);
                                    }
                                }}
                                placeholder="Cari nomor atau nama ruangan..."
                                className="w-full rounded-lg border border-[#E6E8DC] px-4 py-2.5 text-sm outline-none focus:border-[#263B2A] sm:max-w-md"
                            />

                            <button
                                type="button"
                                onClick={() => applyFilter("search", search)}
                                className="rounded-lg bg-[#263B2A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#344D38]"
                            >
                                Cari
                            </button>

                            <button
                                type="button"
                                onClick={resetFilter}
                                className="rounded-lg border border-[#E6E8DC] px-5 py-2.5 text-sm font-semibold text-[#263B2A] transition hover:bg-gray-50"
                            >
                                Reset
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <p className="mt-2 text-sm text-gray-500">
                {ruangans.total > 0
                    ? `Menampilkan ${ruangans.from}–${ruangans.to} dari ${ruangans.total} jadwal`
                    : "Belum ada jadwal."}
            </p>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E6E8DC] bg-white">
                <table className="w-full min-w-[1000px] text-left text-sm">
                    <thead className="bg-[#E6E8DC] text-[#263B2A]">
                        <tr>
                            <th className="px-4 py-3 font-semibold">Kelas</th>
                            <th className="px-4 py-3 font-semibold">Hari</th>
                            <th className="px-4 py-3 font-semibold">
                                Mata Kuliah
                            </th>
                            <th className="px-4 py-3 font-semibold">Waktu</th>
                            <th className="px-4 py-3 font-semibold">Ruang</th>
                            <th className="px-4 py-3 font-semibold">Dosen</th>
                            <th className="px-4 py-3 font-semibold">Status</th>
                            {canEditStatus && (
                                <th className="px-4 py-3 font-semibold">
                                    Aksi
                                </th>
                            )}
                        </tr>
                    </thead>

                    <tbody>
                        {ruangans.data.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={canEditStatus ? 8 : 7}
                                    className="px-4 py-10 text-center text-gray-500"
                                >
                                    Belum ada data jadwal untuk {namaGedung}.
                                </td>
                            </tr>
                        ) : (
                            ruangans.data.map((r) => (
                                <tr
                                    key={r.id}
                                    className="border-t border-[#E6E8DC] hover:bg-gray-50"
                                >
                                    <td className="px-4 py-3 font-semibold">
                                        {r.kelas}
                                    </td>
                                    <td className="px-4 py-3">{r.hari}</td>
                                    <td className="px-4 py-3">
                                        {r.mata_kuliah}
                                    </td>

                                    <td className="whitespace-nowrap px-4 py-3">
                                        {formatJam(r.jam_mulai)} -{" "}
                                        {formatJam(r.jam_selesai)}
                                    </td>

                                    <td className="px-4 py-3">
                                        {r.nama_ruangan}
                                    </td>
                                    <td className="px-4 py-3">{r.dosen}</td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                                r.is_dipakai
                                                    ? "bg-red-100 text-red-700"
                                                    : "bg-green-100 text-green-700"
                                            }`}
                                        >
                                            {r.is_dipakai
                                                ? "Dipakai"
                                                : "Tidak Dipakai"}
                                        </span>
                                    </td>

                                    {canEditStatus && (
                                        <td className="px-4 py-3">
                                            {r.can_manage && (
                                                <button
                                                    type="button"
                                                    disabled={
                                                        changingId === r.id
                                                    }
                                                    onClick={() =>
                                                        toggleStatus(r)
                                                    }
                                                    className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition disabled:opacity-50 ${
                                                        r.is_dipakai
                                                            ? "bg-red-600 text-white hover:bg-red-700"
                                                            : "bg-green-700 text-white hover:bg-green-800"
                                                    }`}
                                                >
                                                    {changingId === r.id
                                                        ? "Memproses..."
                                                        : r.is_dipakai
                                                          ? "Tandai Tidak Dipakai"
                                                          : "Tandai Dipakai"}
                                                </button>
                                            )}
                                        </td>
                                    )}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {ruangans.links.length > 3 && (
                <div className="mt-6 flex flex-wrap gap-2">
                    {ruangans.links.map((link, i) =>
                        link.url ? (
                            <Link
                                key={i}
                                href={link.url}
                                preserveScroll
                                className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                                    link.active
                                        ? "border-[#263B2A] bg-[#263B2A] text-white"
                                        : "border-[#E6E8DC] bg-white hover:border-[#263B2A]"
                                }`}
                            >
                                {formatLabel(link.label)}
                            </Link>
                        ) : (
                            <span
                                key={i}
                                className="rounded-lg border border-[#E6E8DC] px-3 py-1.5 text-sm text-gray-400"
                            >
                                {formatLabel(link.label)}
                            </span>
                        ),
                    )}
                </div>
            )}
        </div>
    );
}
