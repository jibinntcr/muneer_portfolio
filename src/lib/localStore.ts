import fs from 'fs';
import path from 'path';
import type { IInquiry, InquiryStatus } from '@/models/Inquiry';
import type { ISubscriber } from '@/models/Subscriber';

const DATA_DIR = path.join(process.cwd(), 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'subscribers.json');

function ensureFile(filePath: string) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, '[]', 'utf8');
  }
}

export function readLocalInquiries(): IInquiry[] {
  ensureFile(INQUIRIES_FILE);
  try {
    return JSON.parse(fs.readFileSync(INQUIRIES_FILE, 'utf8')) as IInquiry[];
  } catch {
    return [];
  }
}

export function writeLocalInquiry(item: IInquiry): IInquiry {
  const list = readLocalInquiries();
  list.unshift(item);
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(list, null, 2), 'utf8');
  return item;
}

export function updateLocalInquiryStatus(id: string, status: InquiryStatus): IInquiry | null {
  const list = readLocalInquiries();
  const idx = list.findIndex((i) => i._id === id || i.referenceId === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], status };
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(list, null, 2), 'utf8');
  return list[idx];
}

export function deleteLocalInquiry(id: string): boolean {
  const list = readLocalInquiries();
  const next = list.filter((i) => i._id !== id && i.referenceId !== id);
  if (next.length === list.length) return false;
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(next, null, 2), 'utf8');
  return true;
}

export function readLocalSubscribers(): ISubscriber[] {
  ensureFile(SUBSCRIBERS_FILE);
  try {
    return JSON.parse(fs.readFileSync(SUBSCRIBERS_FILE, 'utf8')) as ISubscriber[];
  } catch {
    return [];
  }
}

export function saveLocalSubscriber(email: string, source: string): { subscriber: ISubscriber; alreadyExists: boolean } {
  const list = readLocalSubscribers();
  const existing = list.find((s) => s.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return { subscriber: existing, alreadyExists: true };
  }
  const created: ISubscriber = {
    _id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    email: email.toLowerCase(),
    source,
    createdAt: new Date().toISOString(),
  };
  list.unshift(created);
  fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify(list, null, 2), 'utf8');
  return { subscriber: created, alreadyExists: false };
}
