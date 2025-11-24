import React from 'react';
import { useFetch } from '@/hooks/useFetch';
import { inventoryService } from '@/services/inventoryService';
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
import { formatDate } from '@/utils/formatDate';
import { ArrowLeft } from 'lucide-react';

interface ProductMovementsProps {
  product: any;
  onBack: () => void;
}

export default function ProductMovements({
  product,
  onBack,
}: ProductMovementsProps) {
  const { data, isLoading } = useFetch(
    () => inventoryService.getInventoryMovements(product.id, 1, 20),
    []
  );

  const getMovementBadge = (type: string) => {
    switch (type) {
      case 'purchase':
        return <Badge className="bg-blue-100 text-blue-800">Pembelian</Badge>;
      case 'sale':
        return <Badge className="bg-green-100 text-green-800">Penjualan</Badge>;
      case 'adjustment':
        return (
          <Badge className="bg-yellow-100 text-yellow-800">Penyesuaian</Badge>
        );
      default:
        return <Badge>{type}</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      <Button variant="outline" onClick={onBack}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Kembali
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>
            Riwayat Gerakan Stok - {product.product_name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : data?.data && data.data.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tipe Gerakan</TableHead>
                    <TableHead>Jumlah</TableHead>
                    <TableHead>Referensi</TableHead>
                    <TableHead>Catatan</TableHead>
                    <TableHead>Tanggal</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.data.map((movement: any) => (
                    <TableRow key={movement.id}>
                      <TableCell>{getMovementBadge(movement.movement_type)}</TableCell>
                      <TableCell className="font-semibold">
                        {movement.quantity}
                      </TableCell>
                      <TableCell>{movement.reference_id || '-'}</TableCell>
                      <TableCell>{movement.notes || '-'}</TableCell>
                      <TableCell>{formatDate(movement.created_at)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600">Tidak ada riwayat gerakan stok</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}