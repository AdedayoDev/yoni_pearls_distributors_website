export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        yoniPink: "#f9d7e5",
        yoniPurple: "#8852a4",
        yoniLilac: "#d9b1e0",
        yoniGold: "#d8b36d",
        yoniCream: "#fff6f8",
      },
      boxShadow: {
        soft: "0 24px 60px rgba(136, 82, 164, 0.16)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top left, rgba(255, 214, 231, 0.55), transparent 46%), radial-gradient(circle at bottom right, rgba(155, 105, 178, 0.14), transparent 28%)",
      },
    },
  },
  plugins: [],
};
