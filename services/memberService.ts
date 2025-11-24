import { Member, PaginatedResponse, ApiResponse } from '@/types';
import { apiClient } from './api';

export const memberService = {
  async getMembers(page: number = 1, limit: number = 10) {
    return apiClient.get<PaginatedResponse<Member>>(
      `/members?page=${page}&limit=${limit}`
    );
  },

  async getMemberDetail(memberId: string) {
    return apiClient.get<Member>(`/members/${memberId}`);
  },

  async createMember(data: Omit<Member, 'id' | 'member_code'>) {
    return apiClient.post<Member>('/members', data);
  },

  async updateMember(memberId: string, data: Partial<Member>) {
    return apiClient.put<Member>(`/members/${memberId}`, data);
  },
};