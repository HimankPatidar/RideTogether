import { Schema, model, models } from 'mongoose';

const pointSchema = new Schema({
  type: { type: String, enum: ['Point'], default: 'Point', required: true },
  coordinates: {
    type: [Number], required: true,
    validate: { validator: (v: number[]) => v.length === 2 && v.every(Number.isFinite), message: 'Coordinates must be [longitude, latitude].' }
  }
}, { _id: false });

const travelIntentionSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  intentionType: { type: String, enum: ['SEEKING_RIDE', 'OFFERING_SEATS'], required: true },
  pickup: {
    address: { type: String, required: true, trim: true },
    location: { type: pointSchema, required: true }
  },
  destination: {
    address: { type: String, required: true, trim: true },
    location: { type: pointSchema, required: true }
  },
  departureTime: { type: Date, required: true, index: true },
  flexibilityMinutes: { type: Number, default: 15, min: 0, max: 180 },
  seatsNeeded: { type: Number, default: 1, min: 1, max: 8 },
  preferredVehicles: { type: [String], enum: ['CAR', 'BIKE', 'AUTO', 'TAXI'], default: [] },
  maxDetourMinutes: { type: Number, default: 10, min: 0, max: 120 },
  visibility: { type: String, enum: ['DISCOVERABLE', 'CONNECTIONS_ONLY'], default: 'DISCOVERABLE' },
  status: { type: String, enum: ['ACTIVE', 'MATCHED', 'CANCELLED', 'EXPIRED'], default: 'ACTIVE', index: true },
  expiresAt: { type: Date, required: true, index: true }
}, { timestamps: true });

travelIntentionSchema.index({ 'pickup.location': '2dsphere' });
travelIntentionSchema.index({ status: 1, departureTime: 1, visibility: 1 });

export const TravelIntention = models.TravelIntention || model('TravelIntention', travelIntentionSchema);
