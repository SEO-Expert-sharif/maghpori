const crypto = require('crypto');
module.exports = (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const password = req.body && req.body.password;
  if (!process.env.BOOK_PASSWORD || !process.env.SESSION_SECRET) return res.status(500).json({ error: 'Book security is not configured yet.' });
  const supplied = Buffer.from(String(password || ''));
  const expected = Buffer.from(process.env.BOOK_PASSWORD);
  const matches = supplied.length === expected.length && crypto.timingSafeEqual(supplied, expected);
  if (!matches) return res.status(401).json({ error: 'পাসওয়ার্ডটি সঠিক হয়নি। আবার চেষ্টা করো।' });
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + 12 * 60 * 60 * 1000 })).toString('base64url');
  const signature = crypto.createHmac('sha256', process.env.SESSION_SECRET).update(payload).digest('base64url');
  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({ token: `${payload}.${signature}` });
};
