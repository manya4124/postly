import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState({
    id: 'demo-user-1',
    name: 'Clara Vance',
    email: 'clara@postly.studio',
  });

  const signIn = (email, name = 'Clara Vance') => {
    setUser({ id: 'demo-user-1', name, email });
  };

  const signOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
