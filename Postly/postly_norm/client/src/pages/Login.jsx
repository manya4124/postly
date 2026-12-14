import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { user, signIn, signOut } = useAuth();
  const [name, setName] = useState('Clara Vance');
  const [email, setEmail] = useState('clara@postly.studio');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    signIn(email, name);
    navigate('/dashboard');
  };

  return (
    <section className="container page-section" style={{ maxWidth: 460 }}>
      <div className="surface-card" style={{ padding: 28 }}>
        <span className="pill-tag">05 · Account & Preferences</span>
        <h1 className="section-heading" style={{ marginTop: 10 }}>
          {user ? 'Signed in to POSTLY' : 'Sign in to POSTLY'}
        </h1>
        <p className="section-sub" style={{ fontSize: '0.92rem' }}>
          Foundation authentication view — ready to connect to <code>/api/auth</code>.
        </p>

        {user ? (
          <div style={{ display: 'grid', gap: 14 }}>
            <div
              style={{
                padding: 14,
                borderRadius: 12,
                background: 'rgba(158, 59, 51, 0.06)',
                fontSize: '0.92rem',
              }}
            >
              <div>
                <strong>Name:</strong> {user.name}
              </div>
              <div>
                <strong>Email:</strong> {user.email}
              </div>
            </div>
            <button type="button" className="btn btn-outline" onClick={signOut}>
              Sign Out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
            <label>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 5 }}>Display Name</div>
              <input
                className="input-field"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 5 }}>Email</div>
              <input
                type="email"
                className="input-field"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <button type="submit" className="btn btn-primary">
              Continue to Mailbox
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
