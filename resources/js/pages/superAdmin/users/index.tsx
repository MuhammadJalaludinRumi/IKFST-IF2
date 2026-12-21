import { Head, router, useForm } from "@inertiajs/react";
import AppLayout from "../../../layouts/AppLayout";
import { useState } from "react";

interface User {
    id: number;
    nama: string;
    kelas: string | null;
    nim: string | null;
    email: string;
    is_admin: boolean;
    is_kosma: boolean;
    is_dosen: boolean;
    is_pj: boolean;
    is_active: boolean;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedUsers {
    data: User[];
    current_page: number;
    last_page: number;
    total: number;
    links: PaginationLink[];
}

interface Props {
    auth: {
        user: {
            nama: string;
            email: string;
        };
    };
    users: PaginatedUsers;
    filters: {
        search: string | null;
    };
}

interface UserForm {
    nama: string;
    kelas: string;
    nim: string;
    email: string;
    password: string;
    is_admin: boolean;
    is_kosma: boolean;
    is_dosen: boolean;
    is_pj: boolean;
    is_active: boolean;
}

const initialForm: UserForm = {
    nama: "",
    kelas: "",
    nim: "",
    email: "",
    password: "",
    is_admin: false,
    is_kosma: false,
    is_dosen: false,
    is_pj: false,
    is_active: true,
};

export default function UsersIndex({ auth, users, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? "");
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);

    const form = useForm<UserForm>(initialForm);

    function openCreateModal() {
        setEditingUser(null);
        form.reset();
        form.clearErrors();
        setShowModal(true);
    }

    function openEditModal(user: User) {
        setEditingUser(user);
        form.clearErrors();

        form.setData({
            nama: user.nama,
            kelas: user.kelas ?? "",
            nim: user.nim ?? "",
            email: user.email,
            password: "",
            is_admin: user.is_admin,
            is_kosma: user.is_kosma,
            is_dosen: user.is_dosen,
            is_pj: user.is_pj,
            is_active: user.is_active,
        });

        setShowModal(true);
    }

    function closeModal() {
        setShowModal(false);
        setEditingUser(null);
        form.reset();
        form.clearErrors();
    }

    function handleSearch(e: React.FormEvent) {
        e.preventDefault();

        router.get(
            "/super-admin/users",
            { search },
            {
                preserveState: true,
                replace: true,
            }
        );
    }

    function submitForm(e: React.FormEvent) {
        e.preventDefault();

        if (editingUser) {
            form.put(`/super-admin/users/${editingUser.id}`, {
                onSuccess: () => closeModal(),
            });
        } else {
            form.post("/super-admin/users", {
                onSuccess: () => closeModal(),
            });
        }
    }

    function deleteUser(user: User) {
        const confirmed = window.confirm(
            `Yakin ingin menghapus akun ${user.nama}?`
        );

        if (!confirmed) return;

        router.delete(`/super-admin/users/${user.id}`);
    }

