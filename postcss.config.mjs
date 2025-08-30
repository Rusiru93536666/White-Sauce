const config = {
  plugins: ["@tailwindcss/postcss"],
};

export default config;


// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(circle, var(--tw-gradient-stops))",
      },
      keyframes: {
        rotate45: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(45deg)' },
        },
      },
      animation: {
        rotate45: 'rotate45 0.5s ease-in-out forwards',
      },
    
    },
  },
  plugins: [],
};
