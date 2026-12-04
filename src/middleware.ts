import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PAGE = '/b2c-saas';
const PUBLIC_URL = '/B2C-SaaS';

export function middleware(request: NextRequest) {
  const pathname = decodeURIComponent(request.nextUrl.pathname);
  const lower = pathname.toLowerCase();

  if (pathname === PAGE) {
    return NextResponse.next();
  }

  if (lower === '/b2c-saas') {
    const url = request.nextUrl.clone();
    url.pathname = PAGE;
    return NextResponse.rewrite(url);
  }

  if (lower === '/cambly' || lower === '/b2c saas') {
    const url = request.nextUrl.clone();
    url.pathname = PUBLIC_URL;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/cambly',
    '/Cambly',
    '/b2c-saas',
    '/B2C-SaaS',
    '/B2C SaaS',
    '/b2c saas',
  ],
};
