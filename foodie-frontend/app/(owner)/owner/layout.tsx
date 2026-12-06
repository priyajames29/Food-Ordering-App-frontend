import Link from "next/link";

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 shrink-0 bg-gray-900 p-6 text-white">
        <h2 className="mb-8 text-2xl font-bold">Foodie Owner</h2>

        <nav className="flex flex-col gap-4">
          <Link href="/owner/dashboard">Dashboard</Link>
          <Link href="/owner/menu">Manage Menu</Link>
          <Link href="/owner/orders">Orders</Link>
        </nav>
      </aside>

      <main className="flex-1 bg-gray-50 p-8">{children}</main>
    </div>
  );
}
