import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Landmark, Phone, Mail, Clock, MapPin, ShieldAlert, Ambulance, Flame, Building2, Network, ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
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

export const GovContacts: React.FC = () => {
  const emergencies = [
    { label: 'Police', num: '100', icon: ShieldAlert, color: 'red-500', desc: 'For law enforcement emergencies' },
    { label: 'Ambulance', num: '108', icon: Ambulance, color: 'orange-500', desc: 'Medical emergency response' },
    { label: 'Fire Brigade', num: '101', icon: Flame, color: 'red-600', desc: 'Fire & rescue operations' },
  ];

  const departments = [
    { label: 'Sanitation Department', desc: 'Garbage collection, street cleaning, waste management', phone: '1800-123-4567', email: 'sanitation@citymc.gov.in', color: 'green-500' },
    { label: 'Water Supply Department', desc: 'Water leakage, supply complaints, pipeline repairs', phone: '1800-234-5678', email: 'water@citymc.gov.in', color: 'accent' },
    { label: 'Electricity Board', desc: 'Streetlight issues, power outages, electrical faults', phone: '1912', email: 'electric@cityboard.gov.in', color: 'secondary' },
    { label: 'Roads & PWD', desc: 'Pothole repairs, road damage, traffic signals', phone: '1800-345-6789', email: 'pwd@citymc.gov.in', color: 'red-500' },
    { label: 'Parks & Gardens', desc: 'Public park maintenance, tree plantation, green spaces', phone: '1800-456-7890', email: 'parks@citymc.gov.in', color: 'primary' },
    { label: 'Official Portal', desc: 'Online services, RTI filing, document downloads', link: 'https://mahaonline.gov.in', color: 'accent' },
  ];

  return (
    <div className="container mx-auto px-6 py-32">
      <div className="text-center mb-16">
        <span className="section-tag"><Sparkles size={14} className="inline mr-2" /> Government Directory</span>
        <h1 className="font-head text-4xl md:text-6xl font-extrabold mb-6">Government & Emergency Contacts</h1>
        <p className="text-muted text-lg">Find official contact information for civic authorities and emergency services.</p>
      </div>

      <div className="space-y-24">
        {/* Emergencies */}
        <section>
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500">
              <ShieldAlert size={28} />
            </div>
            <h2 className="font-head text-3xl font-bold">Emergency Services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {emergencies.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface border border-red-500/20 rounded-3xl p-8 text-center shadow-xl hover:border-red-500/40 transition-all"
              >
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl ${
                  item.color === 'red-500' ? 'bg-red-500/10 text-red-500' :
                  item.color === 'orange-500' ? 'bg-orange-500/10 text-orange-500' :
                  'bg-red-600/10 text-red-600'
                }`}>
                  <item.icon size={40} />
                </div>
                <span className={`block font-head text-5xl font-extrabold mb-2 ${
                  item.color === 'red-500' ? 'text-red-500' :
                  item.color === 'orange-500' ? 'text-orange-500' :
                  'text-red-600'
                }`}>{item.num}</span>
                <h3 className="font-head text-xl font-bold mb-2">{item.label}</h3>
                <p className="text-muted text-sm mb-8 leading-relaxed">{item.desc}</p>
                <a href={`tel:${item.num}`} className={`btn w-full py-4 ${
                  item.color === 'red-500' ? 'bg-red-500 text-white' :
                  item.color === 'orange-500' ? 'bg-orange-500 text-bg' :
                  'bg-red-600 text-white'
                }`}>
                  <Phone size={18} /> Call {item.num}
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Municipal */}
        <section>
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <Building2 size={28} />
            </div>
            <h2 className="font-head text-3xl font-bold">Municipal Corporation</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-surface border border-white/10 rounded-3xl p-8 shadow-xl flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <MapPin size={28} />
              </div>
              <div>
                <h3 className="font-head text-xl font-bold mb-4">Head Office Address</h3>
                <p className="text-muted leading-relaxed mb-6">
                  Municipal Corporation Building,<br />
                  Civic Center, Main Road,<br />
                  City — 400 001
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-muted uppercase tracking-widest">
                  <Clock size={14} className="text-primary" /> Mon–Sat, 10am–6pm
                </div>
              </div>
            </div>

            <div className="bg-surface border border-white/10 rounded-3xl p-8 shadow-xl flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Phone size={28} />
              </div>
              <div className="flex-1">
                <h3 className="font-head text-xl font-bold mb-6">Helpline Numbers</h3>
                <div className="space-y-3">
                  {[
                    { label: 'General Helpline', num: '1916', color: 'primary' },
                    { label: 'Complaint Cell', num: '022-22620062', color: 'primary' },
                    { label: 'WhatsApp', num: '+91 98765 43210', color: 'green-500' },
                  ].map((h, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-bg rounded-2xl border border-white/5">
                      <span className="text-sm font-medium text-muted">{h.label}</span>
                      <a href={`tel:${h.num}`} className={`font-head font-bold text-${h.color}`}>{h.num}</a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Departments */}
        <section>
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
              <Network size={28} />
            </div>
            <h2 className="font-head text-3xl font-bold">City Departments</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-white/5 rounded-3xl p-8 shadow-xl hover:border-primary/30 transition-all group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all group-hover:scale-110 ${
                  dept.color === 'green-500' ? 'bg-green-500/10 text-green-500' :
                  dept.color === 'accent' ? 'bg-accent/10 text-accent' :
                  dept.color === 'secondary' ? 'bg-secondary/10 text-secondary' :
                  dept.color === 'red-500' ? 'bg-red-500/10 text-red-500' :
                  'bg-primary/10 text-primary'
                }`}>
                  <Landmark size={28} />
                </div>
                <h3 className="font-head text-xl font-bold mb-4">{dept.label}</h3>
                <p className="text-muted text-sm leading-relaxed mb-8">{dept.desc}</p>
                
                {dept.link ? (
                  <a href={dept.link} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full py-3 text-sm">
                    <ExternalLink size={16} /> Visit Portal
                  </a>
                ) : (
                  <div className="space-y-3">
                    <a href={`tel:${dept.phone}`} className="flex items-center gap-3 text-sm font-bold text-muted hover:text-primary transition-colors">
                      <Phone size={16} className="text-primary" /> {dept.phone}
                    </a>
                    <a href={`mailto:${dept.email}`} className="flex items-center gap-3 text-sm font-bold text-muted hover:text-primary transition-colors">
                      <Mail size={16} className="text-primary" /> {dept.email}
                    </a>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Map */}
        <section>
          <h3 className="font-head text-2xl font-bold mb-8 flex items-center gap-3">
            <MapPin size={24} className="text-primary" /> Municipal Office Location
          </h3>
          <div className="h-[400px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <MapContainer center={[19.0760, 72.8777]} zoom={14} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[19.0760, 72.8777]}>
                <Popup>
                  <div className="p-2">
                    <h4 className="font-bold text-sm mb-1">Municipal Corporation HQ</h4>
                    <p className="text-xs text-muted">Civic Center, Mumbai</p>
                  </div>
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </section>
      </div>
    </div>
  );
};
