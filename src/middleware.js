// middleware.js
import { NextResponse } from 'next/server'

// Define your route patterns
const authRoutes = ['/login']
const protectedRoutes = ['/dashboard']
const blockedWhenLoggedIn = ['/']

export default async function middleware(request) {
  const { pathname } = request.nextUrl

  // Get the adminToken from cookies
  const adminToken = request.cookies.get('adminToken')?.value

  // Check route types
  const isAuthRoute = authRoutes.some(route => pathname.startsWith(route))
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))
  const isBlockedWhenLoggedIn = blockedWhenLoggedIn.some(route => pathname === route)

  // Handle auth routes (login, register)
  if (isAuthRoute) {
    if (adminToken) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
    return NextResponse.next()
  }

  // Handle blocked routes when logged in (like root "/")
  if (isBlockedWhenLoggedIn && adminToken) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Handle protected routes
  if (isProtectedRoute && !adminToken) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('from', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // For all other routes
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}