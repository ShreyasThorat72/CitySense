import React from 'react';
import { motion } from 'motion/react';
import { Users, Mail, Phone, MapPin, ShieldCheck, UserCircle } from 'lucide-react';

export const Wards: React.FC = () => {
  const wards = [
    { id: 1, wardNumber: "Ward 01", memberName: "Sarah Johnson", email: "s.johnson@citycouncil.gov", phone: "+1 234-567-0001", area: "Central District" },
    { id: 2, wardNumber: "Ward 02", memberName: "Michael Chen", email: "m.chen@citycouncil.gov", phone: "+1 234-567-0002", area: "North Side" },
    { id: 3, wardNumber: "Ward 03", memberName: "Elena Rodriguez", email: "e.rodriguez@citycouncil.gov", phone: "+1 234-567-0003", area: "East End" },
    { id: 4, wardNumber: "Ward 04", memberName: "David Vance", email: "d.vance@citycouncil.gov", phone: "+1 234-567-0004", area: "West Side" },
    { id: 5, wardNumber: "Ward 05", memberName: "Lisa Miller", email: "l.miller@citycouncil.gov", phone: "+1 234-567-0005", area: "South District" },
    { id: 6, wardNumber: "Ward 06", memberName: "Robert Smith", email: "r.smith@citycouncil.gov", phone: "+1 234-567-0006", area: "Market Square" },
    { id: 7, wardNumber: "Ward 07", memberName: "Clara Oswald", email: "c.oswald@citycouncil.gov", phone: "+1 234-567-0007", area: "Academic Circle" },
    { id: 8, wardNumber: "Ward 08", memberName: "Arthur Penhaligon", email: "a.penhaligon@citycouncil.gov", phone: "+1 234-567-0008", area: "Industrial Way" },
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen bg-bg">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-6">
            <Users size={14} /> City Governance
          </div>
          <h1 className="font-head text-4xl md:text-6xl font-extrabold mb-6">Wards & Members</h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Find your local ward representative and get in touch for community-related matters.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {wards.map((ward, i) => (
            <motion.div
              key={ward.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="card group hover:border-primary/30 transition-all p-0 overflow-hidden"
            >
              <div className="bg-primary/10 p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-bg">
                    <ShieldCheck size={20} />
                  </div>
                  <span className="font-bold text-lg">{ward.wardNumber}</span>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-primary border border-white/10 group-hover:scale-110 transition-transform">
                    <UserCircle size={32} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">{ward.memberName}</h3>
                    <p className="text-xs text-muted font-medium uppercase tracking-widest">Ward Member</p>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-sm text-muted hover:text-white transition-colors cursor-pointer">
                    <MapPin size={16} className="text-primary" />
                    {ward.area}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted hover:text-white transition-colors cursor-pointer">
                    <Mail size={16} className="text-primary" />
                    {ward.email}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted hover:text-white transition-colors cursor-pointer">
                    <Phone size={16} className="text-primary" />
                    {ward.phone}
                  </div>
                </div>

                <button className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-bold hover:bg-primary hover:text-bg hover:border-primary transition-all">
                  Contact Member
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
