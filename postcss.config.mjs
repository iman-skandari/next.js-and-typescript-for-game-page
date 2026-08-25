const config = {
  plugins: {
    "@tailwindcss/postcss": {},
    
  },
  theme: {
    extend: {
      fontFamily: {
        sans:['var(--font-exo2)', 'sans-serif'],
        orbitron: ['var(--font-orbitron)', 'sans-serif']
      }
    }
  }


};


export default config;
