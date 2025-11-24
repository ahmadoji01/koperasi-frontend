'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart3, FileText, TrendingUp, Wallet } from 'lucide-react';

export default function ReportsPage() {
  const router = useRouter();

  const reports = [
    {
      id: 'profit-loss',
      title: 'Laporan Laba Rugi',
      description: 'Lihat performa keuangan dalam periode tertentu',
      icon: TrendingUp,
      color: 'bg-blue-50 border-blue-200',
    },
    {
      id: 'balance-sheet',
      title: 'Neraca Keuangan',
      description: 'Posisi aset, liabilitas, dan ekuitas',
      icon: Wallet,
      color: 'bg-green-50 border-green-200',
    },
    {
      id: 'trial-balance',
      title: 'Neraca Percobaan',
      description: 'Verifikasi keseimbangan debit-kredit',
      icon: BarChart3,
      color: 'bg-purple-50 border-purple-200',
    },
    {
      id: 'cash-flow',
      title: 'Arus Kas',
      description: 'Analisis kas masuk dan keluar',
      icon: FileText,
      color: 'bg-orange-50 border-orange-200',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <FileText className="w-8 h-8" />
          Laporan Keuangan
        </h1>
        <p className="text-gray-600 mt-2">Analisis dan laporan keuangan koperasi</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((report) => {
          const Icon = report.icon;
          return (
            <Card
              key={report.id}
              className={`${report.color} border-2 cursor-pointer hover:shadow-lg transition`}
              onClick={() => router.push(`/reports/${report.id}`)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Icon className="w-5 h-5" />
                      {report.title}
                    </CardTitle>
                    <p className="text-sm text-gray-600 mt-2">
                      {report.description}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Lihat Laporan
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
