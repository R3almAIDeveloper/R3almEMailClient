import { memo } from 'react';

interface Log {
  to: string;
  subject: string;
  sent_at: string;
}

interface Props {
  logs: Log[];
  loading: boolean;
}

export const LogsTable = memo(({ logs, loading }: Props) => {
  if (loading) return <Skeleton />;

  return (
    <div className="shadow overflow-hidden border-b border-gray-200 dark:border-gray-700 sm:rounded-lg bg-white dark:bg-gray-800">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">To</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Subject</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Sent At</th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {logs.map((log, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-gray-50 dark:bg-gray-700' : ''}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{log.to}</td>
              <td className="px-6 py-4 text-sm text-gray-900 dark:text-white max-w-xs truncate" title={log.subject}>{log.subject}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{new Date(log.sent_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {logs.length === 0 && <p className="text-center py-8 text-gray-500 dark:text-gray-400">No logs yet.</p>}
    </div>
  );
});