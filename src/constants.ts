import { Issue } from './types';

export const CATEGORIES = [
  'Pothole',
  'Garbage',
  'Streetlight',
  'Water Leakage',
  'Manhole Damage',
  'Road Damage',
  'Other'
];

export const STATUS_COLORS = {
  'Pending': '#ef4444',
  'In Progress': '#f97316',
  'Resolved': '#22c55e'
};

export const SAMPLE_ISSUES: Issue[] = [
  {
    issueId: 'CC-1001',
    userId: 'u_user1',
    userName: 'Rahul Sharma',
    title: 'Large Pothole on MG Road',
    description: 'Deep pothole causing accidents near bus stop.',
    category: 'Pothole',
    latitude: 19.076,
    longitude: 72.877,
    location: 'MG Road, Mumbai',
    status: 'Pending',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=70',
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    issueId: 'CC-1002',
    userId: 'u_user1',
    userName: 'Rahul Sharma',
    title: 'Illegal Garbage Dump near School',
    description: 'Massive garbage pile next to school for 2 weeks.',
    category: 'Garbage',
    latitude: 19.083,
    longitude: 72.889,
    location: 'Andheri West, Mumbai',
    status: 'In Progress',
    image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=400&q=70',
    createdAt: '2024-01-18T08:30:00Z'
  },
  {
    issueId: 'CC-1003',
    userId: 'u_admin',
    userName: 'Admin User',
    title: 'Broken Streetlight - Park Area',
    description: '3 streetlights not working for 5 days.',
    category: 'Streetlight',
    latitude: 19.065,
    longitude: 72.862,
    location: 'Bandra, Mumbai',
    status: 'Resolved',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=70',
    createdAt: '2024-01-20T14:00:00Z'
  }
];
