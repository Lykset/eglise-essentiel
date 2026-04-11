'use client';
import Link from 'next/link';
import AuthStatus from './AuthStatus';

export default function Navbar() {
  return (
    <nav className="bg-[#0a2540] text-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center flex-wrap gap-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          ÉGLISE ESSENTIEL
        </Link>
        <AuthStatus />
      </div>
    </nav>
  );
}