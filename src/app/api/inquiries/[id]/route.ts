import { NextRequest, NextResponse } from 'next/server';
import { connectToMongo } from '@/lib/mongodb';
import { deleteLocalInquiry, updateLocalInquiryStatus } from '@/lib/localStore';
import { InquiryModel, type InquiryStatus } from '@/models/Inquiry';

const VALID_STATUSES: InquiryStatus[] = ['new', 'reviewed', 'replied'];

function isAuthorized(req: NextRequest): boolean {
  const expectedPasscode = process.env.ADMIN_PASSCODE || 'muneer2026';
  const provided = req.headers.get('x-admin-passcode');
  return provided === expectedPasscode;
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();
    const status = body?.status as InquiryStatus;

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    const db = await connectToMongo();
    if (db) {
      const updated = await InquiryModel.findByIdAndUpdate(id, { status }, { new: true }).lean();
      if (!updated) {
        return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
      }
      return NextResponse.json({
        success: true,
        storage: 'mongodb',
        inquiry: { ...updated, _id: String(updated._id) },
      });
    }

    const updatedLocal = updateLocalInquiryStatus(id, status);
    if (!updatedLocal) {
      return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
    }
    return NextResponse.json({
      success: true,
      storage: 'local-fallback',
      inquiry: updatedLocal,
    });
  } catch (err) {
    console.error('[PATCH /api/inquiries/[id]]', err);
    return NextResponse.json({ error: 'Failed to update inquiry.' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const db = await connectToMongo();
    if (db) {
      const deleted = await InquiryModel.findByIdAndDelete(id);
      if (!deleted) {
        return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
      }
      return NextResponse.json({ success: true, storage: 'mongodb' });
    }

    const removed = deleteLocalInquiry(id);
    if (!removed) {
      return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, storage: 'local-fallback' });
  } catch (err) {
    console.error('[DELETE /api/inquiries/[id]]', err);
    return NextResponse.json({ error: 'Failed to delete inquiry.' }, { status: 500 });
  }
}
