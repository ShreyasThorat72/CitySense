import React, { useState, useRef } from 'react';
import axios from "axios";
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { CheckCircle2, Camera, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORIES } from '../constants';
import { User } from '../types';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Fix marker icon
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

interface ReportIssueProps {
  user: User;
  onPageChange: (page: string) => void;
}

// Map marker
const LocationMarker = ({ position, setPosition }: any) => {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });

  return position ? <Marker position={position} /> : null;
};

export const ReportIssue: React.FC<ReportIssueProps> = ({ user, onPageChange }) => {

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [position, setPosition] = useState<L.LatLng | null>(null);
  const [image, setImage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState<any>(null);
  const [error, setError] = useState('');

  // 📸 image handler
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setImage(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  // 🚀 SUBMIT (REAL BACKEND)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title || !description || !category || !position || !image) {
      return setError("Please fill all required fields including position and photo.");
    }

    try {
      setIsSubmitting(true);

      const res = await axios.post(
        `${API_URL}/api/issues`,
        {
          user: user.name,
          title,
          description,
          category,
          location: `Lat: ${position.lat.toFixed(4)}, Lng: ${position.lng.toFixed(4)}`, // formatting decimals
          latitude: position.lat,
          longitude: position.lng,
          image: image // ADDING THE IMAGE PAYLOAD!
        }
      );

      console.log("Saved in DB:", res.data);

      setSuccess(res.data);

      // ✅ RESET FORM
      setTitle('');
      setDescription('');
      setCategory('');
      setPosition(null);
      setImage(null);

    } catch (err) {
      console.error(err);
      setError("Failed to submit issue");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ✅ SUCCESS SCREEN
  if (success) {
    return (
      <div className="container mx-auto px-6 py-32 flex items-center justify-center min-h-[80vh]">
        <motion.div className="max-w-md w-full bg-surface border rounded-3xl p-10 text-center shadow-2xl">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mx-auto mb-8">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-bold mb-4">Issue Reported!</h2>
          <p className="mb-6">
            Your issue has been saved successfully. Authorities are reviewing it.
          </p>
          <button
            onClick={() => onPageChange('dashboard')}
            className="btn btn-primary w-full"
          >
            Go to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen pt-32 pb-16" style={{ backgroundColor: '#090a15' }}>
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* HEADER */}
        <div className="text-center mb-16">
          <h1 className="font-head text-4xl md:text-6xl font-bold text-white mb-4">
            Report a Civic Issue
          </h1>
          <p className="text-white/60 text-lg">
            Fill in the details below. Your report will be reviewed by authorities.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* LEFT COLUMN: FORM FIELDS */}
          <div className="space-y-8">

            {/* IMAGE PHOTO BOX */}
            <div>
              <label className="block text-xs text-white/50 tracking-widest font-bold mb-3 uppercase">
                Issue Photo *
              </label>
              
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleImageChange} 
              />
              
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="relative w-full h-48 border border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-white/40 transition-colors bg-transparent overflow-hidden"
              >
                {image ? (
                   <>
                     <img src={image} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity">
                        <p className="text-white font-bold text-sm">Click to change photo</p>
                     </div>
                   </>
                ) : (
                   <>
                     <Camera className="text-white mb-4" size={32} />
                     <p className="text-white text-sm font-medium">Click to upload photo</p>
                     <p className="text-white/40 text-xs mt-2 font-medium">JPG, PNG, WEBP up to 10MB</p>
                   </>
                )}
              </div>
            </div>

            {/* ISSUE TITLE */}
            <div>
              <label className="block text-xs text-white/50 tracking-widest font-bold mb-3 uppercase">
                Issue Title *
              </label>
              <input
                type="text"
                className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors"
                placeholder="e.g. Large pothole on MG Road near Bus Stop 12"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* CATEGORY */}
            <div>
              <label className="block text-xs text-white/50 tracking-widest font-bold mb-3 uppercase">
                Category *
              </label>
              <div className="relative">
                <select 
                  className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-4 text-white appearance-none cursor-pointer focus:outline-none focus:border-white/30 transition-colors bg-[#090a15]"
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)}
                  style={{ color: category ? 'white' : 'white' }}
                >
                  <option value="" disabled className="text-white/30 bg-[#090a15]">Select issue category...</option>
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat} className="bg-[#090a15] text-white">
                      {cat}
                    </option>
                  ))}
                </select>
                {/* Custom arrow for select */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/50">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </div>
              </div>
            </div>

            {/* DESCRIPTION */}
            <div>
              <label className="block text-xs text-white/50 tracking-widest font-bold mb-3 uppercase">
                Description *
              </label>
              <textarea
                className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors h-32 resize-none"
                placeholder="Describe the issue in detail — size, severity, how long it's been there..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

          </div>

          {/* RIGHT COLUMN: MAP & SUBMIT */}
          <div className="flex flex-col">
            
            <label className="block text-xs text-white/50 tracking-widest font-bold mb-3 uppercase">
              Pin Location On Map *
            </label>
            
            <div className="flex-1 min-h-[350px] w-full border border-white/10 rounded-2xl overflow-hidden mb-6 relative z-10 shadow-lg">
              <MapContainer center={[19.106, 72.877]} zoom={11} style={{ height: "100%", width: "100%", zIndex: 10 }}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <LocationMarker position={position} setPosition={setPosition} />
              </MapContainer>
            </div>

            {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#10d4ba] hover:bg-[#0cba9f] text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? (
                "Submitting..."
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                  Submit Report
                </>
              )}
            </button>
            <p className="text-center text-white/30 text-xs mt-4">
              Your report is secure. Authorities will review it shortly.
            </p>

          </div>

        </form>

      </div>
    </div>
  );
};