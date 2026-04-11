import dbConnect from '@/lib/mongodb';
import Event from '@/lib/models/Event';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

export async function GET() {
  await dbConnect();
  const events = await Event.find({}).populate('registrations', 'name').sort({ date: 1 });
  return NextResponse.json(events);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }
  await dbConnect();
  const body = await req.json();
  const event = await Event.create({ ...body, createdBy: session.user.id });
  return NextResponse.json(event);
}