import mongoose from 'mongoose';

const predictionSchema = new mongoose.Schema({
  month: { type: String, required: true },
  demand: { type: Number, required: true },
  lowerBound: { type: Number, required: true },
  upperBound: { type: Number, required: true },
  threshold: { type: Number, required: true },
});

const forecastSchema = new mongoose.Schema({
  medicine: { type: String, required: true },
  region: { type: String, required: true },
  period: { type: String, required: true },
  regionType: { type: String, enum: ['urban', 'rural'], required: true },
  predictions: [predictionSchema],
  recommendations: [{ type: String }],
  riskLevel: { type: String, enum: ['low', 'medium', 'high'], required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Update the updatedAt field before saving
forecastSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

export default mongoose.models.Forecast || mongoose.model('Forecast', forecastSchema); 