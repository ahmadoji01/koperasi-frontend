'use client';

import React, { useState } from 'react';
import { POSCartItem } from '@/types';
import { posService } from '@/services/posService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { formatCurrency } from '@/utils/formatCurrency';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

interface POSCheckoutProps {
  cart: POSCartItem[];
  totalAmount: number;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function POSCheckout({
  cart,
  totalAmount,
  onSuccess,
  onCancel,
}: POSCheckoutProps) {
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    setIsLoading(true);
    try {
      const transactionData = {
        items: cart.map((item) => ({
          product_id: item.product_id,
          quantity: item.quantity,
        })),
        payment_method: paymentMethod,
      };

      await posService.createPOSTransaction(transactionData);
      toast.success('Transaksi berhasil');
      onSuccess();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Transaksi gagal');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <Button variant="outline" onClick={onCancel}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Kembali
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Order Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Ringkasan Pesanan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.product_id} className="flex justify-between text-sm">
                  <span>
                    {item.product_name} x {item.quantity}
                  </span>
                  <span className="font-semibold">
                    {formatCurrency(item.subtotal)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-2">
                <span>Subtotal</span>
                <span>{formatCurrency(totalAmount)}</span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span>Pajak (0%)</span>
                <span>{formatCurrency(0)}</span>
              </div>
              <div className="flex justify-between items-center text-xl font-bold border-t pt-2">
                <span>Total</span>
                <span className="text-blue-600">
                  {formatCurrency(totalAmount)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card>
          <CardHeader>
            <CardTitle>Metode Pembayaran</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="cash" id="cash" />
                <Label htmlFor="cash" className="flex-1 cursor-pointer">
                  <span className="font-semibold">Tunai</span>
                  <p className="text-sm text-gray-600">Pembayaran tunai langsung</p>
                </Label>
              </div>

              <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="qris" id="qris" />
                <Label htmlFor="qris" className="flex-1 cursor-pointer">
                  <span className="font-semibold">QRIS</span>
                  <p className="text-sm text-gray-600">Pembayaran via QRIS</p>
                </Label>
              </div>
            </RadioGroup>

            <div className="border-t pt-4 space-y-2">
              <Button
                onClick={handleCheckout}
                disabled={isLoading || cart.length === 0}
                className="w-full"
              >
                {isLoading ? 'Memproses...' : `Bayar ${formatCurrency(totalAmount)}`}
              </Button>
              <Button
                variant="outline"
                onClick={onCancel}
                className="w-full"
              >
                Batal
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}