import { supabase } from './supabase';

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function sendOTP(email: string) {
  const otp = generateOTP();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min

  await supabase.from('otps').upsert({ email, otp, expires_at: expiresAt.toISOString() });

  const html = `
    <h1>Your OTP</h1>
    <p>Code: <strong>${otp}</strong></p>
    <p>Expires in 5 minutes.</p>
  `;

  return sendEmail(email, 'Your Verification OTP', html);
}

export async function verifyOTP(email: string, otp: string): Promise<boolean> {
  const { data } = await supabase
    .from('otps')
    .select('*')
    .eq('email', email)
    .eq('otp', otp)
    .gte('expires_at', new Date().toISOString())
    .single();

  if (data) {
    await supabase.from('otps').delete().eq('email', email); // Cleanup
    return true;
  }
  return false;
}