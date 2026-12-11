import { Link } from "@inertiajs/react";

export interface Ruangan {
  id: number;
  kelas: string;
  hari: string;
  mata_kuliah: string;
  jam_mulai: string;
  jam_selesai: string;
  nama_ruangan: string;
  dosen: string;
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
}

// "16:20:00" -> "16.20"
const formatJam = (jam: string) => jam.slice(0, 5).replace(":", ".");

// label pagination dari Laravel berisi entity HTML (&laquo; / &raquo;)
const formatLabel = (label: string) =>
  label
    .replace("&laquo; Previous", "←")
    .replace("Next &raquo;", "→")
    .replace("&laquo;", "←")
    .replace("&raquo;", "→");

export default function RuanganTable({ namaGedung, ruangans }: Props) {
  return (
    <div>
      <h1 className="text-2xl font-bold">Jadwal {namaGedung}</h1>
      <p className="mt-2 text-sm text-gray-500">
        {ruangans.total > 0
          ? `Menampilkan ${ruangans.from}–${ruangans.to} dari ${ruangans.total} jadwal`
          : "Belum ada jadwal."}
      </p>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E6E8DC] bg-white">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="bg-[#E6E8DC] text-[#263B2A]">
            <tr>
              <th className="px-4 py-3 font-semibold">Kelas</th>
              <th className="px-4 py-3 font-semibold">Hari</th>
              <th className="px-4 py-3 font-semibold">Mata Kuliah</th>
              <th className="px-4 py-3 font-semibold">Waktu</th>
              <th className="px-4 py-3 font-semibold">Ruang</th>
              <th className="px-4 py-3 font-semibold">Dosen</th>
            </tr>
          </thead>

          <tbody>
            {ruangans.data.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                  Belum ada data jadwal untuk {namaGedung}.
                </td>
              </tr>
            ) : (
              ruangans.data.map((r) => (
                <tr key={r.id} className="border-t border-[#E6E8DC] hover:bg-gray-50">
                  <td className="px-4 py-3 font-semibold">{r.kelas}</td>
                  <td className="px-4 py-3">{r.hari}</td>
                  <td className="px-4 py-3">{r.mata_kuliah}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {formatJam(r.jam_mulai)} - {formatJam(r.jam_selesai)}
                  </td>
                  <td className="px-4 py-3">{r.nama_ruangan}</td>
                  <td className="px-4 py-3">{r.dosen}</td>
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
            )
          )}
        </div>
      )}
    </div>
  );
}