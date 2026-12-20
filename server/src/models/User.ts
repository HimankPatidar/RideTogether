import { Schema, model, models } from 'mongoose';

const userSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  phone: { type: String, required: true, unique: true, trim: true },
  email: { type: String, lowercase: true, trim: true },
  profileImage: { type: String },
  roles: { type: [String], enum: ['PASSENGER', 'PROVIDER'], default: ['PASSENGER'] },
  verificationStatus: { type: String, enum: ['UNVERIFIED', 'PENDING', 'VERIFIED', 'REJECTED'], default: 'UNVERIFIED' },
  discoverySettings: {
    discoverable: { type: Boolean, default: false },
    showOnlineStatus: { type: Boolean, default: true },
    showApproximateArea: { type: Boolean, default: true }
  },
  presence: {
    status: { type: String, enum: ['ONLINE', 'OFFLINE'], default: 'OFFLINE' },
    lastSeenAt: { type: Date }
  },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export const User = models.User || model('User', userSchema);
