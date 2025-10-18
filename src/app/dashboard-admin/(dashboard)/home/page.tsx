// app/dashboard-admin/home/page.tsx

export default function AdminHomePage() {
  return (
    <section className="p-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500">Welcome back, Admin. Here&apos;s an overview of your system.</p>
      </header>

      {/* Dashboard content grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">Users</h2>
          <p className="text-2xl font-bold">1,240</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">Orders</h2>
          <p className="text-2xl font-bold">320</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">Revenue</h2>
          <p className="text-2xl font-bold">$8,420</p>
        </div>
      </div>
    </section>
  );
}
