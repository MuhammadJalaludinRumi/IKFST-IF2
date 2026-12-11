
import '../css/app.css';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';

const pages = import.meta.glob('./pages/**/*.tsx');

createInertiaApp({
    resolve: async (name) => {
        const path = `./pages/${name}.tsx`;
        const loader = pages[path];

        if (!loader) {
            throw new Error(
                `Page tidak ditemukan: ${path}. Periksa nama file dan folder halaman.`
            );
        }

        const module = await loader() as { default: React.ComponentType<any> };

        return module.default;
    },

    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
});
