// src/components/layout/Header.tsx
import React from "react";

interface HeaderProps {
  title: string;
  actionButton?: React.ReactNode;
}

export default function Header({ title, actionButton }: HeaderProps) {
  return (
    <header className="flex justify-between items-center h-16 bg-white border-b border-gray-200 px-6 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
      <div className="flex items-center space-x-4">
        {actionButton}
        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-sm font-medium text-gray-700">
          AD
        </div>
      </div>
    </header>
  );
}
