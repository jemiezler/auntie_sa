"use client";

import React from "react";

const History: React.FC = () => {
  const transactions = [
    { id: 1, title: "Starbucks Coffee", category: "Food & Drink", amount: -150.0, time: "Today, 08:30 AM" },
    { id: 2, title: "Grab Ride", category: "Transport", amount: -120.0, time: "Today, 07:15 AM" },
    { id: 3, title: "Salary Deposit", category: "Income", amount: 45000.0, time: "Yesterday, 04:00 PM" },
    { id: 4, title: "7-Eleven", category: "Groceries", amount: -245.5, time: "Yesterday, 09:12 PM" },
    { id: 5, title: "Netflix", category: "Bills", amount: -419.0, time: "Mar 14, 10:00 AM" },
    { id: 6, title: "ATM Withdrawal", category: "Others", amount: -2000.0, time: "Mar 14, 02:30 PM" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight">Transaction History</h1>
        <button className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-zinc-500 shadow-fintech border border-zinc-100">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
        </button>
      </div>

      {/* Search Placeholder */}
      <div className="relative">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </div>
        <input 
          type="text" 
          placeholder="Search transactions..."
          className="w-full bg-white pl-12 pr-4 py-4 rounded-3xl shadow-fintech border border-zinc-100 focus:outline-none focus:ring-2 focus:ring-primary-100 transition-all font-medium text-sm"
        />
      </div>

      {/* List */}
      <div className="space-y-4">
        {transactions.map((t) => (
          <div key={t.id} className="bg-white p-4 rounded-3xl shadow-fintech border border-zinc-100 flex items-center gap-4 active:scale-[0.98] transition-all">
             <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${
                t.amount > 0 ? "bg-emerald-50 text-emerald-600" : "bg-zinc-50 text-zinc-900"
              }`}>
                {t.title[0]}
              </div>
            <div className="flex-1">
              <p className="font-bold text-sm tracking-tight">{t.title}</p>
              <p className="text-xs text-zinc-400 font-medium">{t.category} • {t.time}</p>
            </div>
            <p className={`font-bold tracking-tight ${
              t.amount > 0 ? "text-emerald-600" : "text-zinc-900"
            }`}>
              {t.amount > 0 ? "+" : ""}{t.amount.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
      
      {/* Spacer for bottom nav */}
      <div className="h-20" />
    </div>
  );
};

export default History;
