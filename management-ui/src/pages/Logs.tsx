import { lazy, Suspense, useEffect, useState } from 'react';
import { useApi } from '../hooks/useApi';
import { Skeleton } from '../components/Skeleton';

const LogsTable = lazy(() => import('./LogsTable'));  // Separate for lazy

export function Logs() {
  const { getLogs, loading } = useApi();
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    getLogs().then(setLogs).catch(console.error);
  }, [getLogs]);

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Email Logs</h1>
      <Suspense fallback={<Skeleton />}>
        <LogsTable logs={logs} loading={loading} />
      </Suspense>
    </div>
  );
}