import dbConnect from '@/lib/mongodb';
import User from '@/lib/models/User';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/route';

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }
  await dbConnect();
  const { role } = await req.json();
  await User.findByIdAndUpdate(params.id, { role });
  return NextResponse.json({ message: 'Rôle mis à jour' });
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }
  await dbConnect();
  await User.findByIdAndDelete(params.id);
  return NextResponse.json({ message: 'Utilisateur supprimé' });
}