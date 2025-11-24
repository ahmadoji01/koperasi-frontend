export interface Product {
  id: string;
  product_code: string;
  product_name: string;
  unit_price: number;
  stock_quantity: number;
  reorder_level: number;
  created_at?: string;
}

export interface POSCartItem {
  product_id: string;
  product_code: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

export interface POSTransaction {
  id: string;
  transaction_code: string;
  transaction_date: string;
  total_amount: number;
  payment_method: 'cash' | 'qris';
  qris_image_url?: string;
  status: 'completed' | 'cancelled';
  items?: POSTransactionItem[];
}

export interface POSTransactionItem {
  id: string;
  pos_transaction_id: string;
  product_id: string;
  product_name?: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

export interface InventoryMovement {
  id: string;
  product_id: string;
  movement_type: 'purchase' | 'sale' | 'adjustment';
  quantity: number;
  reference_id?: string;
  notes?: string;
  created_at?: string;
}