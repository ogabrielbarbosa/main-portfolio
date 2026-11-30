import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const isEnglish = (path: string) => path === "/en" || path.startsWith("/en/");

// For now the site is English-only: every visitor (any country, bots and link previews included)
// lands on `/en/…`. The Portuguese pages still exist; to bring back Brazil → PT, restore the
// country-based version of this file from git history.
// Routes are the same in both languages, so `/experience/x` → `/en/experience/x`.
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (isEnglish(path)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = path === "/" ? "/en" : `/en${path}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Pages only: skip Next internals, API routes and anything with a file extension (images, llms.txt…).
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
