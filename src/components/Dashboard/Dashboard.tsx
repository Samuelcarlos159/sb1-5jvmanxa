import React, { useState } from 'react';
import { Header } from '../Layout/Header';
import { Sidebar } from '../Layout/Sidebar';
import { DashboardHome } from './DashboardHome';
import { RecipesList } from '../Recipes/RecipesList';
import { BonusesList } from '../Bonuses/BonusesList';
import { SuppliersList } from '../Suppliers/SuppliersList';
import { CommunitySection } from '../Community/CommunitySection';
import { CoursesList } from '../Courses/CoursesList';

export type ActiveSection = 'home' | 'recipes' | 'bonuses' | 'suppliers' | 'community' | 'courses';

export function Dashboard() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return <DashboardHome setActiveSection={setActiveSection} />;
      case 'recipes':
        return <RecipesList />;
      case 'bonuses':
        return <BonusesList />;
      case 'suppliers':
        return <SuppliersList />;
      case 'community':
        return <CommunitySection />;
      case 'courses':
        return <CoursesList />;
      default:
        return <DashboardHome setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FCF7F9' }}>
      <Header 
        onMenuClick={() => {}}
      />
      
      <main className="flex-1">
        <div className="p-4 lg:p-8 pb-24">
          {renderContent()}
        </div>
      </main>

      <Sidebar 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
    </div>
  );
}