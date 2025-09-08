
import { NextResponse } from 'next/server';
import { db } from '../../../../../lib/db';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const id  = (await params).id;
    const { name, response } = await req.json();

    if (!name || !response) {
      return NextResponse.json({ error: 'Name and response are required' }, { status: 400 });
    }

    await db.read();
    const intentIndex = db.data.intents.findIndex((i) => i.id === id);

    if (intentIndex === -1) {
      return NextResponse.json({ error: 'Intent not found' }, { status: 404 });
    }

    db.data.intents[intentIndex] = { ...db.data.intents[intentIndex], name, response };
    await db.write();

    return NextResponse.json(db.data.intents[intentIndex]);
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: 'Failed to update intent' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const  id  = (await params).id;

    await db.read();
    const initialLength = db.data.intents.length;
    db.data.intents = db.data.intents.filter((i) => i.id !== id);

    if (db.data.intents.length === initialLength) {
      return NextResponse.json({ error: 'Intent not found' }, { status: 404 });
    }

    await db.write();

    return new Response(null, { status: 204 }); // No Content
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: 'Failed to delete intent' }, { status: 500 });
  }
}
