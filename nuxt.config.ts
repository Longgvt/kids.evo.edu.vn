import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: {enabled: true},
    css: ['~/assets/css/main.css'],
    modules: [
        '@element-plus/nuxt',
        '@nuxtjs/sitemap',
        'nuxt-schema-org',
        '@nuxtjs/robots'
    ],
    site: {
        url: 'https://kids.evo.edu.vn',
    },
    sitemap: {},
    robots: {},
    vite: {
        plugins: [
            tailwindcss(),
        ],
    },
})
