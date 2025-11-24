export interface ChartOfAccount {
  id: string;
  account_code: string;
  account_name: string;
  account_type: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
  normal_balance: 'debit' | 'credit';
  is_active: boolean;
  created_at?: string;
}

export interface JournalEntry {
  id: string;
  entry_date: string;
  entry_number: string;
  description?: string;
  reference_type: 'savings' | 'pos_sale' | 'pos_purchase' | 'manual';
  reference_id?: string;
  status: 'draft' | 'posted';
  details?: JournalEntryDetail[];
  created_at?: string;
}

export interface JournalEntryDetail {
  id: string;
  journal_entry_id: string;
  account_code: string;
  account_name?: string;
  debit: number;
  credit: number;
}

export interface GeneralLedgerEntry {
  id: string;
  account_code: string;
  entry_date: string;
  description?: string;
  debit: number;
  credit: number;
  balance: number;
}

export interface TrialBalance {
  account_code: string;
  account_name: string;
  debit: number;
  credit: number;
}