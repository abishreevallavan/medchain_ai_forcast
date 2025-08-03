import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Forecast from '@/models/Forecast';

export async function GET() {
  try {
    console.log('Testing MongoDB connection...');
    console.log('MONGODB_URI:', process.env.MONGODB_URI);
    
    await connectDB();
    console.log('✅ MongoDB connected successfully!');
    
    // Test if we can query the database
    const count = await Forecast.countDocuments();
    console.log(`📊 Found ${count} documents in forecasts collection`);
    
    return NextResponse.json({ 
      success: true, 
      message: 'Database connection successful!',
      documentCount: count,
      database: 'medchain-forecasting',
      collection: 'forecasts'
    });
    
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return NextResponse.json({ 
      success: false, 
      message: `Database connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
} 