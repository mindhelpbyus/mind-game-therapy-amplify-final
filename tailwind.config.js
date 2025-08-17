
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors:{
        brandYellow:'#F8D66D',
        brandCyan:'#6DD6F8',
        brandPurple:'#B18AE6',
      },
      backgroundImage:{
        'brand-gradient':'linear-gradient(135deg, #F8D66D 0%, #6DD6F8 50%, #B18AE6 100%)'
      }
    },
  },
  plugins: [],
}
