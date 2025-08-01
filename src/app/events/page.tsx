import { currentUser } from '@clerk/nextjs/server';
import { supabase } from '@/lib/supabaseClient';

const tierHierarchy = {
  free: 0,
  silver: 1,
  gold: 2,
  platinum: 3,
};

const tierColors = {
  free: 'bg-gray-200 text-gray-700',
  silver: 'bg-gray-400 text-white',
  gold: 'bg-yellow-500 text-white',
  platinum: 'bg-purple-500 text-white',
};

const EventsPage = async () => {
  const user = await currentUser();
  const userTier = (user?.publicMetadata?.tier as string) || 'free';
  const userTierLevel = tierHierarchy[userTier as keyof typeof tierHierarchy];

  const { data: events, error } = await supabase.from('events').select('*');

  if (error) {
    console.error('Error fetching events:', error);
    return <div>Error fetching events</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Events</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map((event) => {
          const eventTierLevel = tierHierarchy[event.tier as keyof typeof tierHierarchy];
          const canAccess = eventTierLevel <= userTierLevel;

          return (
            <div key={event.id} className={`border p-4 rounded-lg ${canAccess ? '' : 'opacity-50'}`}>
              <h2 className="text-xl font-bold">{event.title}</h2>
              <p>{event.description}</p>
              <p className="text-sm text-gray-500">{new Date(event.event_date).toLocaleDateString()}</p>
              <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold mr-2 mb-2 ${tierColors[event.tier as keyof typeof tierColors]}`}>
                {event.tier}
              </span>
              {!canAccess && (
                <div className="mt-2">
                  <p className="text-sm text-red-500">Upgrade to {event.tier} to access this event</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EventsPage;
