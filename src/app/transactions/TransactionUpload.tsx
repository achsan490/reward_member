// src/app/transactions/TransactionUpload.tsx
"use client";

import React, { useState } from "react";
import { UploadCloud } from "lucide-react"; // Import ikon untuk tampilan yang lebih baik

// Tipe data Transaksi
interface Transaction {
  id: string;
  tanggal: string;
  nominal: number;
  kategori: string;
  // Kita tambahkan customerId agar bisa dikelompokkan nanti di halaman Reward
  customerId: string;
  poin: number;
}

// --- FUNGSI PERHITUNGAN POIN INTI ---
const calculatePoints = (nominal: number, kategori: string): number => {
  const POIN_PER_KELIPATAN = 1;
  const KELIPATAN_NOMINAL = 5000; // Setiap belanja di atas 5 ribu dapat 1 poin

  // 1. Perhitungan Dasar: Poin dihitung berdasarkan kelipatan
  if (nominal < KELIPATAN_NOMINAL) {
    return 0;
  }

  // Poin Dasar = floor(nominal / kelipatan)
  let basePoin = Math.floor(nominal / KELIPATAN_NOMINAL) * POIN_PER_KELIPATAN;

  // 2. Bonus Kategori (contoh tambahan, bisa Anda kembangkan)
  let bonus = 0;
  const kategoriClean = kategori.toLowerCase().trim();

  if (kategoriClean === "makanan") {
    // Misalnya, Makanan mendapat 10% bonus dari poin dasar
    bonus = Math.floor(basePoin * 0.1);
  }

  return basePoin + bonus;
};
// ---------------------------------------------

// =======================================================
// KOMPONEN UTAMA
// =======================================================

const TransactionUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = event.target.files ? event.target.files[0] : null;
    if (uploadedFile) {
      setFile(uploadedFile);
      setError(null);
    }
  };

  const processFile = () => {
    if (!file) {
      setError("Silakan pilih file untuk diunggah.");
      return;
    }

    setLoading(true);
    setError(null);

    // Data Dummy Transaksi (untuk SIMULASI PEMBACAAN FILE)
    // Format: id,tanggal,nominal,kategori,customerId
    const dummyCsvContent = `
TRX001,2025-11-20,15000,Minuman,CUST001 // 15000/5000 = 3 poin
TRX002,2025-11-21,4900,Makanan,CUST002  // < 5000. Total: 0
TRX003,2025-11-22,25000,Makanan,CUST001 // 25000/5000 = 5 poin. Bonus 10% (0.5 -> 0). Total: 5
TRX004,2025-11-23,50000,Lain-lain,CUST003 // 50000/5000 = 10 poin
TRX005,2025-11-24,10500,Makanan,CUST002 // 10500/5000 = 2.1 -> 2 poin. Bonus 10% (0). Total: 2
    `.trim();

    const lines = dummyCsvContent.split("\n");
    const newTransactions: Transaction[] = lines
      .map((line) => {
        // Bersihkan komentar (// ...) dan whitespace sebelum memproses data
        const cleanLine = line.split("//")[0].trim();

        // Skip jika baris kosong setelah dibersihkan
        if (!cleanLine) return null;

        const [id, tanggal, nominalStr, kategori, customerId] =
          cleanLine.split(",");

        // Validasi sederhana: pastikan semua field ada
        if (!id || !tanggal || !nominalStr || !kategori || !customerId)
          return null;

        const nominal = parseFloat(nominalStr);

        // Menerapkan logika perhitungan poin inti
        const poin = calculatePoints(nominal, kategori);

        return {
          id: id.trim(),
          tanggal: tanggal.trim(),
          nominal,
          kategori: kategori.trim(),
          customerId: customerId.trim(),
          poin,
        } as Transaction;
      })
      .filter((t): t is Transaction => t !== null);

    // Simulasi loading
    setTimeout(() => {
      setTransactions(newTransactions);
      setLoading(false);
    }, 1000);
  };

  const totalPoin = transactions.reduce((sum, t) => sum + t.poin, 0);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
        <UploadCloud className="w-6 h-6 mr-3 text-indigo-600" />
        Unggah & Proses Data Transaksi
      </h3>

      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 border-b pb-4 mb-4">
        {/* Input File */}
        <input
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 w-full sm:w-auto"
          disabled={loading}
        />

        {/* Tombol Proses */}
        <button
          onClick={processFile}
          disabled={!file || loading}
          className={`px-6 py-2 rounded-lg text-white font-semibold transition-colors flex items-center ${
            loading || !file
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {loading ? "Memproses..." : "Hitung & Proses Poin"}
        </button>
      </div>

      {error && <p className="mt-3 text-sm text-red-600">Error: {error}</p>}

      {/* Tampilan Hasil dan Tabel */}
      {transactions.length > 0 && (
        <div className="mt-4">
          <div className="p-3 bg-green-50 border border-green-200 rounded text-sm text-green-800 font-medium mb-4">
            **Berhasil!** {transactions.length} transaksi diproses. Total Poin
            Reward Dihasilkan: **{totalPoin} Poin**.
          </div>
          <TransactionTable transactions={transactions} />
        </div>
      )}
    </div>
  );
};

export default TransactionUpload;

// =======================================================
// KOMPONEN TABEL UNTUK MENAMPILKAN HASIL
// =======================================================

interface TransactionTableProps {
  transactions: Transaction[];
}

const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
}) => {
  return (
    <div className="overflow-x-auto bg-white border rounded-lg shadow-md">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {[
              "ID Transaksi",
              "ID Pelanggan",
              "Nominal Belanja",
              "Kategori",
              "Poin Dihitung",
            ].map((header) => (
              <th
                key={header}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {transactions.map((t) => (
            <tr key={t.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {t.id}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-600 font-semibold">
                {t.customerId}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                Rp {t.nominal.toLocaleString("id-ID")}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {t.kategori}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">
                {t.poin}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
