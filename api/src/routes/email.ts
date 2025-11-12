import express from 'express';
import { sendEmail } from '../nodemailer';
import { sendOTP, verifyOTP } from '../otp';

const router = express.Router();

// Optional API key middleware
const apiKeyAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const key = req.headers['x-api-key'];
  if (process.env.API_KEY && key !== process.env.API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};

router.post('/send-email', apiKeyAuth, async (req, res) => {
  try {
    const { to, subject, html } = req.body;
    if (!to || !subject || !html) return res.status(400).json({ error: 'Missing fields' });
    const messageId = await sendEmail(to, subject, html);
    res.json({ success: true, messageId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send email' });
  }
});

router.post('/send-otp', apiKeyAuth, async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Missing email' });
    await sendOTP(email);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send OTP' });
  }
});

router.post('/verify-otp', apiKeyAuth, async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ error: 'Missing fields' });
    const valid = await verifyOTP(email, otp);
    res.json({ success: valid });
  } catch (error) {
    res.status(500).json({ error: 'Verification failed' });
  }
});

export default router;