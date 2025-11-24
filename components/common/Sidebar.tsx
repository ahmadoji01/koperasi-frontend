'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  Package,
  BarChart3,
  BookOpen,
  FileText,
} from 'lucide-react';
import clsx from 'clsx';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/members', label: 'Nasabah', icon: Users },
  { href: '/pos', label: 'POS', icon: ShoppingCart },
  { href: '/inventory/products', label: 'Inventory', icon: Package },
  { href: '/accounting/journal-entry', label: 'Jurnal', icon: BookOpen },
  { href: '/accounting/general-ledger', label: 'Buku Besar', icon: BarChart3 },
  { href: '/reports/profit-loss', label: 'Laporan', icon: FileText },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="bg-gray-800 text-white w-64 min-h-screen">
      <div className="p-6">
        <h2 className="text-lg font-bold mb-8">Menu</h2>
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  'flex items-center gap-3 px-4 py-3 rounded transition',
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                )}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};