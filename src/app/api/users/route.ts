import dbConnect from '@/lib/mongodb';
import User from '@/lib/models/User';
import { NextResponse } from 'next/server';

export async function GET() {
  await dbConnect();
  const users = await User.find({}, 'name email department phone');
  return NextResponse.json(users);
}