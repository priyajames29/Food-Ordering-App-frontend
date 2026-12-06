
import Link from "next/link";
import { restaurants } from "@/data/restaurants";

const categories = [
  { name: "Pizza", emoji: "🍕" },
  { name: "Burgers", emoji: "🍔" },
  { name: "Biryani", emoji: "🍛" },
  { name: "Chinese", emoji: "🥡" },
  { name: "Desserts", emoji: "🍰" },
  { name: "Healthy", emoji: "🥗" },
];

// const restaurants = [
//   {
//     id: 1,
//     name: "The Burger House",
//     cuisine: "Burgers, Fast Food",
//     rating: "4.5",
//     deliveryTime: "25-30 min",
//     price: "₹250 for two",
//     emoji: "🍔",
//   },
//   {
//     id: 2,
//     name: "Pizza Paradise",
//     cuisine: "Pizza, Italian",
//     rating: "4.7",
//     deliveryTime: "30-35 min",
//     price: "₹400 for two",
//     emoji: "🍕",
//   },
//   {
//     id: 3,
//     name: "Spice Garden",
//     cuisine: "Indian, Biryani",
//     rating: "4.3",
//     deliveryTime: "20-25 min",
//     price: "₹300 for two",
//     emoji: "🍛",
//   },
// ];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-orange-50">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="mb-4 font-semibold text-orange-600">
              GOOD FOOD. GOOD MOOD.
            </p>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
              Delicious food, delivered right to your door.
            </h1>

            <p className="mt-6 text-lg text-gray-600">
              Discover the best restaurants around you and enjoy
              your favourite meals without leaving home.
            </p>

            <Link
              href="/restaurants"
              className="mt-8 inline-block rounded-lg bg-orange-600 px-7 py-3 font-semibold text-white hover:bg-orange-700"
            >
              Explore Restaurants
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-2xl font-bold text-gray-900">
          Explore by Category
        </h2>

        <p className="mt-2 text-gray-500">
          What are you craving today?
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {categories.map((category) => (
            <div
              key={category.name}
              className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 p-5 transition hover:border-orange-400 hover:bg-orange-50"
            >
              <span className="text-4xl">{category.emoji}</span>
              <span className="font-medium text-gray-800">
                {category.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Popular Restaurants
              </h2>
              <p className="mt-2 text-gray-500">
                Restaurants you might love.
              </p>
            </div>

            <Link
              href="/restaurants"
              className="font-semibold text-orange-600 hover:text-orange-700"
            >
              View all →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {restaurants.map((restaurant) => (
              <article
                key={restaurant.id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-44 items-center justify-center bg-orange-100">
                  <span className="text-7xl">{restaurant.emoji}</span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900">
                    {restaurant.name}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {restaurant.cuisine}
                  </p>

                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="font-semibold text-green-700">
                      ★ {restaurant.rating}
                    </span>

                    <span className="text-gray-600">
                      {restaurant.deliveryTime}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-gray-500">
                    {restaurant.price}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="mx-auto max-w-7xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          Hungry already?
        </h2>

        <p className="mt-3 text-gray-500">
          Find your next favourite meal today.
        </p>

        <Link
          href="/restaurants"
          className="mt-6 inline-block rounded-lg bg-orange-600 px-7 py-3 font-semibold text-white hover:bg-orange-700"
        >
          Browse Restaurants
        </Link>
      </section>
    </div>
  );
}
