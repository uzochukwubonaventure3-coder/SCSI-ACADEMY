import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Backend-only features are excluded while this project is deployed as a public frontend.
const FRONTEND_ONLY_DISABLED = [
  '/admin', '/content', '/settings', '/notifications', '/signup', '/login',
  '/forgot-password', '/reset-password', '/verify-email', '/refinery', '/videos',
]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const disabled = FRONTEND_ONLY_DISABLED.some(path => pathname === path || pathname.startsWith(`${path}/`))

  if (disabled) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin/:path*', '/content/:path*', '/settings/:path*', '/notifications/:path*',
    '/signup/:path*', '/login/:path*', '/forgot-password/:path*', '/reset-password/:path*',
    '/verify-email/:path*', '/refinery/:path*', '/videos/:path*',
  ],
}
