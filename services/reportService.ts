import { apiClient } from "./api";

export const reportService = {
  async getProfitLossReport(startDate: string, endDate: string) {
    return apiClient.get<any>(
      `/reports/profit-loss?start_date=${startDate}&end_date=${endDate}`
    );
  },

  async getBalanceSheetReport(date: string) {
    return apiClient.get<any>(`/reports/balance-sheet?date=${date}`);
  },
};