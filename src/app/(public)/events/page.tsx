'use client';
import { useEffect, useState } from 'react';

interface Event {
  _id: string;
  title: string;
  description: string;
  date: string;
  location: string;
}

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/events')
      .then(res => res.json())
      .then(data => {
        setEvents(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="bg-[#0a2540] text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Événements</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Restez connectés avec l'actualité de l'Église Essentiel
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          {loading ? (
            <p className="text-center text-gray-500">Chargement...</p>
          ) : events.length === 0 ? (
            <p className="text-center text-gray-500">Aucun événement programmé pour le moment.</p>
          ) : (
            <div className="space-y-6">
              {events.map(event => (
                <div key={event._id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="bg-gray-100 rounded-lg p-3 text-center min-w-[80px]">
                      <div className="text-2xl font-bold text-[#0a2540]">
                        {new Date(event.date).getDate()}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(event.date).toLocaleString('fr-FR', { month: 'short' })}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-bold mb-2 text-[#0a2540]">{event.title}</h2>
                      <p className="text-gray-600 mb-2">{event.description}</p>
                      <p className="text-sm text-gray-500">{event.location}</p>
                    </div>
                    <div>
                      <button className="bg-[#0a2540] text-white px-4 py-2 rounded text-sm hover:bg-[#1a3a5a] transition">
                        S'inscrire
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}