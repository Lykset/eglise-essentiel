import Link from 'next/link';

const cells = [
  { area: "Nouméa", day: "Mercredi", time: "19h00", address: "Centre-ville", participants: 12 },
  { area: "Dumbéa", day: "Jeudi", time: "18h30", address: "Lotissement", participants: 8 },
  { area: "Païta", day: "Mardi", time: "19h00", address: "Centre", participants: 10 },
  { area: "Mont-Dore", day: "Vendredi", time: "18h30", address: "Boulari", participants: 7 },
];

export default function Cells() {
  const totalParticipants = cells.reduce((sum, cell) => sum + cell.participants, 0);

  return (
    <div>
      <div className="bg-[#0a2540] text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Près de chez vous</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Rejoignez une cellule pour partager, prier et grandir ensemble
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Compteurs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-[#0a2540] mb-2">{cells.length}</div>
            <div className="text-gray-600">Cellules actives</div>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-[#0a2540] mb-2">{totalParticipants}</div>
            <div className="text-gray-600">Participants</div>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-[#0a2540] mb-2">7</div>
            <div className="text-gray-600">Nouveaux en 2026</div>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-[#0a2540] mb-2">2</div>
            <div className="text-gray-600">En création</div>
          </div>
        </div>

        {/* Carte simplifiée */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-[#0a2540]">Points de rassemblement</h2>
          <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center mb-4">
            <span className="text-gray-400">[Carte - Localisation des cellules]</span>
          </div>
          <p className="text-sm text-gray-500 text-center">
            Cliquez sur une zone pour voir les détails de la cellule
          </p>
        </div>

        {/* Liste des cellules */}
        <h2 className="text-2xl font-bold mb-6 text-[#0a2540]">Nos cellules</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {cells.map((cell, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
              <h3 className="text-xl font-bold mb-3 text-[#0a2540]">{cell.area}</h3>
              <p className="text-gray-600 mb-2">{cell.day} à {cell.time}</p>
              <p className="text-gray-500 text-sm">{cell.address}</p>
              <p className="text-gray-500 text-sm mt-2">{cell.participants} participants</p>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
          <h2 className="text-xl font-bold mb-4 text-[#0a2540]">Rejoindre une cellule</h2>
          <p className="text-gray-600 mb-6">
            Vous souhaitez participer à une cellule ? Contactez-nous pour être mis en relation.
          </p>
          <Link
            href="/contact?subject=cellule"
            className="inline-block bg-[#0a2540] text-white px-8 py-3 rounded font-medium hover:bg-[#1a3a5a] transition"
          >
            Nous contacter
          </Link>
        </div>
      </div>
    </div>
  );
}