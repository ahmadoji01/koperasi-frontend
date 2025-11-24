'use client';

import React, { useState } from 'react';
import { useFetch } from '@/hooks/useFetch';
import { memberService } from '@/services/memberService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { formatDate } from '@/utils/formatDate';
import MemberDialog from '@/components/members/MemberDialog';
import { Plus, Users } from 'lucide-react';

export default function MembersPage() {
  const [page, setPage] = useState(1);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const { data, isLoading, error } = useFetch(
    () => memberService.getMembers(page, 10),
    [page]
  );

  const handleAddMember = () => {
    setSelectedMember(null);
    setOpenDialog(true);
  };

  const handleEditMember = (member: any) => {
    setSelectedMember(member);
    setOpenDialog(true);
  };

  const handleViewDetail = (memberId: string) => {
    // Navigate to detail page
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="w-8 h-8" />
            Manajemen Nasabah
          </h1>
          <p className="text-gray-600 mt-2">Kelola data anggota koperasi</p>
        </div>
        <Button onClick={handleAddMember} className="gap-2">
          <Plus className="w-4 h-4" />
          Tambah Nasabah
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Nasabah</CardTitle>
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
                      <TableHead>Kode Nasabah</TableHead>
                      <TableHead>Nama</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Telepon</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Tanggal Daftar</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.data.map((member: any) => (
                      <TableRow key={member.id}>
                        <TableCell className="font-medium">
                          {member.member_code}
                        </TableCell>
                        <TableCell>{member.name}</TableCell>
                        <TableCell>{member.email}</TableCell>
                        <TableCell>{member.phone || '-'}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={member.status === 'active' ? 'default' : 'secondary'}
                          >
                            {member.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {formatDate(member.registration_date)}
                        </TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewDetail(member.id)}
                          >
                            Detail
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditMember(member)}
                          >
                            Edit
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {data.pagination && (
                <div className="flex justify-between items-center mt-4">
                  <p className="text-sm text-gray-600">
                    Menampilkan {(page - 1) * 10 + 1} hingga {Math.min(page * 10, data.pagination.total)} dari {data.pagination.total} nasabah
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
                      onClick={() => setPage(Math.min(data.pagination.pages, page + 1))}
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
              <p className="text-gray-600">Tidak ada data nasabah</p>
            </div>
          )}
        </CardContent>
      </Card>

      <MemberDialog 
        open={openDialog}
        onOpenChange={setOpenDialog}
        member={selectedMember}
        onSuccess={() => {
          setOpenDialog(false);
          setPage(1);
        }}
      />
    </div>
  );
}