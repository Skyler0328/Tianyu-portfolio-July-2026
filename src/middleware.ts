import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const ALIASES = new Set([
  '/cambly',
  '/Cambly',
  '/b2c-saas',
  '/B2C SaaS',
  '/b2c saas',
]);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const decoded = decodeURIComponent(pathname);

  if (ALIASES.has(pathname) || ALIASES.has(decoded)) {
    const url = request.nextUrl.clone();
    url.pathname = '/B2C-SaaS';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/cambly', '/Cambly', '/b2c-saas', '/B2C SaaS', '/b2c saas'],
};
