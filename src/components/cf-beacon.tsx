"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { beaconAllowed, cfBeaconToken } from "@/lib/cf-beacon";

/** Cloudflare Web Analytics の印（src/lib/cf-beacon.ts。印が空なら何も出さない。ページの移動も Cloudflare 側が数える） */
export function CfBeacon() {
  const pathname = usePathname();
  if (!cfBeaconToken || !beaconAllowed(pathname)) return null;
  return (
    <Script
      src="https://static.cloudflareinsights.com/beacon.min.js"
      strategy="afterInteractive"
      data-cf-beacon={JSON.stringify({ token: cfBeaconToken })}
    />
  );
}
