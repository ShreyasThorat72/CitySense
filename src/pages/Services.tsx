import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, Droplets, Zap, Construction, TreePine, Globe, Phone, Mail, 
  ExternalLink, Sparkles, Hospital, Shield, Siren, School, ShoppingBag, 
  Banknote, ChevronRight, X, Star, MapPin, Clock, PhoneCall, Navigation,
  ShieldCheck, ArrowLeft, UserCircle
} from 'lucide-react';
import { serviceDetailsData, Provider } from '../data/serviceDetails';

interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  icon: any;
  color: string;
  type?: 'emergency' | 'info' | 'dept';
  phone?: string;
  email?: string;
  isPortal?: boolean;
}

const services: ServiceItem[] = [
  // Emergency Services First
  {
    id: 'emergency',
    title: 'Emergency Services',
    desc: 'Quick access to fire stations, ambulance services, and disaster relief.',
    icon: Siren,
    color: 'red',
    type: 'emergency'
  },
  {
    id: 'police',
    title: 'Police Stations',
    desc: 'Locate nearest police stations and law enforcement services.',
    icon: Shield,
    color: 'blue',
    type: 'emergency'
  },
  {
    id: 'health',
    title: 'Hospitals & Pharmacies',
    desc: 'Find nearest healthcare facilities and 24/7 pharmacies in your area.',
    icon: Hospital,
    color: 'emerald',
    type: 'emergency'
  },
  // Municipal Departments
  {
    id: 'sanitation',
    title: 'Sanitation Department',
    desc: 'Garbage collection, street cleaning, waste management',
    phone: '1916 (BMC Toll-Free)',
    email: 'swm@mcgm.gov.in',
    icon: Building2,
    color: 'emerald',
    type: 'dept'
  },
  {
    id: 'water',
    title: 'Water Supply Department',
    desc: 'Water leakage, supply complaints, pipeline repairs',
    phone: '1916 / 022-2561-8000',
    email: 'he@mcgm.gov.in',
    icon: Droplets,
    color: 'blue',
    type: 'dept'
  },
  {
    id: 'electricity',
    title: 'BEST / Adani Electricity',
    desc: 'Streetlight issues, power outages, electrical faults',
    phone: '19122 (Adani) / 022-2285-6262 (BEST)',
    email: 'helpdesk@bestundertaking.com',
    icon: Zap,
    color: 'amber',
    type: 'dept'
  },
  {
    id: 'roads',
    title: 'Roads & Traffic (BMC)',
    desc: 'Pothole repairs, road damage, traffic signals',
    phone: '1916 / 1800-222-293',
    email: 'roads@mcgm.gov.in',
    icon: Construction,
    color: 'red',
    type: 'dept'
  },
  {
    id: 'parks',
    title: 'Parks & Gardens (BMC)',
    desc: 'Public park maintenance, tree plantation, green spaces',
    phone: '022-2262-0525',
    email: 'sg.ma@mcgm.gov.in',
    icon: TreePine,
    color: 'primary',
    type: 'dept'
  },
  {
    id: 'toilets',
    title: 'Public Toilets (Sulabh / BMC)',
    desc: 'Locate clean public sanitation facilities, washrooms, and community toilets.',
    phone: '1916',
    email: 'swm@mcgm.gov.in',
    icon: Building2,
    color: 'emerald',
    type: 'dept'
  },
  // Other Services
  {
    id: 'education',
    title: 'Schools & Education',
    desc: 'Explore local schools, colleges, and educational centers.',
    icon: School,
    color: 'indigo',
    type: 'info'
  },
  {
    id: 'food',
    title: 'Food & Grocery',
    desc: 'Locate fresh markets, supermarkets, and essential food stores.',
    icon: ShoppingBag,
    color: 'orange',
    type: 'info'
  },
  {
    id: 'banks',
    title: 'Banks & ATMs',
    desc: 'Find nearby banks, credit unions, and 24/7 ATM facilities.',
    icon: Banknote,
    color: 'blue',
    type: 'info'
  },
  {
    id: 'portal',
    title: 'Official Portal',
    desc: 'Online services, RTI filing, document downloads',
    isPortal: true,
    icon: Globe,
    color: 'indigo',
    type: 'info'
  }
];

