import mongoose, { Model, Schema } from 'mongoose';

export type InquiryType =
  | 'Business Partnership'
  | 'Keynote Speaking'
  | 'AI & Tech Advisory'
  | 'Mentorship & General';

export type InquiryStatus = 'new' | 'reviewed' | 'replied';

export interface IInquiry {
  _id: string;
  referenceId: string;
  name: string;
  email: string;
  organization: string;
  inquiryType: InquiryType;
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
    organization: { type: String, default: '', trim: true, maxlength: 180 },
    inquiryType: {
      type: String,
      enum: [
        'Business Partnership',
        'Keynote Speaking',
        'AI & Tech Advisory',
        'Mentorship & General',
      ],
      default: 'Business Partnership',
    },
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
