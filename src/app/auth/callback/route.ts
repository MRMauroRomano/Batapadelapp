
// This is a placeholder file for Firebase Auth redirects.
// It can be used for custom auth flows if needed in the future.
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.redirect(new URL('/', process.env.NEXT_PUBLIC_SITE_URL));
}
