export async function register(req, res) {
  const { name, email } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required.' });
  }

  return res.status(201).json({
    user: { id: 'demo-user-1', name, email },
    token: 'demo-session-token',
    message: 'Foundation auth: account registered in demo mode.',
  });
}

export async function login(req, res) {
  const { email } = req.body || {};
  if (!email) {
    return res.status(400).json({ error: 'Email is required.' });
  }

  return res.json({
    user: { id: 'demo-user-1', name: 'Clara Vance', email },
    token: 'demo-session-token',
    message: 'Foundation auth: signed in (demo mode).',
  });
}

export async function getProfile(req, res) {
  return res.json({ user: req.user });
}
