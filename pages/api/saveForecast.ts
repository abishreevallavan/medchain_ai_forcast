import type { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '@/lib/mongodb';
import Forecast from '@/models/Forecast';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await connectDB();

  if (req.method === 'POST') {
    try {
      const forecast = await Forecast.create(req.body);
      return res.status(201).json({ success: true, data: forecast });
    } catch (error: any) {
      return res.status(400).json({ success: false, error: error.message });
    }
  }

  return res.status(405).json({ success: false, message: 'Method Not Allowed' });
}
