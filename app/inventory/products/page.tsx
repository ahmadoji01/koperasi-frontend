'use client';

import React, { useState } from 'react';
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
import { Alert, AlertDescription } from '@/components/ui/alert';
import { formatCurrency } from '@/utils/formatCurrency';
import ProductDialog from '@/components/inventory/ProductDialog';
import ProductMovements from '@/components/inventory/ProductMovements';
import { Plus, Package, AlertTriangle } from 'lucide-react';

export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedMovements, setSelectedMovements] = useState(null);

  const { data, isLoading, error } = useFetch(
    () => inventoryService.getProducts(page, 50),
    [page]
  );

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setOpenDialog(true);
  };

  const handleEditProduct = (product: any) => {
    setSelectedProduct(product);
    setOpenDialog(true);
  };

  const handleViewMovements = (product: any) => {
    setSelectedMovements(product);
  };

  const lowStockProducts = data?.data?.filter(
    (p: any) => p.stock_quantity <= p.reorder_level
  ) || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <Package className="w-8 h-8" />
            Manajemen Produk
          </h1>
          <p className="text-gray-600 mt-2">Kelola stok produk gerai</p>
        </div>
        <Button onClick={handleAddProduct} className="gap-2">
          <Plus className="w-4 h-4" />
          Tambah Produk
        </Button>
      </div>

      {lowStockProducts.length > 0 && (
        <Alert className="border-yellow-200 bg-yellow-50">
          <AlertTriangle className="h-4 w-4 text-yellow-600" />
          <AlertDescription className="text-yellow-800">
            Ada {lowStockProducts.length} produk dengan stok rendah
          </AlertDescription>
        </Alert>
      )}

      {selectedMovements ? (
        <ProductMovements
          product={selectedMovements}
          onBack={() => setSelectedMovements(null)}
        />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Daftar Produk</CardTitle>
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
                        <TableHead>Kode Produk</TableHead>
                        <TableHead>Nama Produk</TableHead>
                        <TableHead>Harga Satuan</TableHead>
                        <TableHead>Stok</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.data.map((product: any) => {
                        const isLowStock =
                          product.stock_quantity <= product.reorder_level;
                        return (
                          <TableRow key={product.id}>
                            <TableCell className="font-medium">
                              {product.product_code}
                            </TableCell>
                            <TableCell>{product.product_name}</TableCell>
                            <TableCell>
                              {formatCurrency(product.unit_price)}
                            </TableCell>
                            <TableCell>
                              <span className={isLowStock ? 'text-red-600 font-semibold' : ''}>
                                {product.stock_quantity}
                              </span>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={isLowStock ? 'destructive' : 'default'}
                              >
                                {isLowStock ? 'Stok Rendah' : 'Normal'}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleViewMovements(product)}
                              >
                                Riwayat
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleEditProduct(product)}
                              >
                                Edit
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>

                {data.pagination && (
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-sm text-gray-600">
                      Menampilkan {data.data.length} dari {data.pagination.total} produk
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">Tidak ada data produk</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <ProductDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        product={selectedProduct}
        onSuccess={() => {
          setOpenDialog(false);
          setPage(1);
        }}
      />
    </div>
  );
}