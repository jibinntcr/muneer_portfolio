import { NextRequest, NextResponse } from 'next/server';
import { connectToMongo } from '@/lib/mongodb';
import { saveLocalSubscriber } from '@/lib/localStore';
import { SubscriberModel } from '@/models/Subscriber';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body?.email ?? '').trim().toLowerCase();
    const source = String(body?.source ?? 'executive-brief').trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const db = await connectToMongo();
    if (db) {
      const existing = await SubscriberModel.findOne({ email }).lean();
      if (existing) {
        return NextResponse.json({
          success: true,
          storage: 'mongodb',
          alreadySubscribed: true,
          message: 'You are already subscribed to Muneer KH Executive Dispatches.',
        });
      }

      await SubscriberModel.create({ email, source });
      return NextResponse.json(
        {
          success: true,
          storage: 'mongodb',
          alreadySubscribed: false,
          message: 'Welcome — you are now subscribed to Executive Dispatches.',
        },
        { status: 201 }
      );
    }

    const { alreadyExists } = saveLocalSubscriber(email, source);
    return NextResponse.json(
      {
        success: true,
        storage: 'local-fallback',
        alreadySubscribed: alreadyExists,
        message: alreadyExists
          ? 'You are already subscribed to Muneer KH Executive Dispatches.'
          : 'Welcome — you are now subscribed to Executive Dispatches.',
      },
      { status: alreadyExists ? 200 : 201 }
    );
  } catch (err) {
    console.error('[POST /api/subscribe]', err);
    return NextResponse.json({ error: 'Unable to subscribe right now.' }, { status: 500 });
  }
}
