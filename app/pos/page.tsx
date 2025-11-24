'use client';

import React, { useState, useEffect } from 'react';
import { useFetch } from '@/hooks/useFetch';
import { usePOS } from '@/hooks/usePOS';
import { posService } from '@/services/posService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatCurrency } from '@/utils/formatCurrency';
import POSCart from '@/components/pos/POSCart';
import ProductGrid from '@/components/pos/ProductGrid';
import POSCheckout from '@/components/pos/POSCheckout';
import { ShoppingCart, Package } from 'lucide-react';

export default function POSPage() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);

  const { data: productsData, isLoading } = useFetch(
    () => posService.getProducts(page, 50),
    [page]
  );

  const {
    cart,
    addToCart,
    updateCart,
    removeFromCart,
    clearCart,
    getTotalAmount,
  } = usePOS();

  const filteredProducts = productsData?.data?.filter((product: any) =>
    product.product_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.product_code.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const handleAddToCart = (product: any) => {
    addToCart({
      product_id: product.id,
      product_code: product.product_code,
      product_name: product.product_name,
      quantity: 1,
      unit_price: product.unit_price,
      subtotal: product.unit_price,
    });
  };

  const handleCheckoutSuccess = () => {
    clearCart();
    setShowCheckout(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <ShoppingCart className="w-8 h-8" />
            Point of Sale
          </h1>
          <p className="text-gray-600 mt-2">Transaksi penjualan</p>
        </div>
      </div>

      {showCheckout ? (
        <POSCheckout
          cart={cart}
          totalAmount={getTotalAmount()}
          onSuccess={handleCheckoutSuccess}
          onCancel={() => setShowCheckout(false)}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Products Section */}
          <div className="lg:col-span-3 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Produk
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  placeholder="Cari produk atau kode..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="mb-4"
                />

                {isLoading ? (
                  <div className="flex justify-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                  </div>
                ) : (
                  <ProductGrid
                    products={filteredProducts}
                    onAddToCart={handleAddToCart}
                  />
                )}
              </CardContent>
            </Card>
          </div>

          {/* Cart Section */}
          <div className="lg:col-span-1">
            <POSCart
              cart={cart}
              onUpdateQuantity={updateCart}
              onRemoveItem={removeFromCart}
              onClearCart={clearCart}
              totalAmount={getTotalAmount()}
              onCheckout={() => setShowCheckout(true)}
            />
          </div>
        </div>
      )}
    </div>
  );
}