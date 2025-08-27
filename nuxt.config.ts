// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    devtools: {enabled: true},

    modules: [
        '@element-plus/nuxt',
        '@nuxtjs/tailwindcss'
    ],

    css: ['~/assets/css/main.scss'],

    app: {
        head: {
            title: 'Khóa Học Robotics: Lập Trình và Lắp Ráp Robot Cho Trẻ 6-17 Tuổi | EVO',
            meta: [
                {charset: 'utf-8'},
                {name: 'viewport', content: 'width=device-width, initial-scale=1'},
                {
                    hid: 'description',
                    name: 'description',
                    content: 'Giúp con phát triển tư duy logic và trí thông minh vượt trội qua khóa học lập trình và lắp ráp Robotics tại EVO. Ưu đãi trải nghiệm miễn phí!'
                },
                // Open Graph (Facebook, Zalo...)
                {property: 'og:title', content: 'Khóa Học Robotics: Lập Trình và Lắp Ráp Robot | EVO'},
                {
                    property: 'og:description',
                    content: 'Nuôi dưỡng thế hệ tiên phong với tư duy công nghệ vượt trội thông qua lập trình Robot VEX GO hiện đại.'
                },
                {property: 'og:image', content: 'https://kids.evo.edu.vn/assets/Kids-image/banner-robotic-v1.png'},
                {property: 'og:url', content: 'https://kids.evo.edu.vn'},
                {property: 'og:type', content: 'website'},
                // Twitter Card
                {name: 'twitter:card', content: 'summary_large_image'},
                {name: 'twitter:title', content: 'Khóa Học Robotics: Lập Trình và Lắp Ráp Robot | EVO'},
                {
                    name: 'twitter:description',
                    content: 'Nuôi dưỡng thế hệ tiên phong với tư duy công nghệ vượt trội thông qua lập trình Robot VEX GO hiện đại.'
                },
                {name: 'twitter:image', content: 'https://kids.evo.edu.vn/assets/Kids-image/banner-robotic-v1.png'},
            ],
            link: [
                {rel: 'icon', type: 'image/x-icon', href: '/favicon.ico'},
                {rel: 'canonical', href: 'https://kids.evo.edu.vn'}
            ]
        }
    }
})
