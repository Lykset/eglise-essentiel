import dbConnect from '@/lib/mongodb';
import User from '@/lib/models/User';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  await dbConnect();
  const { name, email, password, department, phone } = await req.json();

  const existing = await User.findOne({ email });
  if (existing) {
    return NextResponse.json({ error: 'Cet email est déjà utilisé' }, { status: 400 });
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({
    name, email, password: hashed, role: 'member', department, phone,
  });

  return NextResponse.json({ message: 'Compte créé avec succès', userId: user._id });
}