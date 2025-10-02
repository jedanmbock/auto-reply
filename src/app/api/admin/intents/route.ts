/* eslint-disable @typescript-eslint/no-unused-vars */

import { NextResponse } from 'next/server';
import { db } from '../../../../lib/db';
import crypto from 'crypto';

export async function GET() {
  try {
    await db.read();
    return NextResponse.json(db.data.intents);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch intents' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { name, response } = await req.json();

    if (!name || !response) {
      return NextResponse.json({ error: 'Name and response are required' }, { status: 400 });
    }

    const newIntent = {
      id: crypto.randomUUID(),
      name,
      response,
    };

    await db.read();
    db.data.intents.push(newIntent);
    await db.write();

    return NextResponse.json(newIntent, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create intent' }, { status: 500 });
  }
}
