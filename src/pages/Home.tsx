import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, Camera, MapPinned, CheckCircle2, Users, Clock, AlertTriangle, 
  ShieldCheck, Wind, Sun, Recycle, Building2, ChevronDown, Route, Trash2, 
  Lightbulb, Droplets, Construction, CircleSlash, Sparkles, Siren, Shield, 
  Hospital, ChevronRight, Radio, Bot
} from 'lucide-react';

interface HomeProps {
  onPageChange: (page: string) => void;
  onOpenAuth: (tab: 'login' | 'signup') => void;
}

export const Home: React.FC<HomeProps> = ({ onPageChange, onOpenAuth }) => {
  const [counts, setCounts] = useState({ reported: 0, resolved: 0, citizens: 0 });

  useEffect(() => {
    const targets = { reported: 1254, resolved: 978, citizens: 3400 };
    const duration = 2000;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts({
        reported: Math.round(eased * targets.reported),
        resolved: Math.round(eased * targets.resolved),
        citizens: Math.round(eased * targets.citizens)
      });

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, []);

  const stats = [
    { label: 'ISSUES REPORTED', value: counts.reported, target: 1254, icon: AlertTriangle, color: 'primary', progress: 85 },
    { label: 'RESOLVED', value: counts.resolved, target: 978, icon: CheckCircle2, color: 'green-500', progress: 78 },
    { label: 'CITIZENS JOINED', value: counts.citizens, target: 3400, icon: Users, color: 'accent', progress: 95 },
  ];

  const emergencyServices = [
    {
      title: 'Emergency Services',
      desc: 'Quick access to fire stations, ambulance services, and disaster relief.',
      icon: Siren,
      color: 'red'
    },
    {
      title: 'Police Stations',
      desc: 'Locate nearest police stations and law enforcement services.',
      icon: Shield,
      color: 'blue'
    },
    {
      title: 'Hospitals & Pharmacies',
      desc: 'Find nearest healthcare facilities and 24/7 pharmacies in your area.',
      icon: Hospital,
      color: 'emerald'
    }
  ];

  const steps = [
    { id: 1, title: 'Spot & Photograph', desc: 'See a civic issue? Take a clear photo of the problem on your phone.', img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80' },
    { id: 2, title: 'Report on CivicConnect', desc: 'Upload the photo, describe the issue, and pin the exact location on the map.', img: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&q=80' },
    { id: 3, title: 'Authorities Resolve', desc: 'Civic authorities receive your report, review it, and resolve it — you get notified!', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80' },
  ];

  const commonIssues = [
    { label: 'Pothole', icon: Route, img: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
    { label: 'Garbage Dump', icon: Trash2, img: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=400&q=80' },
    { label: 'Broken Streetlight', icon: Lightbulb, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80' },
    { label: 'Water Leakage', icon: Droplets, img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
    { label: 'Road Damage', icon: Construction, img: 'https://images.unsplash.com/photo-1624958723474-14a6940b3bcf?w=400&q=80' },
    { label: 'Manhole', icon: CircleSlash, img: 'https://images.unsplash.com/photo-1605627079912-97c3810a11a4?w=400&q=80' },
  ];

  const awareness = [
    { title: 'Air Pollution Effects', desc: 'Poor air quality causes respiratory diseases, heart problems & reduces life expectancy. Report industrial polluters.', icon: Wind, img: 'https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=600&q=80' },
    { title: 'Sun Protection Tips', desc: 'Increasing UV exposure due to depleted ozone. Plant trees, reduce emissions, wear SPF protection outdoors.', icon: Sun, img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80' },
    { title: 'Reduce Plastic Waste', desc: 'Plastic takes 450+ years to decompose. Say no to single-use plastics. Report illegal plastic dumping.', icon: Recycle, img: 'https://images.unsplash.com/photo-1542601906897-ecd0b88b4bd8?w=600&q=80' },
    { title: 'Keep City Clean', desc: 'A clean city means healthy citizens. Report illegal garbage dumps and waste in public spaces immediately.', icon: Building2, img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80' },
  ];

  const schemes = [
    { title: 'Clean City Mission', desc: 'A nationwide campaign to improve sanitation and waste management across all urban areas.', link: '#' },
    { title: 'Smart Education Initiative', desc: 'Providing digital tools and modern infrastructure to all government schools.', link: '#' },
    { title: 'Green Energy Subsidy', desc: 'Get up to 40% subsidy on solar panel installations for your home or business.', link: '#' },
    { title: 'Urban Health Mission', desc: 'Expanding healthcare access with new community clinics and mobile health units.', link: '#' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-bg/60 backdrop-blur-[1px] z-10" />
          <img 
            src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1800&q=80" 
            className="w-full h-full object-cover"
            alt="City Background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/40 to-transparent z-10" />
        </div>

        <div className="container mx-auto px-6 relative z-20">
          <div className="max-w-4xl mx-auto text-left lg:translate-x-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface/60 backdrop-blur-md border border-primary/30 text-primary text-[11px] font-bold tracking-wider mb-12"
            >
              <Radio size={14} className="animate-pulse" /> Live Civic Reporting Platform
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-head text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-12 tracking-tighter"
            >
              <h1 className="text-white">Your City.</h1>
              <h1 className="text-white">Your Voice.</h1>
              <h1 className="text-primary">Your Power.</h1>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/70 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl font-medium"
            >
              CivicConnect empowers citizens to Connect with various civil services
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-start gap-6"
            >
              <button onClick={() => onPageChange('report')} className="bg-primary text-bg px-10 py-4 text-lg font-bold rounded-xl flex items-center gap-3 hover:scale-105 transition-all shadow-xl shadow-primary/30">
                <Camera size={22} /> Report an Issue
              </button>
              <button onClick={() => onPageChange('map')} className="px-10 py-4 text-lg rounded-xl border-2 border-primary/50 text-primary font-bold hover:bg-primary/10 transition-all flex items-center gap-3">
                <MapPinned size={22} /> View Issue Map
              </button>
            </motion.div>
          </div>
        </div>

        {/* Stats Sidebar */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-6 z-20">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="bg-[#1a2b2b]/60 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 w-64 text-center shadow-2xl"
            >
              <span className="block font-head text-5xl font-black text-primary mb-2 tracking-tighter">
                {stat.value.toLocaleString()}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/80">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted/60">
          <ChevronDown size={24} className="animate-bounce" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Scroll to explore</span>
        </div>

        {/* Floating Chatbot Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-bg shadow-2xl shadow-primary/40 z-[60] hover:scale-110 transition-transform"
        >
          <Bot size={32} />
        </motion.button>
      </section>

      {/* Emergency Services Section */}
      <section className="py-24 bg-bg relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="section-tag">Immediate Assistance</span>
              <h2 className="font-head text-4xl md:text-6xl font-extrabold">Emergency Services</h2>
            </div>
            <button 
              onClick={() => onPageChange('services')}
              className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all"
            >
              View All Services <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {emergencyServices.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card group hover:border-primary/30 transition-all cursor-pointer"
                onClick={() => onPageChange('services')}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-all group-hover:scale-110 ${
                  service.color === 'red' ? 'bg-red-500/10 text-red-500' :
                  service.color === 'blue' ? 'bg-blue-500/10 text-blue-500' :
                  'bg-emerald-500/10 text-emerald-500'
                }`}>
                  <service.icon size={32} />
                </div>
                <h3 className="font-head text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-muted mb-8 leading-relaxed">{service.desc}</p>
                <div className="flex items-center gap-2 text-sm font-bold text-white group-hover:text-primary transition-colors">
                  View Details <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-20 bg-surface/30 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card group relative overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-${stat.color}`} />
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all group-hover:scale-110 ${
                  stat.color === 'primary' ? 'bg-primary/10 text-primary' : 
                  stat.color === 'green-500' ? 'bg-green-500/10 text-green-500' :
                  stat.color === 'red-500' ? 'bg-red-500/10 text-red-500' :
                  'bg-accent/10 text-accent'
                }`}>
                  <stat.icon size={24} />
                </div>
                <span className="block font-head text-5xl font-extrabold mb-2">{stat.value.toLocaleString()}</span>
                <p className="text-muted text-sm font-medium mb-6">{stat.label}</p>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${stat.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full rounded-full ${
                      stat.color === 'primary' ? 'bg-primary' : 
                      stat.color === 'green-500' ? 'bg-green-500' :
                      stat.color === 'red-500' ? 'bg-red-500' :
                      'bg-accent'
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-32 bg-surface">
        <div className="container mx-auto px-6 text-center">
          <span className="section-tag">Process</span>
          <h2 className="font-head text-4xl md:text-6xl font-extrabold mb-6">How CivicConnect Works</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto mb-20">
            Three simple steps from spotting the issue to getting it resolved.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden lg:block absolute top-1/4 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-primary via-accent to-secondary opacity-20" />
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative z-10"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-bg font-head text-2xl font-bold mx-auto mb-8 shadow-xl shadow-primary/20 border-8 border-surface">
                  {step.id}
                </div>
                <div className="rounded-3xl overflow-hidden mb-8 aspect-video shadow-2xl">
                  <img src={step.img} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt={step.title} />
                </div>
                <h3 className="font-head text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-muted leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Know About Your City */}
      <section className="py-32 bg-surface/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <span className="section-tag">City Insights</span>
              <h2 className="font-head text-4xl md:text-6xl font-extrabold mb-8">Know About Your City</h2>
              <p className="text-muted text-lg leading-relaxed mb-8">
                Our city is more than just a collection of buildings and roads; it's a living, breathing community with a rich tapestry of history and a vision for a sustainable future. Understanding our city's heritage and infrastructure helps us appreciate the progress we've made and the challenges we face together.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 bg-surface rounded-2xl border border-white/5">
                  <h4 className="font-head font-bold text-primary mb-2">Historical Heritage</h4>
                  <p className="text-sm text-muted">Discover the landmarks that tell the story of our city's evolution over the decades.</p>
                </div>
                <div className="p-6 bg-surface rounded-2xl border border-white/5">
                  <h4 className="font-head font-bold text-primary mb-2">Civic Infrastructure</h4>
                  <p className="text-sm text-muted">Learn about the systems that keep our city running, from water to smart energy grids.</p>
                </div>
                <div 
                  onClick={() => onPageChange('wards')}
                  className="p-6 bg-primary/10 rounded-2xl border border-primary/20 cursor-pointer hover:bg-primary/20 transition-all group sm:col-span-2"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-head font-bold text-primary mb-2">Wards & Members</h4>
                      <p className="text-sm text-muted">Find your local ward representative and community leaders.</p>
                    </div>
                    <ArrowRight size={24} className="text-primary group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80" 
                  className="w-full h-full object-cover"
                  alt="City Architecture"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-primary p-8 rounded-3xl shadow-2xl hidden md:block">
                <span className="block font-head text-4xl font-black text-bg">150+</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-bg/80">Years of History</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Waste Segregation Game Banner */}
      <section className="py-24 bg-gradient-to-r from-primary/20 via-bg to-accent/20 border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-32 opacity-10 blur-3xl rounded-full bg-primary animate-pulse"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-surface/50 p-12 rounded-3xl backdrop-blur-md border border-white/10 shadow-2xl">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary text-xs font-bold tracking-wider mb-6">
                <Sparkles size={14} /> Play & Learn
              </span>
              <h2 className="font-head text-4xl md:text-5xl font-extrabold mb-6">Waste Segregation Game</h2>
              <p className="text-muted text-lg mb-8">
                Protect your environment by learning how to sort waste correctly. Play our mini-game to become an Eco Warrior and earn points!
              </p>
              <button 
                onClick={() => onPageChange('game')} 
                className="btn btn-primary px-8 py-4 text-lg w-full md:w-auto shadow-xl shadow-primary/20 flex items-center justify-center gap-3"
              >
                Play Game <ArrowRight size={20} />
              </button>
            </div>
            
            <div className="relative w-full md:w-1/3 aspect-square max-w-xs mx-auto">
              {/* Floating elements to mimic the game */}
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-10 -left-10 w-24 h-24 bg-green-500/10 border-2 border-green-500/30 rounded-2xl flex items-center justify-center text-4xl shadow-lg backdrop-blur-sm z-20"
              >
                🍌
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }} 
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-10 -right-10 w-24 h-24 bg-blue-500/10 border-2 border-blue-500/30 rounded-2xl flex items-center justify-center text-4xl shadow-lg backdrop-blur-sm z-20"
              >
                🥤
              </motion.div>
              <motion.div 
                animate={{ scale: [1, 1.05, 1] }} 
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full bg-surface border border-white/10 rounded-full flex items-center justify-center shadow-2xl relative z-10"
              >
                <div className="w-3/4 h-3/4 bg-primary/20 rounded-full flex items-center justify-center">
                  <Trash2 size={64} className="text-primary" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Issues */}
      <section className="py-32 bg-bg">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="section-tag">Issues We Handle</span>
            <h2 className="font-head text-4xl md:text-6xl font-extrabold mb-6">Common Civic Problems</h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              From broken roads to garbage dumps — we track every civic issue.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {commonIssues.map((issue, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="group relative aspect-square rounded-3xl overflow-hidden cursor-pointer shadow-xl"
              >
                <img src={issue.img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={issue.label} />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 backdrop-blur-md flex items-center justify-center text-primary mb-3">
                    <issue.icon size={20} />
                  </div>
                  <span className="font-head font-bold text-sm">{issue.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awareness */}
      <section className="py-32 bg-surface">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="section-tag">Awareness</span>
            <h2 className="font-head text-4xl md:text-6xl font-extrabold mb-6">Protect Our Environment</h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Small actions create big change. Let's build a cleaner, greener city together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {awareness.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-white/5 rounded-3xl overflow-hidden hover:border-primary/30 transition-all group"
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
          </div>
        </div>
      </section>

      {/* Government Schemes */}
      <section className="py-32 bg-bg">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="section-tag">Opportunities</span>
            <h2 className="font-head text-4xl md:text-6xl font-extrabold mb-6">Government Schemes</h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Stay updated with the latest government initiatives and guidelines designed for citizen welfare.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {schemes.map((scheme, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card group hover:border-primary/30 transition-all flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="font-head text-xl font-bold mb-4">{scheme.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-8 flex-grow">{scheme.desc}</p>
                <a 
                  href={scheme.link}
                  className="flex items-center gap-2 text-sm font-bold text-white hover:text-primary transition-colors group/link"
                >
                  Learn More 
                  <ChevronRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 [mask-image:radial-gradient(ellipse_at_center,black,transparent)]" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="font-head text-4xl md:text-6xl font-extrabold mb-8">
            Ready to Make Your <span className="text-primary">City Better?</span>
          </h2>
          <p className="text-muted text-xl mb-12 max-w-2xl mx-auto">
            Join 3,400+ citizens already making a difference. Your voice matters.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <button onClick={() => onOpenAuth('signup')} className="btn btn-primary px-10 py-5 text-xl">
              <Users size={24} /> Join CivicConnect
            </button>
            <button onClick={() => onPageChange('report')} className="btn btn-secondary px-10 py-5 text-xl">
              <ArrowRight size={24} /> Report an Issue
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

