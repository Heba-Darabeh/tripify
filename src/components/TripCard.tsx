import { Trip } from "../types";
type TripCardProps = {
  trip: Trip;
};

export default function TripCard({ trip }: TripCardProps) {
  return (
    <div className="bg-white rounded-xl shadow p-4 w-full sm:w-[300px]">
      <img
        src={trip.image}
        alt={trip.title}
        className="rounded-xl h-40 w-full object-cover"
      />
      <h2 className="text-lg font-semibold mt-2">{trip.title}</h2>
      <p className="text-sm text-gray-600">{trip.description}</p>
      <button className="mt-3 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Book Now
      </button>
    </div>
  );
}
