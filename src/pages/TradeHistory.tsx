import React, { useState } from 'react';
import { Search, Download, Filter, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface Trade {
  id: string;
  date: string;
  pair: string;
  side: 'Buy' | 'Sell';
  price: string;
  amount: string;
  total: string;
  status: 'Completed' | 'Pending' | 'Failed';
}

const mockTrades: Trade[] = [
  { id: 'TRD-982374', date: '2024-05-13 14:22', pair: 'USDT/THB', side: 'Sell', price: '35.42 THB', amount: '1,500.00 USDT', total: '53,130.00 THB', status: 'Completed' },
  { id: 'TRD-982373', date: '2024-05-12 09:15', pair: 'USDT/THB', side: 'Buy', price: '35.50 THB', amount: '500.00 USDT', total: '17,750.00 THB', status: 'Completed' },
  { id: 'TRD-982372', date: '2024-05-10 18:45', pair: 'USDT/THB', side: 'Sell', price: '35.38 THB', amount: '2,000.00 USDT', total: '70,760.00 THB', status: 'Completed' },
  { id: 'TRD-982371', date: '2024-05-08 11:30', pair: 'USDT/THB', side: 'Buy', price: '35.60 THB', amount: '1,000.00 USDT', total: '35,600.00 THB', status: 'Completed' },
  { id: 'TRD-982370', date: '2024-05-05 16:20', pair: 'USDT/THB', side: 'Sell', price: '35.45 THB', amount: '5,000.00 USDT', total: '177,250.00 THB', status: 'Completed' },
  { id: 'TRD-982369', date: '2024-05-01 10:05', pair: 'USDT/THB', side: 'Buy', price: '35.30 THB', amount: '3,000.00 USDT', total: '105,900.00 THB', status: 'Completed' },
];

export default function TradeHistory() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="flex flex-col gap-6 w-full max-w-6xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-[28px] leading-[36px] font-hanken font-bold text-primary">Trade History</h1>
          <p className="text-sm text-on-surface-variant mt-1">View and download your past trading activity.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-surface border border-outline-variant text-primary font-semibold px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="bg-primary text-on-primary font-semibold px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white border border-outline-variant shadow-sm rounded-xl overflow-hidden flex flex-col">
        <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-bright">
          <div className="relative w-full max-w-sm">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Search by ID or pair..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-surface border border-outline-variant rounded-lg pl-10 pr-4 py-2.5 text-sm text-primary focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" 
            />
          </div>
        </div>
        
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container text-on-surface-variant border-b border-outline-variant">
                <th className="p-4 font-semibold text-sm">Date & Time</th>
                <th className="p-4 font-semibold text-sm">Pair</th>
                <th className="p-4 font-semibold text-sm">Side</th>
                <th className="p-4 font-semibold text-sm">Price</th>
                <th className="p-4 font-semibold text-sm">Amount</th>
                <th className="p-4 font-semibold text-sm text-right">Total</th>
                <th className="p-4 font-semibold text-sm text-center">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm text-on-surface divide-y divide-outline-variant">
              {mockTrades.map((trade) => (
                <tr key={trade.id} className="hover:bg-surface-container-low transition-colors group bg-white">
                  <td className="p-4">
                    <div className="font-semibold text-primary">{trade.date.split(' ')[0]}</div>
                    <div className="text-xs text-on-surface-variant">{trade.date.split(' ')[1]}</div>
                  </td>
                  <td className="p-4 font-semibold text-primary">{trade.pair}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 font-bold ${trade.side === 'Buy' ? 'text-secondary' : 'text-error'}`}>
                      {trade.side === 'Buy' ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                      {trade.side}
                    </span>
                  </td>
                  <td className="p-4 font-mono text-primary">{trade.price}</td>
                  <td className="p-4 font-mono text-primary">{trade.amount}</td>
                  <td className="p-4 font-mono text-primary text-right font-bold">{trade.total}</td>
                  <td className="p-4 text-center">
                    <span className="inline-block bg-secondary-container text-on-secondary-container px-2.5 py-1 rounded-full font-semibold text-[10px] uppercase tracking-wider">
                      {trade.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-outline-variant bg-surface-bright flex justify-between items-center text-sm">
          <span className="text-on-surface-variant">Showing 1 to 6 of 6 entries</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 bg-surface border border-outline-variant rounded hover:bg-surface-container-low text-on-surface-variant disabled:opacity-50" disabled>Prev</button>
            <button className="px-3 py-1 bg-secondary text-white rounded font-bold">1</button>
            <button className="px-3 py-1 bg-surface border border-outline-variant rounded hover:bg-surface-container-low text-on-surface-variant disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
