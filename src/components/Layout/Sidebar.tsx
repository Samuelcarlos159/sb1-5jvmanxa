import React from 'react';
import { BookOpen, Gift, Store, MessageCircle, Home } from 'lucide-react';
import { ActiveSection } from '../Dashboard/Dashboard';

interface SidebarProps {
  activeSection: ActiveSection;
  setActiveSection: (section: ActiveSection) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ activeSection, setActiveSection }: SidebarProps) {
  const menuItems = [
    { id: 'home' as ActiveSection, label: 'Dashboard', emoji: '🏠' },
    { id: 'recipes' as ActiveSection, label: 'Minhas Receitas', emoji: '📖' },
    { id: 'bonuses' as ActiveSection, label: 'Bônus', emoji: '🎁' },
    { id: 'suppliers' as ActiveSection, label: 'Fornecedores', emoji: '📦' },
    { id: 'community' as ActiveSection, label: 'WhatsApp', emoji: '💬' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white shadow-lg border-t rounded-t-2xl z-50" style={{ borderColor: '#E3B6C6' }}>
      <ul className="flex justify-around items-center p-3">
        {menuItems.map((item) => {
          const isActive = activeSection === item.id;
          
          return (
            <li key={item.id}>
              <button
                onClick={() => setActiveSection(item.id)}
                className={`
                  flex flex-col items-center transition-all duration-200
                  ${isActive 
                    ? 'font-semibold' 
                    : 'text-gray-600 hover:text-purple-600'
                  }
                `}
                style={{ 
                  color: isActive ? '#C252BA' : undefined
                }}
              >
                <span className="text-xl mb-1">{item.emoji}</span>
                <span className="text-sm">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}