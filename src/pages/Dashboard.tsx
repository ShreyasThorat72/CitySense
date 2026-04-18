import React, { useEffect, useState } from 'react';
import axios from "axios";
import { ClipboardList, Clock, CheckCircle2, Sparkles, Wind, Sun, Recycle, Building2, ZoomIn, X } from 'lucide-react';
import { motion } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { User } from '../types';
import { STATUS_COLORS } from '../constants';
import { format } from 'date-fns';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

interface DashboardProps {
  user: User;
  onPageChange: (page: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onPageChange }) => {

  const [issues, setIssues] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'issues' | 'awareness'>('issues');
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  // 🔥 ADMIN CHECK
  const isAdmin = user.name === "admin";

  // ✅ FETCH DATA (ADMIN = ALL, USER = OWN)
  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const url = isAdmin
          ? `${API_URL}/api/issues`
          : `${API_URL}/api/issues/user/${user.name}`;

        const res = await axios.get(url);
        setIssues(res.data);
      } catch (err) {
        console.error("Error fetching issues", err);
      }
    };

    fetchIssues();

    const interval = setInterval(fetchIssues, 3000);
    return () => clearInterval(interval);

  }, [user.name, isAdmin]);

  // ✅ STATS
  const pending = issues.filter(i => i.status === 'pending').length;
  const resolved = issues.filter(i => i.status === 'resolved').length;
  const inProgress = issues.filter(i => i.status === 'in progress').length;

  const chartData = [
    { name: 'Pending', value: pending, color: STATUS_COLORS['pending'] },
    { name: 'In Progress', value: inProgress, color: STATUS_COLORS['in progress'] },
    { name: 'Resolved', value: resolved, color: STATUS_COLORS['resolved'] },
  ].filter(d => d.value > 0);

  const stats = [
    { label: 'Total Reported', value: issues.length, icon: ClipboardList },
    { label: 'Pending', value: pending + inProgress, icon: Clock },
    { label: 'Resolved', value: resolved, icon: CheckCircle2 },
  ];

  const awareness = [
    { title: 'Air Pollution Effects', desc: 'Poor air quality causes respiratory diseases, heart problems & reduces life expectancy. Report industrial polluters.', icon: Wind, img: 'https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=600&q=80' },
    { title: 'Sun Protection Tips', desc: 'Increasing UV exposure due to depleted ozone. Plant trees, reduce emissions, wear SPF protection outdoors.', icon: Sun, img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80' },
    { title: 'Reduce Plastic Waste', desc: 'Plastic takes 450+ years to decompose. Say no to single-use plastics. Report illegal plastic dumping.', icon: Recycle, img: 'https://images.unsplash.com/photo-1542601906897-ecd0b88b4bd8?w=600&q=80' },
    { title: 'Keep City Clean', desc: 'A clean city means healthy citizens. Report illegal garbage dumps and waste in public spaces immediately.', icon: Building2, img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80' },
  ];

  // 🔥 RESOLVE FUNCTION
  const handleResolve = async (id: string) => {
    try {
      await axios.put(`${API_URL}/api/issues/${id}`, {
        status: "resolved"
      });

      // instant UI update
      setIssues(prev =>
        prev.map(i =>
          i._id === id ? { ...i, status: "resolved" } : i
        )
      );

    } catch (err) {
      console.error("Error updating issue", err);
    }
  };

  return (
    <div className="container mx-auto px-6 py-32">

      {/* HEADER */}
      <div className="text-center mb-12">
        <span className="section-tag inline-flex items-center gap-2 mb-4">
          <Sparkles size={14} className="text-primary" /> Dashboard
        </span>

        <h1 className="font-head text-4xl md:text-6xl font-extrabold mb-6">
          Welcome back, <span className="text-primary">
            {user.name.split(' ')[0]}
          </span>!
        </h1>

        <p className="text-muted text-lg">
          Track your reported issues and stay informed.
        </p>
      </div>

      {/* TABS CONTROLS */}
      <div className="flex justify-center gap-4 mb-16">
        <button 
          onClick={() => setActiveTab('issues')}
          className={`px-8 py-3 rounded-full font-bold transition-all ${activeTab === 'issues' ? 'bg-primary text-bg shadow-xl shadow-primary/20 scale-105' : 'bg-surface text-muted hover:bg-surface/80 hover:text-white'}`}
        >
          My Issues
        </button>
        <button 
          onClick={() => setActiveTab('awareness')}
          className={`px-8 py-3 rounded-full font-bold transition-all ${activeTab === 'awareness' ? 'bg-primary text-bg shadow-xl shadow-primary/20 scale-105' : 'bg-surface text-muted hover:bg-surface/80 hover:text-white'}`}
        >
          Awareness
        </button>
      </div>

      {activeTab === 'issues' ? (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat, i) => (
              <motion.div key={i} className="bg-surface border border-white/5 rounded-3xl p-8 flex items-center gap-6 shadow-lg">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-primary/10 text-primary">
                  <stat.icon size={28} />
                </div>
                <div>
                  <span className="font-head text-4xl font-extrabold block text-white">{stat.value}</span>
                  <span className="block text-sm font-bold text-muted uppercase tracking-wider">{stat.label}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ISSUES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {issues.length === 0 ? (
              <div className="col-span-1 md:col-span-2 text-center py-20 bg-surface/30 rounded-3xl border border-white/5 border-dashed">
                <h4 className="font-head text-2xl font-bold mb-4">No Issues Found</h4>
                <p className="text-muted mb-8">You haven't reported any issues yet.</p>
                <button
                  onClick={() => onPageChange('report')}
                  className="btn btn-primary"
                >
                  Report an Issue
                </button>
              </div>
            ) : (
              issues.map((issue) => (
                <div key={issue._id} className="bg-card border border-white/5 rounded-3xl overflow-hidden hover:border-primary/30 transition-all shadow-lg group">

                  <div 
                    className="h-48 overflow-hidden relative cursor-pointer group/header" 
                    onClick={() => issue.image && setZoomImage(issue.image)}
                  >
                    <img
                      src={issue.image || "https://via.placeholder.com/400"}
                      className="h-full w-full object-cover group-hover/header:scale-110 transition-transform duration-700"
                      alt={issue.title}
                    />
                    {issue.image && (
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/header:opacity-100 flex items-center justify-center transition-opacity">
                         <ZoomIn size={32} className="text-white drop-shadow-xl" />
                      </div>
                    )}
                    {issue.status === "resolved" && (
                      <div className="absolute top-4 right-4 bg-green-500/90 text-white px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md flex items-center gap-1 shadow-lg">
                        <CheckCircle2 size={12} /> Resolved
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col justify-between h-[calc(100%-12rem)]">

                    <div>
                      <h4 className="font-head text-xl font-bold mb-2">{issue.title}</h4>
                      <p className="text-sm text-muted mb-4 line-clamp-2">{issue.description}</p>
  
                      <div className="flex items-center gap-4 text-xs font-medium text-white/50 mb-4">
                        <span className="flex items-center gap-1">📍 {issue.location}</span>
                        {issue.createdAt && (
                          <span className="flex items-center gap-1">📅 {format(new Date(issue.createdAt), 'MMM d, yyyy')}</span>
                        )}
                      </div>
                    </div>

                    <div>
                      {/* RESOLUTION REPORT (Message + Image) */}
                      {issue.status === 'resolved' && (issue.workDoneImage || issue.adminMessage) && (
                        <div className="mt-2 mb-4 p-5 bg-green-500/10 border border-green-500/20 rounded-2xl relative">
                          <div className="flex items-center justify-between mb-4">
                            <p className="text-green-400 font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                               <CheckCircle2 size={16} /> Official Resolution
                            </p>
                            {issue.resolvedAt && (
                              <p className="text-[10px] text-green-400/50 font-mono tracking-wider">
                                {format(new Date(issue.resolvedAt), 'MMM d, yyyy - h:mm a')}
                              </p>
                            )}
                          </div>
                          
                          {issue.adminMessage && (
                            <div className="bg-green-500/5 border border-green-500/10 p-4 rounded-xl mb-4">
                              <p className="text-white/90 text-sm leading-relaxed italic block tracking-wide">"{issue.adminMessage}"</p>
                            </div>
                          )}

                          {issue.workDoneImage && (
                            <div className="relative h-40 w-full rounded-xl overflow-hidden cursor-pointer shadow-lg group/workdone" onClick={() => setZoomImage(issue.workDoneImage)}>
                              <img src={issue.workDoneImage} className="w-full h-full object-cover group-hover/workdone:scale-110 transition-transform duration-500" alt="Resolution" />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/workdone:opacity-100 flex items-center justify-center transition-opacity">
                                <ZoomIn size={24} className="text-white" />
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-4 p-4 bg-surface/50 rounded-2xl w-full">
                        <div className="flex items-center gap-2">
                           <span className="text-xs uppercase tracking-widest font-bold text-white/40">Status:</span>
                           <span className={`text-sm font-bold capitalize ${
                             issue.status === 'resolved' ? 'text-green-500' :
                             issue.status === 'in progress' ? 'text-blue-400' :
                             'text-yellow-500'
                           }`}>{issue.status}</span>
                        </div>
                        
                        {/* 🔥 ADMIN BUTTON IN DASHBOARD VIEW */}
                        {isAdmin && issue.status !== "resolved" && (
                          <button
                            onClick={() => handleResolve(issue._id)}
                            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl text-xs font-bold transition-colors shadow-lg shadow-green-500/20"
                          >
                            Resolve
                          </button>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              ))
            )}

          </div>

          {/* CHART */}
          {issues.length > 0 && (
            <div className="mt-16 bg-surface border border-white/5 rounded-3xl p-8 shadow-xl">
              <h3 className="font-head text-2xl font-bold mb-8 text-center">Issues Status Distribution</h3>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={chartData} dataKey="value" cx="50%" cy="50%" outerRadius={150} innerRadius={80} paddingAngle={5}>
                      {chartData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#1a1f2c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {awareness.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-white/5 rounded-3xl overflow-hidden hover:border-primary/30 transition-all group shadow-xl"
            >
              <div className="h-48 overflow-hidden">
                <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.title} />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <item.icon size={24} />
                </div>
                <h3 className="font-head text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
          <div className="col-span-1 md:col-span-2 lg:col-span-4 mt-8">
             <div className="bg-gradient-to-r from-primary/20 via-surface to-accent/20 border border-white/10 rounded-3xl p-12 text-center shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-grid-white/[0.02] bg-[length:30px_30px]"></div>
                <div className="relative z-10">
                   <h2 className="font-head text-3xl md:text-5xl font-extrabold mb-6">Take Action Today</h2>
                   <p className="text-muted text-lg max-w-2xl mx-auto mb-8">
                     Learn more about how to segregate waste and protect our environment by playing our interactive Waste Segregation Game!
                   </p>
                   <button onClick={() => onPageChange('game')} className="btn btn-primary px-8 py-4 text-lg shadow-xl shadow-primary/20">
                     Play Waste Segregation Game
                   </button>
                </div>
             </div>
          </div>
        </motion.div>
      )}

      {/* FULL-SCREEN ZOOM MODAL */}
      {zoomImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4" 
          onClick={() => setZoomImage(null)}
        >
           <button 
             onClick={() => setZoomImage(null)} 
             className="absolute top-6 right-6 text-white bg-white/10 p-3 rounded-full hover:bg-red-500 hover:text-white transition-colors shadow-2xl z-[101]"
           >
              <X size={24} />
           </button>
           <motion.img 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={zoomImage} 
              alt="Zoomed" 
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10" 
              onClick={(e) => e.stopPropagation()}
           />
        </div>
      )}

    </div>
  );
};