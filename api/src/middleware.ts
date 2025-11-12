import rateLimit from 'rate-limit';
import helmet from 'helmet';
import cors from 'cors';

export const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100 // limit each IP to 100 req/min
});

export const securityMiddleware = [
  helmet(),
  cors({ origin: process.env.FRONTEND_URL || '*' }),
  limiter
];