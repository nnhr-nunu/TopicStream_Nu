/**
 * Cloudflare Web Analytics（Cookie を使わないアクセス解析）の印（token）。このサイトは Vercel で動き Cloudflare を通らないので、
 * ぬぬはらが Cloudflare の画面の「Web Analytics」→「サイトを追加」でホスト名（topic-stream.oshilog.life）を入れて出た印を、下の TOKEN か
 * 環境変数 NEXT_PUBLIC_CF_BEACON_TOKEN に入れる。印は HTML に出る公開の値で、秘密ではない（コミットしてよい）。
 * 空のあいだは何も出さない（印も、プライバシーポリシーの「アクセス解析について」も）。決まりと一覧は NunuDB の ops/analytics.md（2026-12-09）
 */
const TOKEN = "";
const TOKEN_PATTERN = /^[0-9a-f]{32}$/;

/** 印の形（16 進 32 文字）でなければ空 */
export function readCfBeaconToken(value: string | undefined): string {
  const v = value?.trim() ?? "";
  return TOKEN_PATTERN.test(v) ? v : "";
}

export const cfBeaconToken = readCfBeaconToken(process.env.NEXT_PUBLIC_CF_BEACON_TOKEN || TOKEN);

/** 印を出すページか。配信用のオーバーレイ（/overlay）は OBS に長く開かれたままで、人が開いた数ではないので数えない */
export function beaconAllowed(pathname: string | null): boolean {
  return !(pathname ?? "").startsWith("/overlay");
}
