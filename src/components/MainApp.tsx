import React from 'react';
import { useAuth } from '../context/AuthContext';
import { AuthScreen } from './Auth/AuthScreen';
import { Dashboard } from './Dashboard/Dashboard';

export function MainApp() {
  const { user } = useAuth();

  if (!user) {
    return <AuthScreen />;
  }

  return <Dashboard />;
}