export interface Member {
  id: string;
  member_code: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  registration_date: string;
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
}

export interface MemberAccount {
  id: string;
  member_id: string;
  account_code: string;
  account_type: 'savings_required' | 'savings_principal' | 'savings_member';
  balance: number;
  created_at?: string;
  updated_at?: string;
}

export interface SavingsTransaction {
  id: string;
  member_id: string;
  savings_type: 'savings_required' | 'savings_principal' | 'savings_member';
  transaction_type: 'deposit' | 'withdrawal';
  amount: number;
  transaction_date: string;
  description?: string;
  created_at?: string;
}