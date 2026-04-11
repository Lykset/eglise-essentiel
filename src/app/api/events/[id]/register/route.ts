import dbConnect from '@/lib/mongodb';
import Event from '@/lib/models/Event';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../auth/[...nextauth]/route';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Non connecté' }, { status: 401 });
  await dbConnect();
  const event = await Event.findById(params.id);
  if (!event) return NextResponse.json({ error: 'Événement non trouvé' }, { status: 404 });
  if (!event.registrations.includes(session.user.id)) {
    event.registrations.push(session.user.id);
    await event.save();
  }
  return NextResponse.json({ message: 'Inscription réussie' });
}