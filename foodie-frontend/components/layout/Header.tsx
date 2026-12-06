import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b border-grey-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-orange-600">
          {" "}
          Foodie{" "}
        </Link>

        <div className="flex items-center gap-8 text-sm font-medium text-gray-700">
          <Link href="/" className="hover:text-orange-600">
            Home
          </Link>

          <Link href="/restaurants" className="hover:text-orange-600">
            Restaurants
          </Link>

          <Link href="/orders" className="hover:text-orange-600">
            My Orders
          </Link>

          <Link href="/cart" className="hover:text-orange-600">
            Cart
          </Link>
        </div>

        <Link
          href="/login"
          className="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
        >
          Sign in
        </Link>
      </nav>
    </header>
  );
}
