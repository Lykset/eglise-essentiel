'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function Contact() {
  const searchParams = useSearchParams();
  const [subject, setSubject] = useState('');
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const dept = searchParams.get('department');
    const subj = searchParams.get('subject');
    
    if (dept) {
      const deptNames: Record<string, string> = {
        youth: "Essentiel Youth",
        kids: "École du samedi",
        women: "Groupe Mamans",
        men: "Groupe Papas",
        worship: "Louange",
        prayer: "Intercession"
      };
      setSubject(`Demande concernant le département ${deptNames[dept] || dept}`);
    }
    if (subj === 'cellule') {
      setSubject("Demande d'information sur les cellules");
    }
  }, [searchParams]);

  const subjects = [
    "Département - Essentiel Youth",
    "Département - École du samedi",
    "Département - Groupe Mamans",
    "Département - Groupe Papas",
    "Formation / Parcours",
    "Événement",
    "Cellule",
    "Don",
    "Autre"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <div>
      <div className="bg-[#0a2540] text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Nous contacter</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Une question ? Un souhait ? Écrivez-nous
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Formulaire */}
          <div>
            {formSent ? (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                Votre message a été envoyé. Nous vous répondrons dans les plus brefs délais.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet *</label>
                  <input type="text" required className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0a2540]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input type="email" required className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0a2540]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                  <input type="tel" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0a2540]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sujet *</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0a2540]"
                  >
                    <option value="">-- Choisissez un sujet --</option>
                    {subjects.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                  <textarea
                    rows={5}
                    required
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0a2540]"
                    placeholder="Décrivez votre demande..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#0a2540] text-white py-3 rounded-lg font-medium hover:bg-[#1a3a5a] transition"
                >
                  Envoyer
                </button>
              </form>
            )}
          </div>

          {/* Coordonnées */}
          <div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-bold mb-4 text-[#0a2540]">Nous rejoindre</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-[#0a2540] mb-1">Culte dominical</h3>
                  <p className="text-gray-600">Dimanche à 10h00</p>
                  <p className="text-gray-600">Église Essentiel, Nouméa</p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#0a2540] mb-1">Nous suivre</h3>
                  <div className="flex space-x-4">
                    <Link href="#" className="text-gray-600 hover:text-[#0a2540]">Facebook</Link>
                    <Link href="#" className="text-gray-600 hover:text-[#0a2540]">YouTube</Link>
                    <Link href="#" className="text-gray-600 hover:text-[#0a2540]">Instagram</Link>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#0a2540] mb-1">Email</h3>
                  <p className="text-gray-600">contact@eglise-essentiel.nc</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4 text-[#0a2540]">Nous trouver</h2>
              <div className="bg-gray-200 rounded-lg h-48 flex items-center justify-center">
                <span className="text-gray-400">[Carte interactive]</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}