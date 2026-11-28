import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";

  // 1. Redirect otomatis domain bawaan *.vercel.app ke domain resmi (301 Permanent Redirect)
  // Memastikan Google/Yahoo mengindeks domain resmi https://www.baharitechsolution.my.id
  if (host.includes("vercel.app")) {
    const url = request.nextUrl.clone();
    url.host = "www.baharitechsolution.my.id";
    url.protocol = "https";
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  // 2. Hanya proses rute admin untuk autentikasi Supabase
  if (request.nextUrl.pathname.startsWith("/admin")) {
    return await updateSession(request);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files with static extensions
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml)$).*)",
  ],
};

