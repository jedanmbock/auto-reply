import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const COOKIE_NAME = 'session';

export function middleware(req: NextRequest) {
  const sessionCookie = req.cookies.get(COOKIE_NAME);
  const pathname = req.nextUrl.pathname;

  // If user is trying to access a protected API route without a session
  if (pathname.startsWith('/api/admin')) {
    if (!sessionCookie) {
      // For API routes, return a 401 Unauthorized response
      return new NextResponse(
        JSON.stringify({ success: false, message: 'Authentication required' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }
  }

  // If user is trying to access a protected admin page without a session
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    if (!sessionCookie) {
      // For UI pages, redirect to the login page
      return NextResponse.redirect(new URL('/admin/login', req.url));
    }
  }

  // If user is logged in and tries to access the login page, redirect to dashboard
  if (pathname.startsWith('/admin/login')) {
    if (sessionCookie) {
      return NextResponse.redirect(new URL('/admin/dashboard', req.url));
    }
  }

  return NextResponse.next();
}

// Match all admin pages and admin API routes
export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
}