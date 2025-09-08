
import { NextRequest, NextResponse } from 'next/server';
import { serialize } from 'cookie';

const COOKIE_NAME = 'session';
const MAX_AGE = 60 * 60 * 24 * 7; // 1 week

export async function POST(req: NextRequest, { params }: { params: Promise< { action: string[] } > }) {
  const action = (await params).action.join('/');

  if (action === 'login') {
    try {
      const { password } = await req.json();

      if (password === process.env.ADMIN_PASSWORD) {
        const cookie = serialize(COOKIE_NAME, 'true', {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          maxAge: MAX_AGE,
          path: '/',
          sameSite: 'strict',
        });

        const response = NextResponse.json({ success: true });
        response.headers.set('Set-Cookie', cookie);
        return response;
      } else {
        return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
      }
    } catch (error) {
      console.log(error);
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  }

  if (action === 'logout') {
    const cookie = serialize(COOKIE_NAME, '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: -1, // Expire the cookie
      path: '/',
    });

    const response = NextResponse.json({ success: true });
    response.headers.set('Set-Cookie', cookie);
    return response;
  }

  return NextResponse.json({ error: 'Not Found' }, { status: 404 });
}
