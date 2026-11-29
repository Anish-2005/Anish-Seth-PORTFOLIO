import { describe, expect, it } from "vitest";

import vercel from "../../vercel.json";

/** Other addresses that have served this site. Each must hand search engines on to the real one. */
const aliases = ["anishseth.xyz", "www.anishseth.xyz", "anishseth.vercel.app", "portfolio2025-one-gamma.vercel.app"];

describe("old and alternative addresses", () => {
  for (const host of aliases) {
    it(`redirects ${host} permanently, keeping the path`, () => {
      const rules = vercel.redirects.filter((r) => r.has.some((h) => h.value === host));
      expect(rules.map((r) => [r.source, r.destination, r.permanent])).toEqual([
        ["/", "https://www.anishseth.in/", true],
        ["/:path*", "https://www.anishseth.in/:path*", true],
      ]);
    });
  }
});
