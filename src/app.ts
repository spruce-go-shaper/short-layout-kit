export interface ThemeConfig {
  gapPx: number;
  maxWidth: number;
  label: string;
}
export const config: ThemeConfig = {
  gapPx: 22,
  maxWidth: 800,
  label: "accessible forms",
};
export function toCssVar(c: ThemeConfig): string {
  return `--gap:${c.gapPx}px;--max-w:${c.maxWidth}px;`;
}