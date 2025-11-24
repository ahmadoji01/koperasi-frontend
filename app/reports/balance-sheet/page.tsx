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
import { ArrowLeft, Wallet } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function BalanceSheetPage() {
  const router = useRouter();
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isSearching, setIsSearching] = useState(false);

  const { data, isLoading } = useFetch(
    () => {
      if (isSearching && date) {
        return reportService.getBalanceSheetReport(date);
      }
      return Promise.resolve(null);
    },
    [date, isSearching]
  );

  const handleSearch = () => {
    setIsSearching(true);
  };

  const totalAssets =
    data?.assets.reduce((sum: number, a: any) => sum + a.balance, 0) || 0;
  const totalLiabilities =
    data?.liabilities.reduce((sum: number, l: any) => sum + l.balance, 0) || 0;
  const totalEquity =
    data?.equity.reduce((sum: number, e: any) => sum + e.balance, 0) || 0;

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
          <Wallet className="w-8 h-8" />
          Neraca Keuangan (Balance Sheet)
        </h1>
        <p className="text-gray-600 mt-2">
          Posisi keuangan koperasi per tanggal tertentu
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pilih Tanggal</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="date">Tanggal</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="flex items-end">
            <Button onClick={handleSearch} className="w-full">
              Tampilkan Neraca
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Assets */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                ASET
                <p className="text-sm font-normal text-gray-600 mt-2">
                  Per {formatDate(data.date)}
                </p>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {data.assets.map((asset: any) => (
                <div key={asset.id} className="flex justify-between text-sm">
                  <span>{asset.account?.account_name}</span>
                  <span>{formatCurrency(Math.abs(asset.balance))}</span>
                </div>
              ))}
              <div className="flex justify-between font-bold text-base border-t pt-2 mt-2">
                <span>Total Aset</span>
                <span className="text-blue-600">{formatCurrency(totalAssets)}</span>
              </div>
            </CardContent>
          </Card>

          {/* Liabilities & Equity */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">LIABILITAS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {data.liabilities.map((liability: any) => (
                  <div key={liability.id} className="flex justify-between text-sm">
                    <span>{liability.account?.account_name}</span>
                    <span>{formatCurrency(Math.abs(liability.balance))}</span>
                  </div>
                ))}
                <div className="flex justify-between font-bold text-base border-t pt-2 mt-2">
                  <span>Total Liabilitas</span>
                  <span>{formatCurrency(totalLiabilities)}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">EKUITAS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {data.equity.map((eq: any) => (
                  <div key={eq.id} className="flex justify-between text-sm">
                    <span>{eq.account?.account_name}</span>
                    <span>{formatCurrency(Math.abs(eq.balance))}</span>
                  </div>
                ))}
                <div className="flex justify-between font-bold text-base border-t pt-2 mt-2">
                  <span>Total Ekuitas</span>
                  <span>{formatCurrency(totalEquity)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-gray-600">Pilih tanggal untuk melihat neraca</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}