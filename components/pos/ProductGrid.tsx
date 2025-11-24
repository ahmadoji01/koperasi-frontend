import { POSCartItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/utils/formatCurrency';
import { Plus } from 'lucide-react';

interface ProductGridProps {
  products: any[];
  onAddToCart: (product: any) => void;
}

export default function ProductGrid({
  products,
  onAddToCart,
}: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {products.map((product) => (
        <Card key={product.id} className="hover:shadow-lg transition">
          <CardContent className="p-4">
            <div className="mb-3">
              <h3 className="font-semibold text-sm truncate">
                {product.product_name}
              </h3>
              <p className="text-xs text-gray-500">{product.product_code}</p>
            </div>

            <div className="mb-3">
              <p className="text-xl font-bold text-blue-600">
                {formatCurrency(product.unit_price)}
              </p>
              <p className="text-xs text-gray-600">
                Stok: {product.stock_quantity}
              </p>
            </div>

            <Button
              onClick={() => onAddToCart(product)}
              disabled={product.stock_quantity === 0}
              className="w-full"
              size="sm"
            >
              <Plus className="w-4 h-4 mr-1" />
              Tambah
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}