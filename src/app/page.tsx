// src/app/page.tsx
// Halaman Dashboard

export default function DashboardPage() {
  return (
    <div>
      <h2 className="text-3xl font-semibold mb-6 text-gray-700">
        Selamat Datang!
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <MetricCard title="Total Pelanggan" value="1.250" />
        <MetricCard title="Total Transaksi" value="4.500" />
        <MetricCard title="Total Poin Dihasilkan" value="15.800" />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">
          Penerima Reward Terakhir (Periode Terbaru)
        </h3>
        <div className="text-gray-500 italic py-10 text-center border border-dashed rounded-lg">
          Placeholder untuk Tabel Data Peringkat Reward
        </div>
      </div>
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: string;
}

function MetricCard({ title, value }: MetricCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-indigo-500">
      <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">
        {title}
      </p>
      <p className="text-4xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
  );
}
