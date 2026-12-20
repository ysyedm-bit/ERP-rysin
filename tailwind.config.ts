import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { ink:'#17211d', forest:'#174b3a', mint:'#e8f3ed', canvas:'#f5f7f5', line:'#e4e9e5' }, boxShadow: { soft:'0 8px 28px rgba(20,45,32,.06)' } } }, plugins: [] } satisfies Config;
