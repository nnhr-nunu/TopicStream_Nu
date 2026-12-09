import { describe, expect, it } from "vitest";
import { beaconAllowed, readCfBeaconToken } from "./cf-beacon";

describe("Cloudflare Web Analytics の印", () => {
  it("16 進 32 文字だけを印として使う。空・形の違う物は空（何も出さない）", () => {
    expect(readCfBeaconToken("0123456789abcdef0123456789abcdef")).toBe("0123456789abcdef0123456789abcdef");
    expect(readCfBeaconToken(" 0123456789abcdef0123456789abcdef ")).toBe("0123456789abcdef0123456789abcdef");
    for (const v of [undefined, "", "abc", "0123456789ABCDEF0123456789ABCDEF", "0123456789abcdef0123456789abcdeg", '"><script>']) {
      expect(readCfBeaconToken(v)).toBe("");
    }
  });

  it("配信用のオーバーレイには出さない", () => {
    expect(beaconAllowed("/")).toBe(true);
    expect(beaconAllowed("/guide")).toBe(true);
    expect(beaconAllowed("/overlay")).toBe(false);
    expect(beaconAllowed("/overlay/abc")).toBe(false);
    expect(beaconAllowed(null)).toBe(true);
  });
});
