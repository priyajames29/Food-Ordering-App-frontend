
import Link from "next/link";
import { restaurants } from "@/data/restaurants";

export default function RestaurantsPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900">
        Explore Restaurants
      </h1>

      <p className="mt-2 text-gray-500">
        Discover restaurants and find your next favourite meal.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((restaurant) => (
          <Link
            key={restaurant.id}
            href={`/restaurants/${restaurant.id}`}
            className="rounded-xl border border-gray-200 p-6 transition hover:shadow-lg"
          >
            <h2 className="text-xl font-bold">
              {restaurant.name}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {restaurant.cuisine}
            </p>

            <div className="mt-4 flex justify-between text-sm">
              <span>⭐ {restaurant.rating}</span>
              <span>{restaurant.deliveryTime}</span>
            </div>

            <p className="mt-3 text-sm text-gray-500">
              {restaurant.price}
            </p>

            <p className="mt-5 font-semibold text-orange-600">
              View Restaurant →
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
