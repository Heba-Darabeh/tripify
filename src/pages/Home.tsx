import trips from "../data/trips.json";
import TripCard from "../components/TripCard";

export default function Home() {
  return (
    <section className="px-4 py-8 md:px-8 lg:px-16">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">
        🌍 Featured Destinations
      </h2>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {trips.slice(0, 3).map((trip) => (
          <TripCard key={trip.id} trip={trip} />
        ))}
      </div>
    </section>
  );
}
