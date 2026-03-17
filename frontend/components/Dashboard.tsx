"use client";

import React from "react";

const Dashboard: React.FC = () => {
  const transactions = [
    { id: 1, title: "Starbucks Coffee", category: "Food & Drink", amount: -150.0, time: "Today, 08:30 AM" },
    { id: 2, title: "Salary Deposit", category: "Income", amount: 45000.0, time: "Yesterday, 04:00 PM" },
    { id: 3, title: "7-Eleven", category: "Groceries", amount: -245.5, time: "Mar 15, 09:12 PM" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-sm text-zinc-500 font-medium">Welcome back,</h2>
          <h1 className="text-2xl font-bold tracking-tight">John Doe</h1>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-600 font-bold border-2 border-white shadow-fintech">
          JD
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-primary-600 rounded-[32px] p-8 text-white shadow-fintech-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-400/20 rounded-full -ml-16 -mb-16 blur-2xl" />
        
        <div className="relative z-10">
          <p className="text-primary-100 text-sm font-medium opacity-80 mb-1">Total Balance</p>
          <h2 className="text-4xl font-bold tracking-tight mb-8">฿ 124,500.00</h2>
          
          <div className="flex justify-between items-end">
            <div>
              <p className="text-primary-100 text-xs font-medium opacity-60 mb-1">Account Number</p>
              <p className="font-mono text-sm tracking-widest">**** **** 4291</p>
            </div>
            <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold border border-white/10">
              VISA
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-fintech border border-zinc-100">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m19 12-7 7-7-7"/><path d="M12 19V5"/></svg>
          </div>
          <p className="text-zinc-500 text-xs font-medium">Income</p>
          <p className="text-lg font-bold text-emerald-600 tracking-tight">฿ 45k</p>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-fintech border border-zinc-100">
          <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 5v14"/></svg>
          </div>
          <p className="text-zinc-500 text-xs font-medium">Expense</p>
          <p className="text-lg font-bold text-rose-600 tracking-tight">฿ 12k</p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg tracking-tight">Recent Activity</h3>
          <button className="text-primary-600 text-sm font-bold">View All</button>
        </div>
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
      </div>
    </div>
  );
};

export default Dashboard;
