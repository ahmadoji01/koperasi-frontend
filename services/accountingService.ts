import {
  JournalEntry,
  GeneralLedgerEntry,
  TrialBalance,
  PaginatedResponse as PaginatedResp,
  ApiResponse as ApiResp,
} from '@/types';
import { apiClient } from './api';

export const accountingService = {
  async createJournalEntry(data: any) {
    return apiClient.post<JournalEntry>('/accounting/journal-entries', data);
  },

  async getJournalEntries(page: number = 1, limit: number = 10) {
    return apiClient.get<PaginatedResp<JournalEntry>>(
      `/accounting/journal-entries?page=${page}&limit=${limit}`
    );
  },

  async postJournalEntry(entryId: string) {
    return apiClient.post<JournalEntry>(
      `/accounting/journal-entries/${entryId}/post`,
      {}
    );
  },

  async getGeneralLedger(accountCode: string, startDate: string, endDate: string) {
    return apiClient.get<GeneralLedgerEntry[]>(
      `/accounting/general-ledger?account_code=${accountCode}&start_date=${startDate}&end_date=${endDate}`
    );
  },

  async getTrialBalance(date: string) {
    return apiClient.get<{
      trial_balance: TrialBalance[];
      total_debit: number;
      total_credit: number;
      is_balanced: boolean;
    }>(`/accounting/trial-balance?date=${date}`);
  },
};