/* =====================================================================
   SmartBuild Tailwind preset — Brand Book v2.5 (locked)
   Usage (tailwind.config.js):
     module.exports = { presets: [require('./design-system/tokens/tailwind.preset.js')], ... }
   Exposes only the six brand colours + the derived navy ramp, so an
   off-palette utility (e.g. text-green-500) simply does not exist.
   ===================================================================== */

module.exports = {
  theme: {
    // Replace Tailwind's default palette entirely — no stray blues/grays/greens.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      navy: {
        DEFAULT: '#0B1F3A',
        900: '#081629',
        700: '#0B1F3A',
        500: '#3C4C61',
        300: '#6D7989',
        100: '#DADDE1',
      },
      blue:     '#1EA7E1', // Light Blue — secondary accent
      orange:   '#F28C28', // CTA / emphasis / warning only
      gray:     '#EEF1F4', // Light Gray — panels / fills
      charcoal: '#2F3437', // body text
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'Aptos', 'system-ui', '-apple-system', 'Segoe UI',
               'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      fontSize: {
        // web scale; body floored at 16px per brand rule
        h1:      ['clamp(2rem, 1.4rem + 2.2vw, 2.5rem)', { lineHeight: '1.15', fontWeight: '700' }],
        h2:      ['1.25rem',  { lineHeight: '1.25', fontWeight: '700' }],
        h3:      ['1.125rem', { lineHeight: '1.3',  fontWeight: '600' }],
        body:    ['1rem',     { lineHeight: '1.6' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        ui:      ['0.875rem', { lineHeight: '1.4' }],
        caption: ['0.75rem',  { lineHeight: '1.35' }],
      },
      letterSpacing: {
        caps: '0.08em',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(8, 22, 41, 0.08)',
        md: '0 4px 12px rgba(8, 22, 41, 0.10)',
        lg: '0 12px 32px rgba(8, 22, 41, 0.14)',
      },
    },
  },
};
