import React from 'react';
import { motion } from 'motion/react';
import { Camera, MapPin, Wrench, Shield, Home, Heart, Gamepad2, PhoneCall, Users, CheckCircle2 } from 'lucide-react';

interface AboutProps {
  onPageChange: (page: string) => void;
}

export const About: React.FC<AboutProps> = ({ onPageChange }) => {
  const steps = [
    {
      icon: Camera,
      title: '1. See a Problem',
      desc: 'Spot a broken road, a dark street light, or a garbage pile? Take a photo with your phone.',
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20'
    },
    {
      icon: MapPin,
      title: '2. Tell Us Where',
      desc: 'Tap the "Report an Issue" button on our app and tell us exactly where the problem is.',
      color: 'text-primary',
      bg: 'bg-primary/10 border-primary/20'
    },
    {
      icon: Wrench,
      title: '3. We Fix It!',
      desc: 'We send your report straight to the city workers so they can come and fix it fast.',
      color: 'text-green-400',
      bg: 'bg-green-500/10 border-green-500/20'
    }
  ];

  const features = [
    {
      icon: PhoneCall,
      title: 'Emergency Help',
      desc: 'Find phone numbers for Police, Fire Stations, and Hospitals with just one click.'
    },
    {
      icon: Shield,
      title: 'Government Schemes',
      desc: 'Learn about great programs the government has created to help you and your family.'
    },
    {
      icon: Gamepad2,
      title: 'Waste Segregation Game',
      desc: 'Play a fun game to learn how to throw away dry and wet garbage the right way!'
    }
  ];

  const values = [
    {
      icon: Users,
      title: 'For Everyone',
      desc: 'You do not need to be a computer expert. CivicConnect is designed for kids, parents, and grandparents alike to use easily.'
    },
    {
      icon: CheckCircle2,
      title: 'Real Speed',
      desc: 'Instead of waiting in long lines at government offices, one click sends an alert directly to the right people in charge.'
    },
    {
      icon: Heart,
      title: 'A Cleaner Home',
      desc: 'We all share this city. Together, we can find problems and solve them to make our home safer, cleaner, and better!'
    }
  ];

  return (
    <div className="min-h-screen bg-bg pt-24 pb-12 overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Title & Hero Section */}
        <div className="text-center mb-20 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/20 blur-[100px] rounded-full z-0 pointer-events-none"></div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-white/10 text-primary text-sm font-bold tracking-wider mb-6 shadow-xl uppercase">
              <Heart size={16} className="text-red-500" /> Discover Our Mission
            </span>
            <h1 className="font-head text-6xl md:text-8xl font-black mb-6 tracking-tighter">
              About <span className="text-primary">Us</span>
            </h1>
            <p className="text-muted text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed mb-6">
              CivicConnect is like a magic button for your neighborhood. If something is broken, dirty, or unsafe, you can use our app to easily ask for help!
            </p>
            <p className="text-white/60 text-lg max-w-3xl mx-auto leading-relaxed">
              We built this platform because we believe every citizen should have a voice. Instead of not knowing who to call when a street light goes out or a pipe bursts, CivicConnect puts the power directly in your pocket. You report it, and we make sure it reaches the right city workers.
            </p>
          </motion.div>
        </div>

        {/* Why CivicConnect? */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="font-head text-3xl md:text-5xl font-bold">Why Use CivicConnect?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((val, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-8 rounded-3xl border border-white/5 shadow-xl hover:border-primary/30 transition-all text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center text-primary mx-auto mb-6 shadow-lg">
                  <val.icon size={28} />
                </div>
                <h3 className="font-head text-2xl font-bold mb-4">{val.title}</h3>
                <p className="text-muted">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* How it Works */}
        <div className="mb-32">
          <div className="text-center mb-12">
            <h2 className="font-head text-3xl md:text-5xl font-bold">How Do I Keep My City Clean?</h2>
            <p className="text-muted mt-4 text-lg">Just follow 3 simple steps!</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={`border-2 rounded-3xl p-8 text-center shadow-xl hover:-translate-y-2 transition-transform duration-300 ${step.bg}`}
              >
                <div className={`w-20 h-20 mx-auto rounded-full bg-surface flex items-center justify-center mb-6 shadow-lg ${step.color}`}>
                  <step.icon size={40} />
                </div>
                <h3 className={`font-head text-2xl font-bold mb-4 ${step.color}`}>{step.title}</h3>
                <p className="text-white/80 text-lg leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button 
              onClick={() => onPageChange('report')}
              className="btn btn-primary px-10 py-5 text-xl shadow-xl shadow-primary/20 hover:scale-105 transition-all"
            >
               Try Reporting an Issue Now!
            </button>
          </div>
        </div>

        {/* What Else Can I Do? */}
        <div className="bg-surface/50 border border-white/5 rounded-3xl p-12 shadow-2xl relative">
          <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:30px_30px] rounded-3xl"></div>
          <div className="relative z-10">
            <div className="text-center mb-16">
              <h2 className="font-head text-3xl md:text-5xl font-bold">What Else Can I Do Here?</h2>
              <p className="text-muted mt-4 text-lg">CivicConnect isn't just for reporting problems. Look at what else you can do:</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <div key={i} className="bg-card border border-white/5 p-8 rounded-2xl flex flex-col items-center text-center hover:border-primary/30 transition-colors">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                    <feature.icon size={32} />
                  </div>
                  <h3 className="font-head text-xl font-bold mb-4 w-full border-b border-white/10 pb-4">{feature.title}</h3>
                  <p className="text-muted text-md">{feature.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-16 flex flex-col md:flex-row justify-center gap-6">
              <button 
                onClick={() => onPageChange('home')}
                className="btn border border-white/20 hover:bg-white/5 px-8 py-4 text-lg flex items-center justify-center gap-2"
              >
                 <Home size={20} /> Back to Home Page
              </button>
              <button 
                onClick={() => onPageChange('game')}
                className="btn bg-accent text-bg px-8 py-4 text-lg flex items-center justify-center gap-2 font-bold shadow-xl shadow-accent/20 hover:scale-105 transition-transform"
              >
                 <Gamepad2 size={24} /> Play Waste Game
              </button>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};
