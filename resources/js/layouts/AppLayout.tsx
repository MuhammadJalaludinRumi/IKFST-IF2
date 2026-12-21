import { useState, type ReactNode } from "react";
import { router, usePage } from "@inertiajs/react";

interface AppLayoutProps {
    children: ReactNode;
    userName?: string;
    userEmail?: string;
}

interface Notifikasi {
    id: number;
    judul: string;
    pesan: string;
    sudah_dibaca: boolean;
    created_at: string;
}

export default function AppLayout({
    children,
    userName = "Pengguna",
    userEmail = "",
}: AppLayoutProps) {
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);

    const { notifikasis = [] } = usePage<{
        notifikasis?: Notifikasi[];
    }>().props;

    const unreadCount = notifikasis.filter((item) => !item.sudah_dibaca).length;

    return (
        <div className="min-h-screen flex flex-col bg-[#F7F6EF] text-[#20251F]">
            {/* HEADER */}
            <header className="sticky top-0 z-50 border-b border-[#E6E8DC] bg-white">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                    {/* LOGO */}
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#263B2A] text-sm font-bold text-white">
                            IF
                        </div>

                        <div>
                            <h1 className="text-lg font-bold tracking-tight">
                                IKFST-IF
                            </h1>
                            <p className="text-xs text-gray-500">
                                Sistem Informasi
                            </p>
                        </div>
                    </div>

                    {/* HEADER ACTIONS */}
                    <div className="flex items-center gap-3">
                        {/* NOTIFICATION */}
                        <div className="sm:relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setShowNotifications(!showNotifications);
                                    setShowProfile(false);
                                }}
                                className="relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-[#E6E8DC]"
                                aria-label="Notifikasi"
                                aria-expanded={showNotifications}
                            >
                                <svg
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"
                                    />
                                </svg>

                                {unreadCount > 0 && (
                                    <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[10px] font-bold text-white">
                                        {unreadCount > 9 ? "9+" : unreadCount}
                                    </span>
                                )}
                            </button>

                            {showNotifications && (
                                <>
                                    {/* Tap di luar panel untuk menutup */}
                                    <div
                                        className="fixed inset-0 z-40 bg-black/30 sm:bg-transparent"
                                        onClick={() =>
                                            setShowNotifications(false)
                                        }
                                    />

                                    <div className="fixed inset-x-3 top-[4.5rem] z-50 flex max-h-[70dvh] flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-3 sm:w-96">
                                        <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                                            <div>
                                                <h3 className="font-semibold">
                                                    Notifikasi
                                                </h3>
                                                <p className="text-xs text-gray-400">
                                                    {unreadCount} belum dibaca
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowNotifications(false)
                                                }
                                                className="flex h-10 w-10 items-center justify-center rounded-full text-xl text-gray-500 hover:bg-gray-100"
                                                aria-label="Tutup notifikasi"
                                            >
                                                ×
                                            </button>
                                        </div>

                                        <div className="min-h-0 space-y-2 overflow-y-auto overscroll-contain p-3">
                                            {notifikasis.length > 0 ? (
                                                notifikasis.map((item) => (
                                                    <button
                                                        key={item.id}
                                                        type="button"
                                                        onClick={() => {
                                                            if (
                                                                !item.sudah_dibaca
                                                            ) {
                                                                router.patch(
                                                                    `/notifikasi/${item.id}/read`,
                                                                    {},
                                                                    {
                                                                        preserveScroll: true,
                                                                    },
                                                                );
                                                            }
                                                        }}
                                                        className={`w-full break-words rounded-xl p-3 text-left transition ${
                                                            item.sudah_dibaca
                                                                ? "bg-white"
                                                                : "bg-[#F7F6EF] hover:bg-[#E6E8DC]"
                                                        }`}
                                                    >
                                                        <p className="text-sm font-semibold text-[#20251F]">
                                                            {item.judul}
                                                        </p>

                                                        <p className="mt-1 text-sm leading-relaxed text-gray-500 sm:text-xs">
                                                            {item.pesan}
                                                        </p>

                                                        {!item.sudah_dibaca && (
                                                            <p className="mt-2 text-xs font-semibold text-[#263B2A]">
                                                                Tandai sudah
                                                                dibaca
                                                            </p>
                                                        )}
                                                    </button>
                                                ))
                                            ) : (
                                                <p className="py-6 text-center text-sm text-gray-500">
                                                    Belum ada notifikasi.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* PROFILE */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setShowProfile(!showProfile);
                                    setShowNotifications(false);
                                }}
                                className="flex items-center gap-2 rounded-full p-1.5 pr-3 transition hover:bg-[#E6E8DC]"
                            >
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#263B2A] text-sm font-semibold text-white">
                                    {userName.charAt(0).toUpperCase()}
                                </div>

                                <span className="hidden text-sm font-medium sm:block">
                                    {userName}
                                </span>

                                <svg
                                    className="h-4 w-4 text-gray-500"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="m6 9 6 6 6-6"
                                    />
                                </svg>
                            </button>

                            {showProfile && (
                                <div className="absolute right-0 mt-3 w-64 rounded-xl border border-gray-100 bg-white p-4 shadow-lg">
                                    <p className="font-semibold">{userName}</p>

                                    {userEmail && (
                                        <p className="mt-1 break-all text-xs text-gray-500">
                                            {userEmail}
                                        </p>
                                    )}

                                    <div className="my-3 border-t border-gray-100" />

                                    <button
                                        type="button"
                                        onClick={() => router.post("/logout")}
                                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                                    >
                                        <svg
                                            className="h-4 w-4"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M15 12H3m0 0 4-4m-4 4 4 4m5-12h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5"
                                            />
                                        </svg>
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* MAIN CONTENT */}
            <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8">
                {children}
            </main>

            {/* FOOTER */}
            <footer className="border-t border-[#E6E8DC] bg-white">
                <div className="mx-auto max-w-7xl px-6 py-5 text-center">
                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} Kelompok 2. All rights
                        reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
