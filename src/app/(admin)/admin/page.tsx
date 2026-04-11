import Link from 'next/link';

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Administration</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <Link href="/admin/events" className="border p-4 rounded shadow text-center">
          Gérer les événements
        </Link>
        <Link href="/admin/users" className="border p-4 rounded shadow text-center">
          Gérer les membres
        </Link>
      </div>
    </div>
  );
}