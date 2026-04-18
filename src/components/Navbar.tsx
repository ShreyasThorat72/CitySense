import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Building2, Home, PlusCircle, MapPinned, Landmark, LayoutDashboard, ShieldCheck, LogIn, UserPlus, UserCircle, LogOut, ChevronDown, Briefcase, Droplets, Zap, Construction, TreePine, Globe, Hospital, Shield, Siren, School, ShoppingBag, Banknote } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  onOpenAuth: (tab: 'login' | 'signup') => void;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onOpenAuth, currentPage, onPageChange }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const serviceLinks = [
    // Emergency
    { id: 'emergency', label: 'Emergency Services', icon: Siren },
    { id: 'police', label: 'Police Stations', icon: Shield },
    { id: 'health', label: 'Hospitals & Pharmacies', icon: Hospital },
    // Departments
    { id: 'sanitation', label: 'Sanitation Dept.', icon: Building2 },
    { id: 'water', label: 'Water Supply', icon: Droplets },
    { id: 'electricity', label: 'Electricity Board', icon: Zap },
    { id: 'roads', label: 'Roads & PWD', icon: Construction },
    { id: 'parks', label: 'Parks & Gardens', icon: TreePine },
    // Others
    { id: 'education', label: 'Schools & Education', icon: School },
    { id: 'food', label: 'Food & Grocery', icon: ShoppingBag },
    { id: 'banks', label: 'Banks & ATMs', icon: Banknote },
    { id: 'portal', label: 'Official Portal', icon: Globe },
  ];

  const navLinks = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'report', label: 'Report Issue', icon: PlusCircle },
    { id: 'map', label: 'Issue Map', icon: MapPinned },
    { id: 'govt', label: 'Gov. Contacts', icon: Landmark },
  ];

  const authLinks = [];
  if (user) {
    authLinks.push({ id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard });
    if (user.role === 'admin') {
      authLinks.push({ id: 'admin', label: 'Admin', icon: ShieldCheck });
    }
  }

  const isServiceActive = currentPage === 'services';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-bg/80 backdrop-blur-xl border-b border-white/5 py-3 shadow-2xl' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <button onClick={() => onPageChange('about')} className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-bg shadow-lg group-hover:scale-110 transition-transform">
            <Building2 size={22} />
          </div>
          <span className="font-head text-2xl font-extrabold tracking-tight">
            Civic <span className="text-primary">Connect</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          {/* Home Link */}
          <button
            onClick={() => onPageChange('home')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentPage === 'home' ? 'bg-[#1a2b2b] text-primary' : 'text-white hover:bg-white/5'}`}
          >
            <Home size={16} />
            Home
          </button>

          {/* Services Dropdown */}
          <div className="relative" ref={servicesRef}>
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${isServiceActive ? 'bg-[#1a2b2b] text-primary' : 'text-white hover:bg-white/5'}`}
            >
              <Briefcase size={16} />
              Services
              <ChevronDown size={14} className={`transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
            </button>

            {isServicesOpen && (
              <div className="absolute top-full left-0 mt-2 w-80 bg-surface/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl animate-fade-up">
                <div className="grid grid-cols-1 gap-1">
                    {serviceLinks.map((link) => (
                      <button
                        key={link.id}
                        onClick={() => { 
                          if (link.id === 'electricity') onPageChange('electricity');
                          else if (link.id === 'water') onPageChange('water');
                          else if (link.id === 'education') onPageChange('schools');
                          else onPageChange('services'); 
                          setIsServicesOpen(false); 
                        }}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/70 hover:text-primary hover:bg-primary/5 transition-all"
                      >
                        <link.icon size={18} className="text-primary" />
                        {link.label}
                      </button>
                    ))}
                </div>
              </div>
            )}
          </div>

          {/* Other Nav Links */}
          {navLinks.slice(1).map((link) => (
            <button
              key={link.id}
              onClick={() => onPageChange(link.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentPage === link.id ? 'bg-[#1a2b2b] text-primary' : 'text-white hover:bg-white/5'}`}
            >
              <link.icon size={16} />
              {link.label}
            </button>
          ))}

          {authLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onPageChange(link.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentPage === link.id ? 'bg-[#1a2b2b] text-primary' : 'text-white hover:bg-white/5'}`}
            >
              <link.icon size={16} />
              {link.label}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {!user ? (
            <>
              <button onClick={() => onOpenAuth('login')} className="px-5 py-2 rounded-lg border border-primary/50 text-primary text-sm font-bold hover:bg-primary/10 transition-all flex items-center gap-2">
                <LogIn size={16} /> Login
              </button>
              <button onClick={() => onOpenAuth('signup')} className="px-5 py-2 rounded-lg bg-primary text-bg text-sm font-bold hover:scale-105 transition-all flex items-center gap-2">
                <UserPlus size={16} /> Sign Up
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <button onClick={() => onPageChange('dashboard')} className="btn btn-secondary py-2 px-5 text-sm">
                <UserCircle size={16} /> {user.name.split(' ')[0]}
              </button>
              <button onClick={onLogout} className="p-2.5 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors">
                <LogOut size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-white">
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-surface border-b border-white/5 p-6 flex flex-col gap-4 animate-fade-up max-h-[80vh] overflow-y-auto">
          <button
            onClick={() => { onPageChange('home'); setIsMenuOpen(false); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium ${currentPage === 'home' ? 'bg-primary/10 text-primary' : 'text-white'}`}
          >
            <Home size={20} />
            Home
          </button>

          <div className="px-4 py-2 text-xs font-bold text-white/50 uppercase tracking-widest">City Services</div>
          {navLinks.slice(1).map((link) => (
            <button
              key={link.id}
              onClick={() => { onPageChange(link.id); setIsMenuOpen(false); }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium ${currentPage === link.id ? 'bg-primary/10 text-primary' : 'text-white'}`}
            >
              <link.icon size={20} />
              {link.label}
            </button>
          ))}
          
          <div className="px-4 py-2 text-xs font-bold text-white/50 uppercase tracking-widest">Departments</div>
          {serviceLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => { 
                if (link.id === 'electricity') onPageChange('electricity');
                else if (link.id === 'water') onPageChange('water');
                else if (link.id === 'education') onPageChange('schools');
                else onPageChange('services'); 
                setIsMenuOpen(false); 
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium ${currentPage === 'services' ? 'bg-primary/10 text-primary' : 'text-white'}`}
            >
              <link.icon size={20} className="text-primary" />
              {link.label}
            </button>
          ))}

          {authLinks.length > 0 && (
            <>
              <div className="h-px bg-white/5 my-2" />
              <div className="px-4 py-2 text-xs font-bold text-white/50 uppercase tracking-widest">Account</div>
              {authLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => { onPageChange(link.id); setIsMenuOpen(false); }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium ${currentPage === link.id ? 'bg-primary/10 text-primary' : 'text-white'}`}
                >
                  <link.icon size={20} />
                  {link.label}
                </button>
              ))}
            </>
          )}

          <div className="h-px bg-white/5 my-2" />
          {!user ? (
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => { onOpenAuth('login'); setIsMenuOpen(false); }} className="btn btn-secondary">Login</button>
              <button onClick={() => { onOpenAuth('signup'); setIsMenuOpen(false); }} className="btn btn-primary">Sign Up</button>
            </div>
          ) : (
            <button onClick={onLogout} className="btn bg-red-500/10 text-red-500 w-full">Logout</button>
          )}
        </div>
      )}
    </nav>
  );
};

