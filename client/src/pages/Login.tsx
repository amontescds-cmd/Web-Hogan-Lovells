import { useState } from 'react';
import { useLocation } from 'wouter';

export default function Login() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [, setLocation] = useLocation();

  const CORRECT_PASSWORD = 'FARVIEW2026@';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password === CORRECT_PASSWORD) {
      localStorage.setItem('farviewAuthenticated', 'true');
      setLocation('/');
    } else {
      setError('Contraseña incorrecta');
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-lg p-8 border border-border">
          {/* Logo/Title */}
          <div className="text-center mb-8">
            <img
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663184083731/jvlKEDPPdhQsAfhH.png"
              alt="FARVIEW Logo"
              className="h-16 mx-auto mb-4"
            />
            <p className="text-sm text-muted-foreground tracking-wide">Sesión Estratégica</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-foreground mb-2">
                Contraseña de Acceso
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="Ingresa la contraseña"
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                autoFocus
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600 font-medium">{error}</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-[#b8303a] transition-all duration-200 hover:shadow-lg"
            >
              Acceder
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              Esta es una sesión privada de FARVIEW
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
