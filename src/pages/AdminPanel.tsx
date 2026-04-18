import React, { useState, useEffect, useRef } from 'react';
import axios from "axios";
import { ShieldCheck, Search, Trash2, CheckCircle2, Clock, AlertTriangle, List, ImageIcon, X, ImagePlus, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORIES } from '../constants';
import { format } from 'date-fns';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const AdminPanel = () => {

  const [issues, setIssues] = useState<any[]>([]);
  const [filterCat, setFilterCat] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [search, setSearch] = useState('');
  const [filteredIssues, setFilteredIssues] = useState<any[]>([]);
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  
  // Resolve Modal State
  const [resolveModalIssueId, setResolveModalIssueId] = useState<string | null>(null);
  const [adminMessage, setAdminMessage] = useState("");
  const [workDoneImage, setWorkDoneImage] = useState<string | null>(null);
  const [isResolving, setIsResolving] = useState(false);
  const modalFileInputRef = useRef<HTMLInputElement>(null);

  // 🔥 FETCH REAL DATA
  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/issues`);

        // sort latest first
        const sorted = res.data.sort(
          (a: any, b: any) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );

        setIssues(sorted);
      } catch (err) {
        console.error("Error fetching issues:", err);
      }
    };

    fetchIssues();

    const interval = setInterval(fetchIssues, 3000);
    return () => clearInterval(interval);
  }, []);

  // 🔍 FILTER LOGIC
  useEffect(() => {
    let filtered = issues;

    if (filterCat)
      filtered = filtered.filter(i => i.category === filterCat);

    if (filterStatus)
      filtered = filtered.filter(i => i.status === filterStatus);

    if (search)
      filtered = filtered.filter(i =>
        i.title.toLowerCase().includes(search.toLowerCase())
      );

    setFilteredIssues(filtered);
  }, [issues, filterCat, filterStatus, search]);

  // 📊 STATS
  const stats = [
    { label: 'Total Issues', value: issues.length, icon: List },
    { label: 'Pending', value: issues.filter(i => i.status === 'pending').length, icon: AlertTriangle },
    { label: 'In Progress', value: issues.filter(i => i.status === 'in progress').length, icon: Clock },
    { label: 'Resolved', value: issues.filter(i => i.status === 'resolved').length, icon: CheckCircle2 },
  ];

  // ✅ UPDATE STATUS (For Pending/In-Progress)
  const updateStatus = async (id: string, status: string) => {
    try {
      await axios.put(`${API_URL}/api/issues/${id}`, { status });
      setIssues(prev => prev.map(i => i._id === id ? { ...i, status } : i));
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  // ✅ SUBMIT RESOLUTION (Photo + Message)
  const submitResolution = async () => {
    if (!resolveModalIssueId) return;

    try {
       setIsResolving(true);
       const payload = {
         status: 'resolved',
         workDoneImage,
         adminMessage,
         resolvedAt: new Date()
       };

       await axios.put(`${API_URL}/api/issues/${resolveModalIssueId}`, payload);
       
       setIssues(prev => prev.map(i => i._id === resolveModalIssueId ? { ...i, ...payload } : i));
       
       // close modal
       setResolveModalIssueId(null);
       setAdminMessage("");
       setWorkDoneImage(null);

    } catch (err) {
       console.error(err);
    } finally {
       setIsResolving(false);
    }
  };

  const handleModalImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setWorkDoneImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // ❌ DELETE ISSUE
  const deleteIssue = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/api/issues/${id}`);
      setIssues(prev => prev.filter(i => i._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mx-auto px-6 py-32 relative">

      {/* HEADER */}
      <div className="text-center mb-16">
        <span className="section-tag text-orange-500 inline-flex items-center gap-2 mb-4">
          <ShieldCheck size={14} className="inline" /> Admin Panel
        </span>
        <h1 className="font-head text-4xl md:text-6xl font-extrabold mb-6">Admin Dashboard</h1>
        <p className="text-muted text-lg max-w-2xl mx-auto">Manage civic issues securely and provide proof of resolution.</p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <motion.div key={i} className="bg-surface border border-white/10 rounded-3xl p-6 text-center shadow-xl">
            <div className="w-12 h-12 bg-primary/20 text-primary rounded-xl flex items-center justify-center mx-auto mb-4">
              <stat.icon size={24} />
            </div>
            <h2 className="font-head text-4xl font-extrabold mb-2">{stat.value}</h2>
            <p className="text-xs uppercase font-bold tracking-widest text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* FILTERS */}
      <div className="mb-8 flex flex-col md:flex-row gap-4 bg-surface p-4 rounded-2xl border border-white/5 shadow-xl">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search issue title..."
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-bg border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:border-primary/50 focus:outline-none transition-colors"
          />
        </div>

        <select 
          onChange={(e) => setFilterCat(e.target.value)}
          className="bg-bg border border-white/10 rounded-xl py-3 px-4 focus:border-primary/50 focus:outline-none transition-colors appearance-none"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map(cat => (
            <option key={cat}>{cat}</option>
          ))}
        </select>

        <select 
          onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-bg border border-white/10 rounded-xl py-3 px-4 focus:border-primary/50 focus:outline-none transition-colors appearance-none"
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="in progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="bg-surface rounded-3xl border border-white/5 overflow-hidden shadow-2xl overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-bg text-muted font-bold uppercase text-xs tracking-wider border-b border-white/5 text-center">
              <th className="py-4 px-6 font-head">ID</th>
              <th className="py-4 px-6 font-head">Image</th>
              <th className="py-4 px-6 font-head text-left">Issue Info</th>
              <th className="py-4 px-6 font-head">Category</th>
              <th className="py-4 px-6 font-head">Reporter</th>
              <th className="py-4 px-6 font-head">Status & Proof</th>
              <th className="py-4 px-6 font-head">Date</th>
              <th className="py-4 px-6 font-head">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/5">
            {filteredIssues.length === 0 ? (
               <tr>
                 <td colSpan={8} className="py-12 text-center text-muted">No issues found matching your filters.</td>
               </tr>
            ) : filteredIssues.map(issue => (
              <tr key={issue._id} className="hover:bg-bg/50 transition-colors text-center">
                <td className="py-4 px-6 text-sm font-mono text-white/50">{issue._id.slice(-6).toUpperCase()}</td>

                {/* CLICK TO ZOOM IMAGE (Instead of Hover) */}
                <td className="py-4 px-6 flex justify-center items-center">
                  {issue.image ? (
                     <div 
                       className="relative group w-16 h-16 cursor-crosshair" 
                       onClick={() => setZoomImage(issue.image)}
                     >
                       <img 
                          src={issue.image} 
                          alt="Issue" 
                          className="w-full h-full object-cover rounded-lg border border-white/10 shadow-lg hover:opacity-75 transition-opacity duration-300" 
                       />
                     </div>
                  ) : (
                     <div className="w-16 h-16 bg-bg flex flex-col items-center justify-center rounded-lg border border-white/5 text-white/20">
                       <ImageIcon size={20} />
                       <span className="text-[9px] mt-1">N/A</span>
                     </div>
                  )}
                </td>

                <td className="py-4 px-6 text-left max-w-[200px]">
                  <p className="font-bold text-sm truncate">{issue.title}</p>
                  <p className="text-xs text-muted truncate mt-1">📍 {issue.location}</p>
                </td>

                <td className="py-4 px-6">
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs">{issue.category}</span>
                </td>

                <td className="py-4 px-6 text-sm font-bold text-primary">{issue.user}</td>

                {/* STATUS DROPDOWN & RESOLVE BUTTON */}
                <td className="py-4 px-6">
                  <div className="flex flex-col items-center gap-2">
                    <select
                      value={issue.status}
                      disabled={issue.status === 'resolved'} 
                      onChange={(e) => updateStatus(issue._id, e.target.value)}
                      className={`bg-bg border border-white/10 rounded-lg py-2 px-3 text-xs font-bold appearance-none cursor-pointer focus:outline-none transition-colors w-full
                        ${issue.status === 'resolved' ? 'text-green-400 border-green-500/30 cursor-not-allowed opacity-80' : 
                          issue.status === 'in progress' ? 'text-blue-400 border-blue-500/30' : 
                          'text-yellow-400 border-yellow-500/30'}
                      `}
                    >
                      <option value="pending">Pending</option>
                      <option value="in progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>

                    {issue.status !== 'resolved' ? (
                       <button 
                         onClick={() => setResolveModalIssueId(issue._id)}
                         className="text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 w-full bg-primary/10 text-primary hover:bg-primary/20 rounded-md border border-primary/30 transition-colors whitespace-nowrap shadow-md"
                       >
                         Complete & Resolve
                       </button>
                    ) : (
                       <button 
                         className="cursor-pointer border border-green-500/30 w-full rounded px-2 py-1.5 text-[10px] uppercase tracking-wider font-bold text-green-400 bg-green-500/10 hover:bg-green-500/20 text-center shadow-md flex items-center justify-center gap-1"
                         onClick={() => issue.workDoneImage && setZoomImage(issue.workDoneImage)}
                       >
                         <CheckCircle2 size={12} /> View Proof
                       </button>
                    )}
                  </div>
                </td>

                <td className="py-4 px-6 text-sm text-white/70">
                  {issue.createdAt ? format(new Date(issue.createdAt), 'MMM d, yyyy') : '-'}
                </td>

                <td className="py-4 px-6">
                  <button onClick={() => deleteIssue(issue._id)} className="p-2 bg-red-500/10 text-red-500 rounded-lg border border-red-500/30 hover:bg-red-500 hover:text-white transition-all">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* RESOLVE MODAL */}
      {resolveModalIssueId && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
           <motion.div 
             initial={{ scale: 0.9, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             className="bg-surface border border-white/10 rounded-3xl p-8 max-w-lg w-full shadow-2xl relative"
           >
             <button 
               onClick={() => { setResolveModalIssueId(null); setAdminMessage(""); setWorkDoneImage(null); }}
               className="absolute top-6 right-6 text-muted hover:text-white"
             >
               <X size={24} />
             </button>
             
             <h2 className="font-head text-3xl font-bold mb-2">Complete Resolution</h2>
             <p className="text-muted text-sm mb-6">Attach a photo of the completed work and write a message to the citizen.</p>
             
             {/* Text Area */}
             <label className="block text-xs uppercase tracking-widest text-white/50 font-bold mb-2">Message to Citizen *</label>
             <textarea 
               className="w-full bg-bg border border-white/10 rounded-xl p-4 text-white placeholder-white/30 focus:border-primary/50 focus:outline-none mb-6 h-32 resize-none"
               placeholder="Write what actions were taken..."
               value={adminMessage}
               onChange={(e) => setAdminMessage(e.target.value)}
             />

             {/* Photo Upload */}
             <label className="block text-xs uppercase tracking-widest text-white/50 font-bold mb-2">Completion Photo (Optional)</label>
             <div 
               onClick={() => modalFileInputRef.current?.click()}
               className="relative w-full h-40 border border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-white/40 transition-colors bg-bg overflow-hidden mb-6"
             >
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  ref={modalFileInputRef}
                  onChange={handleModalImageChange} 
                />
                {workDoneImage ? (
                  <img src={workDoneImage} className="w-full h-full object-cover" alt="Work Done" />
                ) : (
                  <>
                    <ImagePlus className="text-white/50 mb-2" size={32} />
                    <p className="text-sm font-bold text-white/70">Click to upload photo</p>
                  </>
                )}
             </div>

             <button 
               onClick={submitResolution}
               disabled={isResolving || !adminMessage}
               className="btn bg-green-500 hover:bg-green-600 text-white w-full py-4 rounded-xl font-bold text-lg flex justify-center items-center gap-2 shadow-lg shadow-green-500/20 disabled:opacity-50"
             >
               {isResolving ? "Submitting..." : <><Send size={20} /> Submit & Resolve</>}
             </button>

           </motion.div>
        </div>
      )}

      {/* FULL-SCREEN ZOOM MODAL */}
      {zoomImage && (
        <div 
          className="fixed inset-0 z-[300] flex items-center justify-center bg-black/90 backdrop-blur-md p-4" 
          onClick={() => setZoomImage(null)}
        >
           <button 
             onClick={() => setZoomImage(null)} 
             className="absolute top-6 right-6 text-white bg-white/10 p-3 rounded-full hover:bg-red-500 hover:text-white transition-colors shadow-2xl z-[301]"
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