/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./public/index.html"
    ],
    theme: {
        extend: {
            colors: {
                // Refined, sophisticated palette
                ink: {
                    50: '#f7f7f8',
                    100: '#ececf1',
                    200: '#d9d9e3',
                    300: '#c5c5d2',
                    400: '#8e8ea0',
                    500: '#6e6e80',
                    600: '#4a4a5a',
                    700: '#353541',
                    800: '#202123',
                    900: '#121317',
                },
                ocean: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                },
            },
            fontFamily: {
                sans: ['Inter', 'SF Pro Display', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
                display: ['SF Pro Display', 'Inter', 'sans-serif'],
            },
            fontSize: {
                'display': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
                'display-sm': ['2.5rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
            },
            boxShadow: {
                'xs': '0 1px 2px rgba(0, 0, 0, 0.04)',
                'soft': '0 2px 8px -2px rgba(0, 0, 0, 0.08)',
                'medium': '0 8px 24px -8px rgba(0, 0, 0, 0.12)',
                'elevated': '0 16px 48px -12px rgba(0, 0, 0, 0.15)',
                'glow': '0 0 0 1px rgba(14, 165, 233, 0.1), 0 0 24px rgba(14, 165, 233, 0.15)',
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
            },
            animation: {
                'fade-up': 'fadeUp 0.5s ease-out forwards',
                'fade-in': 'fadeIn 0.4s ease-out forwards',
                'scale-in': 'scaleIn 0.2s ease-out forwards',
                'shimmer': 'shimmer 2s infinite',
            },
            keyframes: {
                fadeUp: {
                    '0%': { opacity: '0', transform: 'translateY(16px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [],
}
