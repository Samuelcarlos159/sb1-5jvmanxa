import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const { login, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
  };

  if (showForgotPassword) {
    return (
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Recuperar Senha
        </h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              E-mail
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 transition-all duration-200"
                style={{ '--tw-ring-color': '#E3B6C6' } as React.CSSProperties}
                placeholder="seu@email.com"
                required
              />
            </div>
          </div>
          
          <button
            type="submit"
            className="w-full py-3 px-4 rounded-lg text-white font-medium transition-all duration-200 hover:opacity-90"
            style={{ backgroundColor: '#C252BA' }}
          >
            Enviar Link de Recuperação
          </button>
        </form>
        
        <button
          onClick={() => setShowForgotPassword(false)}
          className="mt-4 text-sm hover:underline transition-all duration-200 w-full text-center"
          style={{ color: '#C252BA' }}
        >
          Voltar ao login
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Entrar na Área de Membros
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            E-mail
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 transition-all duration-200"
              style={{ '--tw-ring-color': '#E3B6C6' } as React.CSSProperties}
              placeholder="seu@email.com"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Senha
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 transition-all duration-200"
              style={{ '--tw-ring-color': '#E3B6C6' } as React.CSSProperties}
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 px-4 rounded-lg text-white font-medium transition-all duration-200 hover:opacity-90 disabled:opacity-50"
          style={{ backgroundColor: '#C252BA' }}
        >
          {isLoading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <button
        onClick={() => setShowForgotPassword(true)}
        className="mt-4 text-sm hover:underline transition-all duration-200 w-full text-center"
        style={{ color: '#C252BA' }}
      >
        Esqueceu a senha?
      </button>
    </div>
  );
}