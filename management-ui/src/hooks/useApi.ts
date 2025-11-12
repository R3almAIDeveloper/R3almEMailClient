import { useState } from 'react';

export function useApi(baseUrl: string = 'http://localhost:3000') {  // Update to Vercel URL
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const post = async (endpoint: string, body: any, apiKey?: string) => {
    setLoading(true);
    setError(null);
    try {
      const headers: HeadersInit = { 'Content-Type': 'application/json' };
      if (apiKey) headers['x-api-key'] = apiKey;
      const res = await fetch(`${baseUrl}/api${endpoint}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(await res.text());
      return await res.json();
    } catch (err) {
      setError((err as Error).message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getLogs = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch from Supabase email_logs
      const { data } = await supabase.from('email_logs').select('*').order('sent_at', { ascending: false }).limit(50);
      return data;
    } catch (err) {
      setError((err as Error).message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { post, getLogs, loading, error };
}