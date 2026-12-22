import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.tsx", "./components/**/*.tsx"], theme: { extend: {
  colors: { base: "#071612", deep: "#0B211B", green: "#00E676", cyan: "#00D9FF", soft: "#AAB7B3" },
  fontFamily: { display: ["var(--display)"], body: ["var(--body)"] } } } } satisfies Config;
