import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm border-b relative overflow-hidden" style={{ borderColor: '#E3B6C6' }}>
      {/* Floating Soap Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-2 left-10 w-8 h-6 bg-gradient-to-br from-pink-300 to-pink-400 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
        <div className="absolute top-4 right-20 w-6 h-4 bg-gradient-to-br from-purple-300 to-purple-400 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
        <div className="absolute top-1 left-1/3 w-7 h-5 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '2s', animationDuration: '3.5s' }}></div>
        <div className="absolute top-3 right-1/3 w-5 h-4 bg-gradient-to-br from-green-300 to-green-400 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '4.5s' }}></div>
        <div className="absolute top-2 left-2/3 w-6 h-5 bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '3.2s' }}></div>
        <div className="absolute top-4 right-10 w-4 h-3 bg-gradient-to-br from-rose-300 to-rose-400 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '2.5s', animationDuration: '4.2s' }}></div>
      </div>
      
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 py-4">
          <div className="flex items-center">
            <div className="flex items-center">
              <img 
                src="https://i.imgur.com/Ay8gv48.png" 
                alt="Logo" 
                className="w-16 h-16 rounded-full mr-4 shadow-lg border-3"
                style={{ borderColor: '#E3B6C6' }}
              />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 bg-clip-text text-transparent leading-tight">
                  Saboaria Artesanal Lucrativa
                </h1>
                <p className="text-sm font-medium mt-1" style={{ color: '#C252BA' }}>
                  ✨ Transforme sua paixão em lucro ✨
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="hidden sm:block text-sm text-gray-600">
              Olá, {user?.name}!
            </span>
            <button
              onClick={logout}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              title="Sair"
            >
              <LogOut className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}