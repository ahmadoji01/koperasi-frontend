import { Product, InventoryMovement, PaginatedResponse as PaginResp2 } from '@/types';
import { apiClient } from './api';

export const inventoryService = {
  async getProducts(page: number = 1, limit: number = 50) {
    return apiClient.get<PaginResp2<Product>>(
      `/inventory/products?page=${page}&limit=${limit}`
    );
  },

  async getProduct(productId: string) {
    return apiClient.get<Product>(`/inventory/products/${productId}`);
  },

  async createProduct(data: Omit<Product, 'id' | 'created_at'>) {
    return apiClient.post<Product>('/inventory/products', data);
  },

  async updateProduct(productId: string, data: Partial<Product>) {
    return apiClient.put<Product>(`/inventory/products/${productId}`, data);
  },

  async getInventoryMovements(productId: string, page: number = 1, limit: number = 20) {
    return apiClient.get<PaginResp2<InventoryMovement>>(
      `/inventory/products/${productId}/movements?page=${page}&limit=${limit}`
    );
  },
};