import React from 'react';
import { motion } from 'motion/react';
import { School, MapPin, Phone, Star, ExternalLink, ShieldCheck, BookOpen, GraduationCap } from 'lucide-react';

export const Schools: React.FC = () => {
  const schools = [
    { id: 1, name: "City Government High School", address: "100 Academic Circle, Central District", type: "Government", rating: 4.5, phone: "+1 234-999-0001", image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80" },
    { id: 2, name: "St. Xavier's Academy", address: "250 Education Blvd, North Side", type: "Private", rating: 4.8, phone: "+1 234-999-0002", image: "https://images.unsplash.com/photo-1541339907198-e08756dee81c?w=800&q=80" },
    { id: 3, name: "Metro Public School", address: "75 Knowledge Way, East End", type: "Government", rating: 4.2, phone: "+1 234-999-0003", image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80" },
    { id: 4, name: "Green Valley International", address: "500 Nature Lane, West Side", type: "Private", rating: 4.9, phone: "+1 234-999-0004", image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80" },
    { id: 5, name: "Central Primary School", address: "10 Learning St, South District", type: "Government", rating: 4.4, phone: "+1 234-999-0005", image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&q=80" },
    { id: 6, name: "Sunrise Montessori", address: "20 Bright Ave, Market Square", type: "Private", rating: 4.7, phone: "+1 234-999-0006", image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80" },
  ];

  return (
    <div className="pt-32 pb-20 min-h-screen bg-bg">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 text-xs font-bold tracking-widest uppercase mb-6">
            <School size={14} /> Education & Learning
          </div>
          <h1 className="font-head text-4xl md:text-6xl font-extrabold mb-6">Schools & Education</h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Explore quality educational institutions in our city, from government-run public schools to private academies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {schools.map((school, i) => (
            <motion.div
              key={school.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="card group overflow-hidden flex flex-col h-full p-0"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={school.image} 
                  alt={school.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1">
                  <Star size={12} className="text-amber-400 fill-amber-400" />
                  {school.rating}
                </div>
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  school.type === 'Government' ? 'bg-emerald-500/80 text-white' : 'bg-indigo-500/80 text-white'
                }`}>
                  {school.type}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-head text-2xl font-bold mb-4">{school.name}</h3>
                <div className="space-y-4 mb-8 flex-grow">
                  <div className="flex items-start gap-3 text-sm text-muted">
                    <MapPin size={16} className="text-primary shrink-0" />
                    {school.address}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted">
                    <Phone size={16} className="text-primary" />
                    {school.phone}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <BookOpen size={14} className="text-primary" />
                    <span>Quality Education</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <GraduationCap size={14} className="text-primary" />
                    <span>Expert Faculty</span>
                  </div>
                </div>

                <button className="w-full mt-8 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-bold hover:bg-primary hover:text-bg hover:border-primary transition-all flex items-center justify-center gap-2">
                  View Details <ExternalLink size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
