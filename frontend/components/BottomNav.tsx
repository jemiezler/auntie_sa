"use client";

import React from "react";

export type NavView = "dashboard" | "history" | "add";

interface BottomNavProps {
  currentView: NavView;
  onViewChange: (view: NavView) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, onViewChange }) => {
  const items = [
    {
      id: "dashboard" as NavView,
      label: "Dashboard",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
      ),
    },
    {
      id: "add" as NavView,
      label: "Add",
      icon: (
        <div className="bg-primary-600 text-white p-3 rounded-2xl shadow-fintech-lg -mt-8 border-4 border-white transition-transform active:scale-90">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </div>
      ),
    },
    {
      id: "history" as NavView,
      label: "History",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>
      ),
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass border-t border-zinc-200/50 safe-area-bottom z-50 rounded-t-3xl shadow-fintech">
      <div className="flex justify-around items-center h-20 px-6">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`flex flex-col items-center justify-center transition-all duration-300 ${
              currentView === item.id && item.id !== "add"
                ? "text-primary-600 scale-110"
                : "text-zinc-400"
            } ${item.id === "add" ? "relative" : ""}`}
          >
            {item.icon}
            {item.id !== "add" && (
              <span className="text-[10px] mt-1 font-semibold tracking-wide">
                {item.label}
              </span>
            )}
            {currentView === item.id && item.id !== "add" && (
              <div className="absolute -bottom-1 w-1 h-1 bg-primary-600 rounded-full" />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
