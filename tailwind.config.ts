import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        'gradient-green-start': '#309602',
        'gradient-green-end': '#82D418',
        'gradient-green-stop': '#98DB45',
      },
      fontSize: {
        '2.5-xl': '1.625rem', /*26px*/
        '19px': '19px',
        '22px': '22px'
      },
      height: {
        'half-screen': '50vh'
      }
    },
  },
  plugins: [],
}
export default config
