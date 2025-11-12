import express from 'express';
import dotenv from 'dotenv';
import emailRouter from './routes/email';
import { securityMiddleware } from './middleware';

dotenv.config();

const app = express();
app.use(express.json());

// Security
securityMiddleware.forEach(mw => app.use(mw));

// Routes
app.use('/api', emailRouter);

// Health check
app.get('/health', (req, res) => res.json({ status: 'OK' }));

// Vercel serverless export
if (process.env.VERCEL) {
  module.exports = app;
} else {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

// Super Admin creation script (run once: ts-node src/create-admin.ts)
async function createSuperAdmin() {
  const { data, error } = await supabase.auth.signUp({
    email: 'superadmin@yourdomain.com',
    password: 'securepass123',
  });
  if (error) console.error('Error creating admin:', error);
  else console.log('Super Admin created:', data.user?.id);
}
// Uncomment to run: createSuperAdmin();