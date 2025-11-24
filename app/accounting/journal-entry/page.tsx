'use client';

import React, { useState } from 'react';
import { useFetch } from '@/hooks/useFetch';
import { accountingService } from '@/services/accountingService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { formatDate, formatDateTime } from '@/utils/formatDate';
import JournalEntryDialog from '@/components/accounting/JournalEntryDialog';
import { BookOpen, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

export default function JournalEntryPage() {
  const [page, setPage] = useState(1);
  const [openDialog, setOpenDialog] = useState(false);
  const [statusFilter, setStatusFilter] = useState('');

  const { data, isLoading, error } = useFetch(
    () => accountingService.getJournalEntries(page, 10),
    [page, statusFilter]
  );

  const handlePostEntry = async (entryId: string) => {
    try {
      await accountingService.postJournalEntry(entryId);
      toast.success('Jurnal berhasil diposting');
      setPage(1);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Gagal memposting jurnal');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <BookOpen className="w-8 h-8" />
            Jurnal Umum
          </h1>
          <p className="text-gray-600 mt-2">Catat transaksi debit-kredit</p>
        </div>
        <Button onClick={() => setOpenDialog(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Buat Jurnal
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Jurnal Entry</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : error ? (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              Terjadi kesalahan saat memuat data
            </div>
          ) : data?.data && data.data.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>No. Jurnal</TableHead>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>Deskripsi</TableHead>
                      <TableHead>Tipe Referensi</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.data.map((entry: any) => (
                      <TableRow key={entry.id}>
                        <TableCell className="font-medium">
                          {entry.entry_number}
                        </TableCell>
                        <TableCell>
                          {formatDate(entry.entry_date)}
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {entry.description}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {entry.reference_type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              entry.status === 'posted' ? 'default' : 'secondary'
                            }
                          >
                            {entry.status === 'posted' ? 'Diposting' : 'Draft'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              // Detail view
                            }}
                          >
                            Lihat
                          </Button>
                          {entry.status === 'draft' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handlePostEntry(entry.id)}
                            >
                              Post
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {data.pagination && (
                <div className="flex justify-between items-center mt-4">
                  <p className="text-sm text-gray-600">
                    Menampilkan {(page - 1) * 10 + 1} hingga{' '}
                    {Math.min(page * 10, data.pagination.total)} dari{' '}
                    {data.pagination.total} jurnal
                  </p>
                  <div className="space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                    >
                      Sebelumnya
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() =>
                        setPage(Math.min(data.pagination.pages, page + 1))
                      }
                      disabled={page === data.pagination.pages}
                    >
                      Berikutnya
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600">Tidak ada data jurnal</p>
            </div>
          )}
        </CardContent>
      </Card>

      <JournalEntryDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        onSuccess={() => {
          setOpenDialog(false);
          setPage(1);
        }}
      />
    </div>
  );
}