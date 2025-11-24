export const generateMemberCode = async (count: number): Promise<string> => {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const sequence = String(count + 1).padStart(4, '0');
  return `M${year}${month}${sequence}`;
};

export const generatePOSTransactionCode = (): string => {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const time = date.getTime().toString().slice(-4);
  return `POS${dateStr}${time}`;
};

export const generateJournalEntryNumber = async (): Promise<string> => {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const timestamp = Date.now().toString().slice(-3);
  return `JE${dateStr}${timestamp}`;
};

export const isJournalBalanced = (
  details: Array<{ debit: number; credit: number }>
): boolean => {
  const totalDebit = details.reduce((sum, d) => sum + (d.debit || 0), 0);
  const totalCredit = details.reduce((sum, d) => sum + (d.credit || 0), 0);
  return Math.abs(totalDebit - totalCredit) < 0.01;
};