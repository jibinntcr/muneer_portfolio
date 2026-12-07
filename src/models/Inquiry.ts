import mongoose, { Model, Schema } from 'mongoose';

export type InquiryStatus = 'new' | 'reviewed' | 'replied';

export interface IInquiry {
  _id: string;
  referenceId: string;
  name: string;
  email: string;
  phone?: string;
  organization: string;
  subject: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

const InquirySchema = new Schema(
  {
    referenceId: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 140 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 180 },
    phone: { type: String, default: '', trim: true, maxlength: 40 },
    organization: { type: String, default: '', trim: true, maxlength: 180 },
    subject: { type: String, required: true, trim: true, maxlength: 220 },
    message: { type: String, required: true, trim: true, maxlength: 4000 },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'replied'],
      default: 'new',
    },
  },
  { timestamps: true }
);

export const InquiryModel: Model<IInquiry> =
  (mongoose.models.Inquiry as Model<IInquiry>) ||
  mongoose.model<IInquiry>('Inquiry', InquirySchema);
