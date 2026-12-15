import { Head, Link } from "@inertiajs/react";
import AppLayout from "../layouts/AppLayout";

interface DashboardProps {
  auth: {
    user: {
      nama: string;
      email: string;
      is_kosma: boolean;
      is_dosen: boolean;
      is_admin: boolean;
      is_superAdmin: boolean;
    };
  };
}

export default function Dashboard({ auth }: DashboardProps) {
  const user = auth.user;

  const canSubmitForm = user.is_kosma || user.is_dosen || user.is_superAdmin;

  const menus = [
    {
      title: "Gedung R",
      description: "Lihat informasi dan ketersediaan ruang Gedung R.",
      href: "/gedung-r",
    },
    {
      title: "Gedung FST",
      description: "Lihat informasi dan ketersediaan ruang Gedung FST.",
      href: "/gedung-fst",
    },
    ...(canSubmitForm
      ? [
          {
            title: "Form Pengajuan",
            description: "Ajukan permohonan penggunaan ruang kelas.",
            href: "/form-pengajuan",
          },
        ]
      : []),
  ];

  return (
    <>
      <Head title="Dashboard" />

      <AppLayout userName={user.nama} userEmail={user.email}>
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>

          <p className="mt-2 text-sm text-gray-500">
            Selamat datang, {user.nama}.
          </p>

          <div
            className={`mt-8 grid gap-5 sm:grid-cols-2 ${
              canSubmitForm
                ? "lg:grid-cols-3"
                : "lg:grid-cols-2 lg:max-w-4xl lg:mx-auto"
            }`}
          >
            {menus.map((menu) => (
              <Link
                key={menu.title}
                href={menu.href}
                className="group rounded-2xl border border-[#E6E8DC] bg-white p-6 transition hover:-translate-y-1 hover:border-[#263B2A] hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6E8DC] text-[#263B2A]">
                  <span className="text-xl font-bold">
                    {menu.title === "Gedung R"
                      ? "R"
                      : menu.title === "Gedung FST"
                        ? "F"
                        : "＋"}
                  </span>
                </div>

                <h2 className="mt-5 text-lg font-bold">{menu.title}</h2>

                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  {menu.description}
                </p>

                <p className="mt-5 text-sm font-semibold text-[#263B2A]">
                  Buka halaman →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </AppLayout>
    </>
  );
}