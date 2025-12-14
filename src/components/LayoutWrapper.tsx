// src/components/LayoutWrapper.tsx
"use client";

import { usePathname } from "next/navigation";
import Sidebar from "./layout/Sidebar";
import Header from "./layout/Header";
import { Plus } from "lucide-react";

interface LayoutWrapperProps {
  children: React.ReactNode;
}

const getPageTitle = (path: string) => {
  switch (path) {
    case "/":
      return "Dashboard Analisis Poin & Reward";
    case "/transaction":
      return "Pengelolaan Data Transaksi";
    case "/customers":
      return "Data Pelanggan Toko";
    case "/reward-determination":
      return "Penentuan Penerima Reward";
    case "/settings":
      return "Pengaturan Sistem & Poin";
    default:
      return "Halaman Tidak Ditemukan";
  }
};

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  const pathname = usePathname();
  const title = getPageTitle(pathname);

  const actionButton =
    pathname === "/transactions" ? (
      <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center transition duration-200">
        <Plus className="w-5 h-5 mr-2" />
        Unggah Data Baru
      </button>
    ) : null;

  return (
    <>
      <Sidebar currentPath={pathname} />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Header title={title} actionButton={actionButton} />
        <div className="p-8">{children}</div>
      </main>
    </>
  );
}
