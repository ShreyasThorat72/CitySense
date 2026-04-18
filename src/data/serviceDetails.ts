import { Provider } from 'lucide-react';

export interface Provider {
  id: string;
  name: string;
  image: string;
  address: string;
  phone: string;
  rating: number;
  hours: string;
  description: string;
  specialties?: string[];
  staff?: { name: string; role: string }[];
}

export interface ServiceCategory {
  id: string;
  title: string;
  icon: any;
  providers: Provider[];
}

export const serviceDetailsData: Record<string, Provider[]> = {
  'health': [
    {
      id: 'h1',
      name: 'KEM Hospital (King Edward Memorial)',
      image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80',
      address: 'Acharya Donde Marg, Parel, Mumbai, Maharashtra 400012',
      phone: '022-2410-7000',
      rating: 4.5,
      hours: '24/7',
      description: 'One of the foremost teaching and medical care providing institutions in India, offering comprehensive medical services to the citizens of Mumbai.',
      specialties: ['Emergency', 'Cardiology', 'Neurology', 'Pediatrics', 'Trauma'],
      staff: [
        { name: 'Dr. Sangeeta Ravat', role: 'Dean & Chief Medical Officer' },
        { name: 'Dr. Pravin Bangar', role: 'Senior Consultant' }
      ]
    },
    {
      id: 'h2',
      name: 'Lilavati Hospital & Research Centre',
      image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?auto=format&fit=crop&w=800&q=80',
      address: 'A-791, Bandra Reclamation, Bandra West, Mumbai 400050',
      phone: '022-2675-1000',
      rating: 4.8,
      hours: '24/7',
      description: 'A premier multi-specialty tertiary care hospital of India known for its outstanding medical excellence and advanced technology in the heart of Mumbai.',
      specialties: ['Oncology', 'Orthopedics', 'Cardiovascular Surgery', 'ICU'],
      staff: [
        { name: 'Dr. Ravindra Bhatt', role: 'Director of Surgery' },
        { name: 'Dr. Anaya Deshmukh', role: 'Head Cardiology' }
      ]
    },
    {
      id: 'h3',
      name: 'Noble Plus Pharmacy',
      image: 'https://images.unsplash.com/photo-1538108197394-72f0015d3e3d?auto=format&fit=crop&w=800&q=80',
      address: 'Linking Road, Khar West, Mumbai',
      phone: '+91 98200-NOBLE',
      rating: 4.6,
      hours: '24/7',
      description: 'A trusted, round-the-clock pharmacy chain across Mumbai providing prescribed medicines, health foods, and wellness products.',
      specialties: ['Prescription Meds', 'Medical Equipment', '24x7 Delivery'],
      staff: [{ name: 'Ritesh Sharma', role: 'Head Pharmacist' }]
    }
  ],
  'police': [
    {
      id: 'p1',
      name: 'Colaba Police Station',
      image: 'https://images.unsplash.com/photo-1593115057322-e94b77572f20?auto=format&fit=crop&w=800&q=80',
      address: 'Shahid Bhagat Singh Rd, Colaba, Mumbai 400001',
      phone: '022-2285-6817 / 100',
      rating: 4.3,
      hours: '24/7',
      description: 'Serving the prime historic district of South Mumbai. Dedicated to maintaining strict public safety, managing deep city traffic, and heritage protection.',
      specialties: ['Public Safety', 'Tourist Assistance', 'Crime Prevention', 'Coastal Security'],
      staff: [{ name: 'Senior Inspector Vijay Kadam', role: 'Station Officer In-Charge' }]
    },
    {
      id: 'p2',
      name: 'Bandra Police Station',
      image: 'https://images.unsplash.com/photo-1566933293069-b55c7f326dd4?auto=format&fit=crop&w=800&q=80',
      address: 'Hill Road, Bandra West, Mumbai 400050',
      phone: '022-2642-8390',
      rating: 4.1,
      hours: '24/7',
      description: 'The central law enforcement precinct for the bustling western suburbs. Active patrol units deeply committed to securing Bandra’s vibrant neighborhood.',
      specialties: ['Neighborhood Patrol', 'Emergency Response', 'Traffic Management', 'Cyber Crime'],
      staff: [{ name: 'Inspector Sanjay Patil', role: 'Precinct Commander' }]
    }
  ],
  'emergency': [
    {
      id: 'e1',
      name: 'Mumbai Fire Brigade Headquarters',
      image: 'https://images.unsplash.com/photo-1516533075015-a3838414c3cb?auto=format&fit=crop&w=800&q=80',
      address: 'Byculla Command Centre, Byculla West, Mumbai 400008',
      phone: '101 / 022-2308-5991',
      rating: 4.9,
      hours: '24/7',
      description: 'The highest operational headquarters for the Brihanmumbai Municipal Corporation (BMC) fire brigade, offering immediate disaster management across Mumbai.',
      specialties: ['Firefighting', 'Monsoon Rescue Operations', 'High-Rise Rescues', 'Hazmat'],
      staff: [{ name: 'Chief Fire Officer Sanjay Manjrekar', role: 'Head of Operations' }]
    },
    {
      id: 'e2',
      name: '108 Maharashtra Emergency Medical Services',
      image: 'https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?auto=format&fit=crop&w=800&q=80',
      address: 'Citywide Dispatch, Mumbai',
      phone: '108',
      rating: 4.8,
      hours: '24/7',
      description: 'The official state toll-free emergency ambulance service providing rapid critical care transport to major government and private hospitals in Mumbai.',
      specialties: ['Advanced Life Support', 'Maternity Transport', 'Road Accident Response'],
      staff: [{ name: 'Dr. Manish Patel', role: 'Zonal Dispatch Director' }]
    }
  ],
  'education': [
    {
      id: 's1',
      name: 'St. Xavier\'s High School',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
      address: 'Lokmanya Tilak Marg, Fort, Mumbai 400001',
      phone: '022-2262-1113',
      rating: 4.8,
      hours: '07:30 - 15:30',
      description: 'A historic all-boys English medium school in South Mumbai, renowned for decades of academic excellence, discipline, and outstanding alumni.',
      specialties: ['SSC Curriculum', 'Science & Heritage', 'Sports Academy', 'Debate Teams'],
      staff: [{ name: 'Fr. Raymond D\'Souza', role: 'Principal' }]
    },
    {
      id: 's2',
      name: 'Bombay Scottish School',
      image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
      address: 'Veer Savarkar Marg, Mahim West, Mumbai 400016',
      phone: '022-2445-3469',
      rating: 4.9,
      hours: '08:00 - 16:00',
      description: 'One of Mumbai’s most prestigious ICSE institutions offering premium education, advanced creative arts facilities, and global exposure.',
      specialties: ['ICSE Curriculum', 'Performing Arts', 'Robotics', 'International Exchange'],
      staff: [{ name: 'Mrs. Sunita George', role: 'Principal' }]
    }
  ],
  'food': [
    {
      id: 'f1',
      name: 'Crawford Market (Mahatma Jyotiba Phule Mandai)',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
      address: 'Dhobi Talao, Chhatrapati Shivaji Terminus Area, Fort, Mumbai',
      phone: '022-2345-0000',
      rating: 4.7,
      hours: '09:00 - 20:00',
      description: 'Mumbai’s most famous historic wholesale market offering incredibly fresh fruits, imported exotic foods, vegetables, and wholesale spices under a colonial-era roof.',
      specialties: ['Dry Fruits', 'Exotic Vegetables', 'Imported Groceries', 'Pet Supplies'],
      staff: [{ name: 'Ramesh Koli', role: 'Vendor Association Head' }]
    },
    {
      id: 'f2',
      name: 'Dadar Flower & Vegetable Market',
      image: 'https://images.unsplash.com/photo-1488459711615-228209433f16?auto=format&fit=crop&w=800&q=80',
      address: 'Tulsi Pipe Road, Dadar West, Mumbai',
      phone: '022-2430-1111',
      rating: 4.6,
      hours: '04:00 - 13:00',
      description: 'The largest and most vibrant wholesale flower and vegetable market in Mumbai. Best visited before dawn for the greatest regional harvest spread.',
      specialties: ['Wholesale Flowers', 'Farm Fresh Veggies', 'Festive Supplies'],
      staff: [{ name: 'Gajendra Patil', role: 'Market Operations' }]
    }
  ],
  'banks': [
    {
      id: 'b1',
      name: 'State Bank of India (SBI) - Mumbai Main',
      image: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&w=800&q=80',
      address: 'Mumbai Samachar Marg, Horniman Circle, Fort, Mumbai',
      phone: '022-2265-2222',
      rating: 4.4,
      hours: '10:00 - 16:00',
      description: 'The historic headquarters and main branch of India’s largest public sector bank. Offers massive corporate and personalized banking solutions.',
      specialties: ['Corporate Banking', 'Government Bonds', 'NRI Services', 'Loans'],
      staff: [{ name: 'Mr. Arvind Kumar', role: 'Chief General Manager' }]
    },
    {
      id: 'b2',
      name: 'HDFC Bank - Fort Branch',
      image: 'https://images.unsplash.com/photo-1541354451445-4745b9fd590c?auto=format&fit=crop&w=800&q=80',
      address: 'Nanik Motwani Marg, Fort, Mumbai 400001',
      phone: '022-6160-6161',
      rating: 4.6,
      hours: '09:30 - 15:30',
      description: 'Leading private sector bank providing seamless digital banking, rapid secure financing, and wealth management services to Mumbai’s financial district.',
      specialties: ['Wealth Management', 'Forex', 'Demat Accounts', 'Premium Banking'],
      staff: [{ name: 'Neha Chawla', role: 'Branch Manager' }]
    }
  ],
  'roads': [
    {
      id: 'r1',
      name: 'BMC Roads & Traffic Department HQ',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&w=800&q=80',
      address: 'BMC Headquarters, Mahapalika Marg, Fort, Mumbai 400001',
      phone: '1916 (BMC Helpline)',
      rating: 4.1,
      hours: '09:00 - 18:00',
      description: 'The official Brihanmumbai Municipal Corporation cell responsible for asphalt repair, bridge maintenance, and resolving Mumbai pothole grievances.',
      specialties: ['Toll & Highway Coordination', 'Pothole Filling', 'Monsoon Audits'],
      staff: [{ name: 'Eng. Prakash Jadhav', role: 'Chief Engineer (Roads)' }]
    }
  ],
  'parks': [
    {
      id: 'pk1',
      name: 'Sanjay Gandhi National Park',
      image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80',
      address: 'Western Express Highway, Borivali East, Mumbai 400066',
      phone: '022-2886-0362',
      rating: 4.8,
      hours: '07:30 - 17:30 (Closed Mondays)',
      description: 'A massive protected forest strictly entirely within Mumbai limits! Famous for Kanheri Caves, lion/tiger safaris, and dense rich biodiversity.',
      specialties: ['Wildlife Safari', 'Kanheri Caves Trek', 'Nature Trails', 'Cycling Tracking'],
      staff: [{ name: 'Anil Desai', role: 'Senior Forest Ranger' }]
    },
    {
      id: 'pk2',
      name: 'Hanging Gardens (Pherozeshah Mehta Gardens)',
      image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80',
      address: 'Ridge Road, Malabar Hill, Mumbai 400006',
      rating: 4.6,
      phone: '022-BMC-PARKS',
      hours: '05:00 - 21:00',
      description: 'Vibrant terraced gardens spectacularly perched at the top of Malabar Hill providing stunning sunset views over the Arabian Sea and Marine Drive.',
      specialties: ['Sunset Viewpoints', 'Animal Shaped Topiaries', 'Jogging Tracks', 'Floral Clock'],
      staff: [{ name: 'BMC Garden Conservancy', role: 'Site Management' }]
    }
  ],
  'sanitation': [
    {
      id: 'sn1',
      name: 'BMC Solid Waste Management HQ',
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80',
      address: 'BMC Building, Fort, Mumbai 400001',
      phone: '1916 (Helpline)',
      rating: 4.2,
      hours: '08:00 - 18:00',
      description: 'The massive municipal body tasked with processing thousands of tons of daily garbage from Mumbai, sweeping streets, and Deonar dumping ground operations.',
      specialties: ['Ward Garbage Collection', 'E-Waste', 'Dumping Ground Monitoring'],
      staff: [{ name: 'Ravi Mhatre', role: 'SWM Supervisor' }]
    }
  ],
  'water': [
    {
      id: 'w1',
      name: 'Bhandup Water Treatment Plant (BMC)',
      image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecb?auto=format&fit=crop&w=800&q=80',
      address: 'Sanjay Gandhi National Park Periphery, Bhandup Complex, Mumbai',
      phone: '022-2561-8000',
      rating: 4.5,
      hours: '24/7 (Facilities)',
      description: 'One of the largest water filtration plants in Asia! It single-handedly filters and supplies immense amounts of clean drinking water sourced from Mumbai\'s Vihar and Tulsi lakes.',
      specialties: ['Master Filtration', 'Hydraulic Engineering', 'City Supply Nodes'],
      staff: [{ name: 'Eng. Suhas Kale', role: 'Chief Hydraulic Engineer' }]
    }
  ],
  'toilets': [
    {
      id: 'pt1',
      name: 'Sulabh Shauchalaya - CSMT Station',
      image: 'https://images.unsplash.com/photo-1519752594773-ebbb3901a07f?auto=format&fit=crop&w=800&q=80',
      address: 'Outside Chhatrapati Shivaji Maharaj Terminus, Fort, Mumbai',
      phone: 'N/A (Walk-in)',
      rating: 4.0,
      hours: '24/7',
      description: 'Well-maintained public community toilet complex situated right outside the busy railway terminus. Equipped with dedicated separate sections for Men and Women, wheelchair access, and continuous water supply.',
      specialties: ['Pricing: Urinal is Free | Toilet: ₹2 | Bath: ₹5', 'Separate Men & Women Sections', 'Wheelchair Accessible', 'Frequent Cleaning'],
      staff: [{ name: 'Sulabh International', role: 'Facility Management' }]
    },
    {
      id: 'pt2',
      name: 'Suvidha Community Centre',
      image: 'https://images.unsplash.com/photo-1620002131972-e1c02ab03df9?auto=format&fit=crop&w=800&q=80',
      address: 'Dharavi Main Road, Dharavi, Mumbai',
      phone: 'BMC Sanitation Line: 1916',
      rating: 4.8,
      hours: '05:00 - 23:00',
      description: 'A massive state-of-the-art community hygiene center built to provide world-class sanitation. It features eco-friendly water recycling, showers, and feminine hygiene dispensers.',
      specialties: ['Pricing: Subsidized (Max ₹3) | Free for children', 'Safe Women-Only Wing', 'Sanitary Napkin Dispensers', 'Purified Drinking Water'],
      staff: [{ name: 'Suvidha Volunteers', role: 'Community Caretakers' }]
    }
  ]
};
