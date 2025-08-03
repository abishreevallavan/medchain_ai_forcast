import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Forecast from '@/models/Forecast';
import type { ForecastData } from '@/types/forecast';

export async function POST(request: NextRequest) {
  try {
    console.log('Attempting to connect to MongoDB...');
    await connectDB();
    console.log('MongoDB connected successfully in API route');
    
    const body: ForecastData = await request.json();
    console.log('Received forecast data:', body);
    
    const forecast = new Forecast(body);
    console.log('Created forecast model, attempting to save...');
    await forecast.save();
    console.log('Forecast saved successfully');
    
    return NextResponse.json({ 
      success: true, 
      message: 'Forecast saved successfully',
      data: forecast 
    }, { status: 201 });
    
  } catch (error) {
    console.error('Error saving forecast:', error);
    return NextResponse.json({ 
      success: false, 
      message: `Failed to save forecast: ${error instanceof Error ? error.message : 'Unknown error'}` 
    }, { status: 500 });
  }
}

export async function GET() {
  try {
    console.log('Attempting to connect to MongoDB for fetching forecasts...');
    await connectDB();
    console.log('MongoDB connected successfully for fetching forecasts');
    
    const forecasts = await Forecast.find({})
      .sort({ createdAt: -1 })
      .limit(50); // Limit to last 50 forecasts
    
    console.log(`Found ${forecasts.length} forecasts in database`);
    
    return NextResponse.json({ 
      success: true, 
      data: forecasts 
    });
    
  } catch (error) {
    console.error('Error fetching forecasts:', error);
    return NextResponse.json({ 
      success: false, 
      message: `Failed to fetch forecasts: ${error instanceof Error ? error.message : 'Unknown error'}` 
    }, { status: 500 });
  }
} 