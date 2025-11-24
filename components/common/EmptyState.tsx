import { InboxIcon } from 'lucide-react';

interface EmptyStateProps {
  message: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ message }) => (
  <div className="text-center py-12">
    <InboxIcon className="mx-auto h-12 w-12 text-gray-400" />
    <p className="mt-4 text-gray-600">{message}</p>
  </div>
);