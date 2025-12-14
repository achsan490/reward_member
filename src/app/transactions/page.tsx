// src/app/transactions/page.tsx
import React from "react";
// Import Title dari components/ui
import Title from "../../components/ui/Title";
// Import komponen logika unggah
import TransactionUpload from "./TransactionUpload";

const TransactionsPage = () => {
  return (
    <div className="p-6">
      <Title text="Pengelolaan Data Transaksi" />
      <p className="mt-2 text-gray-600 mb-6">
        Modul ini bertanggung jawab untuk memproses data transaksi mentah dan
        menghitung poin berdasarkan kriteria sistem.
      </p>

      {/* Tampilkan Komponen Logika Utama */}
      <TransactionUpload />
    </div>
  );
};

export default TransactionsPage;
