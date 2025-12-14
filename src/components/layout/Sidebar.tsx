// src/components/layout/Sidebar.tsx
import Link from "next/link";
import {
  LayoutDashboard,
  ReceiptText,
  Users,
  Award,
  Settings,
} from "lucide-react";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/transactions", icon: ReceiptText, label: "Data Transaksi" },
  { href: "/customers", icon: Users, label: "Data Pelanggan" },
  { href: "/reward-determination", icon: Award, label: "Penentuan Reward" },
  { href: "/settings", icon: Settings, label: "Pengaturan Sistem" },
];

interface SidebarProps {
  currentPath: string;
}

export default function Sidebar({ currentPath }: SidebarProps) {
  return (
    <div className="flex flex-col w-64 bg-gray-900 text-white min-h-screen p-4 fixed top-0 left-0">
      <div className="text-2xl font-bold mb-8 text-indigo-400 border-b border-gray-700 pb-4">
        Reward App Skripsi
      </div>
      <nav className="flex-grow">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = currentPath === item.href;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`
                    flex items-center p-3 rounded-lg transition-colors duration-200
                    ${
                      isActive
                        ? "bg-indigo-600 text-white font-semibold shadow-md"
                        : "text-gray-300 hover:bg-gray-800 hover:text-white"
                    }
                  `}
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="mt-8 pt-4 border-t border-gray-700 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Skripsi Project
      </div>
    </div>
  );
}
