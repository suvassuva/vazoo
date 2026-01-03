/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#ff3f6c", // Myntra-like pink
                secondary: "#282c3f",
            }
        },
    },
    plugins: [],
}
