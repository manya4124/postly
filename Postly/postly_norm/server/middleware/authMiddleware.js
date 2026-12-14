/**
 * Foundation authentication middleware placeholder.
 * Replace with JWT verification when full auth is wired.
 */
export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    req.user = { id: 'demo-user-1', name: 'Clara Vance', email: 'clara@postly.studio' };
    return next();
  }
  // In foundation demo mode, attach demo user so studio & mailbox work smoothly
  req.user = { id: 'demo-user-1', name: 'Clara Vance', email: 'clara@postly.studio', demo: true };
  return next();
}
