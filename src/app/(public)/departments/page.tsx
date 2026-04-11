'use client';
import { useState } from 'react';
import Link from 'next/link';

const departments = [
  { id: 'youth', name: 'Essentiel Youth', description: 'La jeunesse de l\'église' },
  { id: 'kids', name: 'École du samedi', description: 'Les enfants' },
  { id: 'women', name: 'Groupe Mamans', description: 'Femmes' },
  { id: 'men', name: 'Groupe Papas', description: 'Hommes' },
  { id: 'worship', name: 'Louange', description: 'Équipe de musique' },
  { id: 'prayer', name: 'Intercession', description: 'Équipe de prière' },
];

export default function Departments() {
  const [selectedDept, setSelectedDept] = useState('');

  const selected = departments.find(d => d.id === selectedDept);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-[#0a2540] text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Nos départements</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Découvrez nos différents ministères et trouvez votre place
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Menu déroulant */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Choisir un département
            </label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full md:w-80 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0a2540] focus:border-transparent"
            >
              <option value="">-- Sélectionnez un département --</option>
              {departments.map(dept => (
                <option key={dept.id} value={dept.id}>{dept.name}</option>
              ))}
            </select>
          </div>

          {/* Grille des départements */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {departments.map((dept) => (
              <div
                key={dept.id}
                onClick={() => setSelectedDept(dept.id)}
                className="bg-white border border-gray-200 rounded-lg p-6 cursor-pointer hover:shadow-md transition"
              >
                <div className="w-12 h-12 bg-[#0a2540] rounded-full flex items-center justify-center text-white font-bold mb-4">
                  {dept.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold mb-2 text-[#0a2540]">{dept.name}</h3>
                <p className="text-gray-600">{dept.description}</p>
              </div>
            ))}
          </div>

          {/* Détail du département sélectionné */}
          {selected && (
            <div className="bg-white border border-gray-200 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4 text-[#0a2540]">{selected.name}</h2>
              <p className="text-gray-700 mb-6">{selected.description}</p>
              <Link
                href={`/contact?department=${selected.id}`}
                className="inline-block bg-[#0a2540] text-white px-6 py-2 rounded font-medium hover:bg-[#1a3a5a] transition"
              >
                Contacter ce département
              </Link>
              <p className="text-sm text-gray-500 mt-4">
                Pour plus d'informations, contactez-nous via le formulaire.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}