interface HomeProps {
  onPageChange: (page: string) => void;
}

export const Services: React.FC<HomeProps> = ({ onPageChange }) => {
  const [view, setView] = useState<'main' | 'providers' | 'detail'>('main');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [showConsent, setShowConsent] = useState(false);

  const handleViewDetails = (service: ServiceItem) => {
    if (service.isPortal) return;
    if (service.id === 'electricity') {
      onPageChange('electricity');
      return;
    }
    if (service.id === 'water') {
      onPageChange('water');
      return;
    }
    if (service.id === 'education') {
      onPageChange('schools');
      return;
    }
    setSelectedService(service);
    setShowConsent(true);
  };

  const handleConsentConfirm = () => {
    setShowConsent(false);
    setView('providers');
    window.scrollTo(0, 0);
  };

  const handleProviderClick = (provider: Provider) => {
    setSelectedProvider(provider);
    setView('detail');
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    if (view === 'detail') {
      setView('providers');
      setSelectedProvider(null);
    } else if (view === 'providers') {
      setView('main');
      setSelectedService(null);
    }
    window.scrollTo(0, 0);
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-6">
        
        {/* Navigation Breadcrumb / Back Button */}
        {view !== 'main' && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={handleBack}
            className="flex items-center gap-2 text-muted hover:text-primary transition-colors mb-8 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Back to {view === 'detail' ? selectedService?.title : 'All Services'}
          </motion.button>
        )}

        {/* Main Services View */}
        {view === 'main' && (
          <>
            <div className="text-center mb-16">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-6"
              >
                <Sparkles size={14} /> Comprehensive City Services
              </motion.div>
              <h1 className="font-head text-4xl md:text-6xl font-extrabold mb-6">Services & Departments</h1>
              <p className="text-muted text-lg max-w-2xl mx-auto">
                Direct access to emergency help, municipal departments, and essential city resources.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="card group relative overflow-hidden flex flex-col h-full"
                >
                  <div className={`absolute top-0 left-0 w-full h-1 bg-${
                    service.color === 'primary' ? 'primary' : 
                    service.color === 'orange' ? 'orange-500' :
                    service.color + '-500'
                  }`} />
                  
                  <div className="flex items-start justify-between mb-8">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 ${
                      service.color === 'emerald' ? 'bg-emerald-500/10 text-emerald-500' :
                      service.color === 'blue' ? 'bg-blue-500/10 text-blue-500' :
                      service.color === 'amber' ? 'bg-amber-500/10 text-amber-500' :
                      service.color === 'red' ? 'bg-red-500/10 text-red-500' :
                      service.color === 'indigo' ? 'bg-indigo-500/10 text-indigo-500' :
                      service.color === 'orange' ? 'bg-orange-500/10 text-orange-500' :
                      'bg-primary/10 text-primary'
                    }`}>
                      <service.icon size={28} />
                    </div>
                    {service.type === 'emergency' && (
                      <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-500 text-[10px] font-bold uppercase tracking-wider">
                        Emergency
                      </span>
                    )}
                  </div>

                  <h3 className="font-head text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-muted mb-8 flex-grow">{service.desc}</p>

                  <button 
                    onClick={() => handleViewDetails(service)}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 text-sm font-medium hover:bg-white/5 transition-all group/btn ${service.isPortal ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {service.isPortal ? (
                      <>
                        <ExternalLink size={18} />
                        Visit Portal
                      </>
                    ) : (
                      <>
                        View Details
                        <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {/* Provider List View */}
        {view === 'providers' && selectedService && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-12">
              <h2 className="font-head text-4xl font-bold mb-4">{selectedService.title}</h2>
              <p className="text-muted text-lg">Available providers and facilities in your area.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(serviceDetailsData[selectedService.id] || []).map((provider) => (
                <motion.div
                  key={provider.id}
                  className="card group overflow-hidden flex flex-col h-full p-0"
                >
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={provider.image} 
                      alt={provider.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1">
                      <Star size={12} className="text-amber-400 fill-amber-400" />
                      {provider.rating}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-head text-xl font-bold mb-2">{provider.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted mb-4">
                      <MapPin size={14} className="text-primary" />
                      {provider.address}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted mb-6">
                      <Phone size={14} className="text-primary" />
                      {provider.phone}
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                      <span className="text-xs font-bold text-primary uppercase tracking-wider">{provider.hours}</span>
                      <button 
                        onClick={() => handleProviderClick(provider)}
                        className="flex items-center gap-2 text-sm font-bold text-white hover:text-primary transition-colors group/btn"
                      >
                        View Details
                        <ExternalLink size={14} className="group-hover/btn:rotate-12 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Provider Detail View */}
        {view === 'detail' && selectedProvider && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-4xl mx-auto"
          >
            <div className="card p-0 overflow-hidden">
              <div className="h-80 relative">
                <img 
                  src={selectedProvider.image} 
                  alt={selectedProvider.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent opacity-60" />
                <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                  <div>
                    <h2 className="font-head text-4xl font-bold mb-2">{selectedProvider.name}</h2>
                    <div className="flex items-center gap-2 text-white/80">
                      <MapPin size={18} className="text-primary" />
                      {selectedProvider.address}
                    </div>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-primary/20 backdrop-blur-md border border-primary/30 text-primary font-bold flex items-center gap-2">
                    <Star size={20} className="fill-primary" />
                    {selectedProvider.rating}
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  <div className="md:col-span-2">
                    <section className="mb-10">
                      <h4 className="text-xs font-bold text-muted uppercase tracking-widest mb-4">Description</h4>
                      <p className="text-muted leading-relaxed text-lg">
                        {selectedProvider.description}
                      </p>
                    </section>

                    {selectedProvider.specialties && (
                      <section className="mb-10">
                        <h4 className="text-xs font-bold text-muted uppercase tracking-widest mb-4">Specialties</h4>
                        <div className="flex flex-wrap gap-3">
                          {selectedProvider.specialties.map((spec, i) => (
                            <span key={i} className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                              {spec}
                            </span>
                          ))}
                        </div>
                      </section>
                    )}

                    {selectedProvider.staff && (
                      <section>
                        <h4 className="text-xs font-bold text-muted uppercase tracking-widest mb-4">Key Staff</h4>
                        <div className="space-y-4">
                          {selectedProvider.staff.map((member, i) => (
                            <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <UserCircle size={24} />
                              </div>
                              <div>
                                <div className="font-bold">{member.name}</div>
                                <div className="text-xs text-muted">{member.role}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}
                  </div>

                  <div className="space-y-8">
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                      <h4 className="text-xs font-bold text-muted uppercase tracking-widest mb-6">Information</h4>
                      <div className="space-y-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <Clock size={20} />
                          </div>
                          <div>
                            <div className="text-xs text-muted">Opening Hours</div>
                            <div className="font-bold">{selectedProvider.hours}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <PhoneCall size={20} />
                          </div>
                          <div>
                            <div className="text-xs text-muted">Phone Number</div>
                            <div className="font-bold">{selectedProvider.phone}</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button className="btn btn-primary w-full py-4">
                        <PhoneCall size={20} />
                        Call Now
                      </button>
                      <button className="btn btn-secondary w-full py-4">
                        <Navigation size={20} />
                        Get Directions
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* User Consent Modal */}
      <AnimatePresence>
        {showConsent && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConsent(false)}
              className="absolute inset-0 bg-bg/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-surface border border-white/10 rounded-3xl p-8 shadow-2xl"
            >
              <button 
                onClick={() => setShowConsent(false)}
                className="absolute top-6 right-6 text-muted hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-8">
                <ShieldCheck size={32} />
              </div>

              <h3 className="font-head text-3xl font-bold mb-4">User Consent</h3>
              <p className="text-muted text-lg mb-10 leading-relaxed">
                By proceeding to <span className="text-white font-bold">{selectedService?.title}</span>, you agree to share your location and basic profile information with the selected service provider to ensure accurate and personalized assistance.
              </p>

              <div className="space-y-3">
                <button 
                  onClick={handleConsentConfirm}
                  className="btn btn-primary w-full py-4 text-lg"
                >
                  I Agree & Proceed
                </button>
                <button 
                  onClick={() => setShowConsent(false)}
                  className="btn btn-secondary w-full py-4 text-lg"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
