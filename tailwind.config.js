/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#effafc',
                    100: '#d6f2fa',
                    200: '#b0e8f7',
                    300: '#7bd9f2',
                    400: '#40c4ea',
                    500: '#00b5e2',
                    600: '#0093c2',
                    700: '#00769e',
                    800: '#006385',
                    900: '#05526d',
                    950: '#033549',
                },
                secondary: {
                    50: '#f4fce8',
                    100: '#e6f9cd',
                    200: '#d1f3a5',
                    300: '#b2ea72',
                    400: '#96de45',
                    500: '#8dc63f',
                    600: '#6ca828',
                    700: '#558522',
                    800: '#466a1f',
                    900: '#3a571e',
                    950: '#1d300d',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                'marquee': 'marquee 40s linear infinite',
                'bounce-slow': 'bounce 3s infinite',
                'marquee-slow': 'marquee 60s linear infinite',
                'marquee-reverse-slow': 'marquee-reverse 60s linear infinite',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                'marquee-reverse': {
                    '0%': { transform: 'translateX(-50%)' },
                    '100%': { transform: 'translateX(0)' },
                }
            }
        },
    },
    plugins: [],
}
