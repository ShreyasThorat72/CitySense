import React from 'react';
import { motion } from 'motion/react';
import { Zap, AlertCircle, FileText, Clock, CreditCard, ArrowRight, ZapOff } from 'lucide-react';

interface ElectricityProps {
  onPageChange: (page: string) => void;
}

export const Electricity: React.FC<ElectricityProps> = ({ onPageChange }) => {
  const billData = {
    consumerName: "John Doe",
    consumerId: "ELC-987654321",
    billingPeriod: "March 2026",
    unitsConsumed: 452,
    ratePerUnit: 7.50,
    fixedCharges: 150,
    tax: 340,
    totalAmount: 3880,
    dueDate: "April 10, 2026",
    status: "Unpaid"
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-bg">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold tracking-widest uppercase mb-6">
            <Zap size={14} /> Electricity Department
          </div>
          <h1 className="font-head text-4xl md:text-6xl font-extrabold mb-6">Powering Your Life</h1>
          <p className="text-muted text-lg max-w-2xl">
            Manage your electricity connection, view bills, and report power-related issues instantly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Bill UI */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="card overflow-hidden border-amber-500/20">
              <div className="bg-amber-500/10 p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-bg">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Current Electricity Bill</h3>
                    <p className="text-xs text-muted uppercase tracking-wider">{billData.billingPeriod}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-500 text-[10px] font-bold uppercase tracking-wider">
                  {billData.status}
                </span>
              </div>
              
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div>
                    <p className="text-xs text-muted uppercase tracking-widest mb-1">Consumer Name</p>
                    <p className="font-bold text-lg">{billData.consumerName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted uppercase tracking-widest mb-1">Consumer ID</p>
                    <p className="font-bold text-lg">{billData.consumerId}</p>
                  </div>
                </div>

                <div className="space-y-4 mb-10">
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-muted">Units Consumed</span>
                    <span className="font-bold text-white">{billData.unitsConsumed} kWh</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-muted">Rate per Unit</span>
                    <span className="font-bold text-white">₹{billData.ratePerUnit.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-muted">Fixed Charges</span>
                    <span className="font-bold text-white">₹{billData.fixedCharges.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-muted">Taxes & Duties</span>
                    <span className="font-bold text-white">₹{billData.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center py-4">
                    <span className="text-xl font-bold">Total Amount Due</span>
                    <span className="text-3xl font-black text-amber-500">₹{billData.totalAmount.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="flex items-center gap-3 text-muted">
                    <Clock size={20} className="text-amber-500" />
                    <span>Due Date: <span className="text-white font-bold">{billData.dueDate}</span></span>
                  </div>
                  <button className="btn btn-primary ml-auto px-8 py-3 flex items-center gap-2">
                    <CreditCard size={20} /> Pay Bill Now
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="card bg-surface/50 border-white/5 p-8">
              <h3 className="font-head text-xl font-bold mb-6">Department Info</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">24/7 Power Supply</p>
                    <p className="text-xs text-muted">Our city maintains a 99.9% uptime for residential areas.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <AlertCircle size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Smart Metering</p>
                    <p className="text-xs text-muted">All connections are being upgraded to smart digital meters.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-red-500/5 border-red-500/20 p-8">
              <div className="flex items-center gap-3 text-red-500 mb-4">
                <ZapOff size={24} />
                <h3 className="font-head text-xl font-bold">Report Issue</h3>
              </div>
              <p className="text-muted text-sm mb-6">
                Facing a power cut, flickering lights, or broken streetlights? Report it immediately to our field team.
              </p>
              <button 
                onClick={() => onPageChange('report')}
                className="w-full py-3 rounded-xl bg-red-500 text-white font-bold flex items-center justify-center gap-2 hover:bg-red-600 transition-colors"
              >
                File a Complaint <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
