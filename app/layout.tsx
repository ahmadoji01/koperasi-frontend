'use client';

import React from 'react';
import { Navbar } from '@/components/common/Navbar';
import { Sidebar } from '@/components/common/Sidebar';
import { Toaster } from 'react-hot-toast';
import '@/styles/globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <Toaster position="top-right" />
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 bg-gray-100 min-h-screen p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}