import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Forecast from '@/models/Forecast';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    
    const forecast = await Forecast.findById(params.id);
    
    if (!forecast) {
      return NextResponse.json({ 
        success: false, 
        message: 'Forecast not found' 
      }, { status: 404 });
    }
    
    return NextResponse.json({ 
      success: true, 
      data: forecast 
    });
    
  } catch (error) {
    console.error('Error fetching forecast:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to fetch forecast' 
    }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    const forecast = await Forecast.findByIdAndUpdate(
      params.id,
      { ...body, updatedAt: new Date() },
      { new: true, runValidators: true }
    );
    
    if (!forecast) {
      return NextResponse.json({ 
        success: false, 
        message: 'Forecast not found' 
      }, { status: 404 });
    }
    
    return NextResponse.json({ 
      success: true, 
      message: 'Forecast updated successfully',
      data: forecast 
    });
    
  } catch (error) {
    console.error('Error updating forecast:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to update forecast' 
    }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    
    const forecast = await Forecast.findByIdAndDelete(params.id);
    
    if (!forecast) {
      return NextResponse.json({ 
        success: false, 
        message: 'Forecast not found' 
      }, { status: 404 });
    }
    
    return NextResponse.json({ 
      success: true, 
      message: 'Forecast deleted successfully' 
    });
    
  } catch (error) {
    console.error('Error deleting forecast:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to delete forecast' 
    }, { status: 500 });
  }
} 