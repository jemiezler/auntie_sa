"use client";

import React, { useState } from "react";

const AddExpense: React.FC = () => {
  const [amount, setAmount] = useState("");
  const categories = ["Food", "Transport", "Shopping", "Entertainment", "Bills", "Others"];

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight mb-2">Add Expense</h1>
        <p className="text-zinc-500 text-sm font-medium">Enter the details of your transaction</p>
      </div>

      {/* Amount Display */}
      <div className="bg-white rounded-[32px] p-8 text-center shadow-fintech border border-zinc-100">
        <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-2">Amount</p>
        <div className="flex items-center justify-center gap-2">
          <span className="text-3xl font-bold text-zinc-400">฿</span>
          <input 
            type="text" 
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="text-5xl font-bold tracking-tighter w-full max-w-[200px] text-center focus:outline-none placeholder:text-zinc-200"
          />
        </div>
      </div>

      {/* Category Grid */}
      <div>
        <h3 className="font-bold text-lg mb-4 ml-2 tracking-tight transition-all">Select Category</h3>
        <div className="grid grid-cols-3 gap-3">
          {categories.map((cat) => (
            <button key={cat} className="bg-white p-4 rounded-3xl shadow-fintech border border-zinc-100 flex flex-col items-center gap-2 hover:border-primary-200 active:bg-primary-50 active:scale-95 transition-all group">
              <div className="w-10 h-10 rounded-2xl bg-zinc-50 flex items-center justify-center text-zinc-500 group-hover:bg-primary-100 group-hover:text-primary-600 transition-colors">
                <div className="w-5 h-5 bg-current opacity-20 rounded-full" />
              </div>
              <span className="text-xs font-bold text-zinc-600 group-hover:text-primary-700">{cat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <button className="w-full bg-primary-600 text-white py-5 rounded-[24px] font-bold shadow-fintech-lg hover:bg-primary-700 active:scale-[0.98] transition-all text-lg my-4">
        Save Transaction
      </button>
      
      {/* Spacer for bottom nav */}
      <div className="h-10" />
    </div>
  );
};

export default AddExpense;
