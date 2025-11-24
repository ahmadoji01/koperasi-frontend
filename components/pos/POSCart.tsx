import { POSCartItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { formatCurrency } from '@/utils/formatCurrency';
import { Trash2, X } from 'lucide-react';

interface POSCartProps {
  cart: POSCartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  totalAmount: number;
  onCheckout: () => void;
}

export default function POSCart({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  totalAmount,
  onCheckout,
}: POSCartProps) {
  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle className="text-lg">Keranjang</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {cart.length === 0 ? (
          <p className="text-center text-gray-500 py-8">Keranjang kosong</p>
        ) : (
          <>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {cart.map((item) => (
                <div
                  key={item.product_id}
                  className="border rounded-lg p-2 space-y-2"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-semibold text-sm truncate">
                        {item.product_name}
                      </p>
                      <p className="text-xs text-gray-600">
                        {formatCurrency(item.unit_price)}
                      </p>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.product_id)}
                      className="text-red-500 hover:bg-red-50 p-1 rounded"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex gap-2 items-center">
                    <Input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        onUpdateQuantity(
                          item.product_id,
                          parseInt(e.target.value) || 1
                        )
                      }
                      className="w-16 h-8"
                    />
                    <span className="text-xs font-semibold">
                      {formatCurrency(item.subtotal)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Total:</span>
                <span className="text-2xl font-bold text-blue-600">
                  {formatCurrency(totalAmount)}
                </span>
              </div>

              <div className="space-y-2">
                <Button onClick={onCheckout} className="w-full">
                  Checkout
                </Button>
                <Button
                  variant="outline"
                  onClick={onClearCart}
                  className="w-full"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Bersihkan
                </Button>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}