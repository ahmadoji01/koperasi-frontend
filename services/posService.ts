import { POSTransaction, Product, PaginatedResponse as PaginResp } from '@/types';
import { apiClient } from './api';

export const posService = {
  async getProducts(page: number = 1, limit: number = 50) {
    return apiClient.get<PaginResp<Product>>(
      `/inventory/products?page=${page}&limit=${limit}`
    );
  },

  async createPOSTransaction(data: any) {
    return apiClient.post<POSTransaction>('/pos/transactions', data);
  },

  async getPOSTransaction(transactionId: string) {
    return apiClient.get<POSTransaction>(`/pos/transactions/${transactionId}`);
  },

  async listPOSTransactions(page: number = 1, limit: number = 20) {
    return apiClient.get<PaginResp<POSTransaction>>(
      `/pos/transactions?page=${page}&limit=${limit}`
    );
  },
};
