import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { MapPinned, Filter, Search, X, Sparkles, MapPin, Clock, CheckCircle2, AlertTriangle, Layers, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES, STATUS_COLORS } from '../constants';
import { Issue } from '../types';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon
const DefaultIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

interface IssueMapProps {
  issues: Issue[];
}

const HeatmapLayer = ({ points }: { points: [number, number, number][] }) => {
  const map = useMap();
  
  useEffect(() => {
    // @ts-ignore
    if (L.heatLayer) {
      // @ts-ignore
      const heat = L.heatLayer(points, {
        radius: 35,
        blur: 20,
        maxZoom: 15,
        gradient: { 0.2: '#22c55e', 0.5: '#f97316', 1.0: '#ef4444' }
      }).addTo(map);
      return () => { map.removeLayer(heat); };
    }
  }, [map, points]);

  return null;
};

export const IssueMap: React.FC<IssueMapProps> = ({ issues }) => {
  const [view, setView] = useState<'markers' | 'heatmap'>('markers');
  const [filterCat, setFilterCat] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [search, setSearch] = useState('');
  const [filteredIssues, setFilteredIssues] = useState(issues);

  useEffect(() => {
    let filtered = issues;
    if (filterCat) filtered = filtered.filter(i => i.category === filterCat);
    if (filterStatus) filtered = filtered.filter(i => i.status === filterStatus);
    if (search) filtered = filtered.filter(i => i.title.toLowerCase().includes(search.toLowerCase()));
    setFilteredIssues(filtered);
  }, [issues, filterCat, filterStatus, search]);

  const heatmapPoints: [number, number, number][] = filteredIssues.map(i => [i.latitude, i.longitude, 0.7]);

  const getMarkerIcon = (status: Issue['status']) => {
    const color = STATUS_COLORS[status];
    return L.divIcon({
      className: 'custom-marker',
      html: `<div style="
        width: 16px; 
        height: 16px; 
        background: ${color}; 
        border: 3px solid #fff; 
        border-radius: 50%; 
        box-shadow: 0 0 15px ${color}88;
      "></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });
  };

  return (
    <div className="container mx-auto px-6 py-32">
      <div className="text-center mb-16">
        <span className="section-tag"><Sparkles size={14} className="inline mr-2" /> Public Map</span>
        <h1 className="font-head text-4xl md:text-6xl font-extrabold mb-6">Live Issue Map</h1>
        <p className="text-muted text-lg">View all reported civic issues across the city in real-time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
        <div className="lg:col-span-3 space-y-6">
          <div className="flex flex-wrap items-center gap-4 p-6 bg-surface border border-white/10 rounded-3xl shadow-xl">
            <div className="flex-1 min-w-[240px] relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search issues by title..."
                className="w-full bg-bg border border-white/5 rounded-xl py-3 pl-12 pr-4 text-sm focus:border-primary outline-none transition-all"
              />
            </div>
            <div className="flex gap-2 p-1 bg-bg rounded-xl">
              <button
                onClick={() => setView('markers')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${view === 'markers' ? 'bg-primary text-bg' : 'text-muted hover:text-white'}`}
              >
                <Layers size={14} /> Markers
              </button>
              <button
                onClick={() => setView('heatmap')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${view === 'heatmap' ? 'bg-primary text-bg' : 'text-muted hover:text-white'}`}
              >
                <Flame size={14} /> Heatmap
              </button>
            </div>
          </div>

          <div className="h-[600px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative">
            <MapContainer center={[19.076, 72.877]} zoom={12} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {view === 'markers' ? (
                filteredIssues.map(issue => (
                  <Marker key={issue.issueId} position={[issue.latitude, issue.longitude]} icon={getMarkerIcon(issue.status)}>
                    <Popup maxWidth={280}>
                      <div className="p-1">
                        <img src={issue.image} className="w-full h-32 object-cover rounded-xl mb-3" alt={issue.title} />
                        <h4 className="font-head font-bold text-sm mb-1">{issue.title}</h4>
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            issue.status === 'Pending' ? 'bg-red-500/10 text-red-500' :
                            issue.status === 'In Progress' ? 'bg-orange-500/10 text-orange-500' :
                            'bg-green-500/10 text-green-500'
                          }`}>
                            {issue.status}
                          </span>
                          <span className="text-[10px] text-muted font-bold uppercase tracking-wider">{issue.category}</span>
                        </div>
                        <p className="text-[10px] text-muted flex items-center gap-1">
                          <MapPin size={10} /> {issue.location}
                        </p>
                      </div>
                    </Popup>
                  </Marker>
                ))
              ) : (
                <HeatmapLayer points={heatmapPoints} />
              )}
            </MapContainer>

            <div className="absolute bottom-6 right-6 bg-surface/80 backdrop-blur-xl border border-white/10 p-4 rounded-2xl z-[1000] space-y-3 shadow-2xl">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Legend</p>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-xs font-medium text-muted">Pending</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-orange-500" />
                <span className="text-xs font-medium text-muted">In Progress</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-xs font-medium text-muted">Resolved</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface border border-white/10 rounded-3xl p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Filter size={20} />
              </div>
              <h3 className="font-head text-xl font-bold">Filters</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider">Category</label>
                <select
                  value={filterCat}
                  onChange={(e) => setFilterCat(e.target.value)}
                  className="w-full bg-bg border border-white/5 rounded-xl py-3 px-4 text-sm focus:border-primary outline-none transition-all appearance-none"
                >
                  <option value="">All Categories</option>
                  {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted uppercase tracking-wider">Status</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full bg-bg border border-white/5 rounded-xl py-3 px-4 text-sm focus:border-primary outline-none transition-all appearance-none"
                >
                  <option value="">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              <button
                onClick={() => { setFilterCat(''); setFilterStatus(''); setSearch(''); }}
                className="btn btn-secondary w-full py-3 text-sm"
              >
                <X size={16} /> Reset Filters
              </button>
            </div>
          </div>

          <div className="bg-surface border border-white/10 rounded-3xl p-8 shadow-xl">
            <h4 className="font-head text-lg font-bold mb-6">Map Statistics</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-bg rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <MapPinned size={16} />
                  </div>
                  <span className="text-xs font-medium text-muted">Total Visible</span>
                </div>
                <span className="font-head font-bold">{filteredIssues.length}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-bg rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500">
                    <AlertTriangle size={16} />
                  </div>
                  <span className="text-xs font-medium text-muted">Critical</span>
                </div>
                <span className="font-head font-bold">{filteredIssues.filter(i => i.status === 'Pending').length}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-bg rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-xs font-medium text-muted">Resolved</span>
                </div>
                <span className="font-head font-bold">{filteredIssues.filter(i => i.status === 'Resolved').length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
