/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  corePlugins: { preflight: false },
  theme: { extend: { colors: { marino: '#161c35', hielo: '#f6f7fb', papaya: '#ff8a3d', banda: '#4d5c85' } } },
  plugins: [],
}
