'use client';

import React, { useState } from 'react';
import { useFetch } from '@/hooks/useFetch';
import { reportService } from '@/services/reportService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatCurrency } from '@/utils/formatCurrency';
import { formatDate } from '@/utils/formatDate';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProfitLossPage() {
  const router = useRouter();
  const [startDate, setStartDate] = useState(
    new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0]
  );
  const [endDate, setEndDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [isSearching, setIsSearching] = useState(false);

  const { data, isLoading } = useFetch(
    () => {
      if (startDate && endDate && isSearching) {
        return reportService.getProfitLossReport(startDate, endDate);
      }
      return Promise.resolve(null);
    },
    [startDate, endDate, isSearching]
  );

  const handleSearch = () => {
    setIsSearching(true);
  };

  return (
    <div className="space-y-6">
      <Button
        variant="outline"
        onClick={() => router.back()}
        className="gap-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali
      </Button>

      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <TrendingUp className="w-8 h-8" />
          Laporan Laba Rugi
        </h1>
        <p className="text-gray-600 mt-2">
          Analisis pendapatan dan pengeluaran koperasi
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filter Tanggal</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="startDate">Tanggal Mulai</Label>
            <Input
              id="startDate"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="endDate">Tanggal Akhir</Label>
            <Input
              id="endDate"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <div className="flex items-end">
            <Button onClick={handleSearch} className="w-full">
              Tampilkan Laporan
            </Button>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <Card>
          <CardContent className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </CardContent>
        </Card>
      ) : data ? (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>
                Laporan Laba Rugi
                <p className="text-sm font-normal text-gray-600 mt-2">
                  Periode: {formatDate(data.period.start_date)} hingga{' '}
                  {formatDate(data.period.end_date)}
                </p>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Revenues */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">Pendapatan</h3>
                  <div className="space-y-2 pl-4 border-l-2 border-blue-300">
                    {data.revenues.map((rev: any) => (
                      <div
                        key={rev.id}
                        className="flex justify-between text-sm"
                      >
                        <span>{rev.account?.account_name}</span>
                        <span>{formatCurrency(rev.credit - rev.debit)}</span>
                      </div>
                    ))}
                    <div className="flex justify-between font-semibold text-base border-t pt-2 mt-2">
                      <span>Total Pendapatan</span>
                      <span className="text-blue-600">
                        {formatCurrency(data.totalRevenue)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expenses */}
                <div>
                  <h3 className="font-semibold text-lg mb-3">Pengeluaran</h3>
                  <div className="space-y-2 pl-4 border-l-2 border-red-300">
                    {data.expenses.map((exp: any) => (
                      <div
                        key={exp.id}
                        className="flex justify-between text-sm"
                      >
                        <span>{exp.account?.account_name}</span>
                        <span>{formatCurrency(exp.debit - exp.credit)}</span>
                      </div>
                    ))}
                    <div className="flex justify-between font-semibold text-base border-t pt-2 mt-2">
                      <span>Total Pengeluaran</span>
                      <span className="text-red-600">
                        {formatCurrency(data.totalExpense)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Net Income */}
                <div className="bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-lg border-2 border-green-200">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-lg">
                      Laba/(Rugi) Bersih
                    </span>
                    <span
                      className={`text-2xl font-bold ${
                        data.netIncome >= 0
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {formatCurrency(data.netIncome)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-gray-600">
              Pilih periode untuk melihat laporan laba rugi
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}