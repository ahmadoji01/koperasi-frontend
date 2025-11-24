'use client';

import React, { useState } from 'react';
import { useFetch } from '@/hooks/useFetch';
import { accountingService } from '@/services/accountingService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { formatDate } from '@/utils/formatDate';
import { formatCurrency } from '@/utils/formatCurrency';
import { BarChart3 } from 'lucide-react';

export default function GeneralLedgerPage() {
  const [accountCode, setAccountCode] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const { data, isLoading, error } = useFetch(
    () => {
      if (accountCode && startDate && endDate) {
        return accountingService.getGeneralLedger(accountCode, startDate, endDate);
      }
      return Promise.resolve([]);
    },
    [accountCode, startDate, endDate, isSearching]
  );

  const handleSearch = () => {
    setIsSearching(!isSearching);
  };

  const totalDebit = data?.reduce((sum: number, item: any) => sum + item.debit, 0) || 0;
  const totalCredit = data?.reduce((sum: number, item: any) => sum + item.credit, 0) || 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <BarChart3 className="w-8 h-8" />
          Buku Besar Umum
        </h1>
        <p className="text-gray-600 mt-2">Lihat detil transaksi per rekening</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filter Pencarian</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="account">Kode Rekening</Label>
            <Input
              id="account"
              placeholder="Contoh: 1001"
              value={accountCode}
              onChange={(e) => setAccountCode(e.target.value)}
            />
          </div>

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
              Cari
            </Button>
          </div>
        </CardContent>
      </Card>

      {data && data.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Detail Buku Besar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Deskripsi</TableHead>
                    <TableHead className="text-right">Debit</TableHead>
                    <TableHead className="text-right">Kredit</TableHead>
                    <TableHead className="text-right">Saldo</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.map((entry: any) => (
                    <TableRow key={entry.id}>
                      <TableCell>{formatDate(entry.entry_date)}</TableCell>
                      <TableCell>{entry.description}</TableCell>
                      <TableCell className="text-right">
                        {entry.debit > 0 ? formatCurrency(entry.debit) : '-'}
                      </TableCell>
                      <TableCell className="text-right">
                        {entry.credit > 0 ? formatCurrency(entry.credit) : '-'}
                      </TableCell>
                      <TableCell className="text-right font-semibold">
                        {formatCurrency(entry.balance)}
                      </TableCell>
                    </TableRow>
                  ))}

                  <TableRow className="font-bold bg-gray-50">
                    <TableCell colSpan={2}>Total</TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(totalDebit)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(totalCredit)}
                    </TableCell>
                    <TableCell className="text-right">
                      {formatCurrency(totalDebit - totalCredit)}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      ) : (
        !isLoading && (
          <Card>
            <CardContent className="text-center py-8">
              <p className="text-gray-600">
                Masukkan kode rekening dan tanggal untuk melihat detail buku besar
              </p>
            </CardContent>
          </Card>
        )
      )}
    </div>
  );
}