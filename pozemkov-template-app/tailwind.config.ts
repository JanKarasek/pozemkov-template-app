import { join } from 'path';
import type { Config } from 'tailwindcss';
import { skeleton } from '@skeletonlabs/tw-plugin';
import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';
import { pozemkovTheme } from './pozemkov-theme'; // Pokud máte vlastní téma

const config = {
    darkMode: 'class',
    content: [
        './src/**/*.{html,js,svelte,ts}',
        join(require.resolve('@skeletonlabs/skeleton'), '../**/*.{html,js,svelte,ts}')
    ],
    theme: {
        extend: {
            fontFamily: {
                sora: ['Sora', 'Poppins', 'sans-serif'],
                poppins: ['Poppins', 'sans-serif']
            }
        },
    },
    plugins: [
        forms,
        typography,
        skeleton({
            themes: {
                // preset: [ "skeleton", "wintry", "modern", "rocket" ], // Vyberte si presety
                custom: [ pozemkovTheme ] // Nebo použijte vlastní
            }
        })
    ]
} satisfies Config;

export default config;
