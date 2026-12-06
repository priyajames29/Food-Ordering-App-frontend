
type RestaurantPageProps = {
  params: Promise<{
    restaurantId: string;
  }>;
};

export default async function RestaurantPage({
  params,
}: RestaurantPageProps) {
  const { restaurantId } = await params;

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="text-3xl font-bold">
        Restaurant Details
      </h1>

      <p className="mt-4 text-gray-600">
        Restaurant ID: {restaurantId}
      </p>
    </main>
  );
}
