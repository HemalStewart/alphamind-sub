import { NextResponse } from 'next/server';

const backendUrl = process.env.LARAVEL_API_URL || 'http://127.0.0.1:8000';

export async function POST(request: Request) {
  const body = await request.json();

  const response = await fetch(`${backendUrl}/api/auth/verify-code`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
    cache: 'no-store',
  });

  const data = await response.json();

  if (!response.ok) {
    return NextResponse.json(data, { status: response.status });
  }

  const nextResponse = NextResponse.json(data, { status: response.status });
  nextResponse.cookies.set('alphamind_session', data.token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24,
  });

  return nextResponse;
}
