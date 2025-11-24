'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useFetch } from '@/hooks/useFetch';
import { memberService } from '@/services/memberService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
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
import { ArrowLeft, User, Wallet } from 'lucide-react';
import SavingsTransactionDialog from '@/components/members/SavingsTransactionDialog';

export default function MemberDetailPage() {
  const params = useParams();
  const router = useRouter();
  const memberId = params.memberId as string;
  const [openSavingsDialog, setOpenSavingsDialog] = useState(false);

  const { data: member, isLoading } = useFetch(
    () => memberService.getMemberDetail(memberId),
    []
  );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="space-y-4">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Kembali
        </Button>
        <div className="text-center py-8">
          <p className="text-gray-600">Data nasabah tidak ditemukan</p>
        </div>
      </div>
    );
  }

  const totalSavings = member.accounts?.reduce(
    (sum: number, acc: any) => sum + acc.balance,
    0
  ) || 0;

  return (
    <div className="space-y-6">
      <Button variant="outline" onClick={() => router.back()}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Kembali
      </Button>

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <User className="w-8 h-8" />
              <h1 className="text-3xl font-bold">{member.name}</h1>
            </div>
            <p className="text-blue-100">Kode: {member.member_code}</p>
          </div>
          <Badge variant="default">
            {member.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
          </Badge>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600">Email</p>
            <p className="text-lg font-semibold mt-1">{member.email}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600">Telepon</p>
            <p className="text-lg font-semibold mt-1">{member.phone || '-'}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600">Tanggal Daftar</p>
            <p className="text-lg font-semibold mt-1">
              {formatDate(member.registration_date)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Address */}
      {member.address && (
        <Card>
          <CardHeader>
            <CardTitle>Alamat</CardTitle>
          </CardHeader>
          <CardContent>{member.address}</CardContent>
        </Card>
      )}

      {/* Savings Tabs */}
      <Tabs defaultValue="accounts" className="w-full">
        <TabsList>
          <TabsTrigger value="accounts" className="flex items-center gap-2">
            <Wallet className="w-4 h-4" />
            Rekening Simpanan
          </TabsTrigger>
          <TabsTrigger value="transactions">Riwayat Transaksi</TabsTrigger>
        </TabsList>

        {/* Accounts Tab */}
        <TabsContent value="accounts" className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold">Total Simpanan</h3>
              <p className="text-3xl font-bold text-blue-600 mt-1">
                {formatCurrency(totalSavings)}
              </p>
            </div>
            <Button onClick={() => setOpenSavingsDialog(true)}>
              Tambah Simpanan
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Daftar Rekening</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Jenis Simpanan</TableHead>
                      <TableHead className="text-right">Saldo</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {member.accounts?.map((account: any) => (
                      <TableRow key={account.id}>
                        <TableCell className="font-medium">
                          {getAccountTypeLabel(account.account_type)}
                        </TableCell>
                        <TableCell className="text-right font-semibold">
                          {formatCurrency(account.balance)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Transactions Tab */}
        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <CardTitle>Riwayat Transaksi Simpanan</CardTitle>
            </CardHeader>
            <CardContent>
              {member.savings_transactions?.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Tanggal</TableHead>
                        <TableHead>Jenis</TableHead>
                        <TableHead>Tipe Transaksi</TableHead>
                        <TableHead className="text-right">Jumlah</TableHead>
                        <TableHead>Keterangan</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {member.savings_transactions.map((trans: any) => (
                        <TableRow key={trans.id}>
                          <TableCell>
                            {formatDate(trans.transaction_date)}
                          </TableCell>
                          <TableCell>
                            {getAccountTypeLabel(trans.savings_type)}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                trans.transaction_type === 'deposit'
                                  ? 'default'
                                  : 'destructive'
                              }
                            >
                              {trans.transaction_type === 'deposit'
                                ? 'Setoran'
                                : 'Penarikan'}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right font-semibold">
                            {formatCurrency(trans.amount)}
                          </TableCell>
                          <TableCell>{trans.description || '-'}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <p className="text-center text-gray-600 py-8">
                  Belum ada transaksi simpanan
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <SavingsTransactionDialog
        open={openSavingsDialog}
        onOpenChange={setOpenSavingsDialog}
        memberId={memberId}
        onSuccess={() => {
          setOpenSavingsDialog(false);
        }}
      />
    </div>
  );
}

function getAccountTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    savings_required: 'Simpanan Wajib',
    savings_principal: 'Simpanan Pokok',
    savings_member: 'Simpanan Anggota',
  };
  return labels[type] || type;
}
