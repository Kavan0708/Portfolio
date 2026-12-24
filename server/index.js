import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dotenv.config();
const app = express();
const PORT = Number(process.env.PORT || 5000);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));
app.use('/api/contact', rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: true, legacyHeaders: false }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'Kavan Portfolio API' }));
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};
  if (typeof name !== 'string' || name.trim().length < 2 || name.length > 80) return res.status(400).json({ message: 'Please enter a valid name.' });
  if (typeof email !== 'string' || email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Please enter a valid email address.' });
  if (typeof message !== 'string' || message.trim().length < 10 || message.length > 3000) return res.status(400).json({ message: 'Message must be between 10 and 3000 characters.' });
  const required = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'CONTACT_TO'];
  if (required.some(key => !process.env[key])) return res.status(503).json({ message: 'Contact email is not configured yet. Please configure SMTP in the server environment.' });
  try {
    const transporter = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: String(process.env.SMTP_SECURE).toLowerCase() === 'true', auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
    await transporter.sendMail({ from: `Portfolio Contact <${process.env.SMTP_USER}>`, to: process.env.CONTACT_TO, replyTo: email.trim(), subject: `Portfolio message from ${name.trim()}`, text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}` });
    return res.status(200).json({ message: 'Message sent successfully.' });
  } catch (error) {
    console.error('Contact email failed:', error.message);
    return res.status(500).json({ message: 'Email could not be sent. Please try again later.' });
  }
});

const clientDist = path.resolve(__dirname, '../client/dist');
app.use(express.static(clientDist));
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ message: 'API route not found.' });
  return res.sendFile(path.join(clientDist, 'index.html'), error => { if (error) res.status(404).send('Frontend build not found. Run npm run build from the project root.'); });
});
app.listen(PORT, () => console.log(`Portfolio API running on http://localhost:${PORT}`));
