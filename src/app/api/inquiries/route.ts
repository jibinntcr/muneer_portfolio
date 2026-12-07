import { NextRequest, NextResponse } from 'next/server';
import { connectToMongo } from '@/lib/mongodb';
import { readLocalInquiries, writeLocalInquiry } from '@/lib/localStore';
import { InquiryModel, type IInquiry } from '@/models/Inquiry';

function generateRef(): string {
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  const stamp = Date.now().toString().slice(-4);
  return `MK-${stamp}-${rand}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? '').trim();
    const email = String(body?.email ?? '').trim().toLowerCase();
    const phone = String(body?.phone ?? '').trim();
    const organization = String(body?.organization ?? '').trim();
    const subject = String(body?.subject ?? '').trim();
    const message = String(body?.message ?? '').trim();

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message) {
      return NextResponse.json(
        { error: 'Please complete all required fields with a valid email address.' },
        { status: 400 }
      );
    }

    const referenceId = generateRef();
    const db = await connectToMongo();

    if (db) {
      const doc = await InquiryModel.create({
        referenceId,
        name,
        email,
        phone,
        organization,
        subject,
        message,
        status: 'new',
      });

      return NextResponse.json(
        {
          success: true,
          storage: 'mongodb',
          inquiry: {
            _id: String(doc._id),
            referenceId: doc.referenceId,
            name: doc.name,
            email: doc.email,
            phone: doc.phone || '',
            organization: doc.organization,
            subject: doc.subject,
            message: doc.message,
            status: doc.status,
            createdAt: doc.createdAt,
          },
        },
        { status: 201 }
      );
    }

    const localRecord: IInquiry = {
      _id: `loc_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      referenceId,
      name,
      email,
      phone,
      organization,
      subject,
      message,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    writeLocalInquiry(localRecord);

    return NextResponse.json(
      {
        success: true,
        storage: 'local-fallback',
        inquiry: localRecord,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('[POST /api/inquiries]', err);
    return NextResponse.json(
      { error: 'Unable to save enquiry right now. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const expectedPasscode = process.env.ADMIN_PASSCODE || 'muneer2026';
    const provided = req.headers.get('x-admin-passcode') || req.nextUrl.searchParams.get('passcode');

    if (provided !== expectedPasscode) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await connectToMongo();
    if (db) {
      const docs = await InquiryModel.find().sort({ createdAt: -1 }).lean();
      return NextResponse.json({
        storage: 'mongodb',
        inquiries: docs.map((d) => ({
          ...d,
          _id: String(d._id),
        })),
      });
    }

    const inquiries = readLocalInquiries();
    return NextResponse.json({
      storage: 'local-fallback',
      inquiries,
    });
  } catch (err) {
    console.error('[GET /api/inquiries]', err);
    return NextResponse.json({ error: 'Failed to load enquiries.' }, { status: 500 });
  }
}
