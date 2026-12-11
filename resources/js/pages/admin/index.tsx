import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";
import AppLayout from "../../layouts/AppLayout";

interface Pengajuan {
  id: number;
  tanggal: string;
  jam_mulai: string;
  jam_selesai: string;
  mata_kuliah: string;
  jumlah_peserta: number;
  alasan: string;
  status: "menunggu" | "disetujui" | "ditolak";
  catatan_admin: string | null;
  user: {
    nama: string;
    email: string;
  };
  gedung: {
    nama_gedung: string;
  };
}

interface Props {
  pengajuans: {
    data: Pengajuan[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    links: {
      url: string | null;
      label: string;
      active: boolean;
    }[];
  };
  auth: {
    user: {
      nama: string;
      email: string;
    };
  };
}

export default function AdminDashboard({ pengajuans, auth }: Props) {
  const menunggu = pengajuans.data.filter(
    (item) => item.status === "menunggu",
  ).length;
  const [confirmation, setConfirmation] = useState<{
    id: number;
    status: "disetujui" | "ditolak";
    mataKuliah: string;
  } | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);

  function updateStatus() {
    if (!confirmation) return;

    router.patch(
      `/admin/pengajuan/${confirmation.id}/status`,
      {
        status: confirmation.status,
      },
      {
        onStart: () => setIsProcessing(true),
        onSuccess: () => setConfirmation(null),
        onFinish: () => setIsProcessing(false),
      },
    );
  }

  return (
    <>
      <Head title="Call Center" />

      <AppLayout userName={auth.user.nama} userEmail={auth.user.email}>
        <div>
          <div className="mb-8">
            <p className="text-sm font-medium text-[#64745F]">Panel Admin</p>

            <h1 className="mt-1 text-2xl font-bold text-[#20251F]">
              Call Center
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Kelola dan proses pengajuan penggunaan ruang kelas.
            </p>
          </div>

          {/* STATISTIK */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E6E8DC] bg-white p-5">
              <p className="text-sm text-gray-500">Total Pengajuan</p>

              <p className="mt-2 text-3xl font-bold text-[#20251F]">
                {pengajuans.total}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6E8DC] bg-white p-5">
              <p className="text-sm text-gray-500">Menunggu Diproses</p>

              <p className="mt-2 text-3xl font-bold text-amber-600">
                {menunggu}
              </p>
            </div>
          </div>

          {/* TABEL */}
          <div className="overflow-hidden rounded-2xl border border-[#E6E8DC] bg-white shadow-sm">
            <div className="border-b border-[#E6E8DC] px-6 py-5">
              <h2 className="font-bold text-[#20251F]">
                Daftar Pengajuan Kelas
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Maksimal 10 pengajuan per halaman.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-left text-sm">
                <thead className="bg-[#F7F6EF] text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-5 py-4">Pengaju</th>
                    <th className="px-5 py-4">Kegiatan</th>
                    <th className="px-5 py-4">Gedung</th>
                    <th className="px-5 py-4">Tanggal & Jam</th>
                    <th className="px-5 py-4">Peserta</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Aksi</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#E6E8DC]">
                  {pengajuans.data.length > 0 ? (
                    pengajuans.data.map((item) => (
                      <tr key={item.id} className="hover:bg-[#FAFAF5]">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-[#20251F]">
                            {item.user.nama}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {item.user.email}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-medium">{item.mata_kuliah}</p>
                          <p className="mt-1 max-w-48 truncate text-xs text-gray-500">
                            {item.alasan}
                          </p>
                        </td>

                        <td className="px-5 py-4">{item.gedung.nama_gedung}</td>

                        <td className="px-5 py-4">
                          <p>{item.tanggal}</p>
                          <p className="mt-1 text-xs text-gray-500">
                            {item.jam_mulai} - {item.jam_selesai}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          {item.jumlah_peserta} orang
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              item.status === "menunggu"
                                ? "bg-amber-100 text-amber-700"
                                : item.status === "disetujui"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                            }`}
                          >
                            {item.status.charAt(0).toUpperCase() +
                              item.status.slice(1)}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          {item.status === "menunggu" ? (
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmation({
                                    id: item.id,
                                    status: "disetujui",
                                    mataKuliah: item.mata_kuliah,
                                  })
                                }
                                className="rounded-lg bg-[#263B2A] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#354D39]"
                              >
                                Terima
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmation({
                                    id: item.id,
                                    status: "ditolak",
                                    mataKuliah: item.mata_kuliah,
                                  })
                                }
                                className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                              >
                                Tolak
                              </button>
                            </div>
                          ) : (
                            <span className="text-xs text-gray-400">
                              Sudah diproses
                            </span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-6 py-16 text-center">
                        <p className="font-semibold text-gray-600">
                          Belum ada pengajuan kelas
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          Pengajuan baru akan muncul di sini.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            <div className="flex flex-col gap-4 border-t border-[#E6E8DC] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-gray-500">
                Menampilkan {pengajuans.from ?? 0}–{pengajuans.to ?? 0} dari{" "}
                {pengajuans.total} pengajuan
              </p>

              <div className="flex flex-wrap gap-2">
                {pengajuans.links.map((link, index) => (
                  <Link
                    key={index}
                    href={link.url ?? "#"}
                    preserveScroll
                    className={`rounded-lg px-3 py-2 text-xs font-medium ${
                      !link.url
                        ? "pointer-events-none bg-gray-100 text-gray-300"
                        : link.active
                          ? "bg-[#263B2A] text-white"
                          : "border border-[#E6E8DC] text-[#263B2A] hover:bg-[#F7F6EF]"
                    }`}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* POPUP KONFIRMASI */}
        {confirmation && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
              {/* ICON DAN HEADER */}
              <div className="px-6 pt-7 text-center">
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
                    confirmation.status === "disetujui"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {confirmation.status === "disetujui" ? (
                    <svg
                      className="h-8 w-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m5 12 4 4L19 6"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="h-8 w-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18 18 6M6 6l12 12"
                      />
                    </svg>
                  )}
                </div>

                <h2 className="mt-5 text-xl font-bold text-[#20251F]">
                  {confirmation.status === "disetujui"
                    ? "Setujui Pengajuan?"
                    : "Tolak Pengajuan?"}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  {confirmation.status === "disetujui"
                    ? "Apakah lu yakin ingin menyetujui pengajuan kelas ini?"
                    : "Apakah lu yakin ingin menolak pengajuan kelas ini?"}
                </p>
              </div>

              {/* DETAIL PENGAJUAN */}
              <div className="mx-6 mt-5 rounded-xl bg-[#F7F6EF] p-4">
                <p className="text-xs font-medium text-gray-500">
                  Mata Kuliah / Kegiatan
                </p>
                <p className="mt-1 font-semibold text-[#20251F]">
                  {confirmation.mataKuliah}
                </p>
              </div>

              {/* BUTTON */}
              <div className="flex gap-3 p-6">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => setConfirmation(null)}
                  className="flex-1 rounded-xl border border-[#E6E8DC] px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Batal
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={updateStatus}
                  className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                    confirmation.status === "disetujui"
                      ? "bg-[#263B2A] hover:bg-[#354D39]"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  {isProcessing
                    ? "Memproses..."
                    : confirmation.status === "disetujui"
                      ? "Ya, Setujui"
                      : "Ya, Tolak"}
                </button>
              </div>
            </div>
          </div>
        )}
      </AppLayout>
    </>
  );
}
