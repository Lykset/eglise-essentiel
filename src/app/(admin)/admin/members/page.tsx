'use client';
import { useEffect, useState } from 'react';

interface Member {
  _id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  phone: string;
  createdAt: string;
}

export default function AdminMembers() {
  const [members, setMembers] = useState<Member[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMembers();
  }, []);

  useEffect(() => {
    let filtered = members;
    if (searchTerm) {
      filtered = filtered.filter(m => 
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filterRole) {
      filtered = filtered.filter(m => m.role === filterRole);
    }
    setFilteredMembers(filtered);
  }, [searchTerm, filterRole, members]);

  const fetchMembers = async () => {
    const res = await fetch('/api/users');
    const data = await res.json();
    setMembers(data);
    setFilteredMembers(data);
    setLoading(false);
  };

  const exportToCSV = () => {
    const headers = ['Nom', 'Email', 'Rôle', 'Département', 'Téléphone', 'Date inscription'];
    const rows = filteredMembers.map(m => [
      m.name,
      m.email,
      m.role,
      m.department || '',
      m.phone || '',
      new Date(m.createdAt).toLocaleDateString('fr-FR')
    ]);
    
    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'membres_eglise.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleRole = async (userId: string, currentRole: string) => {
    const newRole = currentRole === 'admin' ? 'member' : 'admin';
    await fetch('/api/users/' + userId, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: newRole }),
    });
    fetchMembers();
  };

  const deleteUser = async (userId: string) => {
    if (confirm('Supprimer définitivement cet utilisateur ?')) {
      await fetch('/api/users/' + userId, { method: 'DELETE' });
      fetchMembers();
    }
  };

  if (loading) return <div className="text-center py-10">Chargement...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Gestion des membres</h1>
        <button
          onClick={exportToCSV}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          📥 Exporter CSV
        </button>
      </div>

      {/* Filtres */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Rechercher..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 border p-2 rounded"
        />
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Tous les rôles</option>
          <option value="member">Membres</option>
          <option value="admin">Administrateurs</option>
        </select>
      </div>

      <p className="text-sm text-gray-500 mb-4">{filteredMembers.length} membre(s)</p>

      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left">Nom</th>
              <th className="border p-2 text-left">Email</th>
              <th className="border p-2 text-left">Département</th>
              <th className="border p-2 text-left">Rôle</th>
              <th className="border p-2 text-center">Actions</th>
              </tr>
          </thead>
          <tbody>
            {filteredMembers.map(member => (
              <tr key={member._id} className="hover:bg-gray-50">
                <td className="border p-2">{member.name}</td>
                <td className="border p-2">{member.email}</td>
                <td className="border p-2">{member.department || '-'}</td>
                <td className="border p-2">
                  <span className={`px-2 py-1 rounded text-xs ${member.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'}`}>
                    {member.role === 'admin' ? 'Admin' : 'Membre'}
                  </span>
                </td>
                <td className="border p-2 text-center space-x-1">
                  <button
                    onClick={() => toggleRole(member._id, member.role)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded text-xs hover:bg-yellow-600"
                  >
                    {member.role === 'admin' ? '⬇️ Retirer' : '⭐ Rendre admin'}
                  </button>
                  <button
                    onClick={() => deleteUser(member._id)}
                    className="bg-red-600 text-white px-2 py-1 rounded text-xs hover:bg-red-700"
                  >
                    🗑️ Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}