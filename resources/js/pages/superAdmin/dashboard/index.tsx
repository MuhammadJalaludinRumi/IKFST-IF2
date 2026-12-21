import { Head, Link } from "@inertiajs/react";
import AppLayout from "../../../layouts/AppLayout";

interface Props {
  auth: {
    user: {
      nama: string;
      email: string;
    };
  };
  stats: {
    totalUsers: number;
    totalAdmin: number;
    totalKosma: number;
    totalDosen: number;
  };
}

export default function SuperAdminDashboard({ auth, stats }: Props) {
  const user = auth.user;
  const menus = [
    {
      title: "Dashboard Admin",
      description: "Kelola pengajuan dan administrasi.",
      href: "/super-admin/admin-dashboard",
    },
    {
      title: "Dashboard Kosma & Dosen",
      description: "Lihat halaman akademik.",
      href: "/super-admin/academic-dashboard",
    },
    {
      title: "Pendataan Users",
      description: "Kelola akun dan hak akses pengguna.",
      href: "/super-admin/users",
    },
  ];

  const cards = [
    { title: "Total Users", value: stats.totalUsers },
    { title: "Admin", value: stats.totalAdmin },
    { title: "Kosma", value: stats.totalKosma },
    { title: "Dosen", value: stats.totalDosen },
  ];

  return (
    <AppLayout userName={user.nama} userEmail={user.email}>
      <Head title="Super Admin Dashboard" />

      <div className="space-y-8 p-6">
        <div>
          <p className="text-sm text-gray-500">Super Admin</p>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            Selamat datang, {auth.user.nama}.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm text-gray-500">{card.title}</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {card.value}
              </p>
            </div>
          ))}
        </div>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Menu Utama
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {menus.map((menu) => (
              <Link
                key={menu.title}
                href={menu.href}
                className="rounded-xl border border-gray-200 bg-white p-5 transition hover:border-green-600 hover:shadow-md"
              >
                <h3 className="font-semibold text-gray-900">{menu.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{menu.description}</p>
                <p className="mt-4 text-sm font-medium text-green-700">
                  Buka halaman →
                </p>
              </Link>
            ))}
          </div>
        </section>

        <div className="rounded-xl bg-green-50 p-5">
          <p className="font-medium text-green-900">Akun Super Admin</p>
          <p className="mt-1 text-sm text-green-800">
            {auth.user.nama} · {auth.user.email}
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
