"use client";

import { useState } from "react";
import { useLIFF } from "../providers/liff-providers";
import BottomNav, { NavView } from "../components/BottomNav";
import Dashboard from "../components/Dashboard";
import History from "../components/History";
import AddExpense from "../components/AddExpense";

export default function Home() {
  const { liff, isLoading, liffError } = useLIFF();
  const [currentView, setCurrentView] = useState<NavView>("dashboard");

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          <p className="text-sm font-medium text-zinc-500 animate-pulse">Loading Auntie SA...</p>
        </div>
      </div>
    );
  }

  if (liffError) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6 bg-zinc-50 text-center">
        <div className="bg-white p-8 rounded-[32px] shadow-fintech border border-zinc-100 max-w-sm">
          <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          </div>
          <h1 className="text-xl font-bold mb-2">Initialization Failed</h1>
          <p className="text-zinc-500 text-sm mb-6">{liffError}</p>
          <button 
            onClick={() => window.location.reload()}
            className="w-full bg-primary-600 text-white py-3 rounded-xl font-bold"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 pb-24">
      <main className="flex-1 px-6 pt-10 max-w-lg mx-auto w-full">
        {currentView === "dashboard" && <Dashboard />}
        {currentView === "history" && <History />}
        {currentView === "add" && <AddExpense />}
      </main>

      <BottomNav 
        currentView={currentView} 
        onViewChange={(view) => setCurrentView(view)} 
      />
    </div>
  );
}

