import React, { lazy, Suspense, useState } from 'react';
import { Hero } from '../components/home/Hero';

const ToolGrid = lazy(() => import('../components/home/ToolGrid').then((m) => ({ default: m.ToolGrid })));
const WorkflowPresets = lazy(() => import('../components/home/WorkflowPresets').then((m) => ({ default: m.WorkflowPresets })));
const FeaturedGuides = lazy(() => import('../components/home/FeaturedGuides').then((m) => ({ default: m.FeaturedGuides })));
const SecurityArchitecture = lazy(() => import('../components/home/SecurityArchitecture').then((m) => ({ default: m.SecurityArchitecture })));
const LiveSystemDiagnostics = lazy(() => import('../components/home/LiveSystemDiagnostics').then((m) => ({ default: m.LiveSystemDiagnostics })));
const FaqSection = lazy(() => import('../components/home/FaqSection').then((m) => ({ default: m.FaqSection })));
const HomeExplainer = lazy(() => import('../components/home/HomeExplainer').then((m) => ({ default: m.HomeExplainer })));
const AdBanner = lazy(() => import('../components/layout/AdBanner').then((m) => ({ default: m.AdBanner })));

export const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  return (
    <div className="relative z-10 flex flex-col min-h-screen">
      <Hero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <Suspense fallback={<div id="tools-grid" className="h-24" />}>
        <ToolGrid
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
        />
        <WorkflowPresets />
        <FeaturedGuides />
        <SecurityArchitecture />
        <LiveSystemDiagnostics />
        <HomeExplainer />
        <div className="px-4 max-w-7xl mx-auto w-full">
          <AdBanner type="in-content" />
        </div>
        <FaqSection />
      </Suspense>
    </div>
  );
};
