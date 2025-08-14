/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./components/**/*.{js,vue,ts}",
        "./layouts/**/*.vue",
        "./pages/**/*.vue",
        "./plugins/**/*.{js,ts}",
        "./app.vue",
        "./error.vue",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    500: '#3B82F6', // blue-500
                    600: '#2563EB', // blue-600
                },
                secondary: {
                    500: '#10B981', // emerald-500
                    600: '#059669', // emerald-600
                },
                danger: {
                    500: '#EF4444', // red-500
                    600: '#DC2626', // red-600
                },
            },
        },
    },
    plugins: [],
}