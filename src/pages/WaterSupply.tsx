import React from 'react';
import { motion } from 'motion/react';
import { Droplets, Clock, MapPin, AlertCircle, ArrowRight, DropletOff, Calendar, MapPinned } from 'lucide-react';

interface WaterSupplyProps {
  onPageChange: (page: string) => void;
}

export const WaterSupply: React.FC<WaterSupplyProps> = ({ onPageChange }) => {
  const supplyTimings = [
    { id: 1, time: "06:00 AM - 08:30 AM", status: "Morning Supply", active: true },
    { id: 2, time: "06:00 PM - 08:00 PM", status: "Evening Supply", active: false },
  ];

  const pickupPoints = [
    { id: 1, name: "Central Park Tanker Point", address: "Central Park, Sector 4", distance: "0.8 km", status: "Available" },
    { id: 2, name: "Community Center Tanker", address: "Community Center, Sector 7", distance: "1.2 km", status: "Available" },
    { id: 3, name: "Market Square Point", address: "Near Market Square, Sector 2", distance: "2.5 km", status: "Refilling" },
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen bg-bg">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-xs font-bold tracking-widest uppercase mb-6">
            <Droplets size={14} /> Water Supply Department
          </div>
          <h1 className="font-head text-4xl md:text-6xl font-extrabold mb-6">Clean Water for All</h1>
          <p className="text-muted text-lg max-w-2xl">
            Check supply timings, find local pickup points, and report water-related issues in your neighborhood.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Supply Timings */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="card border-blue-500/20">
              <div className="bg-blue-500/10 p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center text-bg">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Daily Supply Timings</h3>
                    <p className="text-xs text-muted uppercase tracking-wider">Scheduled for Today</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-blue-500 font-bold text-sm">
                  <Calendar size={16} />
                  2 Times per Day
                </div>
              </div>
              
              <div className="p-8">
                <div className="space-y-4">
                  {supplyTimings.map((timing) => (
                    <div 
                      key={timing.id}
                      className={`flex items-center justify-between p-6 rounded-2xl border ${
                        timing.active ? 'bg-blue-500/10 border-blue-500/30' : 'bg-white/5 border-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          timing.active ? 'bg-blue-500 text-bg' : 'bg-white/10 text-muted'
                        }`}>
                          <Droplets size={24} />
                        </div>
                        <div>
                          <p className="font-bold text-lg">{timing.time}</p>
                          <p className="text-sm text-muted">{timing.status}</p>
                        </div>
                      </div>
                      {timing.active && (
                        <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-wider animate-pulse">
                          Currently Active
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Pickup Points */}
            <div className="card border-white/5">
              <div className="p-6 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <MapPinned size={20} />
                  </div>
                  <h3 className="font-bold text-lg">Emergency Pickup Points</h3>
                </div>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {pickupPoints.map((point) => (
                  <div key={point.id} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                        <MapPin size={20} />
                      </div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${
                        point.status === 'Available' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                      }`}>
                        {point.status}
                      </span>
                    </div>
                    <h4 className="font-bold mb-1">{point.name}</h4>
                    <p className="text-xs text-muted mb-4">{point.address}</p>
                    <div className="text-xs font-bold text-primary">{point.distance} from your location</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="card bg-surface/50 border-white/5 p-8">
              <h3 className="font-head text-xl font-bold mb-6">Water Quality Info</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
                    <AlertCircle size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Purified Supply</p>
                    <p className="text-xs text-muted">All water is treated at the Central Filtration Plant before distribution.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                    <Droplets size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Conserve Water</p>
                    <p className="text-xs text-muted">A dripping tap can waste up to 15 liters of water a day. Fix leaks promptly.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-red-500/5 border-red-500/20 p-8">
              <div className="flex items-center gap-3 text-red-500 mb-4">
                <DropletOff size={24} />
                <h3 className="font-head text-xl font-bold">Report Water Issue</h3>
              </div>
              <p className="text-muted text-sm mb-6">
                Facing a water leak, low pressure, or contaminated supply? Report it immediately to our maintenance team.
              </p>
              <button 
                onClick={() => onPageChange('report')}
                className="w-full py-3 rounded-xl bg-red-500 text-white font-bold flex items-center justify-center gap-2 hover:bg-red-600 transition-colors"
              >
                Report Water Issue <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
