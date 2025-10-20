import React, { useState } from 'react';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';

export function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: '#FCF7F9' }}>
      {/* Floating Soap Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-12 h-8 bg-gradient-to-br from-pink-300 to-pink-400 rounded-full opacity-15 animate-bounce" style={{ animationDelay: '0s', animationDuration: '6s' }}></div>
        <div className="absolute top-40 right-20 w-10 h-7 bg-gradient-to-br from-purple-300 to-purple-400 rounded-full opacity-15 animate-bounce" style={{ animationDelay: '2s', animationDuration: '7s' }}></div>
        <div className="absolute top-60 left-1/4 w-14 h-9 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full opacity-15 animate-bounce" style={{ animationDelay: '4s', animationDuration: '5s' }}></div>
        <div className="absolute top-80 right-1/4 w-8 h-6 bg-gradient-to-br from-green-300 to-green-400 rounded-full opacity-15 animate-bounce" style={{ animationDelay: '1s', animationDuration: '8s' }}></div>
        <div className="absolute top-32 left-2/3 w-11 h-8 bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-full opacity-15 animate-bounce" style={{ animationDelay: '3s', animationDuration: '6.5s' }}></div>
        <div className="absolute top-72 right-10 w-9 h-6 bg-gradient-to-br from-rose-300 to-rose-400 rounded-full opacity-15 animate-bounce" style={{ animationDelay: '5s', animationDuration: '7.5s' }}></div>
        <div className="absolute bottom-40 left-16 w-13 h-9 bg-gradient-to-br from-indigo-300 to-indigo-400 rounded-full opacity-15 animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '5.5s' }}></div>
        <div className="absolute bottom-60 right-32 w-7 h-5 bg-gradient-to-br from-teal-300 to-teal-400 rounded-full opacity-15 animate-bounce" style={{ animationDelay: '3.5s', animationDuration: '6.8s' }}></div>
      </div>
      
      <div className="flex items-center justify-center min-h-screen px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <img 
                src="https://i.imgur.com/Ay8gv48.png" 
                alt="Logo" 
                className="w-20 h-20 rounded-full shadow-lg border-4"
                style={{ borderColor: '#E3B6C6' }}
              />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 bg-clip-text text-transparent mb-2">
              Saboaria Artesanal Lucrativa
            </h1>
            <p className="text-lg font-semibold" style={{ color: '#C252BA' }}>
              ✨ Transforme sua paixão em lucro ✨
            </p>
            <p className="text-gray-600 mt-2">
              Área Exclusiva de Membros
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            {isLogin ? <LoginForm /> : <SignupForm />}
            
            <div className="mt-6 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm hover:underline transition-all duration-200"
                style={{ color: '#C252BA' }}
              >
                {isLogin ? 'Não tem conta? Criar conta' : 'Já tem conta? Entrar'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}