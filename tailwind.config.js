/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Pastikan Tailwind membaca semua file React
  ],
  theme: {
    extend: {}, // Bisa dikustomisasi di sini
  },
  plugins: [require("daisyui")], // Tambahkan DaisyUI ke dalam daftar plugin
}
