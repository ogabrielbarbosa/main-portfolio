import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const isEnglish = (path: string) => path === "/en" || path.startsWith("/en/");

// For now the site is English-only, at clean URLs: `/about` serves the English page that lives at
// `app/(en)/en/about` (rewrite, the address bar keeps `/about`), and old `/en/…` links redirect to
// the clean URL. The Portuguese pages still exist but are unreachable; to bring back Brazil → PT,
// restore the country-based version of this file (and the `/en` paths in content/shared.ts) from git.
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const url = request.nextUrl.clone();

  if (isEnglish(path)) {
    url.pathname = path.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  url.pathname = path === "/" ? "/en" : `/en${path}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Pages only: skip Next internals, API routes and anything with a file extension (images, llms.txt…).
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
