export { default } from 'next-auth/middleware';
export const config = { matcher: ['/dashboard/:path*','/masters/:path*','/admin/:path*'] };
