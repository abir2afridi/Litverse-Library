import { 
  Home, 
  LayoutGrid, 
  Library, 
  Download, 
  Bookmark, 
  Settings, 
  LifeBuoy, 
  LogOut,
  User
} from 'lucide-react';
import { NavItem, FeatureSlide } from './types';
import React from 'react';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', icon: Home, label: 'Home', type: 'main' },
  { id: 'category', icon: LayoutGrid, label: 'Category', type: 'main' },
  { id: 'library', icon: Library, label: 'Library', type: 'main' },
  { id: 'download', icon: Download, label: 'Download', type: 'main' },
  { id: 'saved', icon: Bookmark, label: 'Saved', type: 'main' },
  { id: 'profile', icon: User, label: 'Profile', type: 'main' },
  { id: 'settings', icon: Settings, label: 'Settings', type: 'footer' },
  { id: 'support', icon: LifeBuoy, label: 'Support', type: 'footer' },
  { id: 'logout', icon: LogOut, label: 'Logout', type: 'footer' },
];

export const INITIAL_SLIDES: FeatureSlide[] = [
  {
    id: 1,
    title: "Immersive Reading Mode",
    description: "A synchronized ebook and audiobook feature where users can listen to the narration while the text is highlighted, offering a seamless reading and listening experience.",
    imageAlt: "Cozy reading nook illustration"
  },
  {
    id: 2,
    title: "Smart Annotations",
    description: "Leverage AI to automatically summarize chapters and highlight key character developments as you read.",
    imageAlt: "Digital brain connected to a book"
  },
  {
    id: 3,
    title: "Global Library Access",
    description: "Connect with libraries around the world to borrow digital copies instantly without leaving your home.",
    imageAlt: "Globe with book connections"
  }
];

export const BOOKS = [
  { id: 1, title: "The Midnight Library", author: "Matt Haig", cover: "https://picsum.photos/300/450?random=1", progress: 65, category: "Fiction" },
  { id: 2, title: "Dune", author: "Frank Herbert", cover: "https://picsum.photos/300/450?random=2", progress: 12, category: "Sci-Fi" },
  { id: 3, title: "Atomic Habits", author: "James Clear", cover: "https://picsum.photos/300/450?random=3", progress: 100, category: "Self-Help" },
  { id: 4, title: "Project Hail Mary", author: "Andy Weir", cover: "https://picsum.photos/300/450?random=4", progress: 0, category: "Sci-Fi" },
  { id: 5, title: "Educated", author: "Tara Westover", cover: "https://picsum.photos/300/450?random=5", progress: 45, category: "Memoir" },
];

export const CATEGORIES = [
  { id: 1, name: "Science Fiction", count: 120, color: "bg-orange-100" },
  { id: 2, name: "Romance", count: 85, color: "bg-pink-100" },
  { id: 3, name: "Mystery", count: 240, color: "bg-purple-100" },
  { id: 4, name: "Biography", count: 45, color: "bg-blue-100" },
  { id: 5, name: "Self Development", count: 90, color: "bg-green-100" },
  { id: 6, name: "History", count: 67, color: "bg-yellow-100" },
];

// Simple SVG Icons for social providers to avoid extra dependencies
export const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

export const FacebookIcon = () => (
  <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.971.956-2.971 3.594v.376h5.513l-.542 3.667h-4.976v7.98H9.101Z" />
  </svg>
);

export const AppleIcon = () => (
  <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.127 3.675-.552 9.127 1.519 12.123.99 1.48 2.227 3.09 3.869 3.017 1.545-.067 2.128-.99 3.957-.99 1.83 0 2.37.99 3.97.96 1.637-.03 2.802-1.527 3.792-3.05 1.14-1.632 1.606-2.809 1.62-2.887-.023-.016-3.116-1.196-3.149-4.755-.034-2.972 2.42-4.39 2.535-4.47-.942-1.378-2.4-2.73-3.696-2.853-1.65-.165-2.97 1.002-3.75 1.002-.782 0-2.023-1.071-3.21-1.071Zm-1.472-1.9c.87-1.053 1.455-2.515 1.295-3.971-1.25.05-2.763.834-3.66 1.885-.806.929-1.512 2.417-1.32 3.818 1.401.11 2.819-.675 3.685-1.732Z" />
  </svg>
);