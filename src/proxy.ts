import { NextResponse, type NextRequest } from "next/server";
import { hasLocale, pickLocale } from "./i18n";

// Sans langue dans l'adresse, on redirige vers /fr ou /en selon le navigateur.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (hasLocale(first)) return;

  const locale = pickLocale(request.headers.get("accept-language"));
  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // pas les fichiers (robots.txt, images…) ni les ressources de Next
  matcher: ["/((?!_next|.*\\..*).*)"],
};
