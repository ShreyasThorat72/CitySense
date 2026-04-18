import React from 'react';
import { Building2, Twitter, Facebook, Instagram, Github, Mail, Phone, MapPin, Code } from 'lucide-react';

export const Footer: React.FC<{ onPageChange: (page: string) => void }> = ({ onPageChange }) => {
  return (
    <footer className="bg-surface border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-bg">
                <Building2 size={22} />
              </div>
              <span className="font-head text-2xl font-extrabold tracking-tight">
                Civic<span className="text-primary">Connect</span>
              </span>
            </div>
            <p className="text-muted leading-relaxed">
              Empowering citizens to report and track civic issues in their city. 
              Together, we can build a smarter, cleaner, and more responsive urban environment.
            </p>
            <div className="flex gap-4">
              {[Twitter, Facebook, Instagram, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center text-muted hover:text-primary hover:border-primary/30 transition-all hover:-translate-y-1">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-head text-lg font-bold mb-6">Platform</h4>
            <ul className="space-y-4">
              {['Home', 'Report Issue', 'Issue Map', 'Dashboard'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => onPageChange(item.toLowerCase().replace(' ', ''))}
                    className="text-muted hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/30 group-hover:bg-primary transition-colors" />
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-head text-lg font-bold mb-6">Resources</h4>
            <ul className="space-y-4">
              {['Emergency Contacts', 'Pollution Awareness', 'How It Works', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <button className="text-muted hover:text-primary transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/30 group-hover:bg-primary transition-colors" />
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-head text-lg font-bold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-muted">
                <Mail size={18} className="text-primary" />
                support@civicconnect.in
              </li>
              <li className="flex items-center gap-3 text-muted">
                <Phone size={18} className="text-primary" />
                1800-CIVIC-01
              </li>
              <li className="flex items-center gap-3 text-muted">
                <MapPin size={18} className="text-primary" />
                Mumbai, India
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted text-sm text-center md:text-left">
            © 2026 CivicConnect. Final Year Computer Engineering Project.
          </p>
          <div className="flex items-center gap-2 text-sm text-muted">
            <Code size={16} className="text-primary" />
            Built with ❤️ for Smart Cities
          </div>
        </div>
      </div>
    </footer>
  );
};
