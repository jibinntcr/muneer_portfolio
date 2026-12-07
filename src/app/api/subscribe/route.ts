import { NextRequest, NextResponse } from 'next/server';
import { connectToMongo } from '@/lib/mongodb';
import { readLocalSubscribers, saveLocalSubscriber } from '@/lib/localStore';
import { SubscriberModel } from '@/models/Subscriber';

export async function GET(req: NextRequest) {
  try {
    const expectedPasscode = process.env.ADMIN_PASSCODE || 'muneer2026';
    const provided = req.headers.get('x-admin-passcode') || req.nextUrl.searchParams.get('passcode');
    if (provided !== expectedPasscode) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await connectToMongo();
    if (db) {
      const docs = await SubscriberModel.find().sort({ createdAt: -1 }).lean();
      return NextResponse.json({
        storage: 'mongodb',
        subscribers: docs.map((d) => ({ ...d, _id: String(d._id) })),
      });
    }

    return NextResponse.json({
      storage: 'local-fallback',
      subscribers: readLocalSubscribers(),
    });
  } catch (err) {
    console.error('[GET /api/subscribe]', err);
    return NextResponse.json({ error: 'Failed to load subscribers.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body?.email ?? '').trim().toLowerCase();
    const source = String(body?.source ?? 'footer').trim();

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
          message: 'You are already subscribed.',
        });
      }

      await SubscriberModel.create({ email, source });
      return NextResponse.json(
        {
          success: true,
          storage: 'mongodb',
          alreadySubscribed: false,
          message: 'Thank you — you are now subscribed.',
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
          ? 'You are already subscribed.'
          : 'Thank you — you are now subscribed.',
      },
      { status: alreadyExists ? 200 : 201 }
    );
  } catch (err) {
    console.error('[POST /api/subscribe]', err);
    return NextResponse.json({ error: 'Unable to subscribe right now.' }, { status: 500 });
  }
}
