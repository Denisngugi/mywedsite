import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const publicPaths = ["/login", "/", "/api/auth"]
const rolePaths: Record<string, string[]> = {
  student: ["/student"],
  lecturer: ["/lecturer"],
  admin: ["/admin"],
  super_admin: ["/super-admin"],
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow public paths
  if (publicPaths.some((p) => pathname === p || pathname.startsWith(p))) {
    return NextResponse.next()
  }

  // Allow static files and api
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api/") ||
    pathname.includes(".")
  ) {
    return NextResponse.next()
  }

  // In a production app, we would check the JWT token from cookies
  // For now, we use a simplified check - the role layout components handle auth
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}