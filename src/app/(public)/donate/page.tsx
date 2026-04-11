'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Donate() {
  const [formSent, setFormSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const rib = "IBAN : FR76 1234 5678 9012 3456 7890 123";
    navigator.clipboard.writeText(rib);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <div>
      <div className="bg-[#0a2540] text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Faire un don</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Votre soutien permet à l'Église Essentiel de poursuivre sa mission
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Message d'encouragement */}
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-gray-100 rounded-full mb-4">
              <span className="text-2xl">❤️</span>
            </div>
            <p className="text-gray-700 max-w-md mx-auto">
              Chaque don, quel que soit son montant, contribue à nos actions et à notre mission.
            </p>
          </div>

          {/* Verset biblique */}
          <div className="bg-gray-50 border-l-4 border-[#0a2540] p-4 mb-8 italic">
            <p className="text-gray-700">"Dieu aime celui qui donne avec joie."</p>
            <p className="text-gray-500 text-sm mt-1">2 Corinthiens 9:7</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Formulaire de mise en relation */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4 text-[#0a2540]">Être accompagné</h2>
              <p className="text-gray-600 mb-4">
                Pour faire un don, nous vous invitons à nous contacter. Un membre de l'équipe vous accompagnera.
              </p>

              {formSent ? (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                  Merci ! Nous vous contacterons dans les prochains jours.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Nom complet"
                    required
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0a2540]"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0a2540]"
                  />
                  <input
                    type="tel"
                    placeholder="Téléphone"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0a2540]"
                  />
                  <textarea
                    placeholder="Votre message (optionnel)"
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-[#0a2540]"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#0a2540] text-white py-3 rounded-lg font-medium hover:bg-[#1a3a5a] transition"
                  >
                    Être contacté
                  </button>
                </form>
              )}
            </div>

            {/* Coordonnées bancaires */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4 text-[#0a2540]">Virement bancaire</h2>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">IBAN :</span>
                  <span className="font-mono text-sm">FR76 1234 5678 9012 3456 7890 123</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">BIC :</span>
                  <span className="font-mono text-sm">CEPAFRPP</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Titulaire :</span>
                  <span className="text-sm">Association Église Essentiel</span>
                </div>
              </div>
              <button
                onClick={handleCopy}
                className="mt-4 w-full border border-gray-300 py-2 rounded-lg hover:bg-gray-50 text-gray-700 transition"
              >
                {copied ? 'Copié !' : 'Copier les coordonnées'}
              </button>
              <p className="text-xs text-gray-500 text-center mt-3">
                Un reçu fiscal vous sera fourni pour les dons éligibles.
              </p>
            </div>
          </div>

          {/* Pourquoi donner */}
          <div className="mt-8 p-6 bg-gray-50 border border-gray-200 rounded-lg">
            <h2 className="text-xl font-bold text-center mb-6 text-[#0a2540]">Pourquoi soutenir ?</h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl mb-2">🏛️</div>
                <p className="font-medium mb-1">Soutenir nos actions</p>
                <p className="text-sm text-gray-500">Aide à nos missions locales</p>
              </div>
              <div>
                <div className="text-2xl mb-2">🌱</div>
                <p className="font-medium mb-1">Développement</p>
                <p className="text-sm text-gray-500">Permettre la croissance</p>
              </div>
              <div>
                <div className="text-2xl mb-2">🤝</div>
                <p className="font-medium mb-1">Aider les plus démunis</p>
                <p className="text-sm text-gray-500">Soutien à la communauté</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}