    return (
        <AppLayout userName={auth.user.nama} userEmail={auth.user.email}>
            <Head title="Pendataan Users" />

            <div className="space-y-6 p-6">
                {/* HEADER */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-sm font-medium text-green-700">
                            Super Admin
                        </p>

                        <h1 className="text-2xl font-bold text-gray-900">
                            Pendataan Users
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            Kelola akun dan hak akses pengguna.
                        </p>
                    </div>

                    <button
                        onClick={openCreateModal}
                        className="rounded-xl bg-[#263B2A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1c2d20]"
                    >
                        + Tambah User
                    </button>
                </div>

                {/* STATISTIK */}
                <div className="grid gap-4 sm:grid-cols-3">
                    <StatCard title="Total Users" value={users.total} />

                    <StatCard
                        title="Halaman"
                        value={`${users.current_page} / ${users.last_page}`}
                    />

                    <StatCard
                        title="Data Ditampilkan"
                        value={users.data.length}
                    />
                </div>

                {/* TABEL */}
                <div className="overflow-hidden rounded-2xl border border-[#E6E8DC] bg-white">
                    <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="font-bold text-gray-900">
                                Daftar Pengguna
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Daftar akun selain Super Admin.
                            </p>
                        </div>

                        <form onSubmit={handleSearch} className="flex gap-2">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama, email, atau NIM..."
                                className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm outline-none focus:border-green-700 sm:w-64"
                            />

                            <button
                                type="submit"
                                className="rounded-lg bg-[#263B2A] px-4 py-2 text-sm font-medium text-white"
                            >
                                Cari
                            </button>
                        </form>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                <tr>
                                    <th className="px-5 py-4">Pengguna</th>
                                    <th className="px-5 py-4">NIM</th>
                                    <th className="px-5 py-4">Kelas</th>
                                    <th className="px-5 py-4">Role</th>
                                    <th className="px-5 py-4">Status</th>
                                    <th className="px-5 py-4 text-right">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {users.data.length > 0 ? (
                                    users.data.map((user) => (
                                        <tr
                                            key={user.id}
                                            className="transition hover:bg-gray-50"
                                        >
                                            <td className="px-5 py-4">
                                                <p className="font-semibold text-gray-900">
                                                    {user.nama}
                                                </p>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    {user.email}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4 text-gray-600">
                                                {user.nim || "-"}
                                            </td>

                                            <td className="px-5 py-4 text-gray-600">
                                                {user.kelas || "-"}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex flex-wrap gap-1">
                                                    {user.is_admin && (
                                                        <RoleBadge label="Admin" />
                                                    )}

                                                    {user.is_kosma && (
                                                        <RoleBadge label="Kosma" />
                                                    )}

                                                    {user.is_pj && (
                                                        <RoleBadge label="PJ" />
                                                    )}

                                                    {user.is_dosen && (
                                                        <RoleBadge label="Dosen" />
                                                    )}

                                                    {!user.is_admin &&
                                                        !user.is_kosma &&
                                                        !user.is_pj &&
                                                        !user.is_dosen && (
                                                            <RoleBadge label="User" />
                                                        )}
                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                        user.is_active
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-red-100 text-red-700"
                                                    }`}
                                                >
                                                    {user.is_active
                                                        ? "Aktif"
                                                        : "Nonaktif"}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={() =>
                                                            openEditModal(user)
                                                        }
                                                        className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            deleteUser(user)
                                                        }
                                                        className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="px-5 py-12 text-center text-gray-500"
                                        >
                                            Tidak ada pengguna ditemukan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* PAGINATION */}
                    <div className="flex flex-col justify-between gap-4 border-t border-gray-100 p-5 sm:flex-row sm:items-center">
                        <p className="text-sm text-gray-500">
                            Total {users.total} pengguna
                        </p>

                        <div className="flex flex-wrap gap-1">
                            {users.links.map((link, index) => (
                                <button
                                    key={index}
                                    disabled={!link.url}
                                    onClick={() => {
                                        if (link.url) {
                                            router.visit(link.url, {
                                                preserveState: true,
                                            });
                                        }
                                    }}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                    className={`rounded-lg border px-3 py-2 text-xs ${
                                        link.active
                                            ? "border-[#263B2A] bg-[#263B2A] text-white"
                                            : "border-gray-200 text-gray-600 hover:bg-gray-50"
                                    } disabled:cursor-not-allowed disabled:opacity-40`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* MODAL TAMBAH / EDIT */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
                    <div className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-xl">
                        <div className="flex items-center justify-between border-b p-6">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    {editingUser
                                        ? "Edit Pengguna"
                                        : "Tambah Pengguna"}
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Atur data dan hak akses pengguna.
                                </p>
                            </div>

                            <button
                                onClick={closeModal}
                                className="text-xl text-gray-400 hover:text-gray-700"
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={submitForm} className="space-y-5 p-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <FormField
                                    label="Nama"
                                    value={form.data.nama}
                                    onChange={(value) =>
                                        form.setData("nama", value)
                                    }
                                    error={form.errors.nama}
                                />

                                <FormField
                                    label="NIM"
                                    value={form.data.nim}
                                    onChange={(value) =>
                                        form.setData("nim", value)
                                    }
                                    error={form.errors.nim}
                                />

                                <FormField
                                    label="Kelas"
                                    value={form.data.kelas}
                                    onChange={(value) =>
                                        form.setData("kelas", value)
                                    }
                                    error={form.errors.kelas}
                                />

                                <FormField
                                    label="Email"
                                    type="email"
                                    value={form.data.email}
                                    onChange={(value) =>
                                        form.setData("email", value)
                                    }
                                    error={form.errors.email}
                                />

                                {!editingUser && (
                                    <FormField
                                        label="Password"
                                        type="password"
                                        value={form.data.password}
                                        onChange={(value) =>
                                            form.setData("password", value)
                                        }
                                        error={form.errors.password}
                                    />
                                )}
                            </div>

                            <div className="rounded-xl border border-gray-200 p-4">
                                <h3 className="mb-3 font-semibold text-gray-900">
                                    Hak Akses
                                </h3>

                                <div className="space-y-3">
                                    <RoleCheckbox
                                        label="Admin"
                                        checked={form.data.is_admin}
                                        onChange={(value) =>
                                            form.setData("is_admin", value)
                                        }
                                    />

                                    <RoleCheckbox
                                        label="Kosma"
                                        checked={form.data.is_kosma}
                                        onChange={(value) =>
                                            form.setData("is_kosma", value)
                                        }
                                    />

                                    <RoleCheckbox
                                        label="PJ"
                                        checked={form.data.is_pj}
                                        onChange={(value) =>
                                            form.setData("is_pj", value)
                                        }
                                    />

                                    <RoleCheckbox
                                        label="Dosen"
                                        checked={form.data.is_dosen}
                                        onChange={(value) =>
                                            form.setData("is_dosen", value)
                                        }
                                    />
                                </div>

                                <p className="mt-3 text-xs text-gray-500">
                                    Satu pengguna dapat memiliki beberapa role.
                                    Kosma dan PJ hanya bisa mengubah status
                                    kelas yang sama dengan kolom Kelas miliknya.
                                    Role Super Admin tidak dapat diubah dari
                                    sini.
                                </p>
                            </div>

                            <div className="rounded-xl border border-gray-200 p-4">
                                <RoleCheckbox
                                    label="Akun Aktif"
                                    checked={form.data.is_active}
                                    onChange={(value) =>
                                        form.setData("is_active", value)
                                    }
                                />

                                <p className="mt-1 text-xs text-gray-500">
                                    Nonaktifkan untuk mencegah pengguna
                                    menggunakan akun.
                                </p>
                            </div>

                            <div className="flex justify-end gap-3 border-t pt-5">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600"
                                >
                                    Batal
                                </button>

                                <button
                                    type="submit"
                                    disabled={form.processing}
                                    className="rounded-lg bg-[#263B2A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1c2d20] disabled:opacity-50"
                                >
                                    {form.processing
                                        ? "Menyimpan..."
                                        : editingUser
                                          ? "Simpan Perubahan"
                                          : "Tambah User"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}

function StatCard({
    title,
    value,
}: {
    title: string;
    value: string | number;
}) {
    return (
        <div className="rounded-xl border border-[#E6E8DC] bg-white p-5">
            <p className="text-sm text-gray-500">{title}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
        </div>
    );
}

function RoleBadge({ label }: { label: string }) {
    return (
        <span className="rounded-full bg-[#E6E8DC] px-2.5 py-1 text-xs font-semibold text-[#263B2A]">
            {label}
        </span>
    );
}

function RoleCheckbox({
    label,
    checked,
    onChange,
}: {
    label: string;
    checked: boolean;
    onChange: (value: boolean) => void;
}) {
    return (
        <label className="flex cursor-pointer items-center justify-between gap-3">
            <span className="text-sm text-gray-700">{label}</span>

            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                className="h-4 w-4 accent-[#263B2A]"
            />
        </label>
    );
}

function FormField({
    label,
    value,
    onChange,
    error,
    type = "text",
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    type?: string;
}) {
    return (
        <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
                {label}
            </label>

            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-700"
            />

            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
    );
}