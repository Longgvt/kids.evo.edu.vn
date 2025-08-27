/** @type {import('tailwindcss').Config} */
export default {
    content: ["./app/components/**/*.{js,vue,ts}", "./app/layouts/**/*.vue", "./app/pages/**/*.vue", "./app/plugins/**/*.{js,ts}", "./app/views/**/*.vue", "./nuxt.config.{js,ts}",],
    theme: {
        extend: {
            fontFamily: {
                'sans': ['UTMBase', 'sans-serif'],
                'cooper': ['UTMCooper', 'sans-serif'],
                'cooper-italic': ['UTMCooperItalic', 'sans-serif'],
                'cookies': ['UTMCookies', 'sans-serif'],
            }, colors: {
                'primary': '#00afef', 'secondary': '#ffde59', 'danger': '#cc0b14',
            }, container: {
                center: true, padding: '1rem', screens: {
                    sm: '640px', md: '768px', lg: '1024px', xl: '1200px',
                },
            },
        },
    },
    plugins: [],
}
