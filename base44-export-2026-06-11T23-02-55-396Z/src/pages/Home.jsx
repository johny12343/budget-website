import React from 'react';
import Navbar from '../components/Navbar';
import DashboardSection from '../components/dashboard/DashboardSection';
import BudgetTable from '../components/budget/BudgetTable';
import ChartsSection from '../components/charts/ChartsSection';
import TaxCalculator from '../components/tax/TaxCalculator';
import ReflectionSection from '../components/reflection/ReflectionSection';
import SourcesSection from '../components/sources/SourcesSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f1117]">
      <Navbar />
      <main>
        <DashboardSection />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-[#1e293b] to-transparent" />
        </div>
        <BudgetTable />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-[#1e293b] to-transparent" />
        </div>
        <ChartsSection />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-[#1e293b] to-transparent" />
        </div>
        <TaxCalculator />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-[#1e293b] to-transparent" />
        </div>
        <ReflectionSection />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-[#1e293b] to-transparent" />
        </div>
        <SourcesSection />
      </main>
      <Footer />
    </div>
  );
}