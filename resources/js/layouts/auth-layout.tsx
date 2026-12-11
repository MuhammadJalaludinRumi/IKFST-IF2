
import type { ReactNode } from 'react';

type Props = {
    children: ReactNode;
};

export default function AuthLayout({ children }: Props) {
    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#071827] px-4 py-10">

            {/* Background decoration */}
            <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="pointer-events-none absolute inset-0 opacity-[0.08]"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)
                    `,
                    backgroundSize: '45px 45px',
                }}
            />

            <section className="relative z-10 w-full max-w-md rounded-2xl border border-white/20 bg-white p-8 shadow-2xl sm:p-10">
                {children}
            </section>
        </main>
    );
}
