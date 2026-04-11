import Link from 'next/link';

const courses = [
  {
    id: 1,
    title: "Parcours Alpha",
    description: "Un espace pour explorer le sens de la vie et la foi chrétienne.",
    duration: "10 semaines",
    nextSession: "Avril 2026"
  },
  {
    id: 2,
    title: "Baptême d'eau",
    description: "Préparez-vous à vivre ce moment fort de votre foi.",
    duration: "4 rencontres",
    nextSession: "Mai 2026"
  },
  {
    id: 3,
    title: "Fondements de la foi",
    description: "Approfondissez les bases de la foi chrétienne.",
    duration: "8 semaines",
    nextSession: "Juin 2026"
  }
];

export default function Courses() {
  return (
    <div>
      <div className="bg-[#0a2540] text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Parcours et formations</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Grandissez dans votre foi avec nos parcours adaptés
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-6 mb-12">
            {courses.map(course => (
              <div key={course.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0a2540] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    {course.id}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold mb-2 text-[#0a2540]">{course.title}</h2>
                    <p className="text-gray-600 mb-3">{course.description}</p>
                    <div className="flex gap-4 text-sm text-gray-500">
                      <span>Durée : {course.duration}</span>
                      <span>Prochaine session : {course.nextSession}</span>
                    </div>
                    <button className="mt-3 text-[#0a2540] font-medium hover:underline">
                      En savoir plus →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
            <h2 className="text-xl font-bold mb-4 text-[#0a2540]">Une question ?</h2>
            <p className="text-gray-600 mb-6">
              Pour toute information complémentaire sur nos formations, contactez-nous.
            </p>
            <Link
              href="/contact?subject=formation"
              className="inline-block bg-[#0a2540] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#1a3a5a] transition"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}