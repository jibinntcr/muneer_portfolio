import mongoose, { Model, Schema } from 'mongoose';

export interface ISubscriber {
  _id: string;
  email: string;
  source: string;
  createdAt: string;
}

const SubscriberSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    source: { type: String, default: 'website-brief' },
  },
  { timestamps: true }
);

export const SubscriberModel: Model<ISubscriber> =
  (mongoose.models.Subscriber as Model<ISubscriber>) ||
  mongoose.model<ISubscriber>('Subscriber', SubscriberSchema);
